# Support Ticket Resolver

A browser-based MVP demo for reviewing synthetic support tickets. The current build includes a responsive workspace shell, a seeded work queue, status and risk indicators, status filters, search, and a selected-ticket preview. Everything is demo-only: it does not contact customers or execute business actions.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` creates the static production bundle in `apps/web/dist`; `npm run preview` serves that bundle locally. Run the automated workflow checks with `npm test`.

## Scope and architecture

- Browser-only React + TypeScript + Vite app.
- Seeded synthetic data, typed deterministic demo suggestions, policy-gated resolution and escalation actions, editable replies, browser-local persistence, reset-to-demo-data, and per-ticket activity history.
- Planned demo host: Vercel static hosting. Hosted deployment is pending project-creation access; see [release notes](./release-notes.md).
- The existing `apps/api` Express scaffold is not part of this MVP run path. MongoDB, Redis, AI services, authentication, and external business integrations are deferred.

See [implementation-checklist.md](./implementation-checklist.md) for the agreed scope and delivery checklist, [mvp-plan.md](./mvp-plan.md) for acceptance criteria, and [three-week-delivery-plan.md](./three-week-delivery-plan.md) for the schedule.

## Demo run, access, and reset

- **Local run:** install dependencies with `npm install`, then use `npm run dev`. Use `npm test` for workflow checks and `npm run build` for a production bundle.
- **Reset:** in the workspace, choose **Reset demo data** and confirm **Restore demo data**. This clears browser-local ticket changes and activity history. Each browser profile stores its own state.
- **Hosted access:** a Vercel preview URL is not available yet. Project creation for this repository was denied by the connected Vercel team, so do not treat another Vercel project URL as this demo.

See [release notes](./release-notes.md) for acceptance results, the representative-user feedback log, deployment status, and known limitations.
