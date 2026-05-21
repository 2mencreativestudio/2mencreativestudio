const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ContactSubmission = sequelize.define('ContactSubmission', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { isEmail: true }
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true
    },
    service_interest: {
        type: DataTypes.STRING,
        allowNull: true
    },
    message: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('new', 'read', 'responded', 'archived'),
        defaultValue: 'new'
    },
    ip_address: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'contact_submissions',
    timestamps: true,
    createdAt: 'submitted_at',
    updatedAt: 'updated_at'
});

module.exports = ContactSubmission;
