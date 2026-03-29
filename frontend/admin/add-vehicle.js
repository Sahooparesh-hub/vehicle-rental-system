const form = document.getElementById("vehicleForm");

// 🔹 Message UI
function showMessage(text, type = "success") {
  let box = document.getElementById("messageBox");

  if (!box) {
    box = document.createElement("div");
    box.id = "messageBox";
    form.prepend(box);
  }

  box.textContent = text;
  box.className = `message-box message-${type}`;
  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const submitBtn = form.querySelector("button");
  submitBtn.disabled = true;
  submitBtn.textContent = "Adding...";

  const imageFile = document.getElementById("image").files[0];

  // 🔥 Basic validation
  if (!imageFile) {
    showMessage("Please select an image", "error");
    submitBtn.disabled = false;
    submitBtn.textContent = "Add Vehicle";
    return;
  }

  const formData = new FormData();

  formData.append("brand", document.getElementById("brand").value);
  formData.append("name", document.getElementById("name").value);
  formData.append("type", document.getElementById("type").value);
  formData.append("fuelType", document.getElementById("fuelType").value);
  formData.append("passengers", document.getElementById("passengers").value);
  formData.append("pricePerDay", document.getElementById("pricePerDay").value);
  formData.append("image", imageFile);

  try {

    const token = localStorage.getItem("adminToken"); // 🔥 if using auth

    const res = await fetch("http://localhost:5000/api/vehicles", {
      method: "POST",
      headers: {
        ...(token && { "Authorization": "Bearer " + token })
      },
      body: formData
    });

    if (res.ok) {

  showMessage("Vehicle added successfully", "success");

  // 🔥 Disable form completely (prevents double submit)
  form.querySelectorAll("input, select, button").forEach(el => {
    el.disabled = true;
  });

  // 🔥 Smooth redirect after message
  setTimeout(() => {
    window.location.replace("manage-vehicles.html");
    form.reset();
  }, 2000);

} else {

      const data = await res.json().catch(() => null);

      showMessage(
        data?.message || "Server error while adding vehicle",
        "error"
      );

    }

  } catch (err) {

    console.error(err);
    showMessage("Connection error", "error");

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Add Vehicle";
  }

});