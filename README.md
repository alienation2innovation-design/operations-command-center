# Operations Command Center

**A React and TypeScript workflow dashboard for priorities, tasks, evidence, approvals and AI-assistant interactions.**

[Browse the application](src/) | [Review route components](src/routes/) | [Inspect typed contracts](src/types/) | [Open the assistant adapter](src/lib/assistant/adapter.ts)

## Why it matters

Automation is easier to trust when people can see what the system knows, what it plans to do and which actions still need approval. This prototype explores that operating model through a single interface for work queues, evidence, decisions, documents and assistant responses.

The public demonstration uses a coherent fictional supplier-onboarding scenario. It shows the interaction and contract design without exposing personal records or implying that simulated services are live.

## Architecture

```mermaid
flowchart LR
    Routes[React route modules] --> Store[Typed application state]
    Store --> Contracts[Task, evidence and approval contracts]
    Routes --> Assistant[Assistant adapter]
    Assistant --> Cards[Structured response cards]
    Contracts --> Views[Operational views]
    Cards --> Views
    Views --> Boundary[Explicit action and approval boundary]
```

Route modules consume typed contracts and synthetic fixtures. The assistant layer produces structured interface responses while keeping consequential actions behind visible boundaries.

## Key capabilities

- Responsive application shell, navigation and command palette.
- Priority, task, evidence, approval, document and system-status views.
- Typed contracts for application records and assistant responses.
- Assistant conversation state and structured response cards.
- Explicit separation between displayed recommendations and real actions.
- Synthetic demonstration data that can be reviewed without private dependencies.

## Code map

| Area | Start here |
| --- | --- |
| Application routes and screens | [`src/routes`](src/routes/) |
| Reusable interface components | [`src/components`](src/components/) |
| Task and assistant contracts | [`src/types`](src/types/) |
| Assistant boundary and state | [`src/lib/assistant`](src/lib/assistant/) |
| Synthetic application data | [`src/data`](src/data/) |
| Build and type configuration | [`package.json`](package.json) and [`vite.config.ts`](vite.config.ts) |

## Verify locally

Requirements: Bun 1.3 or a compatible release.

```powershell
bun install --frozen-lockfile
bun run typecheck
bun run build
```

The public build configuration disables hosting-specific deployment and environment injection. The commands above verify the TypeScript contracts and production bundle without connecting to private services.

## Status and limits

This is a frontend prototype using synthetic data. Backend connectivity, document ingestion, authentication, system-health checks and assistant actions are simulated. The repository demonstrates interface structure and typed workflow boundaries, not a live personal-data service.

This is also a reviewed public snapshot rather than an automatically synchronized mirror of private development. Original private history and backend bindings are excluded.

## Ownership and terms

Gary J. Barrios directs the workflow design and AI-assisted application development. The repository preserves the application implementation while replacing private examples with fictional business records. Upstream UI libraries and original scaffolding remain attributed in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

[Publication notes](PUBLICATION.md) | [Verification record](VERIFICATION.md) | [Security reporting](SECURITY.md) | [Source terms](LICENSE.md)
