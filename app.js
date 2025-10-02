const express = require("express");
const { sequelize, dbConnection } = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

// Routes
app.use("/api", userRoutes);

// Start Server
app.listen(4000, async () => {
  console.log("🚀 Server running on port 4000");
  await dbConnection();

  // Sync Models with DB
  await sequelize.sync({ alter: true });
  console.log("✅ Database & tables synced");
});
