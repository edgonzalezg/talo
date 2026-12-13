<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/talo-banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/talo-banner-light.svg" />
  <img alt="Talo Workspace OS" src="docs/assets/talo-banner-light.svg" width="260" />
</picture>

<p>
  <strong>Calm, multi-tenant SaaS workspace dashboard built with Next.js 16, React 19, Tailwind CSS 4 and Base UI.</strong>
</p>

<p>
  <a href="https://github.com/edgonzalezg/talo/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/edgonzalezg/talo/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16.5-111111?style=flat-square&logo=nextdotjs" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind-4.3-38BDF8?style=flat-square&logo=tailwindcss" />
  <img alt="Base UI" src="https://img.shields.io/badge/Base%20UI-1.9-444CE7?style=flat-square" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-Standalone-2496ED?style=flat-square&logo=docker" />
  <a href="https://buymeacoffee.com/edggdev"><img alt="Buy me a coffee" src="https://img.shields.io/badge/Buy%20me%20a%20coffee-support%20Talo-000?style=flat-square&logo=buymeacoffee&logoColor=white" /></a>
</p>

<p>
  <a href="https://talo.edggdev.cloud"><strong>Live demo</strong></a> ·
  <a href="#apps--modules">Apps</a> ·
  <a href="#theme-system">Themes</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#quality--cicd">Quality & CI</a> ·
  <a href="#documentation">Docs</a>
</p>

</div>

---

> [!NOTE]
> **Client-side sample workspace, no backend.** Everything you edit stays isolated per workspace in browser state (`createTenantStore`); nothing you type is sent to or stored on a server.

## Highlights

- **Single-sheet aesthetic** — Floating blurred navbar and collapsible rail over a tinted canvas, with hairline divisions instead of noisy card grids.
- **True multi-tenancy** — Switch instantaneously between **Talo**, **Harbour & Pine**, and **Lumen Studio** with completely isolated Zustand stores, roles, themes, and URL prefixes (`/<workspace>/...`).
- **8 complete YAML themes** — Switch between *Synergy*, *Obsidian*, *Slate*, *Carbon*, *Meridian*, *Harbor*, *Ink*, and *Moss* in light or dark mode, or override individual traits (accent, typography, corners, borders, shadows, density).
- **Accessible by default** — Built on Base UI and React Aria (zero shadcn/ui, zero native browser pickers), verified with keyboard navigation and `@storybook/addon-a11y` set to `error`.
- **Full verification stack** — Unit tests (Vitest), interactive Storybook `play` + a11y tests, desktop & mobile Playwright E2E, visual regression snapshots, standalone Docker image, and GitHub Actions CI.

---

## Apps & Modules

| Area | Modules | Key Capabilities |
|---|---|---|
| **Work** | Overview, Inbox, Schedule, Board, Goals, Notes, Timesheet, Assistant | Area perspectives (`Executive`, `Sales`, `Operations`, `Finance`), Kanban drag-and-drop, OKRs & milestones, rich text editor, weekly time approval, streaming AI assistant |
| **Customers** | Directory, Map, Store, Logistics, Blog, Public Profiles | Interactive MapLibre clusters & arcs, catalog/orders/buyers storefront, delivery route tracking, blog reader & editor, person & company public profiles |
| **Money** | Analytics, Billing, Pricing, Invoices, Expenses | Recharts analytics with table mode, plan & usage meters, interactive seat calculator, real PDF invoice downloads (`@react-pdf/renderer`), expense approval with Undo |
| **Workspace** | Teams, Roles & Permissions, Integrations, File Vault, Activity, Help Center, Academy, Settings | Permissions per role, connected tools, drag-and-drop vault, searchable FAQ & support tickets, course curriculum tracker, appearance fine-tuning |
| **Account & System** | Sign in, Sign up, Verify, Reset, Welcome, Workspaces, Error, Loading, 403 Forbidden, 404 | Complete auth flow, workspace creation wizard, Next.js 16 `error.tsx` / `loading.tsx` / `forbidden.tsx` boundaries |

---

## Theme System

All 8 themes are authored as declarative YAML files in [`src/design/themes/`](src/design/themes) and compiled via Style Dictionary (`pnpm tokens`) into CSS `light-dark()` tokens:

| Theme | Mood | Dark Canvas | Accent | Typography |
|---|---|---|---|---|
| **Synergy** *(default)* | Framed floating panels on cool gray | `#07080b` | Indigo `#444ce7` | Hanken Grotesk |
| **Obsidian** | Executive true-black high contrast | `#000000` | Cobalt `#4f6bff` | Hanken Grotesk |
| **Slate** | Corporate steel & structured hairlines | `#04070d` | Royal Blue `#2563eb` | Hanken Grotesk |
| **Carbon** | Precision fintech noir, crisp corners | `#020304` | Emerald `#10b981` | Hanken Grotesk |
| **Meridian** | Boardroom warm stone & bronze | `#080706` | Bronze `#d97706` | Newsreader + Hanken |
| **Harbor** | Deep coastal slate & airy frames | `#070b10` | Teal `#107569` | Figtree |
| **Ink** | Dense monochrome Swiss grid | `#050505` | Monochrome ink | IBM Plex Mono + Hanken |
| **Moss** | Calm organic paper & muted olive | `#090c08` | Olive `#4f7a21` | Newsreader + Hanken |

