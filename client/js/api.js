const API_BASE_URL = 'http://localhost:5000/api';

const api = {
    async request(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        
        // Don't set Content-Type for FormData (file uploads)
        const isFormData = options.body instanceof FormData;
        
        const headers = {
            ...(token && { Authorization: `Bearer ${token}` }),
            ...(options.headers || {})
        };

        if (!isFormData) {
            headers['Content-Type'] = 'application/json';
        }

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                ...options,
                headers
            });

            const data = await response.json();
            
            if (!response.ok || (data.success === false)) {
                throw new Error(data.message || 'Something went wrong');
            }
            return data.data !== undefined ? data.data : data;
        } catch (error) {
            throw error;
        }
    },

    auth: {
        login: (credentials) => api.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        }),
        register: (userData) => api.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        }),
        getMe: () => api.request('/auth/me')
    },
    
    cases: {
        getAll: () => api.request('/cases'),
        create: (caseData) => api.request('/cases', {
            method: 'POST',
            body: JSON.stringify(caseData)
        }),
        updateStatus: (id, status) => api.request(`/cases/${id}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        })
    },

    firs: {
        getAll: () => api.request('/firs'),
        create: (firData) => api.request('/firs', {
            method: 'POST',
            body: JSON.stringify(firData)
        }),
        delete: (id) => api.request(`/firs/${id}`, {
            method: 'DELETE'
        })
    },

    hearings: {
        getAll: () => api.request('/hearings'),
        schedule: (hearingData) => api.request('/hearings', {
            method: 'POST',
            body: JSON.stringify(hearingData)
        })
    },

    evidence: {
        getAll: () => api.request('/evidence'),
        upload: (formData) => api.request('/evidence', {
            method: 'POST',
            body: formData
        }),
        verify: (id) => api.request(`/evidence/${id}/verify`, {
            method: 'PUT'
        }),
        verifyPassword: (id, password) => api.request(`/evidence/${id}/verify-password`, {
            method: 'POST',
            body: JSON.stringify({ password })
        }),
        delete: (id) => api.request(`/evidence/${id}`, {
            method: 'DELETE'
        })
    },

    judgments: {
        getAll: () => api.request('/judgments'),
        upload: (formData) => api.request('/judgments', {
            method: 'POST',
            body: formData
        })
    },

    notifications: {
        getAll: () => api.request('/notifications'),
        markRead: (id) => api.request(`/notifications/${id}/read`, {
            method: 'PUT'
        })
    },

    chat: {
        sendMessage: (text) => api.request('/chat', {
            method: 'POST',
            body: JSON.stringify({ message: text })
        })
    }
};
