document.addEventListener('DOMContentLoaded', () => {
    // Initialize GSAP animations
    initAnimations();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize interactive elements
    initInteractiveElements();
});

function initAnimations() {
    // Hero section animations
    gsap.from('.hero-content h1', {
        duration: 1,
        y: 100,
        opacity: 0,
        ease: 'power4.out'
    });

    gsap.from('.hero-content p', {
        duration: 1,
        y: 50,
        opacity: 0,
        delay: 0.3,
        ease: 'power4.out'
    });

    gsap.from('.cta-button', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.6,
        ease: 'power4.out'
    });
}

function initScrollAnimations() {
    // Animate elements on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function initInteractiveElements() {
    // Add hover effects to navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                duration: 0.3,
                y: -2,
                ease: 'power2.out'
            });
        });

        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                duration: 0.3,
                y: 0,
                ease: 'power2.out'
            });
        });
    });

    // Add smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: target,
                        offsetY: 70
                    },
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

// Add glitch effect to text
function createGlitchEffect() {
    const glitchText = document.querySelector('.glitch');
    if (glitchText) {
        setInterval(() => {
            glitchText.style.textShadow = `
                ${Math.random() * 10}px ${Math.random() * 10}px ${Math.random() * 10}px rgba(255, 0, 0, 0.7),
                ${Math.random() * -10}px ${Math.random() * -10}px ${Math.random() * 10}px rgba(0, 255, 0, 0.7),
                ${Math.random() * 10}px ${Math.random() * -10}px ${Math.random() * 10}px rgba(0, 0, 255, 0.7)
            `;
            setTimeout(() => {
                glitchText.style.textShadow = 'none';
            }, 100);
        }, 3000);
    }
}

// Initialize glitch effect
createGlitchEffect(); 