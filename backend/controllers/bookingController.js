const Booking = require("../models/Booking");
const Vehicle = require("../models/Vehicle");

/* Create Booking */

exports.createBooking = async (req,res)=>{
try{

const {vehicle,pickupDate,returnDate,location} = req.body;

const user = req.user.id;

    const vehicleData = await Vehicle.findById(vehicle);

    if (!vehicleData) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    if (vehicleData.status !== "available") {
      return res.status(400).json({ message: "Vehicle not available" });
    }

    /* 3️⃣ Prevent double booking */

    const existingBooking = await Booking.findOne({
      vehicle: vehicle,
      status: { $in: ["pending", "approved"] },
      $or: [
        {
          pickupDate: { $lte: returnDate },
          returnDate: { $gte: pickupDate }
        }
      ]
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Vehicle already booked for these dates"
      });
    }

    /* 4️⃣ Calculate rental price */

    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    const diffTime = end - start;

    const days = diffTime / (1000 * 60 * 60 * 24);

    const totalPrice = days * vehicleData.pricePerDay;

    /* 5️⃣ Create booking */

    const booking = new Booking({

user:user,
vehicle:vehicle,
pickupDate,
returnDate,
location,
totalPrice,
status:"pending"

});

    const savedBooking = await booking.save();

    /* 6️⃣ Change vehicle status */

    vehicleData.status = "reserved";
    await vehicleData.save();

    res.status(201).json(savedBooking);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};


/* Get All Bookings */

exports.getBookings = async (req, res) => {

  try {

    const bookings = await Booking.find()
      .populate("user")
      .populate("vehicle");

    res.json(bookings);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

/* Get Booking By ID */

exports.getBookingById = async (req, res) => {

  try {

    const booking = await Booking.findById(req.params.id)
      .populate("user", "name email")
      .populate("vehicle", "name");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

/* Update Booking Status */


exports.updateBooking = async (req, res) => {
  try {

    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = status;
    await booking.save();

    const vehicle = await Vehicle.findById(booking.vehicle);

    // 🔥 Smart vehicle handling
    if (status === "rejected" || status === "returned" || status === "cancelled") {
  vehicle.status = "available";
}

    if (status === "active") {
      vehicle.status = "reserved";
    }

    await vehicle.save();

    res.json(booking);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* Delete Booking */


exports.deleteBooking = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // 🔥 Restore vehicle availability BEFORE deleting
    const vehicle = await Vehicle.findById(booking.vehicle);

    if (vehicle) {
      vehicle.status = "available";
      await vehicle.save();
    }

    // 🔥 Delete booking
    await Booking.findByIdAndDelete(req.params.id);

    res.json({ message: "Booking deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* Booking History */

exports.getUserBookings = async (req, res) => {

  try {

    const bookings = await Booking.find({ user: req.user.id })
      .populate("vehicle");

    res.json(bookings);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};