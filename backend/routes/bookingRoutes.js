const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createBooking,
  getBookings,
  updateBooking,
  getUserBookings,
  getBookingById,
  deleteBooking
} = require("../controllers/bookingController");


/* Create booking */

router.post("/bookings", auth, createBooking);

/* Get all bookings */

router.get("/bookings", getBookings);

/* Get booking by ID */

router.get("/bookings/:id", getBookingById);

/* Delete booking */
router.delete("/bookings/:id", deleteBooking);

/* Update booking status */

router.put("/bookings/:id", updateBooking);

/* Get logged-in user bookings */

router.get("/my-bookings", auth, getUserBookings);

module.exports = router;