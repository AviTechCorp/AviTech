// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;
const savedTheme = localStorage.getItem('avitech-theme') || 'dark';
body.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);
themeToggle.addEventListener('click', () => {
    const newTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('avitech-theme', newTheme);
    updateThemeIcon(newTheme);
    initParticles();
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
}

// Animated hero particles
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const count = Math.min(100, Math.floor(canvas.width * canvas.height / 10000));
    for (let i = 0; i < count; i++) particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    particles.forEach((particle, index) => {
        particles.slice(index + 1).forEach(other => {
            const dx = particle.x - other.x;
            const dy = particle.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 150) {
                ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distance / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(other.x, other.y);
                ctx.stroke();
            }
        });
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Scroll and stat animations
const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const target = Number.parseInt(element.dataset.target, 10);
        const suffix = element.dataset.suffix || '';
        if (!Number.isFinite(target)) {
            element.textContent = `${element.dataset.target || ''}${suffix}`;
            statObserver.unobserve(element);
            return;
        }
        let current = 0;
        const increment = target / 50;
        const timer = window.setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = `${target}${suffix}`;
                window.clearInterval(timer);
            } else {
                element.textContent = `${Math.floor(current)}${suffix}`;
            }
        }, 30);
        statObserver.unobserve(element);
    });
}, { threshold: 0.5 });

function observeAnimations(root = document) {
    root.querySelectorAll('.fade-in:not([data-fade-observed])').forEach(element => {
        element.dataset.fadeObserved = 'true';
        fadeObserver.observe(element);
    });
    root.querySelectorAll('.stat-number:not([data-stat-observed])').forEach(element => {
        element.dataset.statObserved = 'true';
        statObserver.observe(element);
    });
}

observeAnimations();
new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
        if (node instanceof Element) {
            if (node.matches('.fade-in, .stat-number')) observeAnimations(node.parentElement || document);
            observeAnimations(node);
        }
    }));
}).observe(document.body, { childList: true, subtree: true });

// Navbar and smooth scrolling
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));
document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    const target = href && href.length > 1 ? document.querySelector(href) : null;
    if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

// Mobile navigation
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
navLinks.addEventListener('click', () => navLinks.classList.remove('active'));

// Back-to-top button
const backToTopBtn = document.getElementById('backToTopBtn');
window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 300);
});

// Navbar search
const searchBtn = document.getElementById('searchBtn');
const navSearch = document.getElementById('navSearch');
const searchInput = document.getElementById('siteSearchInput');
const noResultsMessage = document.getElementById('noResultsMessage');

searchBtn.addEventListener('click', () => {
    navSearch.classList.toggle('active');
    if (navSearch.classList.contains('active')) searchInput.focus();
});

function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const noProductsMessage = document.getElementById('noProductsMessage');
    const cards = Array.from(document.querySelectorAll('.product-card'));
    if (!query) {
        noResultsMessage.hidden = true;
        cards.forEach(card => { card.style.display = 'flex'; });
        noProductsMessage.hidden = cards.length > 0;
        return;
    }

    const sections = {
        services: '#services',
        products: '#live-products',
        tech: '#tech',
        process: '#process',
        contact: '#contact'
    };
    if (sections[query]) {
        document.querySelector(sections[query]).scrollIntoView({ behavior: 'smooth' });
        searchInput.value = '';
        navSearch.classList.remove('active');
        return;
    }

    let foundProduct = false;
    cards.forEach(card => {
        const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
        const description = (card.querySelector('.product-desc')?.textContent || '').toLowerCase();
        const tags = Array.from(card.querySelectorAll('.product-tag'))
            .map(tag => tag.textContent.toLowerCase())
            .join(' ');
        const matches = name.includes(query) || description.includes(query) || tags.includes(query);
        card.style.display = matches ? 'flex' : 'none';
        if (matches) foundProduct = true;
    });
    noResultsMessage.hidden = foundProduct;
    noProductsMessage.hidden = true;
}

searchInput.addEventListener('keyup', event => {
    if (event.key === 'Enter' || searchInput.value.trim() === '') handleSearch();
});
window.addEventListener('avitech-content-ready', () => {
    observeAnimations();
    if (searchInput.value.trim()) handleSearch();
});
