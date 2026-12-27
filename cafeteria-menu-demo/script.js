const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const langToggle = document.getElementById("langToggle");
let currentLang = "es";

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-es][data-en]").forEach(element => {
    element.innerHTML = element.dataset[currentLang];
  });
  langToggle.textContent = currentLang === "es" ? "EN" : "ES";
});
