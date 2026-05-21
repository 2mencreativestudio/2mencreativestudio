const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Testimonial = sequelize.define('Testimonial', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    client_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    client_role: {
        type: DataTypes.STRING,
        allowNull: true
    },
    client_company: {
        type: DataTypes.STRING,
        allowNull: true
    },
    client_photo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    testimonial_text: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    rating: {
        type: DataTypes.INTEGER,
        validate: { min: 1, max: 5 },
        defaultValue: 5
    },
    is_approved: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    order_index: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    tableName: 'testimonials',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false // No updated_at needed for testimonials usually
});

module.exports = Testimonial;
