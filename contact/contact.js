// ===============================
// Contact Page JavaScript (contact.js)
// ===============================

console.log("Contact page JS loaded");

// NAVBAR ACTIVE LINK
const navLinks = document.querySelectorAll(".nav-item a");
const currentPath = window.location.pathname;

navLinks.forEach((link) => {
  if (currentPath.includes(link.getAttribute("href"))) {
    link.classList.add("active");
  }
});

// FORM VALIDATION
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("⚠️ Please fill in all fields");
    return;
  }

  if (!email.includes("@")) {
    alert("⚠️ Please enter a valid email");
    return;
  }

  alert("✅ Message sent successfully!");
  form.reset();
});
