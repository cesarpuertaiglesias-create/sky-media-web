/* ===========================
   JAVASCRIPT PRINCIPAL
   =========================== */

// Smooth Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Cerrar menú móvil después de click
            document.getElementById('navMenu').classList.remove('active');
        }
    });
});

// Mobile Menu Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animación del toggle
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translateY(12px)' : '';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translateY(-12px)' : '';
});

// Cerrar menú al clickear fuera
document.addEventListener('click', (e) => {
    if (!e.target.closest('nav') && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
});

// Scroll-triggered animations
function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-trigger');
                observer.unobserve(entry.target);
            }
        });
    }, options);
    
    // Observar elementos con clase fade-in-up
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

// Ejecutar cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    observeElements();
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 20, 25, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(255, 107, 74, 0.1)';
    } else {
        navbar.style.background = 'rgba(15, 20, 25, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Ripple effect en botones
function addRippleEffect(button) {
    const ripples = button.querySelectorAll('.ripple-effect');
    ripples.forEach(ripple => ripple.remove());
    
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.classList.add('ripple-effect');
        ripple.style.left = (e.clientX - rect.left) + 'px';
        ripple.style.top = (e.clientY - rect.top) + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// Aplica ripple effect a todos los botones
document.querySelectorAll('.btn').forEach(btn => {
    addRippleEffect(btn);
});

// Animaciones de números (contadores)
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Parallax effect en scroll
function parallaxEffect() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(el => {
            const scrollPosition = window.pageYOffset;
            el.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
        });
    });
}

parallaxEffect();

// Detectar prefernencia de dark mode
function prefersDarkMode() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

// Theme toggle (opcional)
function setupThemeToggle() {
    const prefersDark = prefersDarkMode();
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
}

setupThemeToggle();

// Analytics helper
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// Track clicks en CTAs
document.querySelectorAll('.btn-primary, .nav-cta, .floating-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.textContent.trim();
        trackEvent('CTA', 'click', text);
    });
});

// Scroll progress bar (opcional)
function createProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #FF6B4A, #FFB84D);
        z-index: 2000;
        width: 0%;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

createProgressBar();

// Performance optimization - Lazy loading for images
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imgObserver.observe(img));
}

// Forma dinamica - Validación básica
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                console.warn('Por favor completa todos los campos requeridos');
            }
        });
    });
}

setupFormValidation();

// Detectar conexión a internet
function checkConnection() {
    window.addEventListener('online', () => {
        console.log('Conexión restaurada');
        // Mostrar notificación opcional
    });
    
    window.addEventListener('offline', () => {
        console.log('Conexión perdida');
        // Mostrar notificación al usuario
    });
}

checkConnection();

// Service Worker registration para PWA
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service Worker no disponible - no es crítico
    });
}

// Copiar al portapapeles
function setupCopyToClipboard() {
    document.querySelectorAll('[data-copy]').forEach(el => {
        el.addEventListener('click', () => {
            const text = el.getAttribute('data-copy');
            navigator.clipboard.writeText(text).then(() => {
                const original = el.textContent;
                el.textContent = '✓ Copiado!';
                setTimeout(() => {
                    el.textContent = original;
                }, 2000);
            });
        });
    });
}

setupCopyToClipboard();

// Dynamic grid layout
function setupResponsiveGrid() {
    const resizeObserver = new ResizeObserver(() => {
        document.querySelectorAll('.servicios-grid, .problema-grid').forEach(grid => {
            const rect = grid.getBoundingClientRect();
            if (rect.width < 768) {
                grid.style.gridTemplateColumns = '1fr';
            }
        });
    });
    
    resizeObserver.observe(document.body);
}

setupResponsiveGrid();

// Función para marcar enlace activo en navegación
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
                link.style.color = '#FF6B4A';
            } else {
                link.style.color = '';
            }
        });
    });
}

updateActiveNavLink();

// Preload crítico para performance
function preloadCriticalResources() {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = 'assets/css/style.css';
    document.head.appendChild(link);
}

preloadCriticalResources();

console.log('✓ Sky Media Agency - Sitio cargado correctamente');