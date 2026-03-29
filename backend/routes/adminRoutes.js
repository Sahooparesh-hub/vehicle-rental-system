const express = require("express");
const router = express.Router();
const db = require("../config/db");

const { getDashboardStats } = require("../controllers/adminController");

// Dashboard Stats Route
router.get("/dashboard", getDashboardStats);

// Revenue Route
router.get("/", async (req, res) => {
    try {
        let { type } = req.query;

        // ✅ Default fallback
        if (!type) type = "monthly";

        // ✅ Validate input
        const allowedTypes = ["daily", "monthly", "yearly"];
        if (!allowedTypes.includes(type)) {
            return res.status(400).json({
                error: "Invalid type. Use daily, monthly, or yearly"
            });
        }

        let query = "";

        // ✅ DAILY (last 7 days only - optimization)
        if (type === "daily") {
            query = `
                SELECT DATE(created_at) AS label, SUM(amount) AS revenue
                FROM bookings
                WHERE payment_status = 'completed'
                AND created_at >= CURDATE() - INTERVAL 7 DAY
                GROUP BY label
                ORDER BY label ASC
            `;
        }

        // ✅ MONTHLY (last 12 months)
        else if (type === "monthly") {
            query = `
                SELECT DATE_FORMAT(created_at, '%Y-%m') AS label, SUM(amount) AS revenue
                FROM bookings
                WHERE payment_status = 'completed'
                AND created_at >= CURDATE() - INTERVAL 12 MONTH
                GROUP BY label
                ORDER BY label ASC
            `;
        }

        // ✅ YEARLY (last 5 years)
        else if (type === "yearly") {
            query = `
                SELECT YEAR(created_at) AS label, SUM(amount) AS revenue
                FROM bookings
                WHERE payment_status = 'completed'
                AND created_at >= CURDATE() - INTERVAL 5 YEAR
                GROUP BY label
                ORDER BY label ASC
            `;
        }

        const [data] = await db.query(query);

        // ✅ Consistent API response
        res.json({
            type,
            count: data.length,
            data
        });

    } catch (err) {
        console.error("Revenue API Error:", err);
        res.status(500).json({
            error: "Internal Server Error"
        });
    }
});

module.exports = router;