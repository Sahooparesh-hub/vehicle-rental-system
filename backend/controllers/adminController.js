const Vehicle = require("../models/Vehicle");
const User = require("../models/User");
const Booking = require("../models/Booking");

exports.getDashboardStats = async (req, res) => {

  try {

    const totalVehicles = await Vehicle.countDocuments();

    const totalUsers = await User.countDocuments();

    const totalBookings = await Booking.countDocuments();

    const pendingBookings = await Booking.countDocuments({
      status: "pending"
    });

    res.json({
      totalVehicles,
      totalUsers,
      totalBookings,
      pendingBookings
    });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};