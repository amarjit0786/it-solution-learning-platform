const express = require("express");
const { body } = require("express-validator");

const { register, login } = require("../controllers/authController");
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

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);

// Get Current Logged-in User
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

// Admin Protected Route
router.get(
  "/admin-only",
  protect,
  authorize("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin!",
    });
  }
);

module.exports = router;
