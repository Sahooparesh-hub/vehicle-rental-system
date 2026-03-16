async function loadProfile(){

try{

const userId = localStorage.getItem("userId");

if(!userId){
window.location.href="login.html";
return;
}

const res = await fetch(`http://localhost:5000/api/users/${userId}`);

const user = await res.json();

document.getElementById("userName").innerText = user.name;
document.getElementById("userEmail").innerText = user.email;
document.getElementById("userPhone").innerText = user.phone || "Not Provided";

}catch(err){

console.error("Profile load error:",err);

}

}

loadProfile();