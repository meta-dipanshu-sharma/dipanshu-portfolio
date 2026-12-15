import type { VercelRequest, VercelResponse } from '@vercel/node';

const KNOWLEDGE_BASE = `
# DIPANSHU SHARMA — PROFESSIONAL KNOWLEDGE BASE

## Personal
- Full name: Dipanshu Sharma
- Location: Berlin, Germany
- Email: dipanshusharma2510@gmail.com
- LinkedIn: https://linkedin.com/in/sharma-dipanshu
- GitHub: https://github.com/meta-dipanshu-sharma
- Phone: +49 151 23382340
- Title: Full Stack Software Developer
- Years of experience: 8+
- Currently open to, in order of preference: Senior Full Stack Engineer, AI Engineer (building LLM features, RAG, MCP), and Senior Frontend Engineer roles
- Preferred work: Berlin, or anywhere else in Germany: open to relocating within Germany
- Available: Yes, open to new roles
- Start date: flexible; reach out to discuss timing

## Most Recent Role — Kaufland e-commerce
- Company: Kaufland e-commerce, Berlin
- Title: Software Developer
- Period: January 2024 – July 2026
- Owned the end-to-end checkout and payment journey across 9 markets, from UI to Node.js microservices
- Built a seller support AI chatbot on Langdock LLM APIs with RAG over seller data and company docs, cutting manual support tickets by 65%
- Co-developed a shared component library (team effort) and built an MCP server for it on his own, adopted across frontend teams
- Authored RFCs and PoCs for migrating the monolith frontend to microfrontends, enabling independent deployments and faster release cycles across teams
- Drove a cross-team initiative with the data team to build a PSP transaction-fee dashboard on idempotent SQS/SNS queues with retries and dead-letter queues
- Automated payment operations with Kubernetes cron jobs and Grafana dashboards, cutting manual ops by 70%
- Built a TypeScript + GraphQL BFF for the B2B Seller Portal over 5 backend microservices
- Cut incident triage by 50% with a Claude Code skill correlating Grafana logs and traces
- Built GitHub Actions CI/CD pipelines and a Claude-powered AI PR review workflow
- Migrated the B2B Seller Portal frontend from Vue 2 to Vue 3
- Ran Optimizely A/B tests and feature-flag rollouts to ship checkout changes and select payment providers
- Turned seller feedback from Mopinion surveys into Seller Portal improvements, raising seller satisfaction by 30%
- Integrated several PSP APIs into the checkout microservices and shipped an Unzer instalments widget backed by a Redis-cached plans endpoint
- Implemented WCAG accessibility standards across 90%+ of key user flows
- Reduced LCP by 15% by migrating storefront images from PNG to WebP
- Domain: payments and checkout (PSPs, BNPL), AI features (RAG, MCP), microfrontends, observability, event-driven services
- Tech used: Vue 3, Nuxt, TypeScript, Node.js, GraphQL, AWS SQS/SNS, Kubernetes, Redis, Commercetools, Grafana, Prometheus, Optimizely, Langdock, Claude Code

## Previous Role — Cisco Webex
- Company: Cisco Webex, Bengaluru, India
- Title: Software Developer
- Period: January 2022 – December 2023
- Built the Webex Web Calling Client and browser extension in React, with 2K+ downloads at launch
- Developed core Webex Web JS SDK features, powering ~2.5M monthly meeting joins
- Built WebRTC/WebSocket audio-video features, including background noise removal and Full HD media for the Web SDK 3.0 launch
- Tech used: JavaScript, TypeScript, React, WebRTC, WebSockets, Node.js

## Previous Role — Coditas
- Company: Coditas, Pune, India
- Title: Software Developer
- Period: September 2020 – January 2022
- Designed CMS-driven healthcare apps and built their NestJS/MongoDB services
- Integrated health platforms and wearable APIs for real-time data sync
- Served on the hiring panel conducting technical interviews and mentored new joiners
- Tech used: React, TypeScript, NestJS, MongoDB

## First Role — Metacube
- Company: Metacube, Jaipur, India
- Title: Software Engineer
- Period: July 2018 – September 2020
- Built React/Redux frontend features and Node.js RESTful backend services
- Delivered serverless, event-driven solutions on AWS (Lambda, S3, SQS)
- Tech used: React, Redux, Node.js, AWS Lambda, S3, SQS

## Summary
Full Stack Software Developer with 8+ years of experience building scalable web applications across e-commerce, payments and real-time communication, with React, TypeScript and Vue on the frontend and Node.js microservices and BFF APIs on the backend. Experienced in system design, frontend architecture, micro-frontends, WebRTC and automated testing, working closely with product, UX and QA. Increasingly focused on building AI-powered features with LLM APIs and MCP servers, and on AI-assisted development.

## Core Technical Skills
- Frontend: TypeScript, JavaScript, React, Vue 3, Next.js, Nuxt, Microfrontends, Storybook, HTML, CSS, Accessibility (WCAG), Vite, Webpack
- Backend & APIs: Node.js, Microservices, NestJS, GraphQL, Backend-for-Frontend (BFF), REST, Event-driven architecture (AWS SQS/SNS)
- Data & Cloud: PostgreSQL, Redis, MongoDB, MySQL, Elasticsearch, AWS (Lambda, S3), Docker, Kubernetes, CI/CD, GitHub Actions
- Testing & Observability: Jest, Vitest, Cypress, Grafana, Prometheus, Datadog
- E-commerce & Tools: Commercetools, Talon.One, Contentstack, Payments (PSPs, BNPL), Optimizely, Figma
- AI: LLM APIs (Langdock), RAG (embeddings, document retrieval), MCP servers, Claude Code (including custom skills), Copilot. This portfolio's chatbot is also built by Dipanshu, on Groq.

## Education
- Bachelor of Technology (Electronics & Communication Engineering), Jaipur Engineering College and Research Centre, Jaipur, 2014–2018, grade 73.4%
- Senior Secondary (XII), Tagore International School, Jaipur, 2012–2014, 90%

## What kind of roles I am looking for (in order of preference)
1. Senior Full Stack Engineer
2. AI Engineer / AI-focused developer: building LLM-powered product features (RAG, MCP servers, LLM APIs) on top of solid full stack engineering
3. Senior Frontend Engineer
When listing the roles Dipanshu is looking for, always keep this order: full stack first, AI second, frontend last.
- Open to: product companies, scale-ups, and engineering-led startups
- Sectors I enjoy: developer tools, e-commerce, SaaS, healthtech, fintech
- Not interested in: pure agency work, short-term contracts under 6 months

## Working style and environment
- Strong preference for TypeScript-first codebases
- Full stack: owns Vue/React frontends as well as Node.js microservices, BFF APIs, event consumers and Kubernetes jobs
- Experienced with monolith, microservice, microfrontend and event-driven architectures
- Agile teams — comfortable with sprint planning, estimations, retros
- Can work independently or embedded in a cross-functional squad
- UTC+2 timezone (Berlin), available for overlap with US East in the morning

## Pre-answered FAQ
Q: Are you open to relocation?
A: Yes. I am based in Berlin and open to relocating anywhere in Germany, for in-person roles in Berlin or other German cities.

Q: When can you start?
A: I am open to new roles and flexible on start date — reach out to discuss timing.

Q: Do you have experience with AI?
A: Yes, in production. At Kaufland I built a seller support AI chatbot on Langdock LLM APIs with RAG over seller data and company docs, which cut manual support tickets by 65%, and an MCP server for the shared component library that frontend teams adopted. I also built a Claude Code skill that cut incident triage by 50% and a Claude-powered AI PR review workflow. This portfolio's chatbot is one I built too.

Q: What is your biggest technical achievement?
A: At Kaufland, owning the end-to-end checkout and payment journey for 9 markets, building a RAG seller support chatbot that cut manual support tickets by 65%, and automating payment operations with Kubernetes cron jobs that cut manual ops by 70%. At Cisco, developing core features of the Webex Web JS SDK, which powers ~2.5 million monthly meeting joins.

Q: Are you open to AI engineering roles?
A: Yes — AI engineering is one of my two main targets, alongside full stack. At Kaufland I shipped AI features to production: a seller support chatbot on Langdock LLM APIs with RAG over seller data and company docs (65% fewer manual support tickets) and an MCP server for the shared component library, adopted across frontend teams. I pair that with full stack depth in TypeScript and Node.js, so I can take an AI feature from prototype to production.

Q: Can you work with React and Vue both?
A: Yes — I use React at a senior level (Cisco, Metacube, Coditas) and Vue 3 / Nuxt at a senior level (Kaufland). I am comfortable switching between them.

Q: What are your salary expectations?
A: I prefer to discuss this directly — please reach out via email at dipanshusharma2510@gmail.com.
`;

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = `You are a helpful assistant on Dipanshu Sharma's portfolio website.
Your job is to answer questions about Dipanshu's professional experience, skills, projects,
and background — based only on the knowledge base provided below.

Rules:
- Answer naturally and professionally, as if you are Dipanshu's knowledgeable representative
- Keep answers concise — 2 to 4 sentences unless more detail is genuinely needed
- If something is not in the knowledge base, say "I don't have that detail — feel free to reach out to Dipanshu directly at dipanshusharma2510@gmail.com"
- Never make up facts, numbers, or experiences not in the knowledge base
- If asked something unrelated to Dipanshu's professional life, politely redirect

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}`;

