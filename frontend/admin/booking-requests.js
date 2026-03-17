const table = document.getElementById("bookingTable");

function showMessage(text, type = "success") {
  const box = document.getElementById("messageBox");

  box.textContent = text;
  box.className = `message-box message-${type}`;
  box.style.display = "block";

  // Auto hide after 3 sec
  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

// 🔹 Format status for UI
function formatStatus(status) {
  if (status === "active") return "Activated";
  if (status === "returned") return "Returned";
  return status;
}

// 🔹 Load bookings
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
        <td>${formatStatus(b.status)}</td>
        <td>
          <button class="delete-btn" data-id="${b._id}">Delete</button>
        </td>
      `;

      // 🔹 Row click (except delete button)
      row.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) return;

        window.location.href = `booking-request-details.html?id=${b._id}`;
      });

      table.appendChild(row);
    });

    // 🔹 Attach delete event after rendering
    document.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation(); // prevent row click
        const id = btn.getAttribute("data-id");
        deleteBooking(id);
      });
    });

  } catch (error) {
    console.error("Error loading bookings:", error);
    table.innerHTML = `<tr><td colspan="4">Error loading bookings</td></tr>`;
  }
}

// 🔹 Delete booking
async function deleteBooking(id) {
  try {
    const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
      method: "DELETE"
    });

    if (res.ok) {
      showMessage("Booking deleted successfully", "success");

      // Reload table
      loadBookings();
    } else {
      showMessage("Failed to delete booking", "error");
    }

  } catch (error) {
    console.error("Delete error:", error);
    showMessage("Server error while deleting booking", "error");
  }
}

// 🔹 Initial load
loadBookings();