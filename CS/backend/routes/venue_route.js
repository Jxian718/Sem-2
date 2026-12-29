const express = require("express");
const router = express.Router();
const {
  allVenues,
  getVenueById,
  createVenue,
  updateVenue,
  deleteVenue,
} = require("../controllers/venue_controller");
const auth = require("../middlewares/auth");
const admin = require("../middlewares/admin");

router.get("/", allVenues);
router.get("/:id", getVenueById);
router.post("/", auth, admin, createVenue);
router.put("/:id", auth, admin, updateVenue);
router.delete("/:id", auth, admin, deleteVenue);

module.exports = router;
