const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const vehicleRoutes = require("./routes/vehicleRoutes");
const userRoutes = require("./routes/userRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Static */
app.use("/uploads", express.static("uploads"));

/* DB */
connectDB();

/* 🔥 FIXED ROUTES */
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/users", userRoutes);
app.use("/api", bookingRoutes);
app.use("/api/feedback", feedbackRoutes);

/* Test */
app.get("/", (req, res) => {
  res.send("Vehicle Rental API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});