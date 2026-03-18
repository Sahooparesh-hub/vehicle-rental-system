const API = "http://localhost:5000/api/vehicles";

function getImageUrl(image) {
  if (!image) return "../images/car-placeholder.png";
  if (image.startsWith("uploads/")) {
    return `http://localhost:5000/${image}`;
  }
  return `http://localhost:5000/uploads/${image}`;
}

// 🔹 Message UI
function showMessage(text, type = "success") {
  const box = document.getElementById("messageBox");

  box.textContent = text;
  box.className = `message-box message-${type}`;
  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

function openAddVehicle(){
  window.location.href="add-vehicle.html";
}

// 🔥 DELETE FUNCTION
async function deleteVehicle(id, event) {

  event.stopPropagation(); // prevent card click

  try {

    const token = localStorage.getItem("adminToken");

    const res = await fetch(`${API}/${id}`, {
      method: "DELETE",
      headers: {
        ...(token && { "Authorization": "Bearer " + token })
      }
    });

    if (res.ok) {

      showMessage("Vehicle deleted successfully", "success");

      // 🔄 remove card instantly (better UX)
      event.target.closest(".vehicle-card").remove();

    } else {

      const data = await res.json().catch(()=>null);
      showMessage(data?.message || "Delete failed", "error");

    }

  } catch (err) {

    console.error(err);
    showMessage("Connection error", "error");

  }
}

async function loadVehicles(){

  const res = await fetch(API);
  const vehicles = await res.json();

  const grid = document.getElementById("vehicleGrid");
  grid.innerHTML="";

  vehicles.forEach(v=>{

    const image = getImageUrl(v.image);

    grid.innerHTML += `
      <div class="vehicle-card" onclick="openDetails('${v._id}')">

        <img src="${image}" alt="${v.name}"
             onerror="this.src='../images/car-placeholder.png'"/>

        <h3>${v.brand}</h3>
        <p>${v.name}</p>
        <p>₹${v.pricePerDay}/day</p>

        <!-- 🔥 DELETE BUTTON -->
        <button class="delete-btn"
          onclick="deleteVehicle('${v._id}', event)">
          Delete
        </button>

      </div>
    `;
  });
}

function openDetails(id){
  window.location.href=`vehicle-details.html?id=${id}`;
}

loadVehicles();