const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  deleteProfile,
  getAllUsers,
} = require("../controllers/authController");

const {
  registerValidator,
  loginValidator,
  updateProfileValidator,
  changePasswordValidator,
} = require("../validators/authValidator");

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully
 */

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);

router.get("/profile", protect, getProfile);
router.get(
    "/users",
    protect,
    authorize("admin"),
    getAllUsers
);

router.patch(
  "/profile",
  protect,
  updateProfileValidator,
  updateProfile
);

router.patch(
  "/change-password",
  protect,
  changePasswordValidator,
  changePassword
);

router.delete("/profile", protect, deleteProfile);

module.exports = router;