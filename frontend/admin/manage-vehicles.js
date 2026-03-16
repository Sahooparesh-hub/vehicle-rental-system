const API = "http://localhost:5000/api/vehicles";

function openAddVehicle(){
window.location.href="add-vehicle.html";
}

async function loadVehicles(){

const res = await fetch(API);
const vehicles = await res.json();

const grid = document.getElementById("vehicleGrid");

grid.innerHTML="";

vehicles.forEach(v=>{

const image = v.image
? `http://localhost:5000/uploads/${v.image}`
: "../images/car-placeholder.png";

grid.innerHTML += `

<div class="vehicle-card" onclick="openDetails('${v._id}')">

<img src="${image}" alt="${v.name}" />

<h3>${v.brand}</h3>

<p>${v.name}</p>

<p>₹${v.pricePerDay}/day</p>

</div>

`;

});

}

function openDetails(id){

window.location.href=`vehicle-details.html?id=${id}`;

}

loadVehicles();