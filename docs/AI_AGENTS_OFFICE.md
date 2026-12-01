# ENGLISH MASTER AI Agents Office

## Scope
A private workspace inside the existing AdminPanel. Every API route verifies the existing admin session server-side and requires the exact `super_admin` role. The student-facing site does not expose this workspace.

## Agent roster
- Boss AI: task planning and final recommendations.
- Teacher AI: CEFR curriculum and lesson materials.
- Writing AI: writing prompts and rubric-based feedback.
- Speaking AI: speaking practice and feedback.
- Reading AI: reading passages and comprehension questions.
- Listening AI: listening scripts and questions.
- Developer AI: code analysis and proposed patches only; no code writes or deployments.
- Designer AI: UI/UX and accessibility proposals.

All eight roles currently use the same Gemini model with different system instructions. They are role-based agents, not eight separately hosted models.

## Runtime
- React/Vite AdminPanel: task composer, agent selection and result history.
- Cloudflare Pages Function `functions/api/admin/[[path]].js`: validates the existing session, enforces `super_admin`, applies rate limits and calls the model server-side.
- Gemini: `gemini-2.5-flash`, accessed only from the server through the Gemini `generateContent` API.
- Cloudflare D1: stores task results and audit events using `migrations/0002_ai_agents_office.sql`.

## Setup required before enabling tasks
1. In Cloudflare Pages → English Master → Settings → Variables and Secrets, add `GEMINI_API_KEY` as a **secret** for the Preview and Production environments that will run this feature. Never add it to `VITE_*` variables or frontend code.
2. The dedicated Preview database `english-master-ai-office-preview` is already provisioned and migration `0002` has been applied there. Preview uses this database through `[env.preview.d1_databases]`; the default/production binding remains `english-master-db`.
3. Add `GEMINI_API_KEY` as a Cloudflare Pages Preview secret, then test the branch Preview with a Super Admin account. Do not add the key to frontend variables or source control.
4. Production D1 migration and Production secret setup remain separate steps requiring explicit approval.

## API
- `GET /api/admin/ai-office/status`: setup status.
- `GET /api/admin/ai-office/tasks`: last 30 tasks.
- `POST /api/admin/ai-office/tasks`: run a selected agent task.
- `GET /api/admin/ai-office/tasks/:id`: retrieve one task.
- `GET /api/admin/ai-office/audit`: latest audit events.

## Safety and limits
- Every endpoint requires a server-verified `super_admin` session. Hiding the UI is not the security boundary.
- Model credentials never reach browser code.
- Task text is limited to 4,000 characters; at most 5 tasks per 10 minutes per admin account.
- Agent tools are not connected. Agents cannot access shell, browser, GitHub, D1 mutations, course records, deployment, or production writes.
- Developer AI can only return proposed code as text. A human must review and separately approve any code or data changes.
- Task results and creation/completion/failure events are stored in D1. The log does not store model credentials.
- AI output must be reviewed; it can be inaccurate and is not an official CEFR/IELTS assessment.

## Current implementation status
The branch contains the protected API routes, role-specific agent prompts, D1 task/audit schema, task history UI and build workflow. The Preview D1 database and migration are configured; live AI execution requires `GEMINI_API_KEY` to be present as a Cloudflare Pages Preview secret. An existing key stored only in another Worker is not automatically available to Pages Functions. No production migration or deployment has been performed.
