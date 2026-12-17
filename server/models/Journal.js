/* ============================================================
   GENTLY WELLNESS APP
   Wellness Journal Model
   ============================================================ */

import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        mood: {
            type: String,
            required: true,
            enum: [
                "happy",
                "calm",
                "neutral",
                "sad",
                "stressed"
            ]
        },
        reflection: {
            type: String,
            required: true,
            trim: true,
            maxlength: 2000
        }
    },
    {
        timestamps: true
    }
);

const Journal = mongoose.model("Journal", journalSchema);

export default Journal;