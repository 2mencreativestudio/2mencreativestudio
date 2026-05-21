const express = require('express');
const rateLimit = require('express-rate-limit');
const { body } = require('express-validator');
const router = express.Router();
const publicController = require('../controllers/publicController');

const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many contact attempts. Please try again later.'
    }
});

const contactValidation = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2 and 100 characters.'),
    body('email')
        .trim()
        .isEmail()
        .normalizeEmail()
        .withMessage('A valid email address is required.'),
    body('phone')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ max: 40 })
        .withMessage('Phone number is too long.'),
    body('service_interest')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ max: 120 })
        .withMessage('Service interest is too long.'),
    body('service')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ max: 120 })
        .withMessage('Service interest is too long.'),
    body('message')
        .trim()
        .isLength({ min: 10, max: 3000 })
        .withMessage('Message must be between 10 and 3000 characters.')
];

// Site Settings
router.get('/settings', publicController.getSettings);

// Portfolio
router.get('/portfolio', publicController.getPortfolio);

// Skills
router.get('/skills', publicController.getSkills);

// Services
router.get('/services', publicController.getServices);

// Testimonials
router.get('/testimonials', publicController.getTestimonials);

// Contact Form
router.post('/contact', contactLimiter, contactValidation, publicController.submitContact);

module.exports = router;
