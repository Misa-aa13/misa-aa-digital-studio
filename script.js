// SELECTOR DE IDIOMA

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = "es";

if (languageToggle) {

    languageToggle.addEventListener("click", function () {

        currentLanguage = currentLanguage === "es" ? "en" : "es";

        const elements = document.querySelectorAll("[data-es][data-en]");

        elements.forEach(element => {

            element.textContent = element.getAttribute(
                "data-" + currentLanguage
            );

        });

        languageToggle.textContent =
            currentLanguage === "es" ? "EN" : "ES";

        document.documentElement.lang = currentLanguage;

    });

}


// MENÚ MÓVIL

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}