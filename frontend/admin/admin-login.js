document.getElementById("adminLoginForm").addEventListener("submit", async function (e) {

  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const messageBox = document.getElementById("loginMessage");

  // 🔹 Reset message
  messageBox.style.display = "none";
  messageBox.className = "message-box";
  messageBox.innerText = "";

  try {

    const res = await fetch("http://localhost:5000/api/users/login", {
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

    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    if (res.ok) {

      localStorage.setItem("adminToken", data.token);

      // ✅ Show success message
      messageBox.style.display = "block";
      messageBox.classList.add("success");
      messageBox.innerText = "Login successful! Redirecting...";

      // 🔹 Delay redirect for UX
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1500);

    } else {

      // ❌ Show error message
      messageBox.style.display = "block";
      messageBox.classList.add("error");
      messageBox.innerText = data.message || "Login failed";

    }

  } catch (error) {

    console.error("Login error:", error);

    messageBox.style.display = "block";
    messageBox.classList.add("error");
    messageBox.innerText = "Server connection error";

  }

});