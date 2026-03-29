const params = new URLSearchParams(window.location.search);
const bookingId = params.get("id");

const token = localStorage.getItem("userToken");

const detailsBox = document.getElementById("detailsBox");
const actionButtons = document.getElementById("actionButtons");

// 🔹 MESSAGE HELPER
function showMessage(message, type = "success") {
  const msgBox = document.createElement("div");
  msgBox.className = `message ${type}`;
  msgBox.innerText = message;

  detailsBox.prepend(msgBox);

  setTimeout(() => {
    msgBox.remove();
  }, 2000);
}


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

    if (booking.status === "pending") {

      actionButtons.innerHTML = `
        <button class="cancel-btn" onclick="cancelBooking()">Cancel Booking</button>
      `;

    } else if (booking.status === "approved") {

      actionButtons.innerHTML = `
        <button class="start-btn" onclick="startJourney()">Start Journey</button>
        <button class="cancel-btn" onclick="cancelBooking()">Cancel Booking</button>
      `;

    } else if (booking.status === "active") {

      actionButtons.innerHTML = `
        <button class="end-btn" onclick="endJourney()">End Journey</button>
      `;

    } else {
      actionButtons.innerHTML = "";
    }

  } catch (error) {
    console.error("Error loading booking:", error);
    showMessage("Failed to load booking", "error");
  }
}


// 🔥 CANCEL BOOKING
async function cancelBooking() {

  showMessage("Cancelling booking...", "info");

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

    } else {
      showMessage("Failed to cancel booking", "error");
    }

  } catch (error) {
    console.error("Cancel error:", error);
    showMessage("Server error while cancelling", "error");
  }
}


// 🔥 START JOURNEY
async function startJourney() {

  try {

    const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ status: "active" })
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      throw new Error(data?.message || "Failed to start journey");
    }

    // ✅ SUCCESS ONLY
    detailsBox.innerHTML = `
      <h3 style="color:green;">Journey Started</h3>
      <p>Drive safely 🚗</p>
    `;

    actionButtons.innerHTML = "";

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1500);

  } catch (error) {

    console.error("Start journey error:", error);

    // ❌ ERROR ONLY
    detailsBox.innerHTML = `
      <h3 style="color:red;">Failed to Start</h3>
      <p>${error.message}</p>
    `;
  }
}


// 🔥 END JOURNEY
async function endJourney() {

  showMessage("Ending journey...", "info");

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

      setTimeout(() => {
        window.location.href = `feedback.html?id=${bookingId}`;
      }, 1500);

    } else {
      showMessage("Failed to end journey", "error");
    }

  } catch (error) {
    console.error("End journey error:", error);
    showMessage("Server error while ending journey", "error");
  }
}


// 🔹 INITIAL LOAD
loadBookingDetails();