const API_URL = "http://localhost:5000/admin/revenue";

async function loadRevenue() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        // Total Revenue
        document.getElementById("totalRevenue").innerText =
            "₹" + data.totalRevenue;

        // Monthly Revenue (latest month)
        if (data.monthlyRevenue.length > 0) {
            document.getElementById("monthlyRevenue").innerText =
                "₹" + data.monthlyRevenue[0].revenue;
        }

        // Table
        const table = document.getElementById("revenueTable");
        table.innerHTML = "";

        data.monthlyRevenue.forEach(item => {
            const row = `
                <tr>
                    <td>${item.month}</td>
                    <td>₹${item.revenue}</td>
                </tr>
            `;
            table.innerHTML += row;
        });

    } catch (err) {
        console.error("Error loading revenue:", err);
    }
}
function loadChart(type, el) {

    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.remove("active");
    });

    if (el) el.classList.add("active");

    // rest of code...
}
loadRevenue();