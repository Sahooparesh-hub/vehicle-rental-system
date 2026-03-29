document.getElementById("registerForm").addEventListener("submit", async function (e) {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const messageBox = document.getElementById("messageBox");

  // 🔹 helper function
  function showMessage(msg, type = "success") {
    messageBox.innerText = msg;
    messageBox.className = type; // success / error
  }

  try {

    const res = await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    const text = await res.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    if (res.ok) {

      showMessage("Registration successful! Redirecting...", "success");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);

    } else {
      showMessage(data.message || "Registration failed", "error");
    }

  } catch (error) {
    console.error("Registration error:", error);
    showMessage("Cannot connect to server", "error");
  }

});