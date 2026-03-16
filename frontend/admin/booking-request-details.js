const params = new URLSearchParams(window.location.search);
const bookingId = params.get("id");

const nameField = document.getElementById("customerName");
const contactField = document.getElementById("customerEmail");
const pickupField = document.getElementById("pickupDate");
const returnField = document.getElementById("returnDate");
const notesField = document.getElementById("notesBox");
const submittedDate = document.getElementById("submittedDate");

const statusBadge = document.querySelector(".status-badge");
const approveBtn = document.querySelector(".btn-approve");
const rejectBtn = document.querySelector(".btn-reject");

const statusMessageDiv = document.getElementById("statusMessage");

async function loadBookingDetails() {
  try {
    const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}`);
    const booking = await res.json();

    nameField.innerText = booking.user?.name || "Unknown User";
    contactField.innerText = booking.user?.email || "No Email";
    pickupField.innerText = new Date(booking.pickupDate).toLocaleDateString();
    returnField.innerText = new Date(booking.returnDate).toLocaleDateString();
    notesField.innerText = booking.location || "No notes";
    submittedDate.innerText = "Submitted on " + new Date(booking.createdAt).toLocaleDateString();
    statusBadge.innerText = booking.status;

    statusBadge.className = "status-badge " + booking.status;

  } catch (error) {
    console.error("Error loading booking details:", error);
  }
}

async function updateStatus(status) {
  try {
    const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });

    const data = await res.json();

    if (res.ok) {
      // Show success message inline
      statusMessageDiv.innerText = `Booking ${status} successfully`;
      statusMessageDiv.className = `status-message success`;
      statusMessageDiv.style.display = "block";

      // Update status badge immediately
      statusBadge.innerText = status;
      statusBadge.className = "status-badge " + status;

      // Optional: redirect to booking requests after 2 seconds
      setTimeout(() => {
        window.location.href = "booking-requests.html";
      }, 2000);

    } else {
      // Show error message inline
      statusMessageDiv.innerText = data.message || "Failed to update booking";
      statusMessageDiv.className = "status-message error";
      statusMessageDiv.style.display = "block";
    }

  } catch (error) {
    console.error("Status update error:", error);
    statusMessageDiv.innerText = "Server error. Try again later.";
    statusMessageDiv.className = "status-message error";
    statusMessageDiv.style.display = "block";
  }
}

approveBtn.addEventListener("click", () => updateStatus("approved"));
rejectBtn.addEventListener("click", () => updateStatus("rejected"));

loadBookingDetails();