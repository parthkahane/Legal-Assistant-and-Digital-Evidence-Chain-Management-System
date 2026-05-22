# Smart Court & Digital Evidence Chain Management System

A comprehensive, end-to-end full-stack web application designed to digitize and manage the entire lifecycle of court cases, FIRs, hearings, and digital evidence.

## Architecture Update (Vanilla HTML + Node.js)
This project has been completely optimized and migrated from React to a lightweight, high-performance **Vanilla HTML, CSS, and JS** frontend architecture!
- **Frontend**: Pure HTML, Vanilla JavaScript, and Tailwind CSS (via CDN). Single Page Application (SPA) functionality built natively without heavy frameworks.
- **Backend**: Node.js, Express.js.
- **Database**: Local MongoDB Compass instance (`mongodb://localhost:27017/smartcourt`).

## Key Features
- **Role-Based Portals**: Distinct dashboards for Judges, Lawyers/Advocates, and Police Officers.
- **Case Management**: Complete end-to-end management of civil, criminal, and family cases.
- **Digital Evidence Chain**: Secure, verified evidence uploads. Cloudinary upload support with an automatic fallback to local file storage if API keys are missing.
- **Hearing Scheduler**: Dynamic hearing management.
- **AI Legal Assistant Chatbot**: Integrated Llama 3 AI chatbot widget on the dashboard for answering legal queries.

## Prerequisites
- Node.js (v18+)
- MongoDB Compass (running locally on port 27017)

## Getting Started

1. **Install Dependencies**
   Open a terminal in the `server` directory and install the necessary Node.js packages:
   ```bash
   cd server
   npm install
   ```

2. **Configure Environment Variables**
   Ensure your `server/.env` file is properly configured.
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/smartcourt
   JWT_SECRET=your_secret_key
   JWT_EXPIRE=7d
   GROQ_API_KEY=your_groq_api_key_here
   ```
   *(Note: To use the AI Chatbot, replace `your_groq_api_key_here` with a free API key from console.groq.com)*

3. **Run the Application**
   From the root directory of the project, run:
   ```bash
   npm run dev
   ```
   Or from the `server` directory:
   ```bash
   npm run dev
   ```

4. **Access the Portal**
   Open your browser and navigate to:
   👉 **http://localhost:5000**

## Project Structure
- `/client/` - Contains all frontend HTML, CSS (`style.css`), and JS (`app.js`, `dashboard.js`).
- `/server/` - Node.js backend handling API routing, database schema, and static file serving.
