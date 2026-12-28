const mongoose = require(`mongoose`);

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    required: true,
    enum: ["Music", "Tech", "Sports", "Arts", "Food", "Workshop"],
  },
  date: {
    type: Date,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  venue: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Venue",
  },
});

module.exports = mongoose.model(`Event`, eventSchema);
