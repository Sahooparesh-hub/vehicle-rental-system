document.getElementById("registerForm").addEventListener("submit", async function (e) {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {

    const res = await fetch("http://localhost:5000/api/register", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name: name,
        email: email,
        password: password
      })

    });

    const text = await res.text();   // read response safely

    let data;

    try {
      data = JSON.parse(text);   // try to convert to JSON
    } catch {
      data = { message: text };  // if not JSON
    }

    if (res.ok) {

      alert("Registration successful");

      window.location.href = "login.html";

    } else {

      alert(data.message || "Registration failed");

    }

  } catch (error) {

    console.error("Registration error:", error);

    alert("Cannot connect to server.");

  }

});