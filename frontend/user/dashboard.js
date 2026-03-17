// Example dynamic data

document.getElementById("username").innerText =
localStorage.getItem("username") || "User";

document.getElementById("totalBookings").innerText = 12;
document.getElementById("activeRentals").innerText = 1;
document.getElementById("loyaltyPoints").innerText = 450;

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

    // 🔹 Stats
    totalBookingsEl.textContent = bookings.length;

    const activeBookings = bookings.filter(b => 
      b.status === "approved" || b.status === "active"
    );

    activeRentalsEl.textContent = activeBookings.length;

    // 🔹 Render active rental card
    renderActiveCard(activeBookings);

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

loadDashboard();