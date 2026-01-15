// ===============================
// Home Page JavaScript (script.js)
// ===============================

console.log("Home page JS loaded");

// NAVBAR ACTIVE LINK
const navLinks = document.querySelectorAll(".nav-item a");
const currentPath = window.location.pathname;

navLinks.forEach((link) => {
  if (currentPath.includes(link.getAttribute("href"))) {
    link.classList.add("active");
  }
});

// CARD HOVER EFFECT
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.02)";
    card.style.transition = "0.3s";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});
