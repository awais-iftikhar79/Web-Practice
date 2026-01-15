// ===============================
// About Page JavaScript (about.js)
// ===============================

console.log("About page JS loaded");

// NAVBAR ACTIVE LINK
const navLinks = document.querySelectorAll(".nav-item a");
const currentPath = window.location.pathname;

navLinks.forEach((link) => {
  if (currentPath.includes(link.getAttribute("href"))) {
    link.classList.add("active");
  }
});

// CLICK TO HIGHLIGHT SECTIONS
const sections = document.querySelectorAll(".section");

sections.forEach((section) => {
  section.addEventListener("click", () => {
    sections.forEach((sec) => sec.classList.remove("highlight"));
    section.classList.add("highlight");
  });
});
