const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const inputFile = path.join(__dirname, "data", "practice-data.csv");
const outputFile = path.join(__dirname, "data", "listings.json");

const listings = [];

fs.createReadStream(inputFile)
    .pipe(csv())
    .on("data", (row) => {
        listings.push({
            listing_id: row.listing_id,
            provider: row.provider,
            category: row.category,
            price: Number(row.price),
            status: row.status
        });
    })
    .on("end", () => {
        fs.writeFileSync(
            outputFile,
            JSON.stringify(listings, null, 4)
        );

        console.log("CSV successfully converted to JSON!");
        console.log("Total records:", listings.length);
        console.log("Output file:", outputFile);
    })
    .on("error", (error) => {
        console.error("Error reading CSV:", error.message);
    });