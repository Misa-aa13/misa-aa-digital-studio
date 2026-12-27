const languageToggle = document.getElementById("language-toggle");

let currentLanguage = "es";

languageToggle.addEventListener("click", function () {

    currentLanguage = currentLanguage === "es" ? "en" : "es";

    const elements = document.querySelectorAll("[data-es][data-en]");

    elements.forEach(function (element) {

        element.textContent = element.getAttribute(
            "data-" + currentLanguage
        );

    });

    languageToggle.textContent =
        currentLanguage === "es" ? "EN" : "ES";

    document.documentElement.lang = currentLanguage;

});
// Menú móvil
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Cerrar menú al seleccionar una sección
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});