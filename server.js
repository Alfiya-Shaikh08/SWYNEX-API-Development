const express = require("express");
const listingRoutes = require("./routes/listingRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use("/api/listings", listingRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("SWYNEX Task 02 - Express API is running!");
});

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API is working successfully"
    });
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});