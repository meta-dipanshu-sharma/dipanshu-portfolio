// ============================================================
// PORTFOLIO DATA — single source of truth
// Pulled directly from the resume; structured for the UI.
// ============================================================

export type SkillCategory = 'core' | 'frontend' | 'backend' | 'cloud' | 'tooling' | 'ai';

export interface Skill {
  name: string;
  category: SkillCategory;
  level: 'expert' | 'advanced' | 'proficient';
  /** Years of meaningful production usage (for the constellation). */
  years: number;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  start: string; // ISO-ish: 2024-01
  end: string | 'present';
  tagline: string;
  metrics: { label: string; value: string }[];
  achievements: string[];
  stack: string[];
  domain: string;
  accent: 'cisco' | 'kaufland' | 'coditas' | 'metacube';
}

// ── PROFILE ────────────────────────────────────────────────
export const profile = {
  name: 'Dipanshu Sharma',
  initials: 'DS',
  title: 'Full Stack Software Developer',
  subtitle: 'Product-Minded Developer',
  location: 'Berlin, Germany',
  email: 'dipanshusharma2510@gmail.com',
  phone: '+49 151 23382340',
  linkedin: 'https://linkedin.com/in/sharma-dipanshu',
  github: 'https://github.com/meta-dipanshu-sharma',
  yearsExperience: 8,
  bio: `Full Stack Software Developer with 8+ years of experience building scalable web applications across e-commerce, payments and real-time communication, with React, TypeScript and Vue on the frontend and Node.js microservices and BFF APIs on the backend. Experienced in system design, frontend architecture, micro-frontends, WebRTC and automated testing, working closely with product, UX and QA. Increasingly focused on building AI-powered features with LLM APIs and MCP servers, and on AI-assisted development.`,
  manifesto: [
    'I build for scale.',
    'I solve friction with AI.',
    'I architect for the next decade.',
  ],
};

// ── SKILLS — for the constellation visualization ───────────
export const skills: Skill[] = [
  // Core (the trunk of the T)
  { name: 'TypeScript', category: 'core', level: 'expert', years: 8 },
  { name: 'JavaScript', category: 'core', level: 'expert', years: 8 },
  // Frontend
  { name: 'React', category: 'frontend', level: 'expert', years: 7 },
  { name: 'Vue 3', category: 'frontend', level: 'expert', years: 3 },
  { name: 'Nuxt', category: 'frontend', level: 'advanced', years: 3 },
  { name: 'Next.js', category: 'frontend', level: 'proficient', years: 2 },
  { name: 'Microfrontends', category: 'frontend', level: 'advanced', years: 4 },
  { name: 'Accessibility (WCAG)', category: 'frontend', level: 'advanced', years: 3 },
  // Backend
  { name: 'Node.js', category: 'backend', level: 'expert', years: 8 },
  { name: 'Microservices', category: 'backend', level: 'advanced', years: 4 },
  { name: 'NestJS', category: 'backend', level: 'advanced', years: 3 },
  { name: 'GraphQL', category: 'backend', level: 'advanced', years: 5 },
  { name: 'BFF APIs', category: 'backend', level: 'advanced', years: 3 },
  { name: 'PostgreSQL', category: 'backend', level: 'proficient', years: 2 },
  { name: 'Redis', category: 'backend', level: 'proficient', years: 3 },
  { name: 'MongoDB', category: 'backend', level: 'proficient', years: 3 },
  // Cloud, infrastructure & observability
  { name: 'Kubernetes', category: 'cloud', level: 'advanced', years: 3 },
  { name: 'AWS SQS/SNS', category: 'cloud', level: 'advanced', years: 5 },
  { name: 'AWS Lambda', category: 'cloud', level: 'advanced', years: 3 },
  { name: 'AWS S3', category: 'cloud', level: 'advanced', years: 3 },
  { name: 'Docker', category: 'cloud', level: 'proficient', years: 3 },
  { name: 'Prometheus', category: 'cloud', level: 'advanced', years: 3 },
  { name: 'Grafana', category: 'cloud', level: 'advanced', years: 3 },
  { name: 'Datadog', category: 'cloud', level: 'advanced', years: 3 },
  // Tooling
  { name: 'Vite', category: 'tooling', level: 'expert', years: 3 },
  { name: 'Webpack', category: 'tooling', level: 'expert', years: 7 },
  { name: 'Jest', category: 'tooling', level: 'expert', years: 7 },
  { name: 'Vitest', category: 'tooling', level: 'expert', years: 3 },
  { name: 'Cypress', category: 'tooling', level: 'advanced', years: 4 },
  { name: 'Storybook', category: 'tooling', level: 'advanced', years: 4 },
  { name: 'GitHub Actions', category: 'tooling', level: 'advanced', years: 7 },
  { name: 'Optimizely', category: 'tooling', level: 'advanced', years: 2 },
  { name: 'Figma', category: 'tooling', level: 'advanced', years: 4 },
  // AI
  { name: 'LLM APIs (Langdock)', category: 'ai', level: 'advanced', years: 2 },
  { name: 'RAG', category: 'ai', level: 'advanced', years: 2 },
  { name: 'MCP servers', category: 'ai', level: 'advanced', years: 1 },
  { name: 'Claude Code', category: 'ai', level: 'advanced', years: 2 },
  { name: 'Copilot', category: 'ai', level: 'expert', years: 2 },
];

