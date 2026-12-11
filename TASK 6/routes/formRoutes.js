
const express = require("express");
const router = express.Router();

const FormData = require("../models/FormData");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/submit", authMiddleware, async (req, res) => {
    try {
        const { name, phone, message } = req.body;

        if (!name || !phone || !message) {
            return res.status(400).json({
                message: "Please fill all form fields"
            });
        }

        const form = new FormData({
            name,
            phone,
            message,
            userId: req.userId
        });

        await form.save();

        res.status(201).json({
            message: "Form submitted successfully!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Form submission failed"
        });
    }
});

module.exports = router;
