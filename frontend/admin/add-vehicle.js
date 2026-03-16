document
.getElementById("vehicleForm")
.addEventListener("submit", async function(e){

e.preventDefault();

const formData = new FormData();

formData.append("brand",document.getElementById("brand").value);
formData.append("name",document.getElementById("name").value);
formData.append("type",document.getElementById("type").value);
formData.append("fuelType",document.getElementById("fuelType").value);
formData.append("passengers",document.getElementById("passengers").value);
formData.append("pricePerDay",document.getElementById("pricePerDay").value);
formData.append("image",document.getElementById("image").files[0]);

try{

const res = await fetch("http://localhost:5000/api/vehicles",{
method:"POST",
body:formData
});

if(res.ok){

alert("Vehicle Added Successfully");

window.location.href="manage-vehicles.html";

}else{

const text = await res.text();
console.error(text);

alert("Server Error while adding vehicle");

}

}catch(err){

console.error(err);
alert("Connection error");

}

});