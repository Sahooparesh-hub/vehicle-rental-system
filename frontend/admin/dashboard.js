async function loadDashboard(){

const res=await fetch(`${API_BASE_URL}/admin/dashboard`);

const data=await res.json();

document.getElementById("vehiclesCount").innerText=data.vehicles;
document.getElementById("bookingsCount").innerText=data.bookings;
document.getElementById("usersCount").innerText=data.users;

}

loadDashboard();