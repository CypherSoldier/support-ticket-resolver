# Support Ticket Resolver

A browser-based MVP demo for reviewing synthetic support tickets. The current build includes a responsive workspace shell, a seeded work queue, status and risk indicators, status filters, search, and a selected-ticket preview. Everything is demo-only: it does not contact customers or execute business actions.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` creates the static production bundle in `apps/web/dist`; `npm run preview` serves that bundle locally.

## Scope and architecture

- Browser-only React + TypeScript + Vite app.
- Seeded synthetic data; local storage and workflow decisions will be added in later delivery days.
- Proposed demo host: Vercel static hosting, with deployment deferred to Week 3.
- The existing `apps/api` Express scaffold is not part of this MVP run path. MongoDB, Redis, AI services, authentication, and external business integrations are deferred.

See [implementation-checklist.md](./implementation-checklist.md) for the agreed scope and delivery checklist, [mvp-plan.md](./mvp-plan.md) for acceptance criteria, and [three-week-delivery-plan.md](./three-week-delivery-plan.md) for the schedule.
