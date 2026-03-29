const API_USERS = "http://localhost:5000/api/users";
const API_BOOKINGS = "http://localhost:5000/api/bookings";

let currentGraph = 0;
let chartInstance = null;

async function loadAnalytics() {
  try {

    const [usersRes, bookingsRes] = await Promise.all([
      fetch(API_USERS),
      fetch(API_BOOKINGS)
    ]);

    const users = await usersRes.json();
    const bookings = await bookingsRes.json();

    loadGraph(users, bookings);

  } catch (err) {
    console.error("Analytics error:", err);
  }
}

// 🔥 GRAPH SYSTEM (same as dashboard)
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

  if (currentGraph === 0) {
    chartInstance = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Users", "Bookings", "Cancelled"],
        datasets: [{
            borderColor: '#2d6a4f',
backgroundColor: 'rgba(45, 106, 79, 0.2)',
pointBackgroundColor: '#ff4d6d',
          label: "Overview",
          data: [totalUsers, totalBookings, cancelled]
        }]
      }
    });
  }

  else if (currentGraph === 1) {

    const dataMap = {};
    bookings.forEach(b => {
      const date = new Date(b.createdAt).toLocaleDateString();
      dataMap[date] = (dataMap[date] || 0) + 1;
    });

    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: Object.keys(dataMap),
        datasets: [{
          label: "Booking Trend",
          data: Object.values(dataMap)
        }]
      }
    });
  }

  else if (currentGraph === 2) {
    chartInstance = new Chart(ctx, {
      type: "pie",
      data: {
        labels: ["Active", "Completed", "Cancelled"],
        datasets: [{
          data: [active, completed, cancelled]
        }]
      }
    });
  }
}

// ⬅️➡️
function nextGraph() {
  currentGraph = (currentGraph + 1) % 3;
  loadAnalytics();
}

function prevGraph() {
  currentGraph = (currentGraph - 1 + 3) % 3;
  loadAnalytics();
}

// INIT
loadAnalytics();