const token = localStorage.getItem("userToken");
const username = localStorage.getItem("username");

document.getElementById("username").innerText =
  username || "User";

const container = document.getElementById("bookingContainer");

// 🔹 Format Date
function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

// 🔹 Load Bookings
async function loadMyBookings() {
  try {

    const res = await fetch("http://localhost:5000/api/my-bookings", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    if (!res.ok) {
      throw new Error("Failed to fetch bookings");
    }

    const bookings = await res.json();

    if (!bookings.length) {
      container.innerHTML = `
        <div class="empty">
          <h3>No Bookings Found</h3>
          <p>Start renting a vehicle 🚗</p>
        </div>
      `;
      return;
    }

    renderBookings(bookings);

  } catch (err) {
    console.error("Booking error:", err);
    container.innerHTML = "<p class='empty'>Error loading bookings</p>";
  }
}

// 🔹 Render Cards
function renderBookings(bookings) {

  container.innerHTML = bookings.map(b => {

    let image = "../images/default-car.jpg";

    if (b.vehicle?.image) {
      if (b.vehicle.image.startsWith("uploads/")) {
        image = `http://localhost:5000/${b.vehicle.image}`;
      } else {
        image = `http://localhost:5000/uploads/${b.vehicle.image}`;
      }
    }

    return `
      <div class="booking-card"
           onclick="openBooking('${b._id}')"
           style="cursor:pointer;">

        <img 
          src="${image}" 
          alt="${b.vehicle?.name}"
          onerror="this.src='../images/default-car.jpg'"
        />

        <div class="card-content">

          <h3>${b.vehicle?.name || "Vehicle"}</h3>

          <p><b>Requested:</b> ${formatDate(b.createdAt)}</p>

          <p><b>Pickup:</b> ${formatDate(b.pickupDate)}</p>

          <p><b>Return:</b> ${formatDate(b.returnDate)}</p>

          <p><b>Status:</b> 
            <span class="status ${b.status}">
              ${b.status.toUpperCase()}
            </span>
          </p>

        </div>

      </div>
    `;
  }).join("");
}

function openBooking(id) {
  window.location.href = `booking-details.html?id=${id}`;
}

// 🔹 INIT
loadMyBookings();