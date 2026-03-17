const bookingContainer = document.getElementById("bookingHistory");
const userToken = localStorage.getItem("userToken");

if (!userToken) {
  alert("Please login first");
  window.location.href = "login.html";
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
      bookingContainer.innerHTML = "<p>No bookings found.</p>";
      return;
    }

    bookings.forEach(booking => {
      const box = document.createElement("div");
      box.classList.add("booking-box");

      box.innerHTML = `
        <h3>${booking.vehicle?.name || "Vehicle"}</h3>
        <p>Pickup: ${new Date(booking.pickupDate).toLocaleDateString()}</p>
        <p>Return: ${new Date(booking.returnDate).toLocaleDateString()}</p>
        <p>Status: <span class="status ${booking.status}">${booking.status}</span></p>
      `;

      // ✅ CLICK → OPEN DETAILS PAGE
  box.style.cursor = "pointer";

  box.addEventListener("click", () => {
    window.location.href = `booking-details.html?id=${booking._id}`;
  });

      bookingContainer.appendChild(box);
    });

  } catch (err) {
    console.error("Error loading booking history:", err);
    bookingContainer.innerHTML = "<p>Error loading booking history.</p>";
  }
}

// Initial load
loadBookingHistory();

// Optional: auto-refresh every 10s for live status updates
setInterval(loadBookingHistory, 10000);