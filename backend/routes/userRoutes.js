const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

/* Register */
router.post("/register", userController.registerUser);

/* Login */
router.post("/login", userController.loginUser);

/* Get ALL users */
router.get("/", userController.getAllUsers);

/* Get user by ID */
router.get("/:id", userController.getUserById);

/* Update user */
router.put("/:id", userController.updateUser);

module.exports = router;