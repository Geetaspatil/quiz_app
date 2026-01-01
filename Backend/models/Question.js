const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // your sequelize instance

const Question = sequelize.define('Question', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  quiz_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  question: {
    type: DataTypes.STRING,
    allowNull: false
  },
  option1: DataTypes.STRING,
  option2: DataTypes.STRING,
  option3: DataTypes.STRING,
  option4: DataTypes.STRING,
  correct_option: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'questions',
  timestamps: false
});

module.exports = Question;   // 🔴 VERY IMPORTANT
