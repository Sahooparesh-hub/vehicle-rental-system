const API_USERS = "http://localhost:5000/api/users";
const API_BOOKINGS = "http://localhost:5000/api/bookings";

const userList = document.getElementById("userList");
const searchInput = document.getElementById("userSearch");

let allUsers = [];

// 🔹 Load all users
async function loadUsers() {
  try {

    const res = await fetch(API_USERS);

    if (!res.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await res.json();

    allUsers = users;

    renderUsers(users);
    updateStats(users);

  } catch (err) {
    console.error("Users page error:", err.message);
  }
}

// 🔹 Render users in table
function renderUsers(users) {

  userList.innerHTML = "";

  users.forEach(u => {

    const initials = u.name
      ?.split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase();

    userList.innerHTML += `
      <tr>
        <td>
          <div class="user-profile">
            <div class="avatar">${initials}</div>
            <div>
              <span class="u-name">${u.name}</span>
              <span class="u-id">${u._id}</span>
            </div>
          </div>
        </td>

        <td class="mono">${u.email}</td>

        <td>
          <span class="badge status-verified">Active</span>
        </td>

        <td class="text-right">
          <button class="view-btn"
            onclick="viewUser('${u._id}')">
            View Details <i class="fas fa-arrow-right"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

// 🔍 Search functionality
searchInput.addEventListener("input", () => {

  const value = searchInput.value.toLowerCase();

  const filtered = allUsers.filter(u =>
    u.name.toLowerCase().includes(value) ||
    u.email.toLowerCase().includes(value) ||
    u._id.toLowerCase().includes(value)
  );

  renderUsers(filtered);
});

// 🔥 Stats calculation
async function updateStats(users) {

  document.getElementById("totalUsersCount").innerText = users.length;

  try {

    const res = await fetch(API_BOOKINGS);
    const bookings = await res.json();

    const active = bookings.filter(b => b.status === "active").length;
    const pending = bookings.filter(b => b.status === "pending").length;

    document.getElementById("activeRentalsCount").innerText = active;
    document.getElementById("pendingRequestsCount").innerText = pending;

  } catch (err) {
    console.error(err);
  }
}

// 🔹 View details navigation
function viewUser(id) {
  window.location.href = `user-details.html?id=${id}`;
}

// load data
loadUsers();