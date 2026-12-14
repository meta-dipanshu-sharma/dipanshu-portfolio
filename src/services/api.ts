// The only network call the site makes besides the chatbot.
// Both are Vercel serverless functions in /api, so there is no separate backend.

export interface ContactInput {
  name: string;
  email: string;
  company?: string;
  subject?: string;
  message: string;
  /** Honeypot: must stay empty. */
  website?: string;
}

export async function submitContact(input: ContactInput): Promise<void> {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
}
