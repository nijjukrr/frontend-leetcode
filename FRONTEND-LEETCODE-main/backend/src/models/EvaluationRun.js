const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EvaluationRun = sequelize.define('EvaluationRun', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  submission_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  html_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  css_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  js_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  visual_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  quality_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  console_errors: {
    type: DataTypes.JSON,
    defaultValue: [] 
  },
  execution_timings: {
    type: DataTypes.JSON,
    allowNull: true
  },
  ai_feedback: {
    type: DataTypes.JSON,
    allowNull: true
  },
  failed_tests: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  visual_artifacts: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  a11y_score: { type: DataTypes.FLOAT, defaultValue: 0 },
  a11y_violations: {
    type: DataTypes.JSON,
    defaultValue: []
  }
}, {
  tableName: 'evaluation_runs',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = EvaluationRun;
