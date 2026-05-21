/**
 * API Client for Vanilla JS Portfolio
 * Connects to the Node.js Backend
 */

const API_URL = 'http://localhost:5000/api';

// Global data storage (replaces consts in data.js)
window.portfolioData = [];
window.skillsData = [];
window.servicesData = [];
window.testimonialsData = [];
window.siteSettings = {};

const api = {
    // Generic fetch wrapper
    async get(endpoint) {
        try {
            const response = await fetch(`${API_URL}${endpoint}`);
            if (!response.ok) throw new Error(`API Error: ${response.status}`);
            const json = await response.json();
            return json.data || json; // Handle { data: ... } or raw array
        } catch (error) {
            console.error(`Failed to fetch ${endpoint}:`, error);
            return null;
        }
    },

    // Initialize all data
    async init() {
        console.log('🔄 Connecting to backend...');

        try {
            // Fetch all data in parallel
            const [settings, portfolio, skills, services, testimonials] = await Promise.all([
                this.get('/settings'),
                this.get('/portfolio'),
                this.get('/skills'),
                this.get('/services'),
                this.get('/testimonials')
            ]);

            // Assign to global variables for main.js to use
            if (settings) window.siteSettings = settings;
            if (portfolio) window.portfolioData = portfolio;
            if (skills) window.skillsData = skills;
            if (services) window.servicesData = services;
            if (testimonials) window.testimonialsData = testimonials;

            console.log('✅ Data loaded from backend');

            // Dispatch event to tell main.js we are ready
            document.dispatchEvent(new CustomEvent('api:ready'));
            return true;

        } catch (error) {
            console.error('❌ Backend connection failed. Falling back to local data if available.');
            // Fallback logic could go here
            return false;
        }
    },

    // Contact Form Submission
    async submitContact(formData) {
        try {
            const response = await fetch(`${API_URL}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            return await response.json();
        } catch (error) {
            console.error('Contact submission failed:', error);
            return { success: false, message: 'Network error' };
        }
    }
};

// Expose API to window
window.api = api;
