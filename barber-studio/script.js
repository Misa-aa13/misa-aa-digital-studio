const languageToggle = document.getElementById("language-toggle");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
let currentLanguage = "es";

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "es" ? "en" : "es";
  document.querySelectorAll("[data-es][data-en]").forEach((element) => {
    // These are trusted, static strings authored in this demo's HTML.
    element.innerHTML = element.getAttribute(`data-${currentLanguage}`);
  });
  languageToggle.textContent = currentLanguage === "es" ? "EN" : "ES";
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === "es"
    ? "Barber Studio | Estilo con carácter"
    : "Barber Studio | Style with character";
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
