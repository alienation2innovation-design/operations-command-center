# Operations Command Center

**A React and TypeScript dashboard for priorities, tasks, evidence, approvals and assistant interactions.**

[Application source](src/) · [Route components](src/routes/) · [Typed contracts](src/types/) · [Assistant adapter](src/lib/assistant/adapter.ts) · [Publication notes](PUBLICATION.md)

## What to inspect

- Responsive application shell, navigation, command palette and status views.
- Typed task, evidence, approval and assistant-response contracts.
- Assistant conversation state, structured response cards and explicit action boundaries.
- A coherent fictional supplier-onboarding scenario across the application.

## Demonstration status

This is a **frontend prototype using synthetic data**. No private records are included. The backend, document ingestion, system health and assistant actions are simulated; the app does not connect to a live personal-data service. Some legacy contract and route identifiers are retained for compatibility with the original application.

## Local development

Use a current compatible Node.js version and Bun. Install from `bun.lock` with `bun install --frozen-lockfile`, then run `bun run typecheck`, `bun run build`, or `bun run dev`. The published configuration disables hosting-specific deployment and environment injection. See [VERIFICATION.md](VERIFICATION.md) for checks performed with existing dependencies; a fresh dependency installation was not part of publication verification.

The interface is built with React, TanStack Start/Router, Tailwind CSS, Radix and shadcn/ui components. The original Lovable scaffold and applicable upstream licenses are acknowledged in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Engineering ownership

Gary J. Barrios directed the workflow design and AI-assisted application development. The repository preserves the application implementation while replacing private examples with fictional business records. It does not claim that the UI libraries or scaffolding are original inventions.

[Copyright and source terms](LICENSE.md) · [Security reporting](SECURITY.md)
