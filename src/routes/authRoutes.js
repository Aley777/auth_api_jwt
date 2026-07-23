const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");

const { registerValidator } = require("../validators/authValidator");

router.post("/register", registerValidator, register);

router.post("/login", login);

router.get("/profile", protect, getProfile);

module.exports = router;