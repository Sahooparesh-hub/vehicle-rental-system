const API_BOOKINGS = "http://localhost:5000/api/bookings";

async function loadProfile() {
  try {

    const userId = localStorage.getItem("userId");

    if (!userId) {
      window.location.href = "login.html";
      return;
    }

    const res = await fetch(`http://localhost:5000/api/users/${userId}`);
    const user = await res.json();

    document.getElementById("userName").innerText = user.name;
    document.getElementById("userEmail").innerText = user.email;
    document.getElementById("userPhone").innerText = user.phone || "Not Provided";

    // 🔥 Load Activity
    loadActivity(userId);

  } catch (err) {
    console.error("Profile load error:", err);
  }
}


// 🔥 LOAD USER ACTIVITY
async function loadActivity(userId) {

  try {

    const res = await fetch(API_BOOKINGS);
    const bookings = await res.json();

    const activityBox = document.getElementById("activityList");

    if (!activityBox) return;

    activityBox.innerHTML = "";

    // 🔹 Filter only this user's bookings
    const userBookings = bookings.filter(b => {
      return (b.user?._id || b.user) == userId;
    });

    if (userBookings.length === 0) {
      activityBox.innerHTML = "<p>No activity found</p>";
      return;
    }

    let logs = [];

    userBookings.forEach(b => {

      const vehicleName = b.vehicle?.name || "Vehicle";

      if (b.status === "pending") {
        logs.push({
          type: "pending",
          msg: `Requested booking for ${vehicleName}`
        });
      }

      if (b.status === "active") {
        logs.push({
          type: "booking",
          msg: `Started journey with ${vehicleName}`
        });
      }

      if (b.status === "returned") {
        logs.push({
          type: "completed",
          msg: `Completed journey with ${vehicleName}`
        });
      }

      if (b.status === "cancelled") {
        logs.push({
          type: "cancelled",
          msg: `Cancelled booking for ${vehicleName}`
        });
      }

    });

    // 🔹 Sort latest first
    logs.reverse();

    logs.slice(0, 10).forEach(log => {

      activityBox.innerHTML += `
        <div class="activity-item ${log.type}">
          <span>${log.msg}</span>
          <span>${new Date().toLocaleTimeString()}</span>
        </div>
      `;
    });

  } catch (err) {
    console.error("Activity load error:", err);
  }
}

function editProfile() {
  window.location.href = "update-profile.html";
}

function showCurrentDate() {
  const dateElement = document.getElementById("currentDate");

  const now = new Date();

  const options = {
    day: "numeric",
    month: "long",
    year: "numeric"
  };

  dateElement.innerText = now.toLocaleDateString("en-IN", options);
}

function logoutUser() {

  const msg = document.createElement("div");
  msg.innerText = "Logging out...";
  msg.style.color = "red";
  document.body.appendChild(msg);

  localStorage.removeItem("userToken");

  setTimeout(() => {
    window.location.href = "../index.html";
  }, 800);
}

// Call on load
showCurrentDate();

loadProfile();