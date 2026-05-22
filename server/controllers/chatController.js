const ApiResponse = require('../utils/apiResponse');
const path = require('path');
const fs = require('fs');

let dataset = [];
try {
  const datasetPath = path.join(__dirname, '../court_evidence_dataset.json');
  if (fs.existsSync(datasetPath)) {
    dataset = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));
  }
} catch(e) {
  console.error('Failed to load dataset', e);
}
exports.sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) {
      return ApiResponse.error(res, 'Message is required', 400);
    }

    const apiKey = process.env.GROQ_API_KEY ? process.env.GROQ_API_KEY.trim() : '';
    if (!apiKey || apiKey === 'your_groq_api_key_here') {
      // Mock engine fallback if no API key is provided
      const lowerMessage = message.toLowerCase();
      let mockReply = "I am the Smart Court AI Assistant. Since I am currently running in Offline/Mock mode (no API key configured), I can only provide standard procedural information.";
      
      if (lowerMessage.includes('fir')) {
        mockReply = "To file an FIR, go to the FIR Reports tab and click 'Register FIR'. You will need the complainant's name, date of incident, and a detailed description.";
      } else if (lowerMessage.includes('case') || lowerMessage.includes('file')) {
        mockReply = "To file a new case, navigate to the Cases tab and click 'File New Case'. You must specify the case title, case type (Civil, Criminal, Family), and provide a description. A Judge will then review and approve the case.";
      } else if (lowerMessage.includes('evidence')) {
        mockReply = "Evidence can be uploaded and linked to an existing Case or FIR. You can optionally secure evidence with a password. Judges must enter the password to view the protected files.";
      } else if (lowerMessage.includes('hearing')) {
        mockReply = "Judges can schedule hearings from the Hearings tab. They must select an active case, specify a Date & Time, and provide an optional meeting link for virtual hearings.";
      } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        mockReply = "Hello! I am your Legal Assistant AI. How can I assist you with your case management today?";
      }

      return ApiResponse.success(res, { reply: mockReply });
    }

    // Role-specific context
    let roleContext = "";
    if (req.user) {
      roleContext = `You are talking to a ${req.user.role}. Answer their questions from the perspective of an expert Legal Assistant / Smart Court Management system AI. Keep your answers concise, helpful, and professional.`;
    }

    // RAG Search Logic
    let ragContext = '';
    if (dataset.length > 0) {
      // Basic tokenization (words longer than 3 chars)
      const tokens = message.toLowerCase().split(/\s+/).filter(t => t.length > 3);
      if (tokens.length > 0) {
        const scored = dataset.map(row => {
          let score = 0;
          // Combine all values to search
          const rowText = Object.values(row).join(' ').toLowerCase();
          tokens.forEach(token => {
            if (rowText.includes(token)) score++;
          });
          return { row, score };
        });
        
        // Get top 5 matches
        const topMatches = scored.filter(s => s.score > 0).sort((a, b) => b.score - a.score).slice(0, 5).map(s => s.row);
        if (topMatches.length > 0) {
          ragContext = `\n\n--- DATABASE CONTEXT ---\nUse the following records from the court database to answer the user's question accurately:\n${JSON.stringify(topMatches, null, 2)}`;
        }
      }
    }

    let systemContent = roleContext || "You are an expert Legal Assistant for the Smart Court Management System.";
    systemContent += ragContext;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: systemContent
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 1024,
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Groq API Error:', errorData);
      const errorMessage = errorData.error?.message || 'Failed to get response from AI provider';
      return ApiResponse.error(res, errorMessage, 500);
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;

    return ApiResponse.success(res, { reply });

  } catch (error) {
    console.error('Chatbot error:', error);
    next(error);
  }
};
