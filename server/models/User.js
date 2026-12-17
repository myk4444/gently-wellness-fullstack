/* ============================================================
   GENTLY WELLNESS APP
   User Model
   ============================================================ */

import mongoose from "mongoose";

// Define the user schema
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            select: false
        }
    },
    {
        timestamps: true
    }
);

// Create and export the User model
const User = mongoose.model("User", userSchema);

export default User;