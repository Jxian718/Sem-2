const mongoose = require("mongoose");
const Venue = require("./models/Venue");
require("dotenv").config();

// Sample data. Every run clears the old data first.
const venues = [
  {
    name: "Harbourfront Hall",
    address: "12 Weld Quay",
    city: "George Town",
    capacity: 300,
  },
  {
    name: "Hilltop Pavilion",
    address: "8 Jalan Bukit Bendera",
    city: "Air Itam",
    capacity: 120,
  },
  {
    name: "The Warehouse Loft",
    address: "45 Lebuh Pantai",
    city: "George Town",
    capacity: 80,
  },
  {
    name: "Seaside Amphitheatre",
    address: "3 Jalan Batu Ferringhi",
    city: "Batu Ferringhi",
    capacity: 500,
  },
  {
    name: "Mainland Expo Centre",
    address: "100 Jalan Bagan Luar",
    city: "Butterworth",
    capacity: 1000,
  },
];

// PASTE 1: new data goes above this line

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log("Connected to MongoDB");

    // Day 1 - Venues
    await Venue.deleteMany({});
    const newVenues = await Venue.insertMany(venues);
    console.log(`Seeded ${newVenues.length} venues`);

    // PASTE 2: new steps go above this line
    process.exit(0);
  })
  .catch((err) => {
    console.error("Error seeding database:", err);
    process.exit(1);
  });
