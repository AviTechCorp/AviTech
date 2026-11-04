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

### Product reviews and reply email

Visitors can rate and review published products without creating an account. Their display name, rating, comment, and AviTech reply are public; their email is stored separately in `reviewContacts` and is readable only by the verified administrator and trusted Cloud Function. The admin dashboard displays reviews and sends an email notification when you reply.

Email delivery uses a Firebase callable Cloud Function and Resend; the Resend key is never placed in the public website. Set up a Resend account, verify a sending domain that you control and can configure through DNS (the `github.io` hosting address is not a sending domain), and create an API key. Firebase Cloud Functions deployment requires the Firebase project to use the **Blaze** pay-as-you-go billing plan; function usage may incur charges. From this folder, configure the secrets when prompted:

```powershell
firebase functions:secrets:set RESEND_API_KEY
firebase functions:secrets:set RESEND_FROM_EMAIL
```

For `RESEND_FROM_EMAIL`, enter a sender such as `AviTech <reviews@your-verified-domain.example>` using the domain you verified in Resend.

Publishing GitHub Pages does not deploy Firestore rules or Cloud Functions. Install the Firebase CLI if needed (`npm install -g firebase-tools`), sign in, then run:

```powershell
firebase login
firebase deploy --only firestore:rules,functions:sendReviewReplyEmail
```

The included `.firebaserc` targets `avitech-ba800`; review it before deploying if you use a different Firebase project. GitHub Pages serves the static site; Firebase is used for Authentication, Firestore, and the reply-email function.

The callable is configured for `us-central1` and allows the deployed GitHub Pages origin plus the current VS Code Live Server origins `http://127.0.0.1:5501` and `http://localhost:5501`. If you change your local preview port, add its exact origin to `cors` in `functions/index.js` and redeploy. A preflight request returning HTTP 404 means the function is not deployed at that URL (or is deployed in another region); deploy it to `avitech-ba800` and confirm `sendReviewReplyEmail` appears under **Functions** in Firebase Console.

## Data access

- `site/home` is publicly readable and writable only by the verified admin email.
- `products` is publicly readable; only the verified admin may create, update, or delete products.
- `productReviews` is publicly readable and accepts validated reviews only when an accompanying private contact document is submitted atomically. Only the verified admin can publish replies or delete reviews.
- `reviewContacts` contains reviewer email addresses and is readable only by the verified administrator and the trusted email function.
- `inquiries` accepts new, size- and format-validated contact form submissions; only the verified admin may read, mark read/unread, or delete them. The inbox streams new messages while the admin dashboard is open.
- All other Firestore documents are denied by the rules.
- Homepage and product changes stream to visitors who already have the page open, as well as appearing on later visits.

The contact form delivers messages to the Firestore inbox in the admin dashboard; it does not send an email notification. Public reviews are displayed immediately and do not have a pre-publication moderation step. Firestore Rules validate submissions but do not provide rate limiting; if either public form receives spam, add Firebase App Check or move submissions behind a rate-limited trusted backend.

If you change the administrator email later, update it in `firebase-config.js`, `firestore.rules`, and `functions/index.js` before deploying the rules and function.
