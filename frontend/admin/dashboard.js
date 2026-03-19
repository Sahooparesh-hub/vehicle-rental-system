const API_USERS = "http://localhost:5000/api/users";
const API_BOOKINGS = "http://localhost:5000/api/bookings";

// 🔹 Load Dashboard Data
async function loadDashboard() {
  try {

    const [usersRes, bookingsRes] = await Promise.all([
      fetch(API_USERS),
      fetch(API_BOOKINGS)
    ]);

    const users = await usersRes.json();
    const bookings = await bookingsRes.json();
    console.log("Bookings:", bookings);
console.log("Users:", users);

    updateMetrics(bookings);
    loadActivity(users, bookings);

  } catch (err) {
    console.error("Dashboard error:", err);
  }
}

// 🔥 METRICS
function updateMetrics(bookings) {

  const active = bookings.filter(b => b.status === "active").length;

  const pending = bookings.filter(
    b => b.status === "pending"
  ).length;

  const completed = bookings.filter(
    b => b.status === "returned"
  ).length;

  document.getElementById("activeVehicles").innerText = active;
  document.getElementById("pendingBookings").innerText = pending;
  document.getElementById("completedJourneys").innerText = completed;
}

// 🔥 ACTIVITY FEED
function loadActivity(users, bookings) {

  const logBox = document.getElementById("activityLog");
  logBox.innerHTML = "";

  let logs = [];

  bookings.forEach(b => {

    // 🔥 YOUR BACKEND ALREADY POPULATES USER
    const userName = b.user?.name || "User";

    if (b.status === "pending") {
      logs.push({
        type: "booking",
        msg: `${userName} sent booking request`
      });
    }

    if (b.status === "active") {
      logs.push({
        type: "booking",
        msg: `${userName} started journey`
      });
    }

    if (b.status === "returned") {
      logs.push({
        type: "payment",
        msg: `${userName} completed journey`
      });
    }

    if (b.status === "cancelled") {
  logs.push({
    type: "warning",
    msg: `${userName} cancelled booking`
  });
}

  });

  // 🔹 New users
  users.slice(-5).forEach(u => {
    logs.push({
      type: "verification",
      msg: `New user registered: ${u.name}`
    });
  });

  // 🔹 Render
  logs.slice(-10).reverse().forEach(log => {

    logBox.innerHTML += `
      <div class="log-entry">
        <span class="time">${new Date().toLocaleTimeString()}</span>
        <span class="label ${log.type}">${log.type.toUpperCase()}</span>
        <span class="msg">${log.msg}</span>
      </div>
    `;
  });
}

// 🔹 Time helper
function getTime() {
  const now = new Date();
  return now.toLocaleTimeString();
}

// load dashboard
loadDashboard();