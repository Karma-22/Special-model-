// ========================================
// FONCTIONS PRINCIPALES
// ========================================

// Fonction pour faire défiler vers la section catégories
function scrollToCategories() {
    const categoriesSection = document.getElementById('categories');
    if (categoriesSection) {
        categoriesSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Fonction pour remonter en haut de la page
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========================================
// GESTION DU BOUTON RETOUR EN HAUT
// ========================================

// Afficher/masquer le bouton retour en haut selon le scroll
function toggleBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
}

// ========================================
// GESTION DE LA NAVBAR AU SCROLL
// ========================================

function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.pageYOffset > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    }
}

// ========================================
// ÉVÉNEMENTS AU CHARGEMENT DE LA PAGE
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Gestion du scroll pour le bouton retour en haut et la navbar
    window.addEventListener('scroll', function() {
        toggleBackToTopButton();
        handleNavbarScroll();
    });

    // Animation d'entrée pour les éléments
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.category-card, .model-card, .gallery-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialiser les éléments avec opacity 0 pour l'animation
    const elementsToAnimate = document.querySelectorAll('.category-card, .model-card, .gallery-item');
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });

    // Lancer l'animation au scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Lancer l'animation au chargement
    animateOnScroll();
});

// ========================================
// FONCTIONS UTILITAIRES SUPPLÉMENTAIRES
// ========================================

// Fonction pour précharger les images (optionnel)
function preloadImages() {
    // Cette fonction peut être utilisée pour précharger les images
    // si vous voulez améliorer les performances
    const imageUrls = [
        // Ajoutez ici les URLs de vos images importantes
        // 'path/to/your/hero-image.jpg',
        // 'path/to/your/category-image-1.jpg',
        // etc.
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Fonction pour gérer les erreurs de chargement d'images
function handleImageErrors() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Si une image ne se charge pas, on peut la remplacer par un placeholder
            this.style.backgroundColor = '#f0f0f0';
            this.alt = 'Image non disponible';
        });
    });
}

// Fonction pour améliorer l'accessibilité
function enhanceAccessibility() {
    // Ajouter des attributs ARIA aux éléments interactifs
    const cards = document.querySelectorAll('.category-card, .model-card');
    
    cards.forEach((card, index) => {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        
        // Permettre la navigation au clavier
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });
}

// Fonction pour optimiser les performances au scroll
let ticking = false;

function optimizedScrollHandler() {
    if (!ticking) {
        requestAnimationFrame(function() {
            toggleBackToTopButton();
            handleNavbarScroll();
            ticking = false;
        });
        ticking = true;
    }
}

// Remplacer l'event listener du scroll par la version optimisée
window.addEventListener('scroll', optimizedScrollHandler);

// ========================================
// INITIALISATION COMPLÈTE
// ========================================

// Fonction d'initialisation principale
function initializeSite() {
    preloadImages();
    handleImageErrors();
    enhanceAccessibility();
    
    console.log('Site Special Modèl initialisé avec succès !');
}

// Lancer l'initialisation quand le DOM est prêt
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSite);
} else {
    initializeSite();
}