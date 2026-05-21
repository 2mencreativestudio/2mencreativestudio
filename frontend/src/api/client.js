import axios from 'axios';

// Create axios instance
const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 30000, // 30 seconds
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Response interceptor for error handling
client.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle network errors
        if (!error.response) {
            console.error('Network Error:', error);
            return Promise.reject(new Error('Network error. Please check your connection.'));
        }

        // Handle API errors
        const message = error.response.data?.message || error.message || 'Something went wrong';
        console.error(`API Error (${error.response.status}):`, message);

        return Promise.reject(error);
    }
);

export default client;
