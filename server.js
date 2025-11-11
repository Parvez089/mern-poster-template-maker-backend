const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const downloadRoutes = require("./routes/downloadRoutes");

dotenv.config();  // .env load করবে
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Download API
app.use("/api/download", downloadRoutes);

// Root route
app.get("/", (req, res) => {
    res.send("Backend server is running!");
});

// PORT .env থেকে নেওয়া, না থাকলে 5000 default
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
