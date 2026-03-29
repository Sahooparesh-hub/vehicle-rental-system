document.getElementById("loginForm").addEventListener("submit", async function (e) {

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const messageBox = document.getElementById("loginMessage");

messageBox.innerText = "";
messageBox.className = "message";

try {

const res = await fetch("http://localhost:5000/api/users/login", {

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email:email,
password:password
})

});

const data = await res.json();

if(res.ok){

/* store login token */
localStorage.setItem("userToken",data.token);

/* store logged user id */
localStorage.setItem("userId",data.user.id);

messageBox.innerText="Login successful";
messageBox.classList.add("success");

setTimeout(()=>{
window.location.href="dashboard.html";
},1500);

}else{

messageBox.innerText=data.message || "Login failed";
messageBox.classList.add("error");

}

}catch(error){

console.error("Login error:",error);

messageBox.innerText="Server connection error";
messageBox.classList.add("error");

}

});