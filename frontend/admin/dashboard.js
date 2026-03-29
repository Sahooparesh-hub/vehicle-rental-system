const API_USERS = "http://localhost:5000/api/users";
const API_BOOKINGS = "http://localhost:5000/api/bookings";

let currentGraph = 0;
let chartInstance = null;

// 🔹 Load Dashboard
async function loadDashboard() {
  try {

    const usersRes = await fetch(API_USERS);
    if (!usersRes.ok) throw new Error("Users API failed");

    const bookingsRes = await fetch(API_BOOKINGS);
    if (!bookingsRes.ok) throw new Error("Bookings API failed");

    const users = await usersRes.json();
    const bookings = await bookingsRes.json();

    updateMetrics(bookings);
    loadActivity(users, bookings);
    loadGraph(users, bookings);

  } catch (err) {
    console.error("Dashboard error:", err.message);
  }
}

// 🔥 METRICS
function updateMetrics(bookings) {

  const active = bookings.filter(b => b.status === "active").length;
  const pending = bookings.filter(b => b.status === "pending").length;
  const completed = bookings.filter(b => b.status === "returned").length;

  document.getElementById("activeVehicles").innerText = active;
  document.getElementById("pendingBookings").innerText = pending;
  document.getElementById("completedJourneys").innerText = completed;
}

// 🔥 ACTIVITY FEED
function loadActivity(users, bookings) {

  const logBox = document.getElementById("activityLog");
  if (!logBox) return;

  logBox.innerHTML = "";

  let logs = [];

  bookings.forEach(b => {

    const userName = b.user?.name || "User";

    if (b.status === "pending") {
      logs.push({ type: "booking", msg: `${userName} sent booking request` });
    }

    if (b.status === "active") {
      logs.push({ type: "booking", msg: `${userName} started journey` });
    }

    if (b.status === "returned") {
      logs.push({ type: "payment", msg: `${userName} completed journey` });
    }

    if (b.status === "cancelled") {
      logs.push({ type: "warning", msg: `${userName} cancelled booking` });
    }
  });

  users.slice(-5).forEach(u => {
    logs.push({
      type: "verification",
      msg: `New user registered: ${u.name}`
    });
  });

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

// 🔥 GRAPH MAIN
function loadGraph(users, bookings) {

  const ctx = document.getElementById("chartCanvas");
  if (!ctx) return;

  if (chartInstance) {
    chartInstance.destroy();
  }

  const totalUsers = users.length;
  const totalBookings = bookings.length;
  const cancelled = bookings.filter(b => b.status === "cancelled").length;
  const active = bookings.filter(b => b.status === "active").length;
  const completed = bookings.filter(b => b.status === "returned").length;

  // 🔁 SWITCH GRAPH
  if (currentGraph === 0) {
    chartInstance = createBarChart(ctx, totalUsers, totalBookings, cancelled);
  }

  else if (currentGraph === 1) {
    chartInstance = createLineChart(ctx, bookings);
  }

  else if (currentGraph === 2) {
    chartInstance = createPieChart(ctx, active, completed, cancelled);
  }
}

// 📊 BAR CHART
function createBarChart(ctx, users, bookings, cancelled) {
  return new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Users", "Bookings", "Cancelled"],
      datasets: [{
        label: "System Overview",
        data: [users, bookings, cancelled]
      }]
    },
    options: {
      responsive: true
    }
  });
}

// 📈 LINE CHART
function createLineChart(ctx, bookings) {

  const dataMap = {};

  bookings.forEach(b => {
    const date = new Date(b.createdAt).toLocaleDateString();
    dataMap[date] = (dataMap[date] || 0) + 1;
  });

  return new Chart(ctx, {
    type: "line",
    data: {
      labels: Object.keys(dataMap),
      datasets: [{
        label: "Bookings Trend",
        data: Object.values(dataMap)
      }]
    },
    options: {
      responsive: true
    }
  });
}

// 🥧 PIE CHART
function createPieChart(ctx, active, completed, cancelled) {
  return new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Active", "Completed", "Cancelled"],
      datasets: [{
        data: [active, completed, cancelled]
      }]
    }
  });
}

// ⬅️➡️ CONTROLS
function nextGraph(event) {
  event.stopPropagation(); // ❗ prevent redirect
  currentGraph = (currentGraph + 1) % 3;
  loadDashboard();
}

function prevGraph(event) {
  event.stopPropagation(); // ❗ prevent redirect
  currentGraph = (currentGraph - 1 + 3) % 3;
  loadDashboard();
}

// 🔹 Redirect
function openGraphPage() {
  window.location.href = "analytics.html";
}

// 🔥 OPEN ANALYTICS PAGE (SAFE WAY)
document.getElementById("graphSection").addEventListener("click", function () {
  window.location.href = "analytics.html";
});

// INIT
loadDashboard();