const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const helmet = require("helmet");

const limiter = require("./middleware/rateLimiter");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(limiter);

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Auth API is running 🚀",
  });
});

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

// En son middleware olmalı
app.use(errorHandler);

module.exports = app;