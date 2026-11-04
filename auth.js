import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithEmailAndPassword
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { auth } from './firebase-config.js';

const form = document.getElementById('authForm');
const status = document.getElementById('authStatus');
const heading = document.getElementById('authHeading');
const submit = document.getElementById('authSubmit');
const password = document.getElementById('authPassword');
const email = document.getElementById('authEmail');
const resetButton = document.getElementById('resetPassword');
const resendButton = document.getElementById('resendVerification');
let mode = 'signin';

function emailActionSettings(returnPath) {
    if (window.location.hostname !== 'avitechcorp.github.io') return undefined;
    return { url: new URL(returnPath, window.location.href).href };
}

function showStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle('error', isError);
}

function setMode(nextMode) {
    mode = nextMode;
    const registering = mode === 'register';
    heading.textContent = registering ? 'Create your account' : 'Welcome back';
    submit.textContent = registering ? 'Create account' : 'Sign in';
    document.getElementById('showSignIn').classList.toggle('active', !registering);
    document.getElementById('showRegister').classList.toggle('active', registering);
    password.autocomplete = registering ? 'new-password' : 'current-password';
    resetButton.hidden = registering;
    showStatus('');
}

document.getElementById('showSignIn').addEventListener('click', () => setMode('signin'));
document.getElementById('showRegister').addEventListener('click', () => setMode('register'));

form.addEventListener('submit', async event => {
    event.preventDefault();
    submit.disabled = true;
    showStatus('');
    try {
        const address = email.value.trim();
        if (mode === 'register') {
            const credential = await createUserWithEmailAndPassword(auth, address, password.value);
            await sendEmailVerification(credential.user, emailActionSettings('auth.html'));
            await auth.signOut();
            setMode('signin');
            showStatus('Account created. Check your email and verify it before signing in. The specified admin email receives admin access only after verification; all other accounts are standard user accounts.');
        } else {
            const credential = await signInWithEmailAndPassword(auth, address, password.value);
            if (!credential.user.emailVerified) {
                showStatus('Please verify your email using the link we sent before continuing.', true);
                resendButton.hidden = false;
                return;
            }
            window.location.assign(credential.user.email?.toLowerCase() === 'avitechcorp6355@gmail.com' ? 'admin.html' : 'index.html');
        }
    } catch (error) {
        console.error('Account operation failed:', error);
        showStatus(error.message || 'The account request could not be completed.', true);
    } finally {
        submit.disabled = false;
    }
});

resendButton.addEventListener('click', async () => {
    if (!auth.currentUser) {
        showStatus('Sign in to the unverified account first.', true);
        return;
    }
    try {
        await sendEmailVerification(auth.currentUser, emailActionSettings('auth.html'));
        showStatus('A new verification email has been sent.');
    } catch (error) {
        console.error('Could not resend verification email:', error);
        showStatus(error.message || 'The verification email could not be sent.', true);
    }
});

resetButton.addEventListener('click', async () => {
    const address = email.value.trim();
    if (!address) {
        showStatus('Enter your email address first, then choose Forgot password.', true);
        email.focus();
        return;
    }
    try {
        await sendPasswordResetEmail(auth, address, emailActionSettings('auth.html'));
        showStatus('If an account exists for that address, a password reset email has been sent.');
    } catch (error) {
        console.error('Password reset request failed:', error);
        showStatus(error.message || 'The password reset email could not be sent.', true);
    }
});

onAuthStateChanged(auth, user => {
    resendButton.hidden = !user || user.emailVerified;
});
