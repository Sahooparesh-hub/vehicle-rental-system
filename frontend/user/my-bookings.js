async function loadBookings(){

const res=await fetch(`${API_BASE_URL}/bookings/my`,{

headers:{
"Authorization":"Bearer "+localStorage.getItem("userToken")
}

});

const bookings=await res.json();

let html="";

bookings.forEach(b=>{

html+=`

<tr>

<td>${b.vehicle.name}</td>

<td>${b.startDate}</td>

<td>${b.endDate}</td>

<td>${b.status}</td>

</tr>

`;

});

document.getElementById("bookingTable").innerHTML=html;

}

loadBookings();