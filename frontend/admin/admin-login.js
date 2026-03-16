document.getElementById("adminLoginForm").addEventListener("submit", async function (e) {

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

try {

const res = await fetch("http://localhost:5000/api/login", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
email: email,
password: password
})

});

const text = await res.text();

let data;

try{
data = JSON.parse(text);
}catch{
data = { message: text };
}

if(res.ok){

localStorage.setItem("adminToken", data.token);

alert("Admin login successful");

window.location.href = "dashboard.html";

}else{

alert(data.message || "Login failed");

}

}catch(error){

console.error("Login error:", error);

alert("Server connection error");

}

});