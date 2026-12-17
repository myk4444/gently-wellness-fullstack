/* ============================================================
   GENTLY WELLNESS APP
   Wellness Journal Routes
   ============================================================ */

import express from "express";
import { body, param, validationResult } from "express-validator";
import Journal from "../models/Journal.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all journal routes
router.use(authMiddleware);

// Journal input validation
const journalValidation = [
    body("mood").isIn([
        "happy",
        "calm",
        "neutral",
        "sad",
        "stressed"
    ]),
    body("reflection").isString().trim()
        .isLength({ min: 1, max: 2000 })
];

// CREATE a journal entry
router.post("/", journalValidation, async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: "Please provide a valid mood and reflection."
        });
    }

    try {
        const { mood, reflection } = req.body;

        const journal = await Journal.create({
            user: req.userId,
            mood,
            reflection
        });

        res.status(201).json(journal);
    } catch (error) {
        console.error("Journal creation failed:", error.name);

        res.status(500).json({
            message: "Unable to create journal entry."
        });
    }
});

// READ all journal entries belonging to the user
router.get("/", async (req, res) => {
    try {
        const journals = await Journal.find({
            user: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json(journals);
    } catch (error) {
        console.error("Journal retrieval failed:", error.name);

        res.status(500).json({
            message: "Unable to retrieve journal entries."
        });
    }
});

// UPDATE a journal entry
router.put(
    "/:id",
    [param("id").isMongoId(), ...journalValidation],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid journal entry information."
            });
        }

        try {
            const { mood, reflection } = req.body;

            const journal = await Journal.findOneAndUpdate(
                {
                    _id: req.params.id,
                    user: req.userId
                },
                { mood, reflection },
                { new: true, runValidators: true }
            );

            if (!journal) {
                return res.status(404).json({
                    message: "Journal entry not found."
                });
            }

            res.status(200).json(journal);
        } catch (error) {
            console.error("Journal update failed:", error.name);

            res.status(500).json({
                message: "Unable to update journal entry."
            });
        }
    }
);

// DELETE a journal entry
router.delete(
    "/:id",
    param("id").isMongoId(),
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid journal entry ID."
            });
        }

        try {
            const journal = await Journal.findOneAndDelete({
                _id: req.params.id,
                user: req.userId
            });

            if (!journal) {
                return res.status(404).json({
                    message: "Journal entry not found."
                });
            }

            res.status(200).json({
                message: "Journal entry deleted successfully."
            });
        } catch (error) {
            console.error("Journal deletion failed:", error.name);

            res.status(500).json({
                message: "Unable to delete journal entry."
            });
        }
    }
);

export default router;