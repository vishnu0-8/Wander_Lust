const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("Connected to DB");
        initDB();
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(mongo_url);
}

const initDB = async () => {
    try {
        // Delete existing data
        await Listing.deleteMany({});

        const allListings = [];

        for (let obj of initData.data) {

            // Get coordinates from Geoapify
            const response = await axios.get(
                `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
                    obj.location + "," + obj.country
                )}&apiKey=${process.env.GEOAPIFY_API_KEY}`
            );

            // Add geometry field
            if (response.data.features.length > 0) {
                obj.geometry = response.data.features[0].geometry;
            } else {
                console.log(`Coordinates not found for ${obj.location}`);
                continue;
            }

            // Add owner
            obj.owner = "6a3cabda9ef979d626cd6d69";

            allListings.push(obj);
        }

        // Insert all listings
        await Listing.insertMany(allListings);

        console.log("Data was initialized successfully!");
        mongoose.connection.close();
    } catch (err) {
        console.log(err);
    }
};


