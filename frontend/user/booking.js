const params = new URLSearchParams(window.location.search);
const vehicleId = params.get("id");

const token = localStorage.getItem("userToken");

let pricePerDay = 0;

// 🔹 Message UI function
function showMessage(text, type = "success") {
  const box = document.getElementById("messageBox");

  box.textContent = text;
  box.className = `message-box message-${type}`;
  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

// 🔹 Auth check
if (!token) {
  showMessage("Please login first", "error");

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}

// 🔹 Form submit
document.getElementById("bookingForm").addEventListener("submit", async function (e) {

  e.preventDefault();

  const pickupDate = document.getElementById("startDate").value;
  const returnDate = document.getElementById("endDate").value;
  const location = document.getElementById("description").value;

  try {

    const res = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        vehicle: vehicleId,
        pickupDate: pickupDate,
        returnDate: returnDate,
        location: location
      })
    });

    const data = await res.json();

    if (res.ok) {

      showMessage("Booking request sent successfully", "success");

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1500);

    } else {

      showMessage(data.message || "Booking failed", "error");

    }

  } catch (error) {

    console.error("Booking error:", error);
    showMessage("Server connection error", "error");

  }

});

async function loadVehiclePrice() {
  try {
    const res = await fetch(`http://localhost:5000/api/vehicles/${vehicleId}`);
    const vehicle = await res.json();

    pricePerDay = vehicle.pricePerDay || 0;

  } catch (err) {
    console.error("Failed to load vehicle price:", err);
  }
}

function calculateTotal() {

  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  if (!start || !end || !pricePerDay) return;

  const startDate = new Date(start);
  const endDate = new Date(end);

  const diffTime = endDate - startDate;
  const days = diffTime / (1000 * 60 * 60 * 24);

  if (days <= 0) {
    document.getElementById("totalPrice").innerText = "0";
    return;
  }

  const total = days * pricePerDay;

  document.getElementById("totalPrice").innerText = total.toFixed(2);
}

document.getElementById("startDate").addEventListener("change", calculateTotal);
document.getElementById("endDate").addEventListener("change", calculateTotal);

loadVehiclePrice();