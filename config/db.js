const { Sequelize } = require("sequelize");

// ✅ create sequelize instance
const sequelize = new Sequelize("word", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false
});

// ✅ check db connection
const dbConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully!");
  } catch (err) {
    console.error("❌ Database connection failed:", err);
  }
};

module.exports = { sequelize, dbConnection };
