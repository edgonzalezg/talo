# Design

The base is [Synergy](https://synergy-platform.vercel.app/): a floating sidebar and navbar over a tinted canvas, with one sheet of content. It must never look like a generic template.

## Principles

1. One sheet per page, divided by hairlines. No grids of cards.
2. Color means something: the accent marks the current or main thing, and state colors mark state. Everything else is ink on surface.
3. State is plain text with a small square mark (`Status`). No pills or badges.
4. Icons only where they help to find something: navigation, icon buttons and file types. Never as decoration beside a title.
5. One primary button per view.
6. Text says what happens, in plain sentences. No slogans.
7. Never stack consecutive horizontal bars (`Progress`, `Stepper`, `Slider`) across a view. One progress indicator per section is the ceiling; show headline totals as tabular figures instead of another bar.

## Themes

`src/design/themes/*.yaml` holds complete designs: `synergy`, `obsidian`, `slate`, `carbon`, `meridian`, `harbor`, `ink` and `moss`. `semantic.yaml` maps them to roles, and `options.yaml` holds the traits a person can change: accent, headings, corners, borders, shadows and density.

- Use tokens through Tailwind classes such as `bg-surface`, `text-ink-subtle`, `border-line` and `rounded-md`. Never write a raw color.
- Check every screen in light and dark and in at least two themes.
- A new theme is one YAML file plus `pnpm tokens`.

## Layout

- `Sheet`, `SheetBar` and `SheetSection` build pages. `SplitView` with `PickList` shows a list beside a detail. `DataTable` shows rows.
- `Stepper` uses hairline cells with a single thin top accent bar and square mark on the active step only; completed steps use a quiet check mark, upcoming steps use a muted number. Never color every step bar bright green.
- `Progress` and `Meter` use a 4 px (`h-1`) hairline track. Avoid full-width progress strips above tables or steppers; constrain progress bars to a ledger cell or narrow column (`max-w-sm`).
- Repeated `Slider` controls (such as key results) sit compactly (`w-48` / `12rem`) inside ledger rows using the default neutral ink fill (`tone="neutral"`), never stretched full-width in bright accent color. Reserve `tone="accent"` for one standalone calculator slider.
- `Accordion`, `Banner`, `Breadcrumbs`, `HoverCard`, `Pagination`, `RichEditor`, `Skeleton`, `Toolbar` and `Tree` follow the same hairline-and-ink language.
- The navbar floats with a blurred background. Only surfaces that float over content may blur.
- Scrollbars float over the content (`ScrollArea`). Scroll is native.
- Pages fit 390 px without sideways scroll.

## Motion

- 120 to 350 ms, ease-out. Things enter with a short fade or slide, and the chosen mark slides (`MovingMark`).
- Motion explains a change. Nothing moves forever, except `Beam`.
- `Beam` is at most one per page, on the thing that is alive: the composer while it answers, or the current plan.
- Reduced motion is always respected.

## Interaction

- Every input is a component of `src/shared/ui`, with its label, hint and error.
- Actions that can be undone happen at once and offer Undo. `ConfirmDialog` is only for those that cannot.
- Rows with actions also have a context menu, and the same actions are reachable without it.
- Empty lists say why and offer the next step.
- All of it works from the keyboard, with visible focus.
