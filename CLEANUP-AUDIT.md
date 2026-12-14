# Portfolio cleanup audit (2026-12-12)

Audit of `dipanshu-portfolio` (frontend) and `dipanshu-portfolio-backend`. Nothing has been changed yet.

> **Update 2026-12-14:** the site moved to Vercel only (contact form → `api/contact.ts` + Resend, analytics → Vercel Web Analytics, chatbot hardened and moved to `openai/gpt-oss-20b`). Done and no longer relevant: the dashboard client/hooks and `VITE_DASHBOARD_API_KEY`, the committed `vite.config.js/.d.ts`, the `tsconfig` `api/knowledge.ts` include, the `@utils` alias, the chatbot rate limit and role filtering, the "remote roles" question. Section 2 (backend) no longer matters for the live site, since the backend is not deployed. Everything else below is still open.

## 0. The context file is out of date

`portfolio-context.md` describes things that are not in the code:

- No **Work** (bento case studies) or **AI Layer** sections. `App.tsx` renders Hero, Stack, Experience, Contact.
- No `api/knowledge.ts`. The knowledge base is inline in `api/chat.ts`, so `portfolio.ts` and the chatbot facts are duplicated by hand.
- The local folder is `~/code/portfolio/dipanshu-portfolio`, not `~/Downloads/portfolio`.
- The backend **still uses BullMQ + Redis** (see 2.1). The "Redis removed" change is not on `origin/main`.
- There is no `GET /health` endpoint.

## 1. Frontend

### Dead or unnecessary code
| What | Where | Action |
|---|---|---|
| Dashboard API client, 7 dashboard hooks, `queryKeys` (no page uses them) | `src/services/api.ts:95-125`, `src/hooks/useApi.ts` | Delete, or build the /admin page |
| `VITE_DASHBOARD_API_KEY`: any `VITE_` var is bundled into public JS, so the dashboard key would be readable by anyone | `src/services/api.ts:96` | Remove from frontend and Vercel env; rotate the key if it was ever set |
| Compiled build artefacts committed | `vite.config.js`, `vite.config.d.ts` | Delete and add to `.gitignore` |
| `tsconfig.json` includes `api/knowledge.ts`, which doesn't exist | `tsconfig.json:37` | Fix or create the file (preferred: move KB out of `chat.ts`) |
| Unused aliases `@utils` (no folder) and `@context` (never used) | `vite.config.ts`, `tsconfig.json` | Remove `@utils`; use or remove `@context` |
| `heroInnerRef` created but never read | `src/sections/Hero.tsx:11` | Remove |
| Dev console architecture graph is stale (no Contact, ChatBot, services, api) | `src/components/DevConsole.tsx` `ArchitectureView` | Update or drop |
| Dead SCSS: `dev-console__components/__empty/__section/__section-title`, `hero …--ghost`, `stack …--dim`, `chatbot …--user` | respective `.scss` | Delete |
| Unused mixin `grain-texture`; ~20 unused tokens (`$shadow-xs/sm/md`, `$z-base/raised/modal`, `$fs-4xl/5xl`, `$radius-2xl`, `$border-*`, `$ink-000`, `$dur-instant/slower`, `$ease-in-out-circ`, `$container-narrow`, `$grid-columns`, `$tracking-normal`) | `src/styles/_tokens.scss` | Prune |

### Inconsistencies
- Years: context says 7+, site/meta/chatbot say 8+.
- `package.json` description says "Senior Frontend Engineer"; site says Full Stack.
- Chatbot suggests "Are you open to remote roles?" but the KB says nothing about remote, so it will answer "I don't have that detail".
- `index.html` lacks `og:image`, `og:url` and Twitter card tags.

### Risks
- `api/chat.ts` has no rate limit and forwards client `messages` as-is (a client can send `role: "system"`). Anyone can use it as a free Groq proxy. Add a per-IP limit and only allow `user`/`assistant` roles with a length cap.
- Phone number is public on the site and in the chatbot KB; decide if that's intended.

## 2. Backend

### 2.1 Broken / misleading
- **BullMQ is still wired in.** `ContactQueueService` (`src/contact/contact.queue.ts`) starts a Worker on boot and `ContactService.submit` awaits `queue.enqueue`. Without Redis it connects to `localhost:6379` and the contact form will hang or fail. Replace with the in-process retry described in the context file, then drop `bullmq` and the `REDIS_*` vars in `.env.example`.
- **Rate limits do nothing.** `ThrottlerModule.forRoot` is registered but `ThrottlerGuard` is never applied (no `APP_GUARD`), so every `@Throttle(...)` is a no-op.
- **Geo is always null.** `x-vercel-ip-country/city` headers are only added by Vercel; the backend runs on Railway, so the dashboard's country stats are empty. Use a geo lookup or proxy calls through Vercel.
- `x-forwarded-for` can be a comma list; take the first entry before hashing.

### 2.2 Unused
| What | Where |
|---|---|
| `ScheduleModule.forRoot()` + `@nestjs/schedule` (no cron jobs) | `src/app.module.ts` |
| `bullmq` dep, `contact.queue.ts`, `REDIS_*` env vars | after fix above |
| `ResumeService.getDownloadCount()` | `src/resume/resume.service.ts:58` |
| `GET /resume/redirect` (frontend uses POST `/resume/download`) | `src/resume/resume.controller.ts` |
| `x-session-id` in CORS allowed headers (never sent) | `src/main.ts` |
| `Procfile` (Railway uses `railway.json` start command) | root |
| `ContactStatus.PROCESSING` only exists for the queue | `prisma/schema.prisma` |
| `@nestjs/testing` dev dep, no tests | `package.json` |

### 2.3 Missing
- `GET /health` (referenced in context, not implemented).
- No tests at all.
