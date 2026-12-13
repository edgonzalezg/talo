# Northfold

Multitenant SaaS dashboard built with Next.js, React, Tailwind CSS and Base UI. It runs on sample data, without a backend: nothing you type is sent or stored on a server.

It has an overview (with executive, sales, operations and finance perspectives), inbox, schedule, board, goals, notes, timesheet, assistant, directory, map, store, logistics, blog, public profiles, analytics, billing, pricing, invoices, expenses, teams, roles and permissions, integrations, file vault, activity, help center, academy, settings and the account pages. Four themes written in YAML can be changed trait by trait.

## Run it

```bash
pnpm install
pnpm dev
```

Or in a container, on http://localhost:3000:

```bash
pnpm docker:up
```

The assistant gives sample answers unless `ANTHROPIC_API_KEY` is set.

The map loads its tiles from [OpenFreeMap](https://openfreemap.org/), so the browser makes requests to that service.

## Check it

```bash
pnpm typecheck && pnpm lint
pnpm test:unit
pnpm test:stories
pnpm exec playwright install chromium
pnpm test:e2e
pnpm test:visual
```

## Read more

- [Folders and code rules](CLAUDE.md)
- [Design rules](docs/design.md)
- [Pending work](docs/todo.md)
