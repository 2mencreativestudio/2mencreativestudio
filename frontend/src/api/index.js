import client from './client';

const api = {
    // Settings & Global Data
    getSettings: async () => {
        const response = await client.get('/settings');
        return response.data;
    },

    getSetting: async (key) => {
        const response = await client.get(`/settings/${key}`);
        return response.data;
    },

    getSocialLinks: async () => {
        const response = await client.get('/social');
        return response.data;
    },

    getStats: async () => {
        const response = await client.get('/stats');
        return response.data;
    },

    getSeoSettings: async (pageSlug) => {
        const response = await client.get(`/seo/${pageSlug}`);
        return response.data;
    },

    // Pages & Sections
    getPages: async () => {
        const response = await client.get('/pages');
        return response.data;
    },

    getPage: async (slug) => {
        const response = await client.get(`/pages/${slug}`);
        return response.data;
    },

    getSections: async () => {
        const response = await client.get('/sections');
        return response.data;
    },

    // Content Modules
    getExpertise: async () => {
        const response = await client.get('/expertise');
        return response.data;
    },

    getSkills: async () => {
        const response = await client.get('/skills');
        return response.data;
    },

    getExperience: async () => {
        const response = await client.get('/experience');
        return response.data;
    },

    getCertifications: async () => {
        const response = await client.get('/certifications');
        return response.data;
    },

    getServices: async () => {
        const response = await client.get('/services');
        return response.data;
    },

    // Portfolio
    getPortfolioProjects: async (filters = {}) => {
        const params = new URLSearchParams();
        if (filters.category) params.append('category', filters.category);
        if (filters.featured) params.append('featured', filters.featured);

        const response = await client.get(`/portfolio?${params.toString()}`);
        return response.data;
    },

    getPortfolioProject: async (slug) => {
        const response = await client.get(`/portfolio/${slug}`);
        return response.data;
    },

    // Blog
    getBlogPosts: async (params = {}) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page);
        if (params.limit) queryParams.append('limit', params.limit);
        if (params.category) queryParams.append('category', params.category);
        if (params.tag) queryParams.append('tag', params.tag);

        const response = await client.get(`/blog?${queryParams.toString()}`);
        return response.data;
    },

    getBlogPost: async (slug) => {
        const response = await client.get(`/blog/${slug}`);
        return response.data;
    },

    // Testimonials
    getTestimonials: async () => {
        const response = await client.get('/testimonials');
        return response.data;
    },

    // Contact
    submitContactForm: async (data) => {
        const response = await client.post('/contact', data);
        return response.data;
    }
};

export default api;
