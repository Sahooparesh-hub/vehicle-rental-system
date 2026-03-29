const params = new URLSearchParams(window.location.search);
const id = params.get("id");

function getImageUrl(image) {
  if (!image) return "../images/car-placeholder.png";
  if (image.startsWith("uploads/")) {
    return `http://localhost:5000/${image}`;
  }
  return `http://localhost:5000/uploads/${image}`;
}

async function loadDetails(){

  const res = await fetch(`http://localhost:5000/api/vehicles/${id}`);
  const v = await res.json();

  document.getElementById("vehicleName").innerText = v.name;
  document.getElementById("vehicleImage").src = getImageUrl(v.image);

  document.getElementById("brand").innerText = "Brand: " + v.brand;
  document.getElementById("type").innerText = "Type: " + v.type;
  document.getElementById("fuel").innerText = "Fuel: " + v.fuelType;
  document.getElementById("passengers").innerText =
    "Passengers: " + (v.passengers || "N/A");
  document.getElementById("price").innerText =
    "Price: ₹" + v.pricePerDay + "/day";

  // 🔥 STATUS LOGIC
  const bookBtn = document.getElementById("bookBtn");
  const statusBox = document.getElementById("status");

  if (v.status === "unavailable") {

    statusBox.innerHTML = `<span style="color:red;">Unavailable</span>`;

    bookBtn.disabled = true;
    bookBtn.innerText = "Unavailable";
    bookBtn.style.background = "gray";

  } else {

    statusBox.innerHTML = `<span style="color:green;">Available</span>`;
  }
}

document.getElementById("bookBtn").addEventListener("click", () => {
  window.location.href = `booking.html?id=${id}`;
});

async function loadFeedback() {

  const res = await fetch(`http://localhost:5000/api/feedback/vehicle/${id}`);
  const feedbacks = await res.json();

  const box = document.getElementById("feedbackList");

  if (!feedbacks.length) {
    box.innerHTML = "<p>No feedback yet</p>";
    return;
  }

  box.innerHTML = "";

  feedbacks.forEach(f => {

    const stars = "★".repeat(f.rating) + "☆".repeat(5 - f.rating);

    box.innerHTML += `
      <div class="feedback-card">
        <p><b>${f.user?.name || "User"}</b></p>
        <p class="stars">${stars}</p>
        <p>${f.comment || ""}</p>
      </div>
    `;
  });
}

loadDetails();
loadFeedback();