const Venue = require("../models/Venue");

exports.allVenues = async (req, res) => {
  try {
    const venues = await Venue.find();
    res.json(venues);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }
    res.json(venue);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.createVenue = async (req, res) => {
  try {
    const venue = new Venue(req.body);
    await venue.save();

    res.status(201).json(venue);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }
    res.json(venue);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndDelete(req.params.id);

    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }
    res.json({ message: "Venue deleted successfully", venue });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
