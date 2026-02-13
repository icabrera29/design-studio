// ===================================
// ESTUDIO - Interactive Enhancements
// ===================================

// === CUSTOM CURSOR ===
const initCustomCursor = () => {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (!cursorDot || !cursorOutline) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
    });

    // Smooth outline follow with easing
    const animateOutline = () => {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateOutline);
    };

    animateOutline();

    // Expand cursor on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .work-item, input, textarea, select');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(0)';
        });

        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
};

// === NAVIGATION ===
const initNavigation = () => {
    const nav = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link');

    // Scroll effect
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu on link click
        navLinkItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
};

// === SMOOTH SCROLL ===
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
};

// === SCROLL ANIMATIONS ===
const initScrollAnimations = () => {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe work items
    document.querySelectorAll('[data-scroll="reveal"]').forEach(el => {
        observer.observe(el);
    });

    // Observe service items
    document.querySelectorAll('[data-scroll="slide-in"]').forEach(el => {
        observer.observe(el);
    });
};

// === PARALLAX EFFECTS ===
const initParallax = () => {
    const heroContent = document.querySelector('.hero-content');

    if (!heroContent) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const limit = window.innerHeight;

        if (scrolled < limit) {
            const opacity = 1 - (scrolled / limit) * 0.7;
            const translateY = scrolled * 0.3;

            heroContent.style.transform = `translateY(${translateY}px)`;
            heroContent.style.opacity = opacity;
        }
    });
};

// === WORK GRID HOVER EFFECTS ===
const initWorkHoverEffects = () => {
    const workItems = document.querySelectorAll('.work-item');

    workItems.forEach(item => {
        const overlay = item.querySelector('.work-overlay');

        if (overlay) {
            item.addEventListener('mouseenter', () => {
                overlay.textContent = 'Ver Proyecto →';
            });
        }

        // Tilt effect on mouse move
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            const image = item.querySelector('.work-image-inner');
            if (image) {
                image.style.transform = `scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });

        item.addEventListener('mouseleave', () => {
            const image = item.querySelector('.work-image-inner');
            if (image) {
                image.style.transform = 'scale(1) rotateX(0) rotateY(0)';
            }
        });
    });
};

// === FORM HANDLING ===
const initFormHandling = () => {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        console.log('Form submitted:', data);

        // Show success message
        const button = contactForm.querySelector('.btn-submit');
        const originalText = button.innerHTML;

        button.innerHTML = '<span>¡Mensaje Enviado!</span>';
        button.style.background = '#4CAF50';

        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            contactForm.reset();
        }, 3000);

        // Here you would typically send the data to your backend
        // Example: fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
    });

    // Real-time validation styling
    const inputs = contactForm.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value.trim() !== '') {
                input.style.borderColor = '#4CAF50';
            } else if (input.hasAttribute('required')) {
                input.style.borderColor = '#FF3366';
            }
        });

        input.addEventListener('focus', () => {
            input.style.borderColor = '#FFEB3B';
        });
    });
};

// === STAT COUNTER ANIMATION ===
const initStatCounters = () => {
    const stats = document.querySelectorAll('.stat-number');

    const animateCounter = (element, target) => {
        const duration = 2000; // 2 seconds
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        let current = start;

        const updateCounter = () => {
            current += increment;

            if (current < target) {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const text = stat.textContent;
                const hasPlus = text.includes('+');
                const number = parseInt(text);

                stat.textContent = '0';
                animateCounter(stat, number);

                observer.unobserve(stat);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
};

// === MAGNETIC BUTTONS ===
const initMagneticButtons = () => {
    const buttons = document.querySelectorAll('.btn-submit, .nav-link-cta');

    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });
};

// === TEXT REVEAL ON SCROLL ===
const initTextReveal = () => {
    const titles = document.querySelectorAll('.section-title');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    titles.forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(30px)';
        title.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(title);
    });
};

// === SCROLL PROGRESS INDICATOR ===
const initScrollProgress = () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (!scrollIndicator) return;

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;

        if (scrolled > 10) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });
};

// === PAGE LOAD ANIMATION ===
const initPageLoad = () => {
    // Remove loading class when page is fully loaded
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });

    // Prevent FOUC (Flash of Unstyled Content)
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
};

// === KEYBOARD NAVIGATION ===
const initKeyboardNav = () => {
    let currentFocus = -1;
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            currentFocus++;
            if (currentFocus >= focusableElements.length) {
                currentFocus = 0;
            }
        }
    });
};

// === PERFORMANCE OPTIMIZATION ===
const optimizePerformance = () => {
    // Lazy load images when they come into view
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(() => {
            // Scroll event logic handled by individual functions
        });
    });
};

// === INITIALIZE ALL ===
const init = () => {
    initPageLoad();
    initCustomCursor();
    initNavigation();
    initSmoothScroll();
    initScrollAnimations();
    initParallax();
    initWorkHoverEffects();
    initFormHandling();
    initStatCounters();
    initMagneticButtons();
    initTextReveal();
    initScrollProgress();
    initKeyboardNav();
    optimizePerformance();

    console.log('🎨 ESTUDIO - All interactions initialized');
};

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Expose init for hot reload during development
window.ESTUDIO = { init };
