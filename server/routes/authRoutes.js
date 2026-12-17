/* ============================================================
   GENTLY WELLNESS APP
   Authentication Routes
   ============================================================ */

import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// Register a new user
router.post(
    "/register",
    [
        body("name").isString().trim().isLength({ min: 1, max: 100 }),
        body("email").isEmail().trim().toLowerCase(),
        body("password").isString().isLength({ min: 8 })
            .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
    ],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Please provide a valid name, email and password."
            });
        }

        try {
            const { name, email, password } = req.body;

            // Check if the user already exists
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                return res.status(409).json({
                    message: "Email is already registered."
                });
            }

            // Hash the password
            const hashedPassword = await bcrypt.hash(password, 12);

            // Create the user
            const user = await User.create({
                name,
                email,
                password: hashedPassword
            });

            // Generate JWT
            const token = jwt.sign(
                { userId: user._id.toString() },
                process.env.JWT_SECRET,
                { expiresIn: "1d", algorithm: "HS256" }
            );

            res.status(201).json({
                message: "Registration successful.",
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            });
        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    message: "Email is already registered."
                });
            }

            console.error("Registration failed:", error.name);

            res.status(500).json({
                message: "Registration failed."
            });
        }
    }
);

// Log in an existing user
router.post(
    "/login",
    [
        body("email").isEmail().trim().toLowerCase(),
        body("password").isString().notEmpty()
            .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
    ],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Please provide a valid email and password."
            });
        }

        try {
            const { email, password } = req.body;

            // Find the user and include the hashed password
            const user = await User.findOne({ email })
                .select("+password");

            if (!user) {
                return res.status(401).json({
                    message: "Invalid email or password."
                });
            }

            // Verify the password
            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    message: "Invalid email or password."
                });
            }

            // Generate JWT
            const token = jwt.sign(
                { userId: user._id.toString() },
                process.env.JWT_SECRET,
                { expiresIn: "1d", algorithm: "HS256" }
            );

            res.status(200).json({
                message: "Login successful.",
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            });
        } catch (error) {
            console.error("Login failed:", error.name);

            res.status(500).json({
                message: "Login failed."
            });
        }
    }
);

// Get the authenticated user's profile
router.get("/me", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .select("name email");

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.status(200).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Profile retrieval failed:", error.name);

        res.status(500).json({
            message: "Unable to retrieve user profile."
        });
    }
});

export default router;