# Firebase setup

The site uses Firebase Authentication (email/password) and Cloud Firestore. The Firebase web configuration in `firebase-config.js` is public client configuration; Firestore Security Rules protect all writes.

## Firebase Console

1. In **Authentication → Sign-in method**, enable **Email/Password**.
2. In **Authentication → Settings → Authorized domains**, add `avitechcorp.github.io` (the hostname only; do not include `https://` or `/AviTech/`). This authorizes GitHub Pages as a continue URL for verification and password-reset emails.
3. Ensure Cloud Firestore is created in the `avitech-ba800` project.
4. Publish `firestore.rules` in **Firestore Database → Rules**, or deploy it with the Firebase CLI as described below.
5. In **Authentication → Templates**, review the email verification template and sender details.

The only administrator is `avitechcorp6355@gmail.com`. Create an account with that address and verify it from the mailbox. Other verified email accounts can sign in as standard users but cannot publish homepage content or products. Never add a service-account key to this website.

## Local preview and GitHub Pages deployment

Firebase Auth and Firestore require an HTTP origin; opening the HTML files directly with `file://` will not work. Use VS Code Live Server for local preview. Email verification and password-reset links return to the GitHub Pages account page when used on the deployed site. For local preview, those email actions use Firebase's default action URL; return to the local site after completing the action.

The public homepage entry point is `index.html`, so the project site is available at `https://avitechcorp.github.io/AviTech/`. In the GitHub repository, open **Settings → Pages** and publish the root of the branch containing these files (or configure a GitHub Actions workflow). The remaining pages and assets use relative paths and work under the `/AviTech/` project-site prefix.

Publishing GitHub Pages does not deploy Firestore rules. Install the Firebase CLI if needed (`npm install -g firebase-tools`), sign in, then run this command from this folder to publish the rules:

```powershell
firebase login
firebase deploy --only firestore:rules
```

The included `.firebaserc` targets `avitech-ba800`; review it before deploying if you use a different Firebase project. GitHub Pages serves the static site; Firebase is used for Authentication and Firestore.

## Data access

- `site/home` is publicly readable and writable only by the verified admin email.
- `products` is publicly readable; only the verified admin may create, update, or delete products.
- `inquiries` accepts new, size- and format-validated contact form submissions; only the verified admin may read, mark read/unread, or delete them. The inbox streams new messages while the admin dashboard is open.
- All other Firestore documents are denied by the rules.
- Homepage and product changes stream to visitors who already have the page open, as well as appearing on later visits.

The contact form delivers messages to the Firestore inbox in the admin dashboard; it does not send an email notification. Public submissions are limited by Firestore Rules, but this static-site setup does not provide server-side rate limiting. If the form receives spam, add Firebase App Check or move submissions behind a rate-limited trusted backend.

If you change the administrator email later, update it in both `firebase-config.js` and `firestore.rules` before deploying the rules.
