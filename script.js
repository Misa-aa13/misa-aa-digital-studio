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
