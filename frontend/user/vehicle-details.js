const params = new URLSearchParams(window.location.search);

const id = params.get("id");

async function loadDetails(){

const res = await fetch(`http://localhost:5000/api/vehicles/${id}`);

const v = await res.json();

document.getElementById("vehicleName").innerText = v.name;

document.getElementById("vehicleImage").src =
v.image
? `http://localhost:5000/uploads/${v.image}`
: "../images/car-placeholder.png";

document.getElementById("brand").innerText = "Brand: " + v.brand;

document.getElementById("type").innerText = "Type: " + v.type;

document.getElementById("fuel").innerText = "Fuel: " + v.fuelType;

document.getElementById("passengers").innerText =
"Passengers: " + (v.passengers || "N/A");

document.getElementById("price").innerText =
"Price: ₹" + v.pricePerDay + "/day";

}

/* Redirect to booking page */

document.getElementById("bookBtn").addEventListener("click", () => {

window.location.href = `booking.html?id=${id}`;

});

loadDetails();