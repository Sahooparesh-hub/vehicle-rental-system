const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");
const Booking = require("../models/Booking");
const User = require("../models/User");

// 🔥 GET feedback by vehicle
router.get("/vehicle/:vehicleId", async (req, res) => {
  try {

    const { vehicleId } = req.params;

    // find bookings of this vehicle
    const bookings = await Booking.find({ vehicle: vehicleId });

    const bookingIds = bookings.map(b => b._id);

    // get feedbacks
    const feedbacks = await Feedback.find({
      bookingId: { $in: bookingIds }
    }).populate("user", "name"); // 🔥 get user name

    res.json(feedbacks);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching feedback" });
  }
});

module.exports = router;