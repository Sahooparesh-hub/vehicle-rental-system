const params = new URLSearchParams(window.location.search);
const bookingId = params.get("id");

const token = localStorage.getItem("userToken");

const detailsBox = document.getElementById("detailsBox");
const actionButtons = document.getElementById("actionButtons");

// 🔹 LOAD BOOKING DETAILS
async function loadBookingDetails() {
  try {

    const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const booking = await res.json();

    detailsBox.innerHTML = `
      <h3>${booking.vehicle?.name}</h3>
      <p><b>Pickup:</b> ${new Date(booking.pickupDate).toLocaleDateString()}</p>
      <p><b>Return:</b> ${new Date(booking.returnDate).toLocaleDateString()}</p>
      <p><b>Status:</b> ${booking.status}</p>
      <p><b>Location:</b> ${booking.location}</p>
    `;

    // 🔥 CORRECT BUTTON FLOW

    if (booking.status === "pending") {

      // ❌ Before approval → ONLY cancel
      actionButtons.innerHTML = `
        <button class="cancel-btn" onclick="cancelBooking()">Cancel Booking</button>
      `;

    } else if (booking.status === "approved") {

      // ✅ After admin approval
      actionButtons.innerHTML = `
        <button class="start-btn" onclick="startJourney()">Start Journey</button>
        <button class="cancel-btn" onclick="cancelBooking()">Cancel Booking</button>
      `;

    } else if (booking.status === "active") {

      // ✅ After journey started
      actionButtons.innerHTML = `
        <button class="end-btn" onclick="endJourney()">End Journey</button>
      `;

    } else {

      // ❌ returned / cancelled
      actionButtons.innerHTML = "";
    }

  } catch (error) {
    console.error("Error loading booking:", error);
  }
}


// 🔥 CANCEL BOOKING
async function cancelBooking() {

  if (!confirm("Are you sure you want to cancel this booking?")) return;

  try {

    const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ status: "cancelled" })
    });

    if (res.ok) {

      detailsBox.innerHTML = `
        <h3 style="color:red;">Booking Cancelled</h3>
        <p>Your booking has been cancelled successfully</p>
      `;

      actionButtons.innerHTML = "";

      setTimeout(() => {
        window.location.href = "booking.html";
      }, 1500);
    }

  } catch (error) {
    console.error("Cancel error:", error);
  }
}


// 🔥 START JOURNEY
async function startJourney() {

  if (!confirm("Start your journey?")) return;

  try {

    const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ status: "active" })
    });

    if (res.ok) {

      detailsBox.innerHTML = `
        <h3 style="color:green;">Journey Started</h3>
        <p>Drive safely 🚗</p>
      `;

      actionButtons.innerHTML = "";

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1500);
    }

  } catch (error) {
    console.error("Start journey error:", error);
  }
}


// 🔥 END JOURNEY
async function endJourney() {

  if (!confirm("End your journey?")) return;

  try {

    const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ status: "returned" })
    });

    if (res.ok) {

      detailsBox.innerHTML = `
        <h3 style="color:blue;">Journey Completed</h3>
        <p>Thank you for using DriveWave</p>
      `;

      actionButtons.innerHTML = "";

      // 🔥 Redirect to feedback page
      setTimeout(() => {
        window.location.href = `feedback.html?id=${bookingId}`;
      }, 1500);
    }

  } catch (error) {
    console.error("End journey error:", error);
  }
}


// 🔹 INITIAL LOAD
loadBookingDetails();