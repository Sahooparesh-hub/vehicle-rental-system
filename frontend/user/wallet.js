const token = localStorage.getItem("userToken");

let transactions = [];
let filteredData = [];
let chartInstance = null;
let chartTypes = ["line", "bar"];
let currentChartIndex = 0;

// ==============================
// 🔹 1. LOAD DATA FROM BACKEND
// ==============================
async function loadWalletData() {
  try {

    const res = await fetch("http://localhost:5000/api/my-bookings", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const bookings = await res.json();

    // 🔥 Convert bookings → transactions
    transactions = bookings
      .filter(b => b.status === "returned") // only completed trips
      .map(b => {

        const days =
          (new Date(b.returnDate) - new Date(b.pickupDate)) /
          (1000 * 60 * 60 * 24) || 1;

        const amount = (b.vehicle?.pricePerDay || 0) * days;

        return {
          vehicleName: b.vehicle?.name || "Vehicle",
          amount: amount,
          date: new Date(b.returnDate).toISOString().split("T")[0],
          status: "debit"
        };
      });

    filteredData = [...transactions];

    refreshUI();

  } catch (err) {
    console.error("Wallet load error:", err);
  }
}

// ==============================
// 🔹 2. BALANCE CALCULATION
// ==============================
function calculateBalance(data) {

  let totalExpense = 0;

  data.forEach(tx => {
    totalExpense += tx.amount;
  });

  document.getElementById("totalBalance").innerText =
    totalExpense.toFixed(2);
}

// ==============================
// 🔹 3. CHART SYSTEM
// ==============================
function initChart(data) {

  const ctx = document.getElementById("expenseChart").getContext("2d");

  const labels = data.map(tx => tx.date);
  const values = data.map(tx => tx.amount);

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: chartTypes[currentChartIndex],
    data: {
      labels: labels,
      datasets: [{
        label: "Expenses",
        data: values,
        borderColor: "#2d6a4f",
        backgroundColor: "rgba(45,106,79,0.2)",
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function nextChart() {
  currentChartIndex = (currentChartIndex + 1) % chartTypes.length;
  initChart(filteredData);
}

function prevChart() {
  currentChartIndex = (currentChartIndex - 1 + chartTypes.length) % chartTypes.length;
  initChart(filteredData);
}

// ==============================
// 🔹 4. LEDGER (SCROLLABLE)
// ==============================
function renderLedger(data) {

  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<p style='padding:10px;'>No transactions found</p>";
    return;
  }

  data.forEach(tx => {

    const div = document.createElement("div");
    div.classList.add("ledger-item");

    div.innerHTML = `
      <span>${tx.vehicleName}</span>
      <span>${tx.date}</span>
      <span style="color:red;">-₹${tx.amount.toFixed(2)}</span>
    `;

    list.appendChild(div);
  });
}

// ==============================
// 🔹 5. FILTER SYSTEM
// ==============================
function applyFilter() {

  const search = document.getElementById("vehicleSearch").value.toLowerCase();
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  filteredData = transactions.filter(tx => {

    const matchVehicle =
      tx.vehicleName.toLowerCase().includes(search);

    const txDate = new Date(tx.date);
    const startDate = start ? new Date(start) : null;
    const endDate = end ? new Date(end) : null;

    const matchStart = startDate ? txDate >= startDate : true;
    const matchEnd = endDate ? txDate <= endDate : true;

    return matchVehicle && matchStart && matchEnd;
  });

  refreshUI();
}

// ==============================
// 🔹 6. REFRESH UI
// ==============================
function refreshUI() {
  calculateBalance(filteredData);
  renderLedger(filteredData);
  initChart(filteredData);
}

// ==============================
// 🔹 7. DATE DISPLAY
// ==============================
function displayDate() {
  const now = new Date();

  const formatted = now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  document.getElementById("liveClock").innerText = formatted;
}

// ==============================
// 🔹 8. INIT
// ==============================
document.addEventListener("DOMContentLoaded", () => {

  loadWalletData();
  displayDate();

  document.querySelector(".primary-btn")
    .addEventListener("click", applyFilter);

});