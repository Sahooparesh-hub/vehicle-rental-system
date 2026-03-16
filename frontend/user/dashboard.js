// Example dynamic data

document.getElementById("username").innerText =
localStorage.getItem("username") || "User";

document.getElementById("totalBookings").innerText = 12;
document.getElementById("activeRentals").innerText = 1;
document.getElementById("loyaltyPoints").innerText = 450;