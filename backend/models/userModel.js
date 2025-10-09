const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

// Define User table
const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: true  },
  email: { type: DataTypes.STRING, allowNull: true, unique: true },
  age: { type: DataTypes.INTEGER }
}, {
  timestamps: true // createdAt, updatedAt
});

module.exports = User;
