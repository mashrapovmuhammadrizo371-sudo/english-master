# ENGLISH MASTER AI Agents Office

## Scope
A private workspace inside the existing AdminPanel. It is visible only to the verified `super_admin` role. It is not part of the student-facing website.

## Current branch
`feature/ai-agents-office`

## Agent roster
- Boss AI: task planning, delegation, review and final summary.
- Teacher AI: CEFR curriculum and lesson materials.
- Writing AI: writing prompts, rubric-based feedback and assessment suggestions.
- Speaking AI: speaking practice and feedback.
- Reading AI: reading passages and comprehension questions.
- Listening AI: listening scripts, audio task specifications and questions.
- Developer AI: code analysis and proposed patches; no direct production writes.
- Designer AI: UI/UX proposals and design assets.

## Security requirements
1. The UI must be hidden from non-super-admin roles, but this is not an authorization boundary by itself.
2. Every AI Office request must pass through a server-side gateway that verifies the existing admin session and checks the exact `super_admin` role.
3. Never expose model API keys to browser code or local storage.
4. Agent tools must be allow-listed and scoped. No shell, deployment, database mutation, or production code write access by default.
5. Changes to courses, exams, account data, or source code require a human approval step.
6. Log task creation, agent/model selection, tool calls, approvals, failures and outputs. Avoid logging secrets or unnecessary student personal data.
7. Apply per-user rate limits, request size limits, timeouts, and budget limits.

## Target architecture
- React/Vite AdminPanel: presentation only.
- Cloudflare Worker gateway: validates session/role, applies policy and forwards requests.
- Separate FastAPI agent runtime: orchestration, provider adapters, background queue and execution state.
- D1 or PostgreSQL: tasks, agent configuration, execution events and audit records.
- Provider credentials: server-side secrets only.

## Suggested API contract
- `GET /api/admin/ai-office/status`: runtime health and enabled agents.
- `GET /api/admin/ai-office/agents`: configured agent roster.
- `POST /api/admin/ai-office/tasks`: create a task; returns a task ID.
- `GET /api/admin/ai-office/tasks/:id`: task state and approved output.
- `POST /api/admin/ai-office/tasks/:id/approve`: approve a proposed action.
- `POST /api/admin/ai-office/tasks/:id/cancel`: cancel a running task.
- `GET /api/admin/ai-office/audit`: recent audit events.

All endpoints must enforce authorization on the server. A frontend-only role check is insufficient.

## Current implementation status
This branch adds the Super Admin-only navigation entry and a clearly marked UI scaffold. It does not yet connect to an agent runtime. Task submission remains disabled until the Worker gateway, FastAPI runtime, storage, and secrets are configured and tested.
