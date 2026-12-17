// 1. Dark / light mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

// 2. Contact form email check
const form = document.getElementById("contactForm");
const email = document.getElementById("email");
const emailMsg = document.getElementById("emailMsg");

function showMessage(text, type) {
  emailMsg.textContent = text;
  emailMsg.className = type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const value = email.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === "") {
    showMessage("Email is required.", "error");
  } else if (!pattern.test(value)) {
    showMessage("Please enter a valid email address.", "error");
  } else {
    showMessage("Email looks good!", "success");
  }
});

// 3. Back to top button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  topBtn.hidden = window.scrollY <= 300;
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
