const mongoose = require("mongoose");

const downloadSchema = new mongoose.Schema({
    templateId: { type: String, required: true },
    downloads: { type: Number, default: 0 },
});

const Download = mongoose.model("Download", downloadSchema);

module.exports = Download;
