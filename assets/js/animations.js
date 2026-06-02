// Animaciones avanzadas on-demand
// Este archivo contiene funciones para añadir animaciones dinámicas

// Parallax Scroll Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(el => {
            const scrollPos = window.pageYOffset;
            const speed = el.getAttribute('data-parallax') || 0.5;
            el.style.transform = `translateY(${scrollPos * speed}px)`;
        });
    });
}

// Typewriter Effect
function typeWriter(element, text, speed = 100) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Counter Animation
function countUp(element, target, duration = 2000) {
    let count = 0;
    const increment = target / (duration / 10);
    
    const interval = setInterval(() => {
        count += increment;
        if (count >= target) {
            element.textContent = target;
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(count);
        }
    }, 10);
}

// Confetti Effect
function confetti() {
    const colors = ['#FF6B4A', '#FFB84D', '#FF1A47'];
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '999';
        
        document.body.appendChild(confetti);
        
        const duration = 3000 + Math.random() * 1000;
        const distance = 100 + Math.random() * 200;
        const angle = Math.random() * Math.PI * 2;
        
        let elapsed = 0;
        const startTime = Date.now();
        
        function animate() {
            elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                confetti.style.top = (window.innerHeight * progress) + 'px';
                confetti.style.left = (Math.cos(angle) * distance * progress) + 'px';
                confetti.style.opacity = 1 - progress;
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        }
        
        animate();
    }
}

// Smooth Scroll Reveal
function revealOnScroll() {
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => observer.observe(el));
}

// Magnetic Button Effect
function addMagneticEffect(button) {
    const magnetic = document.createElement('div');
    magnetic.style.position = 'absolute';
    magnetic.style.top = '0';
    magnetic.style.left = '0';
    magnetic.style.width = '100%';
    magnetic.style.height = '100%';
    magnetic.style.background = 'rgba(255, 107, 74, 0.1)';
    magnetic.style.borderRadius = 'inherit';
    magnetic.style.pointerEvents = 'none';
    magnetic.style.opacity = '0';
    button.style.position = 'relative';
    button.appendChild(magnetic);
    
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        magnetic.style.left = x + 'px';
        magnetic.style.top = y + 'px';
        magnetic.style.opacity = '1';
    });
    
    button.addEventListener('mouseleave', () => {
        magnetic.style.opacity = '0';
    });
}

// Glow Follow Effect
function glowFollowCursor() {
    const elements = document.querySelectorAll('[data-glow]');
    
    document.addEventListener('mousemove', (e) => {
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            el.style.setProperty('--mouse-x', x + 'px');
            el.style.setProperty('--mouse-y', y + 'px');
        });
    });
}

// 3D Transform Effects
function init3DEffects() {
    const elements = document.querySelectorAll('[data-3d]');
    
    elements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            
            const rotateX = (y - 0.5) * 20;
            const rotateY = (x - 0.5) * -20;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

// Hover Gradient Animation
function addHoverGradient() {
    const elements = document.querySelectorAll('[data-gradient-hover]');
    
    elements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            el.style.setProperty('--gradient-x', x + 'px');
            el.style.setProperty('--gradient-y', y + 'px');
        });
    });
}

// Initialize all animations on page load
document.addEventListener('DOMContentLoaded', () => {
    initParallax();
    revealOnScroll();
    glowFollowCursor();
    init3DEffects();
    addHoverGradient();
    
    // Add magnetic effect to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        addMagneticEffect(btn);
    });
});

console.log('✓ Animaciones avanzadas cargadas');