function getImageUrl(image) {
  if (!image) return "../images/car-placeholder.png";
  if (image.startsWith("uploads/")) {
    return `http://localhost:5000/${image}`;
  }
  return `http://localhost:5000/uploads/${image}`;
}

// 🔥 LOAD VEHICLES
async function loadVehicles() {

  try {

    const res = await fetch("http://localhost:5000/api/vehicles");
    const vehicles = await res.json();

    let html = "";

    vehicles.forEach(v => {

      const image = getImageUrl(v.image);
      const isAvailable = v.status === "available";

      html += `
        <div class="vehicle-card ${!isAvailable ? 'disabled' : ''}">

          <img src="${image}" alt="${v.name}"
               onerror="this.src='../images/car-placeholder.png'">

          <h3>${v.name}</h3>
          <p>Brand: ${v.brand}</p>
          <p>₹${v.pricePerDay}/day</p>

          <!-- 🔥 STATUS -->
          <p style="color:${isAvailable ? 'green' : 'red'}; font-weight:bold;">
            ${isAvailable ? 'Available' : 'Unavailable'}
          </p>

          <!-- 🔥 BUTTON -->
          <button 
            ${!isAvailable ? 'disabled' : ''}
            onclick="viewVehicle('${v._id}')">
            ${isAvailable ? 'View Details' : 'Unavailable'}
          </button>

        </div>
      `;
    });

    document.getElementById("vehicleList").innerHTML = html;

  } catch (err) {
    console.error("Load vehicles error:", err);
  }
}

function viewVehicle(id) {
  window.location.href = `vehicle-details.html?id=${id}`;
}

// 🔹 DATE DISPLAY
function displaySystemDate() {
  const now = new Date();

  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();

  const formattedDate = `${day}-${month}-${year}`;

  const dateElement = document.getElementById("liveClock");
  if (dateElement) {
    dateElement.innerText = formattedDate;
  }
}

document.addEventListener("DOMContentLoaded", displaySystemDate);

loadVehicles();