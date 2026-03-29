const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  addVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle
} = require("../controllers/vehicleController");

/* ADD VEHICLE */
router.post("/", upload.single("image"), addVehicle);

/* GET ALL VEHICLES */
router.get("/", getVehicles);

/* GET SINGLE VEHICLE */
router.get("/:id", getVehicleById);

/* UPDATE VEHICLE */
// routes/vehicleRoutes.js

router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["available", "unavailable"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(vehicle);

  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
});
/* DELETE VEHICLE */
router.delete("/:id", deleteVehicle);

module.exports = router;