function getImageUrl(image) {
  if (!image) return "../images/car-placeholder.png";
  if (image.startsWith("uploads/")) {
    return `http://localhost:5000/${image}`;
  }
  return `http://localhost:5000/uploads/${image}`;
}

async function loadVehicles(){

  const res = await fetch("http://localhost:5000/api/vehicles");
  const vehicles = await res.json();

  let html="";

  vehicles.forEach(v=>{

    const image = getImageUrl(v.image);

    html+=`
      <div class="vehicle-card">
        <img src="${image}" alt="${v.name}" onerror="this.src='../images/car-placeholder.png'">
        <h3>${v.name}</h3>
        <p>Brand: ${v.brand}</p>
        <p>₹${v.pricePerDay}/day</p>
        <button onclick="viewVehicle('${v._id}')">View Details</button>
      </div>
    `;
  });

  document.getElementById("vehicleList").innerHTML=html;
}

function viewVehicle(id){
  window.location.href=`vehicle-details.html?id=${id}`;
}

loadVehicles();