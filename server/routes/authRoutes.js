const express = require("express");
const { body } = require("express-validator");

const {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  logout,
} = require("../controllers/authController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// student registration validation

const registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid mail")
    .normalizeEmail(),

  body("password")
    .isString()
    .withMessage("password must be a string")
    .bail()
    .isLength({ min: 8 })
    .withMessage("password must be at least 8 characters"),
];

// login validation

const loginValidation = [
  body("email").trim().isEmail().withMessage("please enter a valid email"),

  body("password")
    .isString()
    .withMessage("password is must be a string")
    .bail()
    .notEmpty()
    .withMessage("password is required"),
];

const profileValidation = [
  body("name")
    .optional()
    .isString()
    .withMessage("Name must be a string")
    .bail()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("name must be between 2 and 50 characters"),

  body("email")
    .optional()
    .isString()
    .withMessage("Email must be a string")
    .bail()
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),
];

// change password validation

const changePasswordValidation = [
  body("currentPassword")
    .isString()
    .withMessage("Current password must be a string")
    .bail()
    .notEmpty()
    .withMessage("current password is required"),

  body("newPassword")
    .isString()
    .withMessage("new password must be a string")
    .bail()
    .isLength({ min: 8 })
    .withMessage("new password must be at least 8 characters"),
];

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);

// Get Current Logged-in User
router.get("/me", protect, getProfile);

// update profile
router.put("/profile", protect, profileValidation, updateProfile);

// change password
router.patch(
  "/change-password",
  protect,
  changePasswordValidation,
  changePassword,
);

// Admin Protected Route
router.get("/admin-only", protect, authorize("admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin!",
  });
});

router.post("/logout",protect,logout)

module.exports = router;
