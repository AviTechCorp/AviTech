import { onAuthStateChanged, reload, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
    collection,
    doc,
    getDoc,
    getDocs,
    serverTimestamp,
    setDoc
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { ADMIN_EMAIL, auth, db } from './firebase-config.js';

const memberStatus = document.getElementById('memberStatus');
const memberSignInLink = document.getElementById('memberSignInLink');
const memberAccountBar = document.getElementById('memberAccountBar');
const memberAdminLink = document.getElementById('memberAdminLink');
const memberProductsSection = document.getElementById('memberProductsSection');
const memberProductGrid = document.getElementById('memberProductGrid');

function setStatus(message, isError = false) {
    memberStatus.textContent = message;
    memberStatus.classList.toggle('error', isError);
}

function renderProduct(product, url, locked) {
    const card = document.createElement('article');
    card.className = 'member-product-card';
    const icon = document.createElement('span');
    icon.className = 'member-product-icon';
    icon.textContent = product.icon || '🚀';
    const heading = document.createElement('h3');
    heading.textContent = product.name;
    const description = document.createElement('p');
    description.textContent = product.description || 'No description provided.';
    const access = document.createElement('span');
    access.className = 'product-access-label';
    access.textContent = product.accessLevel === 'public'
        ? 'Public · no registration'
        : product.accessLevel === 'paid' ? 'Paid subscription' : 'Free member account';
    card.append(icon, heading, description, access);

    if (locked) {
        const notice = document.createElement('p');
        notice.className = 'member-product-notice';
        notice.textContent = 'A paid subscription is required. Contact AviTech to arrange access.';
        card.append(notice);
    } else if (url) {
        const link = document.createElement('a');
        link.className = 'portal-submit';
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Open product';
        card.append(link);
    } else {
        const notice = document.createElement('p');
        notice.className = 'member-product-notice';
        notice.textContent = 'This product link is not available yet. Please contact AviTech.';
        card.append(notice);
    }
    return card;
}

async function showMemberProducts(user, isAdmin) {
    let subscriptionActive = isAdmin;
    if (!isAdmin) {
        const profileRef = doc(db, 'userAccess', user.uid);
        let profileSnapshot = await getDoc(profileRef);
        if (!profileSnapshot.exists()) {
            if (!user.email) throw new Error('Your account does not have an email address for member access.');
            await setDoc(profileRef, {
                email: user.email.toLowerCase(),
                subscriptionActive: false,
                createdAt: serverTimestamp()
            });
            profileSnapshot = await getDoc(profileRef);
        }
        subscriptionActive = profileSnapshot.data().subscriptionActive === true;
    }

    document.getElementById('memberEmail').textContent = user.email || '';
    document.getElementById('memberPlanBadge').textContent = isAdmin
        ? 'Administrator access'
        : subscriptionActive ? 'Subscription active' : 'Free account';
    document.getElementById('memberIntro').textContent = isAdmin
        ? 'Your administrator account can access public, free, and subscription products.'
        : subscriptionActive
        ? 'Your account has access to public, free, and subscription products.'
        : 'Your account has access to public and free products. Paid products require an active subscription.';
    memberAdminLink.hidden = !isAdmin;
    memberAccountBar.hidden = false;
    memberSignInLink.hidden = true;
    memberProductsSection.hidden = false;
    memberProductGrid.replaceChildren();

    const productsSnapshot = await getDocs(collection(db, 'products'));
    const products = productsSnapshot.docs.map(product => ({
        id: product.id,
        ...product.data()
    }));
    if (products.length === 0) {
        setStatus('No products are available yet.');
        return;
    }

    const cards = await Promise.all(products.map(async product => {
        const locked = product.accessLevel === 'paid' && !subscriptionActive;
        if (locked) return renderProduct(product, '', true);
        const linkSnapshot = await getDoc(doc(db, 'productLinks', product.id));
        return renderProduct(product, linkSnapshot.exists() ? linkSnapshot.data().url : '', false);
    }));
    memberProductGrid.append(...cards);
    setStatus(subscriptionActive
        ? 'Your account has access to public, free, and subscription products.'
        : 'Your account has access to public and free products. Paid products are shown as locked.');
}

document.getElementById('memberSignOut').addEventListener('click', async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error('Could not sign out from the member area:', error);
        setStatus(error.message || 'Could not sign out.', true);
    }
});

onAuthStateChanged(auth, async user => {
    memberProductsSection.hidden = true;
    memberAccountBar.hidden = true;
    memberAdminLink.hidden = true;
    memberProductGrid.replaceChildren();
    if (!user) {
        setStatus('Sign in with a verified account to access your products.');
        memberSignInLink.hidden = false;
        return;
    }

    memberSignInLink.hidden = true;
    setStatus('Checking your account…');
    try {
        await reload(user);
        await user.getIdToken(true);
        if (!user.emailVerified) {
            setStatus('Verify your email address before accessing member content.', true);
            memberSignInLink.hidden = false;
            return;
        }
        await showMemberProducts(user, user.email?.toLowerCase() === ADMIN_EMAIL);
    } catch (error) {
        console.error('Could not load member content:', error);
        setStatus(error.message || 'Member content could not be loaded.', true);
    }
});
