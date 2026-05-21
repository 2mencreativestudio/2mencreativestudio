const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const PortfolioProject = sequelize.define('PortfolioProject', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    featured_image: {
        type: DataTypes.STRING,
        allowNull: true
    },
    gallery_images: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tags: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    short_description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    full_description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    project_url: {
        type: DataTypes.STRING,
        allowNull: true
    },
    is_featured: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    is_published: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    order_index: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    tableName: 'portfolio_projects',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = PortfolioProject;
