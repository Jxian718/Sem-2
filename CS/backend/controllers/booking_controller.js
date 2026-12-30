const Booking = require("../models/Booking");
const Event = require("../models/Event");

// GET /bookings：user 只看自己的，admin 看全部
const allBookings = async (req, res) => {
  try {
    const requestQuery = {};
    if (req.user.role !== "admin") {
      requestQuery.user = req.user._id;
    }

    const bookings = await Booking.find(requestQuery)
      .populate({ path: "event", populate: { path: "venue" } })
      .populate("user", "name email");

    res.json(bookings);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET /bookings/:id：owner 或 admin
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate({ path: "event", populate: { path: "venue" } })
      .populate("user", "name email");

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    if (req.user.role !== "admin" && !booking.user.equals(req.user._id)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    res.json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// POST /bookings：登录的人都可以订
const createBooking = async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const newBooking = new Booking({
      event: req.body.event,
      user: req.user._id,
      tickets: req.body.tickets,
    });
    await newBooking.save();

    res.status(201).json(newBooking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT /bookings/:id：只有 owner，只能改 tickets
const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    if (!booking.user.equals(req.user._id)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    booking.tickets = req.body.tickets;
    await booking.save(); // save 会检查 min 1、max 10

    res.json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE /bookings/:id：owner 或 admin
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    if (req.user.role !== "admin" && !booking.user.equals(req.user._id)) {
      return res.status(403).json({ error: "This is not your booking" });
    }

    await booking.deleteOne();

    res.json({ message: "Booking deleted", booking });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { allBookings, getBookingById, createBooking, updateBooking, deleteBooking };
