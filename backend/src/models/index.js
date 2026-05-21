const { sequelize } = require('../config/database');

// Import all models
const User = require('./User');
const SiteSetting = require('./SiteSetting');
const PortfolioProject = require('./PortfolioProject');
const Skill = require('./Skill');
const ServicePackage = require('./ServicePackage');
const Testimonial = require('./Testimonial');
const ContactSubmission = require('./ContactSubmission');

// Define any associations here (if needed in the future)
// For example:
// User.hasMany(PortfolioProject, { foreignKey: 'created_by' });
// PortfolioProject.belongsTo(User, { foreignKey: 'created_by' });

const models = {
    User,
    SiteSetting,
    PortfolioProject,
    Skill,
    ServicePackage,
    Testimonial,
    ContactSubmission,
    sequelize
};

module.exports = models;
