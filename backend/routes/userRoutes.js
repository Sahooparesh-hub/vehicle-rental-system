const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

/* Register */
router.post("/register", userController.registerUser);

/* Login */
router.post("/login", userController.loginUser);

/* 🔥 Get ALL users (NEW) */
router.get("/", userController.getAllUsers);

/* Get profile (must come BEFORE :id route) */
router.get("/users/profile", userController.getProfile);

/* Get user by ID */
router.get("/users/:id", userController.getUserById);

module.exports = router;