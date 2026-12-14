import type { VercelRequest, VercelResponse } from '@vercel/node';

// Contact form → email via Resend. No database: your inbox is the record.
//
// Env vars (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY  required
//   CONTACT_EMAIL   required, where messages are delivered
//   FROM_EMAIL      optional, defaults to Resend's test sender. That sender
//                   only delivers to the Resend account owner's address, so
//                   CONTACT_EMAIL must be that address until a domain is verified.

const RESEND_URL = 'https://api.resend.com/emails';

const LIMITS = { name: 100, email: 200, company: 100, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance rate limit: 3 messages per IP per hour.
// Serverless instances are short-lived, so this only stops bursts.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  const first = Array.isArray(fwd) ? fwd[0] : fwd?.split(',')[0];
  return first?.trim() || 'unknown';
}

function field(body: Record<string, unknown>, key: keyof typeof LIMITS): string {
  const v = body[key];
  return typeof v === 'string' ? v.trim() : '';
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

  // Honeypot: real users never fill the hidden "website" field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return res.status(200).json({ success: true });
  }

  const input = {
    name: field(body, 'name'),
    email: field(body, 'email'),
    company: field(body, 'company'),
    subject: field(body, 'subject'),
    message: field(body, 'message'),
  };

  if (!input.name || !input.email || !input.message) {
    return res.status(400).json({ message: 'Please fill in your name, email and message.' });
  }
  if (!EMAIL_RE.test(input.email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (input[key].length > LIMITS[key]) {
      return res.status(400).json({ message: `${key} is too long (max ${LIMITS[key]} characters).` });
    }
  }

  if (rateLimited(clientIp(req))) {
    return res.status(429).json({ message: 'Too many messages. Please try again later or email me directly.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !to) {
    console.error('Contact: RESEND_API_KEY or CONTACT_EMAIL is not set');
    return res.status(500).json({ message: 'The contact form is not configured. Please email me directly.' });
  }
  const from = process.env.FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

  const rows: [string, string][] = [
    ['Name', input.name],
    ['Email', input.email],
    ['Company', input.company || '—'],
    ['Subject', input.subject || '—'],
  ];
  const html = `
    <h2 style="font-family:sans-serif">New portfolio message</h2>
    <table style="font-family:sans-serif;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${escapeHtml(v)}</td></tr>`).join('')}
    </table>
    <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(input.message)}</p>
  `;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${input.message}`;

  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `Portfolio: ${input.subject || `message from ${input.name}`}`.slice(0, 200),
        html,
        text,
      }),
    });

    if (!response.ok) {
      console.error('Resend error:', response.status, await response.text());
      return res.status(502).json({ message: 'Could not send your message right now. Please email me directly.' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Contact handler error:', err);
    return res.status(500).json({ message: 'Could not send your message right now. Please email me directly.' });
  }
}
