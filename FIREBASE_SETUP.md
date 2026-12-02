# Firebase setup

The site uses Firebase Authentication (email/password) and Cloud Firestore. The Firebase web configuration in `public/firebase-config.js` and `admin/firebase-config.js` is public client configuration; Firestore Security Rules protect all writes.

## Firebase Console

1. In **Authentication → Sign-in method**, enable **Email/Password**.
2. In **Authentication → Settings → Authorized domains**, ensure `avitechcorp.github.io` is listed (hostname only; do not include `https://` or a path). Both the public and admin sites use this hostname, so it only needs to be authorized once.
3. Ensure Cloud Firestore is created in the `avitech-ba800` project.
4. Publish `firestore.rules` in **Firestore Database → Rules**, or deploy it with the Firebase CLI as described below.
5. In **Authentication → Templates**, review the email verification template and sender details.

The only administrator is `avitechcorp6355@gmail.com`. Create an account with that address and verify it from the mailbox. Other verified email accounts can sign in as standard users but cannot publish homepage content or products. Never add a service-account key to this website.

## Local preview and GitHub Pages deployment

Firebase Auth and Firestore require an HTTP origin; opening the HTML files directly with `file://` will not work. Use VS Code Live Server for local preview. Email verification and password-reset links return to the account page on the deployed site. For local preview, those email actions use Firebase's default action URL; return to the local site after completing the action.

The public website files are in `public/`; the independently deployable admin website files are in `admin/`. The repository-root `index.html` redirects visitors to `public/`, so the existing root-based GitHub Pages deployment continues to open the public site at `https://avitechcorp.github.io/AviTech/`. The admin site is published at `https://avitechcorp.github.io/AviTech-Admin/`; publish the contents of `admin/` there. The admin-dashboard link in `public/member.html` points to this URL. If the public site's URL changes, update the links in `admin/admin.html` and `admin/auth.html`, plus the public URL in `admin/admin.js` and `functions/index.js`. Keep the canonical URL aligned with the deployed public site's URL.

The admin app's sign-in gate is a user-interface control, not a way to make static files private. Anyone may be able to download the admin HTML, JavaScript, and assets; Firebase Authentication and Firestore Security Rules enforce access to protected data and write operations.

The public homepage is a preview of published products. Set each product's access to **Public — no registration required** to expose its destination on the public homepage; visitors can open it without an account. **Free for verified member accounts** and **Paid subscription required** products remain behind the member area, with paid links checked by Firestore Rules. The admin can use the member area too and has access to every product; the verified administrator account also sees an admin-dashboard link there. The admin manages product access levels and manually grants or revokes the single subscription entitlement from the **Members** section; verify payment outside AviTech before granting access. There is no online checkout integration. The current public and admin URLs share the `https://avitechcorp.github.io` origin, so the browser authentication session is shared between them. If either site moves to a different origin, sign in separately on each site.

When deploying this access-control update, deploy the Firestore rules first. Then publish the updated admin app and open its dashboard once; it migrates existing product URLs from the public `products` documents into the restricted `productLinks` collection. Publish the updated public site after that migration completes, so old product URLs are no longer exposed in public product documents.

The admin editor's fallback homepage content is in `admin/site-content.js`; keep it aligned with the public defaults in `public/site-content.js` if you change the default content.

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

The callable is configured for `us-central1` and allows the deployed GitHub Pages origin plus the current VS Code Live Server origins `http://127.0.0.1:5501` and `http://localhost:5501`. The admin and public GitHub Pages URLs share the already-allowed `https://avitechcorp.github.io` origin, so no additional CORS origin is required for the admin site. If you move either site to a different origin, add that exact origin to `cors` in `functions/index.js` and redeploy the function. If you change your local preview port, add its exact origin there too. A preflight request returning HTTP 404 means the function is not deployed at that URL (or is deployed in another region); deploy it to `avitech-ba800` and confirm `sendReviewReplyEmail` appears under **Functions** in Firebase Console.

## Data access

- `site/home` is publicly readable and writable only by the verified admin email.
- `products` contains public preview metadata and is publicly readable; only the verified admin may create, update, or delete products.
- `productLinks` contains product destinations; public product destinations are readable by anyone, free product destinations by verified accounts, and paid product destinations by verified members with admin-granted subscription access. Only the verified admin can list or change product destinations.
- `userAccess` lets verified users read their own profile and create a free profile; only the verified admin can list profiles or grant/revoke `subscriptionActive`.
- `productReviews` is publicly readable and accepts validated reviews only when an accompanying private contact document is submitted atomically. Only the verified admin can publish replies or delete reviews.
- `reviewContacts` contains reviewer email addresses and is readable only by the verified administrator and the trusted email function.
- `inquiries` accepts new, size- and format-validated contact form submissions; only the verified admin may read, mark read/unread, or delete them. The inbox streams new messages while the admin dashboard is open.
- All other Firestore documents are denied by the rules.
- Homepage and product changes stream to visitors who already have the page open, as well as appearing on later visits.

The contact form delivers messages to the Firestore inbox in the admin dashboard; it does not send an email notification. Public reviews are displayed immediately and do not have a pre-publication moderation step. Firestore Rules validate submissions but do not provide rate limiting; if either public form receives spam, add Firebase App Check or move submissions behind a rate-limited trusted backend.

If you change the administrator email later, update it in both `public/firebase-config.js` and `admin/firebase-config.js`, as well as `firestore.rules` and `functions/index.js`, before deploying the rules and function.
