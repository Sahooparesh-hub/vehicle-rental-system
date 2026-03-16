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

router.post("/vehicles", upload.single("image"), addVehicle);


/* GET ALL VEHICLES */

router.get("/vehicles", getVehicles);


/* GET SINGLE VEHICLE */

router.get("/vehicles/:id", getVehicleById);


/* UPDATE VEHICLE */

router.put("/vehicles/:id", upload.single("image"), updateVehicle);


/* DELETE VEHICLE */

router.delete("/vehicles/:id", deleteVehicle);


module.exports = router;