---

## Architecture

ESLint (`eslint-plugin-boundaries`) enforces a strict one-way dependency flow. Features never import from one another; shared code moves into `src/shared`.

```mermaid
flowchart LR
  App["src/app/<br/>Next.js Routes & Boundaries"] --> Shell["src/shell/<br/>Sidebar, Navbar, Brand, Nav"]
  Shell --> Features["src/features/&lt;name&gt;/<br/>Manifest, Data, Model, Components"]
  Features --> Shared["src/shared/<br/>UI, Tenancy, Theme, Lib"]
  Design["src/design/*.yaml"] -. "pnpm tokens" .-> Shared
```

<details>
<summary><strong>Folder layout</strong></summary>

```text
.github/workflows/  GitHub Actions CI pipeline
config/             Vitest, Playwright and Storybook configuration
docker/             Multi-stage production Dockerfile and compose.yaml
docs/               Design rules (design.md), roadmap (todo.md) and brand assets
src/
  app/              Routes only; each page wraps one feature inside <Page>
  shell/            AppShell, Sidebar, BrandMark/BrandLogo, CommandMenu, Notifications
  features/<f>/     index.tsx, manifest/, data/, model/, components/
  shared/           ui/<name>/ (+ index.stories.tsx), lib/, theme/, tenancy/, customers/
  design/           Theme YAML sources and Style Dictionary compiler
  scripts/          CLI build helpers
  __tests__/        unit/ and e2e/ (the single location for automated tests)
```

</details>

---

## Quick Start

### Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to the default workspace (`/talo`).

### Production container (Docker)

```bash
pnpm docker:up
```

The standalone Next.js container runs on [http://localhost:3000](http://localhost:3000) with a built-in healthcheck against `/sign-in`. Stop it with `pnpm docker:down`.

### Cloudflare Workers

```bash
pnpm exec wrangler login
pnpm cf:deploy
```

[OpenNext](https://opennext.js.org/cloudflare) turns the build into the Worker described in [`wrangler.jsonc`](wrangler.jsonc), served at `talo.edggdev.cloud`. Use `pnpm cf:preview` to try the same Worker locally first.

> [!TIP]
> **Optional AI & Map behavior**
> - The **Assistant** returns workspace-aware sample replies out of the box. Set `ANTHROPIC_API_KEY` to connect live Anthropic streaming.
> - **Map** and **Logistics** request vector tiles from [OpenFreeMap](https://openfreemap.org/) directly from the browser (stubbed offline during E2E tests).

---

## Quality & CI/CD

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) is tuned to stay lightweight on GitHub's free plan:

1. **Automatic on push / PR (~1 min, skips `docs/**` & `*.md`)** — `pnpm tokens`, `pnpm typecheck`, `pnpm lint`, `pnpm test:unit`
2. **Manual dispatch (`workflow_dispatch`)** — Optional toggles for **Storybook + Playwright E2E** and **Docker Smoke Check** when cutting a release

<details>
<summary><strong>Command reference</strong></summary>

| Command | Description |
|---|---|
| `pnpm dev` | Compiles tokens, copies MapLibre worker, starts Next.js on `:3000` |
| `pnpm build` | Builds tokens, worker and production bundle |
| `pnpm tokens` | Recompiles `src/design/*.yaml` into `src/shared/theme/generated` |
| `pnpm typecheck` | Runs `next typegen && tsc --noEmit` |
| `pnpm lint` | Runs ESLint (Next.js, TypeScript, React Compiler, Boundaries, Storybook) |
| `pnpm test:unit` | Runs Vitest unit suite (`src/__tests__/unit`) |
| `pnpm test:stories` | Runs Storybook interaction (`play`) & accessibility tests in Chromium |
| `pnpm test:e2e` | Runs Playwright desktop & mobile E2E suite against production build |
| `pnpm test:visual` | Runs Playwright visual regression snapshots across themes & modes |
| `pnpm storybook` | Opens Storybook 11 on `:6006` |
| `pnpm docker:up` / `down` | Starts or stops the production Docker Compose stack |
| `pnpm cf:preview` / `cf:deploy` | Builds the Cloudflare Worker, then runs it locally or publishes it |

</details>

---

## Documentation

- [**CLAUDE.md**](CLAUDE.md) — Architecture boundaries, engineering conventions and agent rules
- [**docs/design.md**](docs/design.md) — Visual principles, theme tokens, layout restraint and interaction standards
- [**docs/todo.md**](docs/todo.md) — Completed checklist and reference inspirations

---

## Contributing

Contributions are welcome. Read the [contributing guide](.github/CONTRIBUTING.md) and the [code of conduct](.github/CODE_OF_CONDUCT.md). Report security problems [in private](.github/SECURITY.md).

---

## Support

Talo is free. If it saves you time, you can [buy me a coffee](https://buymeacoffee.com/edggdev).

---

## License

Talo is open source under the [Apache License 2.0](LICENSE). You can use, modify and distribute it, also in commercial products. Keep the [NOTICE](NOTICE) and the license with your copies, and state the files you changed.
