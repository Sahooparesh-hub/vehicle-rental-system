const bookingContainer = document.getElementById("bookingHistory");
const userToken = localStorage.getItem("userToken");

if (!userToken) {
  alert("Please login first");
  window.location.href = "login.html";
}

// 🔹 Format date
function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

async function loadBookingHistory() {
  try {

    const res = await fetch("http://localhost:5000/api/my-bookings", {
      headers: { "Authorization": "Bearer " + userToken }
    });

    if (!res.ok) throw new Error("Failed to fetch booking history");

    const bookings = await res.json();

    bookingContainer.innerHTML = "";

    if (bookings.length === 0) {
      bookingContainer.innerHTML = `
        <div class="empty">
          <h3>No Booking History</h3>
          <p>Start renting vehicles 🚗</p>
        </div>
      `;
      return;
    }

    bookings.forEach(booking => {

      let image = "../images/default-car.jpg";

      if (booking.vehicle?.image) {
        if (booking.vehicle.image.startsWith("uploads/")) {
          image = `http://localhost:5000/${booking.vehicle.image}`;
        } else {
          image = `http://localhost:5000/uploads/${booking.vehicle.image}`;
        }
      }

      const card = document.createElement("div");
      card.classList.add("booking-card");

      card.innerHTML = `
        <img 
          src="${image}" 
          alt="${booking.vehicle?.name}"
          onerror="this.src='../images/default-car.jpg'"
        />

        <div class="card-content">

          <h3>${booking.vehicle?.name || "Vehicle"}</h3>

          <p><b>Requested:</b> ${formatDate(booking.createdAt)}</p>

          <p><b>Pickup:</b> ${formatDate(booking.pickupDate)}</p>

          <p><b>Return:</b> ${formatDate(booking.returnDate)}</p>

          <p><b>Status:</b>
            <span class="status ${booking.status}">
              ${booking.status.toUpperCase()}
            </span>
          </p>

        </div>
      `;

      // ❌ REMOVED CLICK FUNCTION

      bookingContainer.appendChild(card);
    });

  } catch (err) {
    console.error("Error loading booking history:", err);
    bookingContainer.innerHTML = "<p>Error loading booking history.</p>";
  }
}


// ==============================
// 🔹 SYSTEM DATE DISPLAY
// ==============================
function displaySystemDate() {

  const now = new Date();

  const options = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  };

  const formattedDate = now.toLocaleDateString("en-IN", options);

  const dateElement = document.getElementById("liveClock");

  if (dateElement) {
    dateElement.innerText = formattedDate;
  }
}

// INIT
document.addEventListener("DOMContentLoaded", displaySystemDate);

loadBookingHistory();

// Optional refresh
setInterval(loadBookingHistory, 10000);