// ── EXPERIENCE ─────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    company: 'Kaufland e-commerce',
    role: 'Software Developer',
    location: 'Berlin, Germany',
    period: '01/2024 — 07/2026',
    start: '2024-01',
    end: '2026-07',
    tagline: 'Owning the checkout and payment journey for Kaufland’s marketplace across 9 European markets, and shipping AI features in production.',
    domain: 'High-traffic European E-commerce · Payments · AI',
    accent: 'kaufland',
    metrics: [
      { label: 'Markets served by the checkout', value: '9' },
      { label: 'Fewer manual support tickets via the RAG chatbot', value: '65%' },
      { label: 'Less manual payment ops via K8s cron jobs', value: '70%' },
      { label: 'Faster incident triage with a Claude Code skill', value: '50%' },
      { label: 'Backend microservices behind the GraphQL BFF', value: '5' },
      { label: 'For the shared component library', value: 'MCP server' },
    ],
    achievements: [
      'Owned the end-to-end checkout and payment journey across 9 markets, from UI to Node.js microservices.',
      'Built a seller support AI chatbot on Langdock LLM APIs with RAG over seller data and company docs, cutting manual support tickets by 65%.',
      'Co-developed a shared component library and built an MCP server for it, adopted across frontend teams.',
      'Authored RFCs and PoCs for migrating the monolith frontend to microfrontends, enabling independent deployments and faster release cycles across teams.',
      'Drove a cross-team initiative with the data team to build a PSP transaction-fee dashboard on idempotent SQS/SNS queues.',
      'Automated payment operations with Kubernetes cron jobs and Grafana dashboards, cutting manual ops by 70%.',
      'Built a TypeScript + GraphQL BFF for the B2B Seller Portal over 5 backend microservices.',
      'Cut incident triage by 50% with a Claude Code skill correlating Grafana logs and traces.',
      'Built GitHub Actions CI/CD pipelines and a Claude-powered AI PR review workflow.',
    ],
    stack: ['Vue 3', 'Nuxt', 'TypeScript', 'Node.js', 'GraphQL', 'AWS SQS/SNS', 'Kubernetes', 'Redis', 'Commercetools', 'Grafana', 'Langdock', 'RAG', 'MCP', 'Claude Code'],
  },
  {
    company: 'Cisco Webex',
    role: 'Software Developer',
    location: 'Bengaluru, India',
    period: '01/2022 — 12/2023',
    start: '2022-01',
    end: '2023-12',
    tagline: 'Engineering enterprise collaboration at planet-scale.',
    domain: 'Real-time Communication · Enterprise SaaS',
    accent: 'cisco',
    metrics: [
      { label: 'Monthly meeting joins on the Web JS SDK', value: '~2.5M' },
      { label: 'Calling client downloads at launch', value: '2K+' },
      { label: 'Full HD media and background noise removal', value: 'SDK 3.0' },
      { label: 'WebRTC / WebSocket audio-video', value: 'Real-time A/V' },
    ],
    achievements: [
      'Built the Webex Web Calling Client and extension in React (2K+ launch downloads).',
      'Developed core Webex Web JS SDK features, powering ~2.5M monthly meeting joins.',
      'Built WebRTC/WebSocket audio-video features, including background noise removal and Full HD media for the Web SDK 3.0 launch.',
    ],
    stack: ['React', 'TypeScript', 'JavaScript SDK', 'WebRTC', 'WebSockets', 'Browser Extensions'],
  },
  {
    company: 'Coditas',
    role: 'Software Developer',
    location: 'Pune, India',
    period: '09/2020 — 01/2022',
    start: '2020-09',
    end: '2022-01',
    tagline: 'Designing CMS-driven healthcare systems from the schema up.',
    domain: 'HealthTech · CMS Architecture',
    accent: 'coditas',
    metrics: [
      { label: 'Healthcare app services', value: 'NestJS' },
      { label: 'Health platforms & wearables', value: 'API integrations' },
      { label: 'Technical interviews & mentoring', value: 'Hiring panel' },
    ],
    achievements: [
      'Designed CMS-driven healthcare apps and built their NestJS/MongoDB services.',
      'Integrated health platforms and wearable APIs for real-time data sync.',
      'Served on the hiring panel conducting technical interviews and mentored new joiners.',
    ],
    stack: ['React', 'TypeScript', 'NestJS', 'MongoDB'],
  },
  {
    company: 'Metacube',
    role: 'Software Engineer',
    location: 'Jaipur, India',
    period: '07/2018 — 09/2020',
    start: '2018-07',
    end: '2020-09',
    tagline: 'Building full stack features and serverless services on AWS.',
    domain: 'Full Stack · Serverless on AWS',
    accent: 'metacube',
    metrics: [
      { label: 'React/Redux + Node.js REST', value: 'Full stack' },
      { label: 'Lambda · S3 · SQS', value: 'Event-driven' },
    ],
    achievements: [
      'Built React/Redux frontend features and Node.js RESTful backend services.',
      'Delivered serverless, event-driven solutions on AWS (Lambda, S3, SQS).',
    ],
    stack: ['React', 'Redux', 'Node.js', 'AWS Lambda', 'AWS S3', 'AWS SQS'],
  },
];

// ── EDUCATION ──────────────────────────────────────────────
export const education = [
  {
    school: 'Jaipur Engineering College and Research Centre',
    degree: 'Bachelor of Technology (Electronics & Communication Engineering)',
    period: '2014 — 2018',
    grade: '73.4%',
    location: 'Jaipur, India',
  },
  {
    school: 'Tagore International School',
    degree: 'Senior Secondary (XII)',
    period: '2012 — 2014',
    grade: '90%',
    location: 'Jaipur, India',
  },
];
