// Carousel functionality
const carousel = document.getElementById('carousel');
let isPaused = false;

// Pause carousel on touch/mouse interaction
carousel.addEventListener('mouseenter', () => {
    isPaused = true;
});

carousel.addEventListener('mouseleave', () => {
    isPaused = false;
});

// Touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    isPaused = true;
}, { passive: true });

carousel.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
    setTimeout(() => {
        isPaused = false;
    }, 1000);
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        // Swipe detected - animation continues automatically
        console.log(diff > 0 ? 'Swiped left' : 'Swiped right');
    }
}

// Button handlers
function handleMenuClick() {
    console.log('Ir al menú clicked');
    window.location.href = 'restaurantes.html';
}

function handleHowItWorks() {
    console.log('¿Cómo funciona? clicked');
    const backdrop = document.getElementById('overlayBackdrop');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
}

function closeOverlay() {
    const backdrop = document.getElementById('overlayBackdrop');
    backdrop.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// Smooth scroll animations on load
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class for animations
    document.body.classList.add('loaded');

    // Intersection Observer for scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe content elements
    const contentElements = document.querySelectorAll('.content > *');
    contentElements.forEach(el => observer.observe(el));
});

// Prevent default touch behaviors that might interfere
document.addEventListener('touchmove', (e) => {
    if (e.target.closest('.carousel-container')) {
        // Allow horizontal scrolling on carousel
        return;
    }
}, { passive: true });

// Performance optimization: Reduce animation on low-power mode
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    carousel.style.animation = 'none';
}
