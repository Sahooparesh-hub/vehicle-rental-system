// ==========================
// 🔹 LOAD EXISTING USER DATA
// ==========================
async function loadUserData() {
  const userId = localStorage.getItem("userId");

  if (!userId) {
    window.location.href = "login.html";
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/api/users/${userId}`);
    const user = await res.json();

    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("phone").value = user.phone || "";

  } catch (err) {
    console.error("Load error:", err);
  }
}

// ==========================
// 🔹 UPDATE USER DATA
// ==========================
document.getElementById("updateForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const userId = localStorage.getItem("userId");

  const updatedData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value
  };

  try {
    const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedData)
    });

    const data = await res.json();

    const msg = document.getElementById("message");
    msg.innerText = "✅ Profile updated successfully!";
    msg.style.color = "green";

    // 🔥 Redirect after 2 seconds
    setTimeout(() => {
      window.location.href = "profile.html";
    }, 2000);

  } catch (err) {
    console.error("Update error:", err);
  }
});

// ==========================
// 🔹 INIT
// ==========================
loadUserData();