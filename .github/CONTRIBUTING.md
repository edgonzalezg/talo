# Contributing to Talo

Thanks for helping. Bug fixes, accessibility improvements, themes, documentation and tests are all welcome.

## Before you start

- **Small fix:** open a pull request directly.
- **New app, component or visual change:** open an issue first, so we agree on it before you spend time on it.
- **Question or idea:** use [Discussions](https://github.com/edgonzalezg/talo/discussions).
- **Security problem:** do not open an issue. Follow the [security policy](SECURITY.md).

## Set up

You need Node.js 24 and pnpm 12.

```bash
git clone https://github.com/<your-user>/talo.git
cd talo
pnpm install
pnpm dev
```

The app opens at <http://localhost:3000>. It needs no backend, account or environment variables.

## Make the change

1. Create a branch from `main`.
2. Read the rules in [`CLAUDE.md`](../CLAUDE.md). They apply to people and to coding agents.
3. Read [`docs/design.md`](../docs/design.md) before any visual change.

The rules that matter most:

- Imports go one way: `app → shell → features → shared`. A feature never imports another feature.
- Use design tokens, never a raw color. Check your change in light and dark, and in at least two themes.
- Do not edit `src/shared/theme/generated`. Change the YAML in `src/design` and run `pnpm tokens`.
- Code, comments and interface text are in English.
- Add or update a test when behavior changes.

### Add a theme

A theme is one file in `src/design/themes`. Copy an existing one, change its values and run `pnpm tokens`.

## Check it

These must pass. CI runs them on every pull request:

```bash
pnpm typecheck
pnpm lint
pnpm test:unit
```

For changes to the interface, also run the browser tests. They need `pnpm exec playwright install chromium` once:

```bash
pnpm test:stories
pnpm test:e2e
```

## Open the pull request

- Keep it to one topic.
- Write commits as [Conventional Commits](https://www.conventionalcommits.org), such as `fix(board): keep the card order after a reload`.
- Add before and after screenshots to visual changes.
- You may use AI tools. You are responsible for the result: understand it and test it before you send it.

A maintainer reviews every pull request before it is merged.

## License

By contributing, you agree that your contribution is licensed under the [Apache License 2.0](../LICENSE), like the rest of Talo.

Everyone who takes part follows the [code of conduct](CODE_OF_CONDUCT.md).
