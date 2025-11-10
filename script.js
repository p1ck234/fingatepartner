// Language switching
let currentLang = localStorage.getItem('language') || 'ru';

function getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current && current[key], obj);
}

function translatePage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    
    const t = translations[lang];
    if (!t) return;
    
    // Update title
    const titleElement = document.querySelector('title[data-translate="title"]');
    if (titleElement && t.title) {
        titleElement.textContent = t.title;
    }
    
    // Update all elements with data-translate
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const value = getNestedValue(t, key);
        if (value) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else {
                element.textContent = value;
            }
        }
    });
    
    // Update active language button
    document.querySelectorAll('.lang').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Reinitialize icons after translation
    setTimeout(reinitializeIcons, 100);
}

// Make translatePage available globally
window.translatePage = translatePage;

// Initialize language
translatePage(currentLang);

// Language switcher event listeners
document.querySelectorAll('.lang').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const lang = this.getAttribute('data-lang');
        translatePage(lang);
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Button click handlers
document.querySelectorAll('.btn-primary, .btn-gradient, .btn-nav').forEach(button => {
    button.addEventListener('click', function(e) {
        const buttonText = this.textContent.trim();
        if (buttonText.includes('Начать сотрудничество') || 
            buttonText.includes('Start cooperation') || 
            buttonText.includes('Együttműködés indítása') ||
            buttonText.includes('Связаться') ||
            buttonText.includes('Contact') ||
            buttonText.includes('Kapcsolat')) {
            e.preventDefault();
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// "Learn more" button handler
document.querySelectorAll('.btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const howItWorksSection = document.querySelector('#how-it-works');
        if (howItWorksSection) {
            howItWorksSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll('.about-card, .bank-card, .step-item, .contact-method-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Reinitialize Lucide icons after page load and language change
function reinitializeIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
        // Force white color for bank icons and other white icons
        document.querySelectorAll('.bank-icon[data-lucide] svg, .step-icon[data-lucide] svg, .card-icon[data-lucide] svg').forEach(svg => {
            svg.setAttribute('stroke', 'white');
            svg.setAttribute('fill', 'none');
            svg.style.stroke = 'white';
            svg.style.fill = 'none';
        });
    }
}

// Reinitialize after DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', reinitializeIcons);
} else {
    setTimeout(reinitializeIcons, 200);
}


