@AGENTS.md

# Talo

Multitenant SaaS dashboard with sample data and no backend. Read `docs/design.md` before any visual work and `docs/todo.md` before proposing features.

## Commands

| Command | What |
|---|---|
| `pnpm dev` | App on :3000; also builds tokens and copies the map worker |
| `pnpm typecheck` · `pnpm lint` | Both must be clean |
| `pnpm test:unit` · `pnpm test:stories` | Vitest unit tests; Storybook browser `play` and a11y checks |
| `pnpm test:e2e` · `pnpm test:visual` | Playwright against a production build; visual snapshot suite |
| `pnpm docker:up` | Production container on :3000 |
| `pnpm cf:preview` · `pnpm cf:deploy` | Cloudflare Worker, locally or at `talo.edggdev.cloud` |

## Folders

```
config/            Vitest, Playwright and Storybook
docker/            Dockerfile and compose
docs/              Design rules and pending work
src/app/           Routes only: a page renders a feature inside `Page`
src/shell/         Sidebar, navbar, command menu, providers
src/features/<f>/  index.tsx (entry), manifest/, data/, model/, components/
src/shared/        ui/, lib/, theme/, tenancy/, customers/
src/design/        Theme YAML and its compiler
src/scripts/       Command-line helpers
src/__tests__/     unit/ and e2e/, the only place for tests
```

The flow goes one way: `app → shell → features → shared`. ESLint enforces it. A feature never imports another feature; what two of them need moves to `shared`.

## Rules

- No loose files: each file lives in the folder of its role. A shared component is `src/shared/ui/<name>/index.tsx`, with its story beside it as `index.stories.tsx`.
- Stories carry `play` tests and must pass `@storybook/addon-a11y` (`test: "error"`).
- Tests go in `src/__tests__/unit/<feature>/<subject>.test.ts` or `src/__tests__/e2e/specs`, and import through `@/`. Never create another `__tests__` folder.
- Only root files that tools require at the root may stay there.
- Code, comments and interface text in English. Comments take one line. Functions and components have TSDoc.
- No shadcn/ui and no native browser pickers: use Base UI or React Aria through `src/shared/ui`.
- Forms use React Hook Form with Zod. State uses Zustand; workspace data uses `createTenantStore`, so it never mixes.
- Links inside a workspace use `WorkspaceLink`.
- Dates come from `sampleNow()`, never from the real clock, so server and browser render the same.
- React Compiler is on: no `setState` in effects, no mutation of state, and no `Date.now()` in render or form submit handlers (use `crypto.randomUUID()` for new client IDs).
- Next.js 16 route boundaries: `error.tsx` takes `{ error: unknown; retry: () => void }`, `loading.tsx` uses `Skeleton`, and `forbidden.tsx` works with `experimental.authInterrupts` and `forbidden()`.
- Keep `cacheComponents` off: OpenNext cannot serve partial pages on Workers yet. Keep browser-only libraries out of the server bundle, because the free plan allows 3 MB compressed.
- Note: in `next dev`, Next.js 16.5's dev-only `NavigationPromisesContext` inside `usePathname()`/`useSearchParams()` can emit React 19's `conditional-use-of-use` warning when a transition suspends; production builds strip that branch. Do not chase it inside feature code.
- A new app needs its feature folder, a route, an entry in `src/shell/navigation`, a row in `src/__tests__/e2e/support/routes.ts` and updated visual baselines (`playwright test -c config/playwright.config.ts --project visual --update-snapshots`).
- Do not stack consecutive horizontal bars (`Progress`, `Stepper`, `Slider`) or stretch repeated sliders across full-width panes; follow the restraint rules in `docs/design.md`.
- Do not edit `src/shared/theme/generated`; change the YAML in `src/design` and run `pnpm tokens`.