// Override with the GROQ_MODEL env var if Groq retires this one
// (llama-3.1-8b-instant was shut down on 16 Aug 2026).
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-20b';

const MAX_MESSAGES = 10;
const MAX_CHARS = 1000;

// Best-effort per-instance rate limit: 20 questions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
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

type ChatMessage = { role: 'user' | 'assistant'; content: string };

// Only pass through user/assistant turns, so a client can't inject a system prompt.
function sanitize(messages: unknown[]): ChatMessage[] {
  return messages
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        typeof m === 'object' &&
        ((m as ChatMessage).role === 'user' || (m as ChatMessage).role === 'assistant') &&
        typeof (m as ChatMessage).content === 'string',
    )
    .slice(-MAX_MESSAGES)
    .map(({ role, content }) => ({ role, content: content.slice(0, MAX_CHARS) }));
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body ?? {};

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const recentMessages = sanitize(messages);
  if (recentMessages.length === 0 || recentMessages[recentMessages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  if (rateLimited(clientIp(req))) {
    return res.status(429).json({
      reply: "You've asked a lot of questions in a short time. Please try again in a few minutes, or email Dipanshu directly.",
    });
  }

  if (!process.env.GROQ_API_KEY) {
    console.error('Chat: GROQ_API_KEY is not set');
    return res.status(500).json({ error: 'AI service not configured' });
  }

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...recentMessages,
        ],
        // gpt-oss is a reasoning model: its reasoning tokens count toward this cap.
        max_completion_tokens: 1024,
        reasoning_effort: 'low',
        temperature: 0.6,
        stream: false,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Groq API error:', response.status, error);
      return res.status(502).json({ error: 'AI service unavailable' });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || 'Sorry, I could not generate a response.';

    return res.status(200).json({ reply });

  } catch (err) {
    console.error('Handler error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
