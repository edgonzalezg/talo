# Northfold

Multitenant SaaS dashboard built with Next.js, React, Tailwind CSS and Base UI. It runs on sample data, without a backend: nothing you type is sent or stored on a server.

It has an overview, inbox, schedule, board, assistant, directory, map, analytics, billing, invoices, expenses, teams, file vault, activity, settings and the account pages. Four themes written in YAML can be changed trait by trait.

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
pnpm exec playwright install chromium
pnpm test:e2e
```

## Read more

- [Folders and code rules](CLAUDE.md)
- [Design rules](docs/design.md)
- [Pending work](docs/todo.md)
