const table = document.getElementById("bookingTable");

async function loadBookings() {
  try {
    const res = await fetch("http://localhost:5000/api/bookings");
    const bookings = await res.json();

    table.innerHTML = "";

    bookings.forEach(b => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${b.user?.name || "Unknown"}</td>
        <td>${b.vehicle?.name || "Unknown Vehicle"}</td>
        <td>${b.status}</td>
      `;

      row.style.cursor = "pointer";
      row.onclick = () => {
        window.location.href = `booking-request-details.html?id=${b._id}`;
      };

      table.appendChild(row);
    });

  } catch (error) {
    console.error("Error loading bookings:", error);
  }
}

// Reload table on page load
loadBookings();