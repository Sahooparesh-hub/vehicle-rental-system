const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  
  name: {
    type: String,
    required: true,
    trim: true
  },

  brand: {
    type: String,
    trim: true
  },

  type: {
    type: String,
    required: true,
    trim: true
  },


  fuelType: {
    type: String,
    trim: true
  },

  passengers:{
type:Number
},

  pricePerDay: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["available", "unavailable"],
    default: "available"
  },

  image: {
    type: String,
    default: null
  },

  description: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);