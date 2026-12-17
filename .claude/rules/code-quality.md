# Code quality (owner, 2026-12-07)

Same rules as `.cursor/rules/code-quality.mdc`. Keep both in sync.

The owner is a frontend developer and reviews every diff. Write code a strict senior reviewer would approve without
comments. "It works" is not done; "it works, it is small, it reads well, it is tested" is done.

## Before writing

- Read the files you will touch and their neighbours. Reuse existing hooks (`src/utills/helpers/hooks/`), helpers
  (`src/utills/helpers/`), UI (`src/components/ui/`, `*Primitives.tsx`) and API helpers. Never write a second copy of
  logic that exists; if two places need it, extract it once.
- Decide the shape first: which component owns which state, which logic is a pure function, which data is a hook.

## Components

- **One job per component.** Split by ownership (`component-splits` rule): data loading → a hook in
  `src/utills/helpers/hooks/`; each view that has its own state → its own component; the page only wires them.
  A client component past ~250 lines or holding state for unrelated lifecycles is too big: split it in the same change.
  Do not extract tiny presentational crumbs that own nothing.
- **Props:** around 10 at most. More means the component does too much, or props can be derived from ones it already
  gets (pass `lesson`, derive its title/link inside), or belong together in one typed object. No pass-through props.
- **State:** the minimum. Derive values during render instead of syncing them. Reset per item with `key`, not with
  `setState` during render or in an effect. Effects only talk to things outside React (DOM focus/scroll, history,
  timers, storage, analytics, subscriptions).
- **Decide above, lay out below.** All logic sits above the `return`: which view to show, labels, classes, icons,
  derived values, the props objects. The JSX only places what was decided. Inside JSX allow only `cond && <X />`,
  a plain value, or one `a ? b : c` between two values (a class, a label), never between two blocks of markup.
  Picking one of several views → a `renderBody()` function with early returns, or a child component. Several states →
  a union type plus `Record<State, …>` lookup tables or a small helper with `if` / `switch`. No nested `? :` anywhere,
  above the JSX either. A `.map()` whose item needs its own logic renders a row component.
- **Pure logic out of components:** rules and calculations are plain functions in `src/utills/helpers/` with a Vitest
  file next to them. Components call them; they don't contain them.
- Server components by default; `"use client"` only where state, effects or browser APIs are needed. Keep client
  islands small (page JS size matters, `plans/js-size-audit.md`). No antd outside `/auth` and `/createblog`.

## TypeScript

- Strict. No `any`. No `as` casts except at real boundaries (parsed JSON, CSS custom properties), with a comment.
  No `!` unless the guard is right next to it.
- States as string unions, not combinations of booleans. Maps keyed by a union use `satisfies Record<Union, …>` so a
  new member fails to compile until handled.
- A type lives in the module that owns it; import it with `import type`.

## Names and comments

- Names say what a thing is or does (`flowNextStep`, `isStepOpen`, `hasMistakes`); booleans read as yes/no questions.
- Comments explain why and the rule behind the code, never what the next line does. A JSDoc line on every exported
  function, component and non-obvious prop.
- Leave nothing dead: no commented-out code, unused props, exports, CSS or message keys. Remove what the change made
  unused, in all three `messages/*.json`.

## Project musts (details in `project-architecture.md`)

Design tokens only and both themes; copy in `messages/{ka,en,ru}.json` (informal „შენ“ / «ты»), client namespaces in
`CLIENT_NAMESPACES`; real `<button>` / `<Link>`, labels from the `A11y` namespace, focus moved when a view swaps,
`prefers-reduced-motion` respected, ≥ 44 px tap targets; `getExamRules`, never hard-coded exam numbers.

## Done means

1. `npx tsc --noEmit`, ESLint on the changed files with 0 problems, Prettier on the changed files only (don't reformat
   untouched code), `npm test` green. New logic comes with tests.
2. The changed screen looked at in the browser: phone width and desktop; both themes when styling changed.
3. A self-review of the whole diff as a strict reviewer before showing it: duplication, dead code, size, prop count,
   naming, comments, nested conditionals. Fix what it finds.
4. The report says what was checked and what was not.

## Don't

- Add a library, a global state store or a new pattern without asking.
- Refactor outside the task: note it in one line instead.
- `eslint-disable` without a comment that says why.
- Commit before the owner has seen the diff (`no-commit-before-review`).
- **Merge or push to `main` without the owner's explicit permission for that exact step (owner, 2026-12-17).** A push
  to `main` deploys prava.ge. Every time, ask a separate yes / no question that names it („Should I merge `<branch>`
  into main and push, which deploys prava.ge?“) and wait for a yes to that question. Words like „გადავიტანთ ახლა“,
  „ship it“, „ready“, „go ahead“ or an earlier yes are not that permission. The same for every later push to `main`,
  reverts included.
