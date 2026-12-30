const express = require(`express`);
const router = express.Router();
const bookingController = require(`../controllers/booking_controller`);
const auth = require(`../middlewares/auth`);

router.get(`/`, auth, bookingController.allBookings);
router.get(`/:id`, auth, bookingController.getBookingById);
router.post(`/`, auth, bookingController.createBooking);
router.put(`/:id`, auth, bookingController.updateBooking);
router.delete(`/:id`, auth, bookingController.deleteBooking);

module.exports = router;
