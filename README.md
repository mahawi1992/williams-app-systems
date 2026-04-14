# Williams App Systems (WAS OS)

> The root application system for Williams App Systems — a TanStack Start
> shell + `@was-os/kit` shared bricks, wired together by the Anatomy Protocol.

## What is this?

WAS OS is a monorepo that models software as a **body**. Every package belongs
to an **organ** (brain, heart, skeleton, skin, immune, voice) and organs have
strict boundaries enforced by [`anatomy.yaml`](./anatomy.yaml).

- **brain** — rules, state machines, business logic
- **heart** — data flow, fetch, sync, events
- **skeleton** — routing, layouts, composition
- **skin** — theme, components, presentation
- **immune** — auth, validation, protection
- **voice** — copilot I/O (must route through immune)

## Layout

```
williams-app-systems/
├── anatomy.yaml              # Root Anatomy Protocol manifest
├── package.json              # Monorepo root
├── turbo.json                # Turborepo pipeline
├── pnpm-workspace.yaml       # pnpm workspaces
├── apps/
│   └── was-os/               # TanStack Start app shell
├── packages/
│   └── was-kit/              # @was-os/kit — shared bricks
└── domains/
    └── tanglehealth/         # Connected domain (healthcare)
```

## Getting started

```bash
pnpm install
pnpm anatomy:validate   # Verify organ boundaries
pnpm dev                # Run the was-os app
pnpm build              # Build everything
```

## Anatomy Protocol

Run `pnpm anatomy:validate` before every commit. It will:

1. Parse `anatomy.yaml` (root + each connected domain)
2. Check every declared organ path exists
3. Enforce `boundaries` (forbid_import, no_business_logic, must_route_through)
4. Fail the build on any violation

See [`anatomy.yaml`](./anatomy.yaml) for the full organ / boundary spec.
