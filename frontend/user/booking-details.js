const params = new URLSearchParams(window.location.search);
const bookingId = params.get("id");

const token = localStorage.getItem("userToken");

const detailsBox = document.getElementById("detailsBox");
const actionButtons = document.getElementById("actionButtons");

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

    // 🔥 CONDITION LOGIC
    if (booking.status === "approved") {

      actionButtons.innerHTML = `
        <button class="start-btn" onclick="startJourney()">Start Journey</button>
        <button class="end-btn" onclick="endJourney()">End Journey</button>
      `;
    } else if (booking.status === "active") {

  actionButtons.innerHTML = `
    <button class="end-btn" onclick="endJourney()">End Journey</button>
  `;

    } else {
      actionButtons.innerHTML = ""; // hide buttons
    }

  } catch (error) {
    console.error("Error:", error);
  }
}


// Optional actions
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

    if (res.ok) {

      detailsBox.innerHTML = `
        <h3 style="color:green;">Journey Started</h3>
        <p>Drive safely 🚗</p>
      `;

      actionButtons.innerHTML = "";

      setTimeout(() => {
        window.location.href = "dashboard.html"; // 🔥 IMPORTANT CHANGE
      }, 1500);
    }

  } catch (error) {
    console.error(error);
  }
}


async function endJourney() {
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

      // 🔥 REDIRECT TO FEEDBACK PAGE
      setTimeout(() => {
        window.location.href = `feedback.html?id=${bookingId}`;
      }, 1500);
    }

  } catch (error) {
    console.error(error);
  }
}

loadBookingDetails();