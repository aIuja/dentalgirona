// ==========================================
// 1. INICIALIZAR LENIS (SCROLL SUAVE)
// ==========================================
if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.lenis = lenis;
}

// ==========================================
// 2. LÓGICA PRINCIPAL (DOM LOADED)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    
    // AOS Init
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true, offset: 50, easing: 'ease-out-cubic' });
    }

    // ==========================================
    // MENÚ HAMBURGUESA
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const mobileOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-links .menu-link');
    const body = document.body;

    function toggleMenu() {
        if (!hamburger || !mobileOverlay) return;
        
        hamburger.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        
        // Control de Scroll
        if (mobileOverlay.classList.contains('active')) {
            body.style.overflow = 'hidden';
            if (window.lenis) window.lenis.stop();
        } else {
            body.style.overflow = '';
            if (window.lenis) window.lenis.start();
        }
    }

    if (hamburger) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            setTimeout(() => {
                if (mobileOverlay.classList.contains('active')) toggleMenu();
            }, 100);
        });
    });

    // ==========================================
    // LIGHTBOX (GALERÍA) - CORREGIDO
    // ==========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    
    // Seleccionamos las imágenes dentro de gallery-item
    // (Ignoramos el onclick del HTML y usamos JS puro)
    const galleryImages = document.querySelectorAll('.gallery-item img');

    function openLightbox(src) {
        if (!lightbox) return;
        lightbox.style.display = "flex"; // Flex para centrar perfecto
        // Pequeño delay para permitir transición de opacidad
        requestAnimationFrame(() => {
            lightbox.classList.add('show');
        });
        lightboxImg.src = src;
        
        if (window.lenis) window.lenis.stop();
        body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('show');
        setTimeout(() => { 
            lightbox.style.display = "none"; 
            lightboxImg.src = ""; // Limpiar src
        }, 300);
        
        if (window.lenis) window.lenis.start();
        body.style.overflow = '';
    }

    // Event Listeners Galería
    galleryImages.forEach(img => {
        img.addEventListener('click', function(e) {
            e.preventDefault(); // Evitar comportamientos extraños
            openLightbox(this.src);
        });
    });

    // Event Listeners Cerrar
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") closeLightbox();
    });

    // ==========================================
    // TARJETAS SERVICIOS (MÓVIL)
    // ==========================================
    const serviceCards = document.querySelectorAll('.treatment-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            if (window.innerWidth <= 1024) {
                const isActive = this.classList.contains('active');
                serviceCards.forEach(c => c.classList.remove('active'));
                if (!isActive) this.classList.add('active');
            }
        });
    });
});