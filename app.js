// app.js

// Smooth reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(60px)";
  section.style.transition = "all 0.8s ease";
  observer.observe(section);
});

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");

  if (window.scrollY > 50) {
    nav.style.background = "rgba(0,0,0,0.95)";
  } else {
    nav.style.background = "rgba(0,0,0,0.75)";
  }
});

// Hero button animation
const button = document.querySelector(".btn");

button.addEventListener("mouseenter", () => {
  button.style.boxShadow = "0 0 25px #D4AF37";
});

button.addEventListener("mouseleave", () => {
  button.style.boxShadow = "none";
});

// Page load animation
window.onload = () => {
  document.body.style.opacity = "0";

  setTimeout(() => {
    document.body.style.transition = "opacity 1s";
    document.body.style.opacity = "1";
  }, 100);
};
