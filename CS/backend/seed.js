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

const Event = require("./models/Event");

// "venue" is the venue's name here, it is swapped for the real _id below
const events = [
  {
    title: "Year-End Indie Night",
    category: "Music",
    date: "2026-12-12T20:00:00+08:00",
    price: 45,
    venue: "The Warehouse Loft",
    description: "Five local indie bands, one long night.",
  },
  {
    title: "Hawker Food Fair",
    category: "Food",
    date: "2026-12-20T11:00:00+08:00",
    price: 0,
    venue: "Mainland Expo Centre",
    description: "Fifty stalls of Penang street food under one roof.",
  },
  {
    title: "JavaScript Penang Meetup",
    category: "Tech",
    date: "2027-01-16T19:30:00+08:00",
    price: 0,
    venue: "The Warehouse Loft",
    description: "Lightning talks on Node, React and everything in between.",
  },
  {
    title: "Sunset Acoustic Sessions",
    category: "Music",
    date: "2027-01-23T18:00:00+08:00",
    price: 60,
    venue: "Seaside Amphitheatre",
    description: "Acoustic sets as the sun goes down over the beach.",
  },
  {
    title: "Watercolour for Beginners",
    category: "Workshop",
    date: "2027-01-30T10:00:00+08:00",
    price: 85,
    venue: "Hilltop Pavilion",
    description: "All materials provided. No experience needed.",
  },
  {
    title: "Chinese New Year Gala",
    category: "Arts",
    date: "2027-02-06T19:00:00+08:00",
    price: 120,
    venue: "Harbourfront Hall",
    description: "Lion dance, orchestra and a ten-course dinner.",
  },
  {
    title: "Hill Run 10K",
    category: "Sports",
    date: "2027-02-14T06:30:00+08:00",
    price: 50,
    venue: "Hilltop Pavilion",
    description: "A tough 10K up and down the hill. Finisher medal included.",
  },
  {
    title: "Startup Pitch Night",
    category: "Tech",
    date: "2027-02-25T19:00:00+08:00",
    price: 25,
    venue: "Harbourfront Hall",
    description: "Ten startups, five minutes each, one winner.",
  },
  {
    title: "Nyonya Cooking Class",
    category: "Food",
    date: "2027-03-06T14:00:00+08:00",
    price: 150,
    venue: "The Warehouse Loft",
    description: "Learn three classic Nyonya dishes and eat them after.",
  },
  {
    title: "Beach Volleyball Open",
    category: "Sports",
    date: "2027-03-20T08:00:00+08:00",
    price: 30,
    venue: "Seaside Amphitheatre",
    description: "Teams of two. Register as a pair.",
  },
  {
    title: "Street Art Walk & Talk",
    category: "Arts",
    date: "2027-04-03T16:00:00+08:00",
    price: 20,
    venue: "Harbourfront Hall",
    description: "Talk by the muralists, then a guided walk.",
  },
  {
    title: "Mainland Music Festival",
    category: "Music",
    date: "2027-04-24T15:00:00+08:00",
    price: 180,
    venue: "Mainland Expo Centre",
    description: "Twelve hours, three stages, one ticket.",
  },
];

const User = require("./models/User");

const users = [
  {
    name: "Admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Aisha Rahman",
    email: "aisha@example.com",
    password: "password123",
    role: "user",
  },
  {
    name: "Ben Tan",
    email: "ben@example.com",
    password: "password123",
    role: "user",
  },
];

const Booking = require("./models/Booking");

// emails and titles here, swapped for the real _ids below
const bookings = [
  { user: "aisha@example.com", event: "Year-End Indie Night", tickets: 2 },
  { user: "aisha@example.com", event: "JavaScript Penang Meetup", tickets: 1 },
  { user: "aisha@example.com", event: "Chinese New Year Gala", tickets: 4 },
  { user: "aisha@example.com", event: "Nyonya Cooking Class", tickets: 2 },
  { user: "ben@example.com", event: "Hawker Food Fair", tickets: 3 },
  { user: "ben@example.com", event: "JavaScript Penang Meetup", tickets: 1 },
  { user: "ben@example.com", event: "Hill Run 10K", tickets: 1 },
  { user: "ben@example.com", event: "Mainland Music Festival", tickets: 2 },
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

    // Day 2 - Events
    await Event.deleteMany({});
    events.forEach((event) => {
      const venue = newVenues.find((v) => v.name === event.venue);
      event.venue = venue._id;
    });
    const newEvents = await Event.insertMany(events);
    console.log(`Seeded ${newEvents.length} events`);

    // Day 3 - Users (create() runs the pre("save") hook, so passwords get hashed)
    await User.deleteMany({});
    const newUsers = await User.create(users);
    console.log(`Seeded ${newUsers.length} users`);

    // Day 4 - Bookings
    await Booking.deleteMany({});
    bookings.forEach((booking) => {
      booking.user = newUsers.find((u) => u.email === booking.user)._id;
      booking.event = newEvents.find((e) => e.title === booking.event)._id;
    });
    const newBookings = await Booking.insertMany(bookings);
    console.log(`Seeded ${newBookings.length} bookings`);

    // PASTE 2: new steps go above this line
    process.exit(0);
  })
  .catch((err) => {
    console.error("Error seeding database:", err);
    process.exit(1);
  });
