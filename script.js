const languageButton = document.getElementById('language-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

let currentLanguage = 'es';

function changeLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll('[data-es][data-en]').forEach((element) => {
        const translatedText = element.dataset[language];

        // Permite conservar el énfasis HTML del encabezado principal.
        if (element.tagName === 'H1' && translatedText.includes('<span>')) {
            element.innerHTML = translatedText;
        } else {
            element.textContent = translatedText;
        }
    });

    if (languageButton) {
        languageButton.textContent = language === 'es' ? 'EN' : 'ES';
        languageButton.setAttribute(
            'aria-label',
            language === 'es' ? 'Switch to English' : 'Cambiar a español'
        );
    }
}

if (languageButton) {
    languageButton.addEventListener('click', () => {
        changeLanguage(currentLanguage === 'es' ? 'en' : 'es');
    });
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Cerrar menú' : 'Abrir menú'
        );
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menú');
        });
    });
}

// El idioma inicial de la página es español.
changeLanguage('es');