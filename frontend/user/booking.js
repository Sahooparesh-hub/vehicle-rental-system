const params = new URLSearchParams(window.location.search);
const vehicleId = params.get("id");

const token = localStorage.getItem("userToken");

if (!token) {
  alert("Please login first");
  window.location.href = "login.html";
}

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

      alert("Booking request sent successfully");

      window.location.href = "dashboard.html";

    } else {

      alert(data.message || "Booking failed");

    }

  } catch (error) {

    console.error("Booking error:", error);
    alert("Server connection error");

  }

});