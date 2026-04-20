const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TestSpec = sequelize.define('TestSpec', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  question_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  spec_json: {
    type: DataTypes.JSON,
    allowNull: false,
  }
}, {
  tableName: 'test_specs',
  timestamps: false
});

module.exports = TestSpec;
