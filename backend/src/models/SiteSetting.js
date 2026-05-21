const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const SiteSetting = sequelize.define('SiteSetting', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    value: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    category: {
        type: DataTypes.STRING,
        defaultValue: 'general'
    },
    data_type: {
        type: DataTypes.STRING,
        defaultValue: 'string' // string, boolean, json, number
    }
}, {
    tableName: 'site_settings',
    timestamps: true,
    createdAt: false,
    updatedAt: 'updated_at'
});

module.exports = SiteSetting;
