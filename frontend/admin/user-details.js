const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

async function loadUserDetails() {

  try {

    const userRes = await fetch(`http://localhost:5000/api/users/${userId}`);
    const user = await userRes.json();

    document.getElementById("userInfo").innerHTML = `
      <p><b>Name:</b> ${user.name}</p>
      <p><b>Email:</b> ${user.email}</p>
      <p><b>ID:</b> ${user._id}</p>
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