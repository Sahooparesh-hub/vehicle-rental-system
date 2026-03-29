const express = require("express");
const router = express.Router();

const Feedback = require("../models/Feedback");
const Booking = require("../models/Booking");

// 🔥 POST - Submit feedback
router.post("/", async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    // Basic validation
    if (!bookingId || !rating) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check booking exists
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Optional: prevent duplicate feedback
    const existing = await Feedback.findOne({ bookingId });
    if (existing) {
      return res.status(400).json({ message: "Feedback already submitted" });
    }

    // Create feedback
    const feedback = new Feedback({
      bookingId,
      user: booking.user, // 🔥 automatically attach user
      rating,
      comment
    });

    await feedback.save();

    res.status(201).json({
      message: "Feedback submitted successfully",
      feedback
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// 🔥 GET feedback by vehicle
router.get("/vehicle/:vehicleId", async (req, res) => {
  try {
    const { vehicleId } = req.params;

    const bookings = await Booking.find({ vehicle: vehicleId });
    const bookingIds = bookings.map(b => b._id);

    const feedbacks = await Feedback.find({
      bookingId: { $in: bookingIds }
    }).populate("user", "name");

    res.json(feedbacks);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching feedback" });
  }
});

module.exports = router;