//Ce fichier ajoute l'interactivité, principalement pour le menu mobile.
var hamburger = document.querySelector(".hamburger");
var navMenu = document.querySelector(".nav-menu");
var navLinks = document.querySelectorAll(".nav-link");

// 1. Interactivité du Menu Hamburger
// Ajoute un écouteur d'événement "click" sur le hamburger
hamburger.addEventListener("click", () => {
    // Ajoute/Retire la classe 'active' sur le hamburger (pour l'animation X)
    hamburger.classList.toggle("active");
    // Ajoute/Retire la classe 'active' sur le menu (pour le faire apparaître)
    navMenu.classList.toggle("active");
});

// 2. Interactivité des Liens
// Fait disparaître le menu mobile après avoir cliqué sur un lien
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        // Simule un clic sur le hamburger pour fermer le menu
        if (hamburger.classList.contains("active")) {
            hamburger.click();
        }
    });
});
