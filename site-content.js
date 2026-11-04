import { collection, doc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { ADMIN_EMAIL, auth, db } from './firebase-config.js';

export const DEFAULT_SITE_CONTENT = {
    pageTitle: 'AviTech - Tech Bender',
    navigation: {
        items: [
            { label: 'Services', href: '#services' },
            { label: 'Live Products', href: '#live-products' },
            { label: 'Tech Stack', href: '#tech' },
            { label: 'Process', href: '#process' },
            { label: 'Contact', href: '#contact' }
        ],
        ctaLabel: 'Get Started',
        ctaHref: '#contact',
        searchPlaceholder: 'Search...',
        scrollText: 'Scroll to explore'
    },
    hero: {
        badge: 'Software Engineering Excellence',
        titleLead: 'We ',
        titleAccent: 'Bend',
        titleMiddle: ' Technology',
        titleEnd: 'To Your Will',
        slogan: 'Tech Bender',
        description: 'From concept to deployment, we craft cutting-edge software solutions that transform ideas into powerful digital experiences.',
        primaryLabel: 'Explore Services →',
        primaryHref: '#services',
        secondaryLabel: 'View Live Products',
        secondaryHref: '#live-products'
    },
    stats: [
        { value: '50', suffix: '+', label: 'Projects Delivered' },
        { value: '100', suffix: '%', label: 'Client Satisfaction' },
        { value: '24', suffix: '/7', label: 'Support Available' },
        { value: '5', suffix: '+', label: 'Years Experience' }
    ],
    services: {
        titleLead: 'What We ',
        titleAccent: 'Build',
        description: 'End-to-end software solutions tailored to your unique business needs',
        items: [
            { icon: '💻', title: 'Web Applications', description: 'Scalable, responsive web apps built with modern frameworks. From SaaS platforms to complex enterprise solutions.', tags: ['React', 'Node.js', 'Next.js'] },
            { icon: '📱', title: 'Mobile Apps', description: 'Native and cross-platform mobile applications that deliver seamless user experiences on iOS and Android.', tags: ['React Native', 'Flutter', 'Swift'] },
            { icon: '⚙️', title: 'Custom Software', description: 'Bespoke software solutions designed to solve your specific business challenges and automate workflows.', tags: ['Python', 'Go', 'Automation'] },
            { icon: '🌐', title: 'Websites', description: 'Stunning, high-performance websites that captivate visitors and convert them into loyal customers.', tags: ['WordPress', 'Webflow', 'Custom'] },
            { icon: '☁️', title: 'Cloud Solutions', description: 'Cloud architecture, migration, and DevOps services to scale your infrastructure efficiently.', tags: ['AWS', 'Docker', 'Kubernetes'] },
            { icon: '🤖', title: 'AI Integration', description: 'Smart AI-powered features and automation that give your product a competitive edge.', tags: ['OpenAI', 'ML', 'NLP'] },
            { icon: '⚡', title: 'Trading Bots', description: 'Automated trading strategies developed to execute trades 24/7 based on predefined rules and algorithms.', tags: ['MQL5', 'Python', 'API Trading'] }
        ]
    },
    products: {
        titleLead: 'Live ',
        titleAccent: 'Products',
        description: 'Explore our deployed software — click any product to visit it live',
        emptyMessage: 'No products have been published yet.',
        noResultsMessage: 'No products found matching your search.'
    },
    technologies: {
        titleLead: 'Our ',
        titleAccent: 'Tech Stack',
        description: 'We use battle-tested technologies to build robust solutions',
        items: [
            { icon: '⚛️', label: 'React' },
            { icon: '🟢', label: 'Node.js' },
            { icon: '🐍', label: 'Python' },
            { icon: '📘', label: 'TypeScript' },
            { icon: '🐳', label: 'Docker' },
            { icon: '☁️', label: 'AWS' },
            { icon: '🗄️', label: 'PostgreSQL' },
            { icon: '🔥', label: 'Firebase' },
            { icon: '📈', label: 'MQL5' }
        ]
    },
    process: {
        titleLead: 'How We ',
        titleAccent: 'Work',
        description: 'A streamlined process from idea to launch',
        steps: [
            { title: 'Discovery & Strategy', description: 'We dive deep into your requirements, analyze the market, and craft a strategic roadmap that aligns with your business goals.' },
            { title: 'Design & Prototyping', description: 'Creating intuitive wireframes and interactive prototypes to visualize the user experience before a single line of code is written.' },
            { title: 'Development', description: 'Agile development with regular sprints, code reviews, and continuous integration to ensure high-quality deliverables.' },
            { title: 'Testing & QA', description: 'Rigorous testing across devices and scenarios to ensure your product is bug-free and performs flawlessly.' },
            { title: 'Launch & Support', description: 'Smooth deployment to production with monitoring, analytics setup, and ongoing maintenance to keep everything running.' }
        ]
    },
    contact: {
        titleLead: 'Ready to ',
        titleAccent: 'Bend Tech',
        titleEnd: '?',
        description: "Let's discuss your next project and turn your vision into reality.",
        buttonLabel: 'Get In Touch →',
        buttonHref: 'mailto:hello@avitech.dev'
    },
    footer: {
        description: 'Bending technology to create exceptional digital experiences. We build software that matters.',
        socials: [
            { label: 'GitHub', icon: '🐙', href: 'https://github.com' },
            { label: 'LinkedIn', icon: '💼', href: 'https://linkedin.com' },
            { label: 'Twitter', icon: '🐦', href: 'https://twitter.com' },
            { label: 'Email', icon: '✉️', href: 'mailto:hello@avitech.dev' }
        ],
        linkGroups: [
            { title: 'Services', links: [{ label: 'Web Apps', href: '#services' }, { label: 'Mobile Apps', href: '#services' }, { label: 'Custom Software', href: '#services' }, { label: 'Cloud Solutions', href: '#services' }] },
            { title: 'Company', links: [{ label: 'About', href: '#home' }, { label: 'Process', href: '#process' }, { label: 'Careers', href: '#' }, { label: 'Blog', href: '#' }] },
            { title: 'Contact', links: [{ label: 'hello@avitech.dev', href: 'mailto:hello@avitech.dev' }, { label: 'Schedule a Call', href: '#contact' }, { label: 'Support', href: 'mailto:support@avitech.dev' }] }
        ],
        copyright: '© 2026 AviTech. All rights reserved. Tech Bender.'
    }
};

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value ?? '';
}

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function safeHref(value) {
    const href = String(value || '').trim();
    if (/^#[a-z0-9_-]*$/i.test(href)) return href;
    try {
        const url = new URL(href, window.location.origin);
        if (['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) return href;
    } catch (error) {
        console.error('Invalid homepage link in published content:', error);
    }
    return '#';
}

function renderLinks(container, links, itemClass) {
    container.replaceChildren();
    (Array.isArray(links) ? links : []).forEach((item, index) => {
        const li = makeElement('li', itemClass);
        const anchor = makeElement('a', '', item.label);
        anchor.href = safeHref(item.href);
        if (/^https?:/i.test(anchor.href)) {
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
        }
        li.append(anchor);
        container.append(li);
    });
}

function renderContent(content) {
    const data = content || DEFAULT_SITE_CONTENT;
    const applySectionHeader = (prefix, section) => {
        setText(`${prefix}TitleLead`, section.titleLead);
        setText(`${prefix}TitleAccent`, section.titleAccent);
        setText(`${prefix}Description`, section.description);
    };

    document.title = data.pageTitle;
    renderLinks(document.getElementById('navLinks'), data.navigation.items, '');
    setText('navigationCta', data.navigation.ctaLabel);
    document.getElementById('navigationCta').href = safeHref(data.navigation.ctaHref);
    document.getElementById('siteSearchInput').placeholder = data.navigation.searchPlaceholder;
    setText('scrollText', data.navigation.scrollText);
    setText('heroBadge', data.hero.badge);
    setText('heroTitleLead', data.hero.titleLead);
    setText('heroTitleAccent', data.hero.titleAccent);
    setText('heroTitleMiddle', data.hero.titleMiddle);
    setText('heroTitleEnd', data.hero.titleEnd);
    setText('heroDescription', data.hero.description);
    setText('heroPrimaryLabel', data.hero.primaryLabel);
    document.getElementById('heroPrimaryLink').href = safeHref(data.hero.primaryHref);
    setText('heroSecondaryLabel', data.hero.secondaryLabel);
    document.getElementById('heroSecondaryLink').href = safeHref(data.hero.secondaryHref);
    applySectionHeader('services', data.services);
    applySectionHeader('products', data.products);
    applySectionHeader('technologies', data.technologies);
    applySectionHeader('process', data.process);
    setText('noProductsMessage', data.products.emptyMessage);
    setText('noResultsMessage', data.products.noResultsMessage);

    const statsGrid = document.getElementById('statsGrid');
    statsGrid.replaceChildren();
    data.stats.forEach((stat, index) => {
        const item = makeElement('div', `stat-item fade-in${index ? ` stagger-${Math.min(index, 3)}` : ''}`);
        const number = makeElement('span', 'stat-number', '0');
        number.dataset.target = stat.value;
        number.dataset.suffix = stat.suffix;
        item.append(number, makeElement('span', 'stat-label', stat.label));
        statsGrid.append(item);
    });

    const servicesGrid = document.getElementById('servicesGrid');
    servicesGrid.replaceChildren();
    data.services.items.forEach((service, index) => {
        const card = makeElement('div', `service-card fade-in${index ? ` stagger-${Math.min(index, 3)}` : ''}`);
        card.append(makeElement('div', 'service-icon', service.icon), makeElement('h3', '', service.title), makeElement('p', '', service.description));
        const tags = makeElement('div', 'service-tags');
        service.tags.forEach(tag => tags.append(makeElement('span', 'service-tag', tag)));
        card.append(tags);
        servicesGrid.append(card);
    });

    const techGrid = document.getElementById('techGrid');
    techGrid.replaceChildren();
    data.technologies.items.forEach((technology, index) => {
        const item = makeElement('div', `tech-item fade-in${index ? ` stagger-${Math.min(index, 3)}` : ''}`);
        item.append(makeElement('span', 'tech-icon', technology.icon), makeElement('span', '', technology.label));
        techGrid.append(item);
    });

    const processSteps = document.getElementById('processSteps');
    processSteps.replaceChildren();
    data.process.steps.forEach((step, index) => {
        const item = makeElement('div', 'process-step fade-in');
        item.append(makeElement('div', 'step-number', String(index + 1)));
        const body = makeElement('div', 'step-content');
        body.append(makeElement('h3', '', step.title), makeElement('p', '', step.description));
        item.append(body);
        processSteps.append(item);
    });

    setText('contactTitleLead', data.contact.titleLead);
    setText('contactTitleAccent', data.contact.titleAccent);
    setText('contactTitleEnd', data.contact.titleEnd);
    setText('contactDescription', data.contact.description);
    setText('contactButtonLabel', data.contact.buttonLabel);
    document.getElementById('contactButton').href = safeHref(data.contact.buttonHref);
    setText('footerDescription', data.footer.description);
    setText('footerCopyright', data.footer.copyright);

    const socials = document.getElementById('footerSocials');
    socials.replaceChildren();
    data.footer.socials.forEach(social => {
        const link = makeElement('a');
        link.append(makeElement('span', '', social.icon));
        link.href = safeHref(social.href);
        link.title = social.label;
        link.setAttribute('aria-label', social.label);
        if (/^https?:/i.test(link.href)) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
        socials.append(link);
    });

    const footerGroups = document.getElementById('footerLinkGroups');
    footerGroups.replaceChildren();
    data.footer.linkGroups.forEach(group => {
        const section = makeElement('div', 'footer-links');
        section.append(makeElement('h4', '', group.title));
        const list = makeElement('ul');
        renderLinks(list, group.links, '');
        section.append(list);
        footerGroups.append(section);
    });

    document.getElementById('typing-text').textContent = '';
    document.getElementById('typing-text').dataset.slogan = data.hero.slogan;
    startTypingEffect();
    window.dispatchEvent(new CustomEvent('avitech-content-ready'));
}

const productTypeLabels = {
    'web-app': ['🌐', 'Web App'],
    'mobile-app': ['📱', 'Mobile App'],
    website: ['🌐', 'Website'],
    'desktop-app': ['💻', 'Desktop App'],
    api: ['🔌', 'API Service'],
    saas: ['☁️', 'SaaS Platform'],
    other: ['⚡', 'Other']
};

function renderProduct(product, id) {
    const card = makeElement('article', 'product-card fade-in visible');
    card.dataset.productId = id;
    card.dataset.rating = product.rating || 0;
    const header = makeElement('div', 'product-header');
    header.append(makeElement('div', 'product-icon', product.icon || '🚀'));
    const status = makeElement('div', 'product-status');
    status.append(makeElement('span', 'status-dot'), document.createTextNode('LIVE'));
    header.append(status);
    card.append(header, makeElement('h3', '', product.name), makeElement('p', 'product-desc', product.description || 'No description provided.'));

    const meta = makeElement('div', 'product-meta');
    const type = productTypeLabels[product.type] || productTypeLabels.other;
    const typeLabel = makeElement('span', 'product-type');
    typeLabel.append(makeElement('span', 'product-type-icon', type[0]), document.createTextNode(type[1]));
    const tags = makeElement('div', 'product-tags');
    (Array.isArray(product.tags) ? product.tags : []).forEach(tag => tags.append(makeElement('span', 'product-tag', tag)));
    meta.append(typeLabel, tags);
    card.append(meta);

    const rating = makeElement('div', 'product-rating');
    rating.append(makeElement('span', '', '★'.repeat(product.rating || 0) + '☆'.repeat(5 - (product.rating || 0))), makeElement('span', 'rating-count', ''));
    card.append(rating);

    const link = makeElement('a', 'product-link', 'Visit Live Site →');
    link.href = safeHref(product.link);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    card.append(link);
    return card;
}

function subscribeToProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyMessage = document.getElementById('noProductsMessage');
    onSnapshot(collection(db, 'products'), products => {
        grid.querySelectorAll('.product-card').forEach(card => card.remove());
        products.forEach(product => grid.insertBefore(renderProduct(product.data(), product.id), emptyMessage));
        emptyMessage.hidden = products.size > 0;
        window.dispatchEvent(new CustomEvent('avitech-content-ready'));
    }, error => {
        console.error('Could not load published products from Firebase:', error);
        showSiteError('Live products could not be loaded. Please try again later.');
    });
}

function showSiteError(message) {
    const status = document.getElementById('siteStatus');
    status.textContent = message;
    status.hidden = false;
}

let typingTimer;
function startTypingEffect() {
    const element = document.getElementById('typing-text');
    const text = element.dataset.slogan || '';
    let index = 0;
    let deleting = false;
    window.clearTimeout(typingTimer);
    const tick = () => {
        if (deleting) {
            index -= 1;
            element.textContent = text.substring(0, index);
        } else {
            index += 1;
            element.textContent = text.substring(0, index);
        }
        let delay = deleting ? 100 : 200;
        if (!deleting && index === text.length) {
            delay = 2000;
            deleting = true;
        } else if (deleting && index === 0) {
            deleting = false;
            delay = 500;
        }
        typingTimer = window.setTimeout(tick, delay);
    };
    if (text) tick();
}

if (document.getElementById('navLinks')) {
    renderContent(DEFAULT_SITE_CONTENT);
    subscribeToProducts();

    onSnapshot(doc(db, 'site', 'home'), snapshot => {
        if (snapshot.exists() && snapshot.data().content) renderContent(snapshot.data().content);
    }, error => {
        console.error('Could not load published homepage content from Firebase:', error);
        showSiteError('Live homepage updates could not be loaded. Showing the saved site copy.');
    });

    onAuthStateChanged(auth, user => {
        const accountLink = document.getElementById('accountLink');
        if (!accountLink) return;
        if (user && user.email?.toLowerCase() === ADMIN_EMAIL && user.emailVerified) {
            accountLink.textContent = 'Admin';
            accountLink.href = 'admin.html';
        } else {
            accountLink.textContent = 'Account';
            accountLink.href = 'auth.html';
        }
    });
}
