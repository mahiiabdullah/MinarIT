/**
 * @file src/lib/email.ts
 * @description Sends contact form submissions by email through Resend.
 */

import type { ContactSubmission } from '@/lib/validations/forms';

const RESEND_URL = 'https://api.resend.com/emails';
const TIMEOUT_MS = 10_000;

/** Throws if the email is not accepted by Resend. */
export async function sendContactEmail(
  submission: ContactSubmission
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;

  if (!apiKey || !from || !to) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(
        'RESEND_API_KEY, RESEND_FROM_EMAIL and RESEND_TO_EMAIL must all be set'
      );
    }
    console.warn('[email] Resend is not configured. Email not sent:', submission);
    return;
  }

  const { name, email, business, whatsapp, budget, message } = submission;

  // Plain text, so nothing a visitor types can be rendered as HTML
  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    business && `Business: ${business}`,
    whatsapp && `WhatsApp: ${whatsapp}`,
    budget && `Budget: ${budget}`,
  ].filter(Boolean);
  const text = `${details.join('\n')}\n\n${message}`;

  const res = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject: `New enquiry from ${name.replace(/\s+/g, ' ')}`,
      text,
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Resend returned ${res.status}: ${await res.text()}`);
  }
}
