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


/* Serve uploaded images */

app.use("/uploads", express.static("uploads"));


/* Connect Database */

connectDB();


/* Routes */

app.use("/api", vehicleRoutes);
app.use("/api", userRoutes);
app.use("/api", bookingRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/users", userRoutes);


/* Test route */

app.get("/", (req, res) => {
  res.send("Vehicle Rental API Running");
});


/* Start Server */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});