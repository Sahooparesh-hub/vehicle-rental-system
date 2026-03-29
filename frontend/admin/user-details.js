const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

async function loadUserDetails() {

  try {

    const userRes = await fetch(`http://localhost:5000/api/users/${userId}`);
    const user = await userRes.json();

    const initials = user.name
  ?.split(" ")
  .map(n => n[0])
  .join("")
  .toUpperCase();

document.getElementById("userInfo").innerHTML = `
  <div class="user-meta">
    <div class="avatar-lg">${initials}</div>
    <div class="user-details">
      <span class="name">${user.name}</span>
      <span class="email">${user.email}</span>
      <span class="uid">${user._id}</span>
    </div>
  </div>
`;

    const bookingRes = await fetch("http://localhost:5000/api/bookings");
    const bookings = await bookingRes.json();

const userBookings = bookings.filter(
  b => (b.user?._id || b.user) == userId
);
    const box = document.getElementById("userBookings");

    if (!userBookings.length) {
      box.innerHTML = "<p>No bookings found</p>";
      return;
    }

    userBookings.forEach(b => {
      box.innerHTML += `
        <div class="booking-card">
          <p><b>Vehicle:</b> ${b.vehicle?.name || "N/A"}</p>
          <p>Status: ${b.status}</p>
        </div>
      `;
    });

  } catch (err) {
    console.error(err);
  }
}

loadUserDetails();