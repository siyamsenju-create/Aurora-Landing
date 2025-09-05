const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const formMessage = document.getElementById("formMessage");
const yearEl = document.getElementById("year");

// Newsletter form submission
newsletterForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = emailInput.value.trim();

  if (email && validateEmail(email)) {
    formMessage.textContent = "✅ Thank you for subscribing!";
    formMessage.style.color = "limegreen";
    emailInput.value = "";
  } else {
    formMessage.textContent = "❌ Please enter a valid email address.";
    formMessage.style.color = "red";
  }
});

// Simple email validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Set current year in footer
yearEl.textContent = new Date().getFullYear();
