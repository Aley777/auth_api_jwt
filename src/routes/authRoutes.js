const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { register, login, getProfile } = require("../controllers/authController");

const { registerValidator } = require("../validators/authValidator");

router.post("/register", register);
router.post("/login", login);
router.post(
    "/register",
    registerValidator,
    register
);

router.get("/profile", protect, getProfile);

module.exports = router;