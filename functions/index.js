const { createHash } = require('node:crypto');
const { initializeApp } = require('firebase-admin/app');
const { FieldValue, getFirestore } = require('firebase-admin/firestore');
const { defineSecret } = require('firebase-functions/params');
const { HttpsError, onCall } = require('firebase-functions/v2/https');

initializeApp();

const db = getFirestore();
const resendApiKey = defineSecret('RESEND_API_KEY');
const resendFromEmail = defineSecret('RESEND_FROM_EMAIL');
const adminEmail = 'avitechcorp6355@gmail.com';

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

exports.sendReviewReplyEmail = onCall(
    {
        region: 'us-central1',
        cors: [
            'https://avitechcorp.github.io',
            'http://127.0.0.1:5501',
            'http://localhost:5501'
        ],
        secrets: [resendApiKey, resendFromEmail]
    },
    async request => {
        if (!request.auth || request.auth.token.email?.toLowerCase() !== adminEmail || request.auth.token.email_verified !== true) {
            throw new HttpsError('permission-denied', 'Only the verified AviTech administrator can send review replies.');
        }

        const reviewId = typeof request.data?.reviewId === 'string' ? request.data.reviewId.trim() : '';
        const reply = typeof request.data?.reply === 'string' ? request.data.reply.trim() : '';
        if (!reviewId || reviewId.length > 150 || reply.length < 1 || reply.length > 2000) {
            throw new HttpsError('invalid-argument', 'A review and a reply of no more than 2,000 characters are required.');
        }

        const reviewRef = db.collection('productReviews').doc(reviewId);
        const contactRef = db.collection('reviewContacts').doc(reviewId);
        const [reviewSnapshot, contactSnapshot] = await Promise.all([reviewRef.get(), contactRef.get()]);
        if (!reviewSnapshot.exists || !contactSnapshot.exists) {
            throw new HttpsError('not-found', 'The review or its private contact details could not be found.');
        }

        const review = reviewSnapshot.data();
        const contact = contactSnapshot.data();
        if (review.reply !== reply) {
            throw new HttpsError('failed-precondition', 'Save the latest reply before sending its email notification.');
        }
        if (contact.notifiedReply === reply) {
            return { sent: false, alreadySent: true };
        }

        const from = resendFromEmail.value().trim();
        const apiKey = resendApiKey.value().trim();
        if (!from || !apiKey || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact.email || '')) {
            throw new HttpsError('failed-precondition', 'Email sender configuration or reviewer contact details are invalid.');
        }

        const escapedName = escapeHtml(review.name);
        const escapedProduct = escapeHtml(review.productName);
        const escapedComment = escapeHtml(review.comment).replaceAll('\n', '<br>');
        const escapedReply = escapeHtml(reply).replaceAll('\n', '<br>');
        const idempotencyKey = createHash('sha256').update(`${reviewId}\n${reply}`).digest('hex');
        let response;
        try {
            response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                    'Idempotency-Key': idempotencyKey
                },
                body: JSON.stringify({
                    from,
                    to: [contact.email],
                    reply_to: adminEmail,
                    subject: `AviTech replied to your review of ${review.productName}`,
                    text: `Hi ${review.name},\n\nAviTech replied to your review of ${review.productName}:\n\n${reply}\n\nYour review:\n${review.comment}\n\nVisit AviTech: https://avitechcorp.github.io/AviTech/`,
                    html: `<p>Hi ${escapedName},</p><p>AviTech replied to your review of <strong>${escapedProduct}</strong>:</p><blockquote>${escapedReply}</blockquote><p><strong>Your review:</strong><br>${escapedComment}</p><p><a href="https://avitechcorp.github.io/AviTech/">Visit AviTech</a></p>`
                })
            });
        } catch (error) {
            console.error('Resend request failed:', error);
            throw new HttpsError('unavailable', 'The reply email could not be sent. Please try again.');
        }

        if (!response.ok) {
            console.error('Resend rejected reply email with status:', response.status);
            throw new HttpsError('unavailable', 'The reply email provider rejected the message. Check the email setup and try again.');
        }

        await contactRef.update({
            notifiedReply: reply,
            notifiedAt: FieldValue.serverTimestamp()
        });
        return { sent: true };
    }
);
