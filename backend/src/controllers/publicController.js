const PortfolioProject = require('../models/PortfolioProject');
const Skill = require('../models/Skill');
const ServicePackage = require('../models/ServicePackage');
const Testimonial = require('../models/Testimonial');
const SiteSetting = require('../models/SiteSetting');
const ContactSubmission = require('../models/ContactSubmission');
const { sendContactNotification } = require('../config/email');
const { validationResult, matchedData } = require('express-validator');

const publicController = {
    // Get all settings
    getSettings: async (req, res) => {
        try {
            const settings = await SiteSetting.findAll();
            // Convert to object { key: value }
            const settingsMap = settings.reduce((acc, curr) => {
                acc[curr.key] = curr.value;
                return acc;
            }, {});
            res.json({ success: true, data: settingsMap });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    // Get Portfolio Projects
    getPortfolio: async (req, res) => {
        try {
            const { category, featured } = req.query;
            const where = { is_published: true };

            if (category && category !== 'All') where.category = category;
            if (featured === 'true') where.is_featured = true;

            const projects = await PortfolioProject.findAll({
                where,
                order: [['order_index', 'ASC'], ['created_at', 'DESC']]
            });
            res.json({ success: true, data: projects });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    // Get Skills
    getSkills: async (req, res) => {
        try {
            const skills = await Skill.findAll({
                where: { is_visible: true },
                order: [['order_index', 'ASC']]
            });
            res.json({ success: true, data: skills });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    // Get Services
    getServices: async (req, res) => {
        try {
            const services = await ServicePackage.findAll({
                where: { is_active: true },
                order: [['order_index', 'ASC']]
            });
            res.json({ success: true, data: services });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    // Get Testimonials
    getTestimonials: async (req, res) => {
        try {
            const testimonials = await Testimonial.findAll({
                where: { is_approved: true },
                order: [['order_index', 'ASC']]
            });
            res.json({ success: true, data: testimonials });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    // Submit Contact Form
    submitContact: async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid contact submission.',
                    errors: errors.array().map(error => ({
                        field: error.path,
                        message: error.msg
                    }))
                });
            }

            const data = matchedData(req, { locations: ['body'] });
            const { name, email, message, phone } = data;
            const service_interest = data.service_interest || data.service || null;

            // Save to database
            const submission = await ContactSubmission.create({
                name,
                email,
                message,
                phone,
                service_interest,
                ip_address: req.ip
            });

            // Send email notification (async, don't wait)
            sendContactNotification(submission).catch(err => console.error('Email failed:', err));

            res.status(201).json({
                success: true,
                message: 'Message sent successfully!',
                data: { id: submission.id }
            });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
};

module.exports = publicController;
