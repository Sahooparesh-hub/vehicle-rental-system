const params = new URLSearchParams(window.location.search);
const vehicleId = params.get("id");

const form = document.getElementById("vehicleForm");

// 🔹 Message UI
function showMessage(text, type = "success") {
  let box = document.getElementById("messageBox");

  box.textContent = text;
  box.className = `message-box message-${type}`;
  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

// 🔥 LOAD EXISTING DATA
async function loadVehicle() {

  const res = await fetch(`http://localhost:5000/api/vehicles/${vehicleId}`);
  const v = await res.json();

  document.getElementById("brand").value = v.brand;
  document.getElementById("name").value = v.name;
  document.getElementById("type").value = v.type;
  document.getElementById("fuelType").value = v.fuelType;
  document.getElementById("passengers").value = v.passengers;
  document.getElementById("pricePerDay").value = v.pricePerDay;

  // 🔥 SET STATUS
  document.getElementById("status").value = v.status || "available";
}

// 🔥 UPDATE VEHICLE
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const submitBtn = form.querySelector("button");
  submitBtn.disabled = true;
  submitBtn.textContent = "Updating...";

  const imageFile = document.getElementById("image").files[0];

  const formData = new FormData();

  formData.append("brand", document.getElementById("brand").value);
  formData.append("name", document.getElementById("name").value);
  formData.append("type", document.getElementById("type").value);
  formData.append("fuelType", document.getElementById("fuelType").value);
  formData.append("passengers", document.getElementById("passengers").value);
  formData.append("pricePerDay", document.getElementById("pricePerDay").value);

  // 🔥 ADD STATUS
  formData.append("status", document.getElementById("status").value);

  if (imageFile) {
    formData.append("image", imageFile);
  }

  try {

    const token = localStorage.getItem("adminToken");

    const res = await fetch(`http://localhost:5000/api/vehicles/${vehicleId}`, {
      method: "PUT",
      headers: {
        ...(token && { "Authorization": "Bearer " + token })
      },
      body: formData
    });

    if (res.ok) {

      showMessage("Vehicle updated successfully", "success");

      setTimeout(() => {
        window.location.href = `vehicle-details.html?id=${vehicleId}`;
      }, 1500);

    } else {
      const data = await res.json().catch(()=>null);
      showMessage(data?.message || "Update failed", "error");
    }

  } catch (err) {
    console.error(err);
    showMessage("Connection error", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Update Vehicle";
  }
});

loadVehicle();