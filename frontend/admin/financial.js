const token = localStorage.getItem("adminToken");

let bookings = [];
let chart;
let currentView = "day";

// ==============================
// 🔹 LOAD DATA
// ==============================
async function loadFinanceData() {

  try {

    const res = await fetch("http://localhost:5000/api/bookings", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const data = await res.json();

    // only completed bookings
    bookings = data.filter(b => b.status === "returned");

    calculateRevenue();
    renderChart();
    renderUsers(bookings);

  } catch (err) {
    console.error("Finance error:", err);
  }
}

// ==============================
// 🔹 TOTAL REVENUE
// ==============================
function calculateRevenue() {

  let total = 0;

  bookings.forEach(b => {
    const days =
      (new Date(b.returnDate) - new Date(b.pickupDate)) /
      (1000 * 60 * 60 * 24) || 1;

    total += (b.vehicle?.pricePerDay || 0) * days;
  });

  document.getElementById("totalRevenue").innerText = total.toFixed(2);
}

// ==============================
// 🔹 GROUP DATA
// ==============================
function groupData(view) {

  const map = {};

  bookings.forEach(b => {

    const date = new Date(b.returnDate);
    let key;

    if (view === "day") key = date.toLocaleDateString();
    if (view === "month") key = `${date.getMonth()+1}/${date.getFullYear()}`;
    if (view === "year") key = date.getFullYear();

    const days =
      (new Date(b.returnDate) - new Date(b.pickupDate)) /
      (1000 * 60 * 60 * 24) || 1;

    const amount = (b.vehicle?.pricePerDay || 0) * days;

    map[key] = (map[key] || 0) + amount;
  });

  return map;
}

// ==============================
// 🔹 CHART
// ==============================
function renderChart() {

  const ctx = document.getElementById("financeChart");

  const grouped = groupData(currentView);

  const labels = Object.keys(grouped);
  const values = Object.values(grouped);

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Revenue",
        data: values,
        borderColor: "#2d6a4f",
        backgroundColor: "rgba(45,106,79,0.2)",
        fill: true
      }]
    }
  });
}

function setView(view) {
  currentView = view;
  renderChart();
}

// ==============================
// 🔹 USER LIST
// ==============================
function renderUsers(data) {

  const box = document.getElementById("userList");
  box.innerHTML = "";

  data.forEach(b => {

    const days =
      (new Date(b.returnDate) - new Date(b.pickupDate)) /
      (1000 * 60 * 60 * 24) || 1;

    const amount = (b.vehicle?.pricePerDay || 0) * days;

    box.innerHTML += `
      <div class="user-item">
        <span>${b.user?.name || "User"}</span>
        <span>${new Date(b.returnDate).toLocaleDateString()}</span>
        <span>₹${amount.toFixed(2)}</span>
      </div>
    `;
  });
}

// ==============================
// 🔹 FILTER USERS
// ==============================
function filterUsers(view) {

  const now = new Date();

  const filtered = bookings.filter(b => {

    const date = new Date(b.returnDate);

    if (view === "day") {
      return date.toDateString() === now.toDateString();
    }

    if (view === "month") {
      return date.getMonth() === now.getMonth();
    }

    if (view === "year") {
      return date.getFullYear() === now.getFullYear();
    }

  });

  renderUsers(filtered);
}

// ==============================
// 🔹 INIT
// ==============================
loadFinanceData();