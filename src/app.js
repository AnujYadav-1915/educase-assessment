const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config({ override: true });

const schoolRoutes = require("./routes/schoolRoutes");
const { checkDatabaseConnection } = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "School Management API is running",
  });
});

app.get("/health", async (req, res) => {
  try {
    await checkDatabaseConnection();
    return res.status(200).json({
      success: true,
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    return res.status(503).json({
      success: false,
      status: "degraded",
      database: "disconnected",
      message: "Database connection failed. Check DB_HOST, DB_USER, DB_PASSWORD, DB_NAME and DB_PORT.",
    });
  }
});

app.use("/", schoolRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

  const isPlaceholderPassword =
    !process.env.DB_PASSWORD || process.env.DB_PASSWORD === "your_mysql_password";

  if (isPlaceholderPassword) {
    console.warn(
      "Database password appears unset/placeholder. Update .env to enable /addSchool and /listSchools."
    );
    return;
  }

  checkDatabaseConnection()
    .then(() => {
      console.log("Database connection verified");
    })
    .catch((error) => {
      console.warn("Database connection check failed:", error.message);
    });
});
