/* ============================================================
   GENTLY WELLNESS APP
   WEBD 172 Full Stack JavaScript Final Project
   Created by Miyuki Boulware
   ============================================================ */

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5001;

// Security and middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));
app.use(express.json());

// API welcome route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Gently Wellness API!"
    });
});

// API health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Gently API is running."
    });
});

// Connect to MongoDB and start the server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully.");

        app.listen(PORT, () => {
            console.log(`Gently server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    });