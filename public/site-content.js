import { collection, doc, getDoc, onSnapshot, serverTimestamp, writeBatch } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { db } from './firebase-config.js';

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
        description: 'Some products are available without registration; sign in to access member-only products.',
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
        description: "Tell us about your idea. Choose the channel that works best for you and let's turn it into reality.",
        buttonLabel: 'Message on WhatsApp →',
        buttonHref: 'https://wa.me/27796355902'
    },
    footer: {
        description: 'Bending technology to create exceptional digital experiences. We build software that matters.',
        socials: [
            { label: 'WhatsApp', icon: 'WA', href: 'https://wa.me/27796355902' },
            { label: 'Email', icon: '✉', href: 'mailto:avitechcorp6355@gmail.com' },
            { label: 'Instagram', icon: '◎', href: 'https://www.instagram.com/jamesonseale?psln=eWtrdHFqeTF2dWQ0' },
            { label: 'Facebook', icon: 'f', href: 'https://www.facebook.com/share/19HbU8bq7Y/' },
            { label: 'TikTok', icon: '♪', href: 'https://www.tiktok.com/@jrsmotives?_r=1&_t=ZS-9B8Am45XqpF' },
            { label: 'Snapchat', icon: '👻', href: 'https://www.snapchat.com/add/jamesonseale?share_id=gBWGUftdIYY&locale=en-ZA' },
            { label: 'X', icon: '𝕏', href: 'https://x.com/AviTech6355' },
            { label: 'Telegram', icon: '➤', href: 'https://t.me/avitechcorp' }
        ],
        linkGroups: [
            { title: 'Services', links: [{ label: 'Web Apps', href: '#services' }, { label: 'Mobile Apps', href: '#services' }, { label: 'Custom Software', href: '#services' }, { label: 'Cloud Solutions', href: '#services' }] },
            { title: 'Company', links: [{ label: 'About', href: '#home' }, { label: 'Process', href: '#process' }, { label: 'Careers', href: '#' }, { label: 'Blog', href: '#' }] },
            { title: 'Contact', links: [{ label: 'Email AviTech', href: 'mailto:avitechcorp6355@gmail.com' }, { label: 'WhatsApp: 079 635 5902', href: 'https://wa.me/27796355902' }, { label: 'Instagram', href: 'https://www.instagram.com/jamesonseale?psln=eWtrdHFqeTF2dWQ0' }, { label: 'Telegram', href: 'https://t.me/avitechcorp' }] }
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
    const productsSection = data.products.description === 'Explore our deployed software — click any product to visit it live'
        ? { ...data.products, description: DEFAULT_SITE_CONTENT.products.description }
        : data.products;
    const legacySocialHrefs = new Set(['https://github.com', 'https://linkedin.com', 'https://twitter.com', 'mailto:hello@avitech.dev']);
    const savedSocials = Array.isArray(data.footer.socials) ? data.footer.socials : [];
    const hasLegacySocials = savedSocials.length === legacySocialHrefs.size
        && savedSocials.every(social => legacySocialHrefs.has(social.href));
    const linkGroups = Array.isArray(data.footer.linkGroups) ? data.footer.linkGroups : [];
    const hasLegacyContactLinks = linkGroups.some(group => group.title === 'Contact'
        && Array.isArray(group.links)
        && group.links.some(link => ['mailto:hello@avitech.dev', 'mailto:support@avitech.dev'].includes(link.href)));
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
    applySectionHeader('products', productsSection);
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
    const hasLegacyContactButton = data.contact.buttonHref === 'mailto:hello@avitech.dev';
    setText('contactButtonLabel', hasLegacyContactButton ? DEFAULT_SITE_CONTENT.contact.buttonLabel : data.contact.buttonLabel);
    document.getElementById('contactButton').href = safeHref(hasLegacyContactButton ? DEFAULT_SITE_CONTENT.contact.buttonHref : data.contact.buttonHref);
    setText('footerDescription', data.footer.description);
    setText('footerCopyright', data.footer.copyright);

    const socials = document.getElementById('footerSocials');
    socials.replaceChildren();
    (hasLegacySocials ? DEFAULT_SITE_CONTENT.footer.socials : savedSocials).forEach(social => {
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
    linkGroups.forEach(group => {
        const section = makeElement('div', 'footer-links');
        section.append(makeElement('h4', '', group.title));
        const list = makeElement('ul');
        const links = hasLegacyContactLinks && group.title === 'Contact'
            ? DEFAULT_SITE_CONTENT.footer.linkGroups.find(defaultGroup => defaultGroup.title === 'Contact').links
            : group.links;
        renderLinks(list, links, '');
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

function renderProduct(product, id, reviews, publicLink) {
    const card = makeElement('article', 'product-card fade-in visible');
    card.dataset.productId = id;
    card.dataset.rating = product.rating || 0;
    const header = makeElement('div', 'product-header');
    header.append(makeElement('div', 'product-icon', product.icon || '🚀'));
    const status = makeElement('div', 'product-status');
    status.append(makeElement('span', 'status-dot'), document.createTextNode(product.accessLevel === 'public' ? 'PUBLIC' : 'PREVIEW'));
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
    card.append(makeElement(
        'span',
        'product-access-label',
        product.accessLevel === 'public'
            ? 'Public · no registration'
            : product.accessLevel === 'paid' ? 'Paid subscription' : 'Free member account'
    ));

    const rating = makeElement('div', 'product-rating');
    const average = reviews.length
        ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length
        : 0;
    const stars = makeElement('span', 'review-summary-stars', reviews.length ? '★'.repeat(Math.round(average)).padEnd(5, '☆') : '☆☆☆☆☆');
    const ratingText = makeElement('span', 'rating-count', reviews.length ? `${average.toFixed(1)} / 5 · ${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'}` : 'No reviews yet');
    const reviewButton = makeElement('button', 'product-review-button', reviews.length ? 'Read reviews & rate' : 'Be the first to review');
    reviewButton.type = 'button';
    reviewButton.addEventListener('click', () => openProductReviews(id, product.name, reviews));
    rating.append(stars, ratingText, reviewButton);
    card.append(rating);

    if (product.accessLevel === 'public') {
        if (typeof publicLink === 'string' && publicLink) {
            const link = makeElement('a', 'product-link', 'Open website →');
            link.href = publicLink;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            card.append(link);
        } else {
            const message = publicLink === undefined ? 'Loading public link…' : 'Public link unavailable';
            const unavailable = makeElement('span', 'product-link product-link-disabled', message);
            unavailable.setAttribute('aria-disabled', 'true');
            card.append(unavailable);
        }
    } else {
        const link = makeElement('a', 'product-link', 'Register to access →');
        link.href = 'auth.html';
        card.append(link);
    }
    return card;
}

let productsForDisplay = [];
let reviewsForDisplay = [];
let publicProductLinks = new Map();
let publicLinkLoadId = 0;

function renderProductGrid() {
    const grid = document.getElementById('productsGrid');
    const emptyMessage = document.getElementById('noProductsMessage');
    grid.querySelectorAll('.product-card').forEach(card => card.remove());
    productsForDisplay.forEach(product => {
        const reviews = reviewsForDisplay.filter(review => review.productId === product.id);
        grid.insertBefore(renderProduct(product.data, product.id, reviews, publicProductLinks.get(product.id)), emptyMessage);
    });
    emptyMessage.hidden = productsForDisplay.length > 0;
    window.dispatchEvent(new CustomEvent('avitech-content-ready'));
}

function loadPublicProductLinks() {
    const loadId = ++publicLinkLoadId;
    publicProductLinks = new Map();
    const publicProducts = productsForDisplay.filter(product => product.data.accessLevel === 'public');
    renderProductGrid();
    if (publicProducts.length === 0) return;

    Promise.all(publicProducts.map(async product => {
        const snapshot = await getDoc(doc(db, 'productLinks', product.id));
        return [product.id, snapshot.exists() ? snapshot.data().url : null];
    })).then(entries => {
        if (loadId !== publicLinkLoadId) return;
        publicProductLinks = new Map(entries);
        renderProductGrid();
    }).catch(error => {
        if (loadId !== publicLinkLoadId) return;
        console.error('Could not load public product links from Firebase:', error);
        publicProductLinks = new Map(publicProducts.map(product => [product.id, null]));
        renderProductGrid();
        showSiteError('Public product links could not be loaded. Please try again later.');
    });
}

function subscribeToProducts() {
    onSnapshot(collection(db, 'products'), products => {
        productsForDisplay = products.docs.map(product => ({ id: product.id, data: product.data() }));
        loadPublicProductLinks();
    }, error => {
        console.error('Could not load published products from Firebase:', error);
        showSiteError('Live products could not be loaded. Please try again later.');
    });
    onSnapshot(collection(db, 'productReviews'), reviews => {
        reviewsForDisplay = reviews.docs.map(review => ({ id: review.id, ...review.data() }));
        renderProductGrid();
    }, error => {
        console.error('Could not load product reviews from Firebase:', error);
        showSiteError('Product ratings and reviews could not be loaded. Please try again later.');
    });
}

let activeReviewProduct;

function openProductReviews(productId, productName, reviews) {
    activeReviewProduct = { id: productId, name: productName };
    document.getElementById('productReviewsTitle').textContent = `Reviews for ${productName}`;
    const reviewList = document.getElementById('publicReviewList');
    reviewList.replaceChildren();
    const reviewCount = reviews.length;
    const average = reviewCount ? reviews.reduce((total, review) => total + review.rating, 0) / reviewCount : 0;
    document.getElementById('productReviewsSummary').textContent = reviewCount
        ? `${average.toFixed(1)} out of 5 from ${reviewCount} ${reviewCount === 1 ? 'review' : 'reviews'}`
        : 'No reviews yet. Be the first to share your experience.';
    reviews.slice().sort((first, second) => (second.createdAt?.toMillis?.() || 0) - (first.createdAt?.toMillis?.() || 0)).forEach(review => {
        const article = makeElement('article', 'public-review');
        const header = makeElement('div', 'public-review-header');
        const author = makeElement('strong', '', review.name);
        const stars = makeElement('span', 'public-review-stars', `${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}`);
        stars.setAttribute('aria-label', `${review.rating} out of 5 stars`);
        header.append(author, stars);
        const comment = makeElement('p', 'public-review-comment', review.comment);
        article.append(header, comment);
        if (review.reply) {
            const response = makeElement('div', 'public-review-reply');
            response.append(makeElement('strong', '', 'AviTech replied'), makeElement('p', '', review.reply));
            article.append(response);
        }
        reviewList.append(article);
    });
    document.getElementById('reviewFormStatus').textContent = '';
    document.getElementById('reviewFormStatus').classList.remove('error');
    document.getElementById('productReviewForm').reset();
    document.getElementById('productReviewsDialog').showModal();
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

    const productReviewForm = document.getElementById('productReviewForm');
    const reviewFormStatus = document.getElementById('reviewFormStatus');
    const submitReviewButton = document.getElementById('submitReviewButton');
    productReviewForm.addEventListener('submit', async event => {
        event.preventDefault();
        reviewFormStatus.textContent = '';
        reviewFormStatus.classList.remove('error');
        const formData = new FormData(productReviewForm);
        if (String(formData.get('website') || '').trim()) {
            productReviewForm.reset();
            reviewFormStatus.textContent = 'Thanks for sharing your review.';
            return;
        }
        const review = {
            productId: activeReviewProduct?.id || '',
            productName: activeReviewProduct?.name || '',
            name: String(formData.get('name') || '').trim(),
            rating: Number(formData.get('reviewRating')),
            comment: String(formData.get('comment') || '').trim(),
            reply: '',
            createdAt: serverTimestamp()
        };
        const email = String(formData.get('email') || '').trim();
        if (!activeReviewProduct || review.name.length < 2 || review.name.length > 80
            || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254
            || !Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5
            || review.comment.length < 10 || review.comment.length > 2000) {
            reviewFormStatus.textContent = 'Please provide your name, a valid email, a rating, and a review of at least 10 characters.';
            reviewFormStatus.classList.add('error');
            return;
        }

        submitReviewButton.disabled = true;
        submitReviewButton.textContent = 'Posting…';
        try {
            const reviewRef = doc(collection(db, 'productReviews'));
            const contactRef = doc(db, 'reviewContacts', reviewRef.id);
            const batch = writeBatch(db);
            batch.set(reviewRef, review);
            batch.set(contactRef, {
                productId: review.productId,
                email,
                createdAt: review.createdAt
            });
            await batch.commit();
            productReviewForm.reset();
            reviewFormStatus.textContent = 'Thanks for your review. Your rating and comment are now visible.';
        } catch (error) {
            console.error('Could not post product review:', error);
            reviewFormStatus.textContent = 'Your review could not be posted right now. Please try again later.';
            reviewFormStatus.classList.add('error');
        } finally {
            submitReviewButton.disabled = false;
            submitReviewButton.textContent = 'Post review';
        }
    });
    document.getElementById('closeProductReviews').addEventListener('click', () => {
        document.getElementById('productReviewsDialog').close();
    });
    document.getElementById('productReviewsDialog').addEventListener('click', event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
    });

    const contactForm = document.getElementById('contactForm');
    const contactFormStatus = document.getElementById('contactFormStatus');
    const contactSubmitButton = document.getElementById('contactSubmitButton');
    contactForm.addEventListener('submit', async event => {
        event.preventDefault();
        contactFormStatus.textContent = '';
        contactFormStatus.classList.remove('error');
        const formData = new FormData(contactForm);
        if (String(formData.get('companyWebsite') || '').trim()) {
            contactForm.reset();
            contactFormStatus.textContent = 'Thanks for your message. We’ll be in touch soon.';
            return;
        }

        const inquiry = {
            name: String(formData.get('name') || '').trim(),
            email: String(formData.get('email') || '').trim(),
            phone: String(formData.get('phone') || '').trim(),
            subject: String(formData.get('subject') || '').trim(),
            message: String(formData.get('message') || '').trim(),
            companyWebsite: '',
            status: 'new',
            createdAt: serverTimestamp()
        };
        if (inquiry.name.length < 2 || inquiry.name.length > 100
            || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inquiry.email) || inquiry.email.length > 254
            || inquiry.phone.length > 30 || inquiry.subject.length < 3 || inquiry.subject.length > 120
            || inquiry.message.length < 10 || inquiry.message.length > 5000) {
            contactFormStatus.textContent = 'Please check the form. Include your name, a valid email, a subject, and a message of at least 10 characters.';
            contactFormStatus.classList.add('error');
            return;
        }

        contactSubmitButton.disabled = true;
        contactSubmitButton.textContent = 'Sending…';
        try {
            await addDoc(collection(db, 'inquiries'), inquiry);
            contactForm.reset();
            contactFormStatus.textContent = 'Thanks for reaching out. Your enquiry has been sent to AviTech.';
        } catch (error) {
            console.error('Could not send contact enquiry:', error);
            contactFormStatus.textContent = 'Your message could not be sent right now. Please try WhatsApp or email instead.';
            contactFormStatus.classList.add('error');
        } finally {
            contactSubmitButton.disabled = false;
            contactSubmitButton.innerHTML = 'Send enquiry <span aria-hidden="true">→</span>';
        }
    });

    onSnapshot(doc(db, 'site', 'home'), snapshot => {
        if (snapshot.exists() && snapshot.data().content) renderContent(snapshot.data().content);
    }, error => {
        console.error('Could not load published homepage content from Firebase:', error);
        showSiteError('Live homepage updates could not be loaded. Showing the saved site copy.');
    });

}
