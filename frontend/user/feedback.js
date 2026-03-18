const params = new URLSearchParams(window.location.search);
const bookingId = params.get("id");

const token = localStorage.getItem("userToken");

let rating = 0;

// ⭐ Set rating
function setRating(value) {
  rating = value;

  const stars = document.querySelectorAll("#starBox span");
  stars.forEach((star, index) => {
    star.style.color = index < value ? "gold" : "gray";
  });
}

// 🔹 Message
function showMessage(msg, type = "success") {
  const box = document.getElementById("messageBox");
  box.innerText = msg;
  box.className = type;
}

// 🔥 Submit feedback
async function submitFeedback() {

  const text = document.getElementById("feedbackText").value;

  if (rating === 0) {
    showMessage("Please select rating", "error");
    return;
  }

  try {

    const res = await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        bookingId,
        rating,
        comment: text
      })
    });

    if (res.ok) {

      showMessage("Feedback submitted successfully");

      setTimeout(() => {
        window.location.href = `booking-details.html?id=${bookingId}`;
      }, 1500);

    } else {
      showMessage("Submission failed", "error");
    }

  } catch (err) {
    console.error(err);
    showMessage("Server error", "error");
  }
}

// 🔙 Go back (Later / ❌)
function goBack() {
  window.location.href = `booking-details.html?id=${bookingId}`;
}