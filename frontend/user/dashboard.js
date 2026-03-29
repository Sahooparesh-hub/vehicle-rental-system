// Example dynamic data

const username = localStorage.getItem("username") || "User";

document.getElementById("username").innerText =
  `Welcome back, ${username.split(" ")[0]}`;
let loyaltyPoints = parseInt(localStorage.getItem("loyaltyPoints")) || 0;

// Track processed bookings
let processedBookings = JSON.parse(localStorage.getItem("processedBookings")) || [];

// 🔥 Dynamic Date
const today = new Date();

const options = {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
};

document.querySelector(".welcome-text p").innerText =
  today.toLocaleDateString("en-IN", options);

document.getElementById("totalBookings").innerText = 12;
document.getElementById("activeRentals").innerText = 1;

const token = localStorage.getItem("userToken");

const activeCard = document.querySelector(".active-rental-card");
const totalBookingsEl = document.getElementById("totalBookings");
const activeRentalsEl = document.getElementById("activeRentals");

// 🔹 Load dashboard data
async function loadDashboard() {
  try {

    const res = await fetch("http://localhost:5000/api/my-bookings", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const bookings = await res.json();

totalBookingsEl.textContent = bookings.length;

const activeBookings = bookings.filter(b => 
  b.status === "approved" || b.status === "active"
);

activeRentalsEl.textContent = activeBookings.length;

renderActiveCard(activeBookings);

// 🔥 ADD THIS
updateLoyaltyPoints(bookings);

loadActivity(bookings);

  } catch (error) {
    console.error("Dashboard error:", error);
  }
}

// 🔹 Render Active Card
function renderActiveCard(bookings) {

  if (bookings.length === 0) {
    activeCard.innerHTML = `<p>No Active Rentals</p>`;
    return;
  }

  activeCard.innerHTML = bookings.map(b => {

    let imagePath = "../images/default-car.jpg";

    if (b.vehicle?.image) {

      // ✅ FIX: handle both cases
      if (b.vehicle.image.startsWith("uploads/")) {
        imagePath = `http://localhost:5000/${b.vehicle.image}`;
      } else {
        imagePath = `http://localhost:5000/uploads/${b.vehicle.image}`;
      }
    }

    return `
      <div class="rental-card">

        <img 
          src="${imagePath}" 
          alt="${b.vehicle?.name}" 
          class="vehicle-img"
          onerror="this.src='../images/default-car.jpg'"
        />

        <h3>${b.vehicle?.name}</h3>

        <p><b>Brand:</b> ${b.vehicle?.brand || ""}</p>
        <p><b>Type:</b> ${b.vehicle?.type || ""}</p>
        <p><b>Fuel:</b> ${b.vehicle?.fuelType || ""}</p>
        <p><b>Passengers:</b> ${b.vehicle?.passengers || ""}</p>
        <p><b>Price:</b> ₹${b.vehicle?.pricePerDay}</p>

        <p><b>Status:</b> 
          <span class="status ${b.status}">${b.status}</span>
        </p>

        ${
          b.status === "active"
            ? `
            <p><b>Pickup:</b> ${new Date(b.pickupDate).toLocaleDateString()}</p>
            <p><b>Return:</b> ${new Date(b.returnDate).toLocaleDateString()}</p>
            `
            : `<p>Ready to start journey</p>`
        }

        <a href="booking-details.html?id=${b._id}" class="action-btn green">
          View Details
        </a>

      </div>
    `;
  }).join("");
}

function loadActivity(bookings) {

  const box = document.getElementById("activityBox");

  if (!box) return;

  if (bookings.length === 0) {
    box.innerHTML = "<p>No activity found</p>";
    return;
  }

  let logs = [];

  bookings.forEach(b => {

    if (b.status === "pending") {
      logs.push(`Requested booking for ${b.vehicle?.name}`);
    }

    if (b.status === "approved") {
      logs.push(`Booking approved for ${b.vehicle?.name}`);
    }

    if (b.status === "active") {
      logs.push(`Started trip with ${b.vehicle?.name}`);
    }

    if (b.status === "returned") {
      logs.push(`Completed trip with ${b.vehicle?.name}`);
    }

    if (b.status === "cancelled") {
      logs.push(`Cancelled booking for ${b.vehicle?.name}`);
    }

  });

  box.innerHTML = logs.slice(-5).reverse().map(log => `
    <div class="activity-item">${log}</div>
  `).join("");
}

function updateLoyaltyPoints(bookings) {

  bookings.forEach(b => {

    // ❌ Skip if already processed
    if (processedBookings.includes(b._id)) return;

    if (b.status === "returned") {
      loyaltyPoints += 10;
      processedBookings.push(b._id);
    }

    if (b.status === "cancelled") {
      loyaltyPoints -= 4;
      processedBookings.push(b._id);
    }

  });

  // Save updates
  localStorage.setItem("loyaltyPoints", loyaltyPoints);
  localStorage.setItem("processedBookings", JSON.stringify(processedBookings));

  // Update UI
  document.getElementById("loyaltyPoints").innerText = loyaltyPoints;
}

function updatePointsStyle() {

  const card = document.querySelector(".stat-card.pink");

  if (loyaltyPoints >= 100) {
    card.style.background = "#2d6a4f"; // green
  }

  else if (loyaltyPoints < 0) {
    card.style.background = "#ff4d6d"; // red
  }

  else {
    card.style.background = "#ff7aa2"; // default pink
  }
}

updatePointsStyle();

loadDashboard();