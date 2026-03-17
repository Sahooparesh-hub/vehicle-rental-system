const Vehicle = require("../models/Vehicle");

/* ADD VEHICLE */

exports.addVehicle = async (req, res) => {

  try {

    const {
      name,
      brand,
      type,
      pricePerDay,
      fuelType,
      status,
      description
    } = req.body;

    if (!name || !type || !pricePerDay) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // ✅ FIX: store full path
    const image = req.file ? `uploads/${req.file.filename}` : null;

    const vehicle = new Vehicle({
      name,
      brand,
      type,
      pricePerDay,
      fuelType,
      status,
      description,
      image
    });

    const savedVehicle = await vehicle.save();

    res.status(201).json(savedVehicle);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error while adding vehicle" });

  }
};



/* GET ALL VEHICLES */

exports.getVehicles = async (req, res) => {

  try {

    const vehicles = await Vehicle.find().sort({ createdAt: -1 });

    res.json(vehicles);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error while fetching vehicles" });

  }
};



/* GET SINGLE VEHICLE */

exports.getVehicleById = async (req, res) => {

  try {

    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json(vehicle);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error while fetching vehicle" });

  }
};



/* UPDATE VEHICLE */

/* UPDATE VEHICLE */

exports.updateVehicle = async (req, res) => {

  try {

    const updateData = { ...req.body };

    // ✅ FIX: update image path correctly
    if (req.file) {
      updateData.image = `uploads/${req.file.filename}`;
    }

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json(vehicle);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error while updating vehicle" });

  }
};



/* DELETE VEHICLE */

exports.deleteVehicle = async (req, res) => {

  try {

    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json({ message: "Vehicle deleted successfully" });

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server error while deleting vehicle" });

  }
};