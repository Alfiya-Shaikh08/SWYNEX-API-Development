const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const dataFile = path.join(__dirname, "../data/listings.json");

// Read listings
function getListings() {
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

// GET all listings
router.get("/", (req, res) => {
    const listings = getListings();

    res.status(200).json({
        success: true,
        total: listings.length,
        data: listings
    });
});

// GET listing by ID
router.get("/:id", (req, res) => {
    const listings = getListings();

    const listing = listings.find(
        item => item.listing_id === req.params.id
    );

    if (!listing) {
        return res.status(404).json({
            success: false,
            message: "Listing not found"
        });
    }

    res.status(200).json({
        success: true,
        data: listing
    });
});

// POST - Add a new listing
router.post("/", (req, res) => {
    const { listing_id, provider, category, price, status } = req.body;

    // Check required fields
    if (!listing_id || !provider || !category || price === undefined || !status) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Validate price
    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            success: false,
            message: "Price must be a positive number"
        });
    }

    // Validate status
    if (!["open", "pending", "closed"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid status"
        });
    }

    const listings = getListings();

    // Check duplicate ID
    if (listings.some(item => item.listing_id === listing_id)) {
        return res.status(409).json({
            success: false,
            message: "Listing ID already exists"
        });
    }

    const newListing = {
        listing_id,
        provider,
        category,
        price,
        status
    };

    listings.push(newListing);

    fs.writeFileSync(dataFile, JSON.stringify(listings, null, 4));

    res.status(201).json({
        success: true,
        message: "Listing added successfully",
        data: newListing
    });
});
module.exports = router;