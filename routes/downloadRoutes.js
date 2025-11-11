const express = require("express");
const Download = require("../models/download");
const router = express.Router();


// Increment download count
router.post("/:templateId", async (req, res) => {
    const { templateId } = req.params;
    try {
        const doc = await Download.findOneAndUpdate(
            { templateId },
            { $inc: { downloads: 1 } },
            { new: true, upsert: true }
        );
        res.json(doc);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get download count
router.get("/:templateId", async (req, res) => {
    const { templateId } = req.params;
    try {
        const doc = await Download.findOne({ templateId });
        res.json(doc || { templateId, downloads: 0 });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
