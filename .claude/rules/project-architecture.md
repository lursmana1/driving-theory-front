# prava.ge

Same rules as `.cursor/rules/project-architecture.mdc`. Keep both in sync.

Georgian driving-license **theory** exam prep. This repo is the **Next.js frontend**. Backend: NestJS (`github.com/lursmana1/driving-theory-back`), port 3000. Frontend typically 3001.

**Stack:** Next 16 App Router, React 19, TS, Tailwind 4, Ant Design 6, next-intl (`ka` default, `en`, `ru`; `localePrefix: "as-needed"`, default `ka` URLs unprefixed). Alias `@/*` → `src/*`. Folder `src/utills` is misspelled — **do not rename**.

## Agent rules (save tokens)

- **Code quality (owner, 2026-12-07): follow `.claude/rules/code-quality.md`** (one job per component, ≤ ~10 props, derived state, flat JSX, pure logic in tested helpers, strict TS, self-review of the diff before showing it).
- **Token budget (owner, 2026-11-26): ~600K tokens per task, hard cap.** Before any bulk job (reading many images, many files, subagents, workflows), write the estimate in chat first: items × tokens per item × how many times the context is re-sent (every agent step re-sends its whole context, so cost grows with each image already read). If the estimate is over the cap, split the job and do the smallest piece first (e.g. a 3-route town, not 10 routes). Never fan out parallel agents on image work. Give each agent a hard limit in its prompt ("at most N images, 2–3 per step"). Once a job is running, don't kill it on a whim: plan the cost before launching, not after. Mistake to never repeat: 5 parallel agents × 7 zoomed images × 59 maps burned ~21M cached tokens in minutes and wrote nothing.
- **Branch audit = the branch only (owner, 2026-12-04).** "Audit / test the branch" means: check and fix only what the branch changed (`git diff main`), never the whole project. Run `tsc`, ESLint on the changed files, the tests next to them, and look at the changed screens once. No full-project lint, no replaying of old pages or finished tickets, no repeat of a check that already passed. Old problems elsewhere: one line in the report, don't fix. Keep it to a few minutes; anything longer (device engines, full build, full playback, subagents) only if the owner asks.
- **Never create Artifacts or Claude Docs** (nothing published to the Claude app, not even via `edits`). Plans and notes are `.md` files in the repo; edit files with Edit/Write.
- Reuse existing hooks / utils / API helpers. Do not duplicate or re-map the repo.
- Client HTTP: `src/api/BaseApi.ts` (Axios, `withCredentials`; no token in JS). Server HTTP: `getServerBaseApi()` (forwards cookies; only `getUser` uses it now).
- **Public server data goes through `publicApiGet`** (`src/api/publicApi.ts`): no cookies, Next data cache per locale (`PUBLIC_CACHE`: questions + categories 1 h, blogs 10 min; publishing a post expires the `blogs` tag in `/api/indexnow`). It throws `ApiError` (`apiErrorStatus(err)`): a page calls `notFound()` only on 404, anything else throws to `[locale]/error.tsx` (status 500, `ErrorPage` texts), never an empty 200 page. Use it for any new public SSR fetch.
- **IndexNow (Bing, Yandex…)**: every prod server start (= every Coolify deploy) sends the whole sitemap 90 s after boot (`src/instrumentation.ts` → `src/lib/indexNowOnStart.ts`; on only when `COOLIFY_CONTAINER_NAME` is set or `INDEXNOW_ON_START=1`, off with `=0`; Coolify log line `[indexnow] deploy: N URLs, HTTP 200`). A new blog post is sent by `/api/indexnow`; anything else by hand: `npm run indexnow -- <url>` / `--all`.
- **`SSR_API_KEY`** (server env on the frontend AND the backend, same value; Coolify, never `NEXT_PUBLIC_`): every server-side API call sends it as `x-ssr-key` (`ssrApiKeyHeader()`, `src/lib/ssrApiKey.ts`) so the backend's `SsrThrottlerGuard` lets SSR GETs skip its 120/min-per-IP limit (all SSR comes from one IP). Local dev: same random value in both `.env` files, or none (then the limit applies).
- **The login cookie is host-only on api.prava.ge**: the prava.ge server can't see who is signed in, so auth gates (`/profile`, `/practice`) redirect on the client. Changing that needs a cookie `domain` decision (roadmap 3a).
- Locale routes: `Link` / `useRouter` / `redirect` from `@/i18n/navigation`. Server redirect: `redirectTo()` in `@/i18n/redirectTo`.
- UI copy lives in `messages/{ka,en,ru}.json`. Address the user informally everywhere: ka „შენ“, ru «ты». Screen-reader labels use the client namespace `A11y` (no hard-coded English `aria-label`).
- **Client messages are trimmed.** Only namespaces in `CLIENT_NAMESPACES` (`src/i18n/clientMessages.ts`) reach the browser; server-only ones (Meta, Home, Blogs, …) stay on the server. A new `useTranslations("X")` in a client component needs "X" there, or in its route layout (`/plan` adds `StudyPlan`). Landing client islands get their `Home` strings as props (`landingLabels.ts`).
- **antd only on /auth and /createblog.** `AppShell` lazy-loads `AntdTheme` only for `ANTD_PATH_PREFIXES` (auth forms use antd `Form`; the admin blog editor). Other pages use the browser's own elements via `src/components/ui/` (`NativeSelect`, `Popover`) and native checkboxes. Forms stay on antd `Form` (owner: no home-made form logic). Do not add antd to other pages: it costs ~100 KB gzip per page (`plans/js-size-audit.md`).
- **Design tokens only.** Colors/radius/type/shadow are tokens in `src/app/globals.css` (TS hex mirror for Ant Design/SVG/OG: `src/styles/tokens.ts`, keep in sync). Use `bg-canvas|surface|surface-muted|surface-sunken`, `text-fg|fg-muted|fg-subtle|fg-faint`, `border-line`, `bg-accent`/`text-on-accent`, `success|danger|warning(-soft)`, dark exam `stage-*`, `rounded-xs|control|card|panel`, `shadow-card|raised|overlay`. Never raw Tailwind palette (`slate-*`, `white`, `rose-*`), hex, or `text-[15px]`-style arbitrary values. **Corners (owner 12-14, buttons 12-15): `xs` 4 px tags · `control` 16 px buttons / fields / icon buttons 44 px tall or more (owner 12-15) · `control-sm` 8 px the same when 40 px or less (owner 12-15: 16 px made them pills / circles; `examCtaSmallBase` / `outlineSmallBase`) · `card` 8 px cards and every plain box (notes, question text, tiles, menus) · `panel` 12 px; `rounded-full` only for real circles (number dots, spinners) and thin bars, never for a button or a tag with text.** Change the brand by editing the `--brand-*` ramp. **Dark theme:** the same semantic tokens get night values under `:root[data-theme="dark"]` (globals.css; TS mirror `darkColor` in tokens.ts for antd / theme-color). `data-theme` is set before paint (`THEME_INIT_SCRIPT`, `src/utills/helpers/theme.ts`); switch = `ThemeToggle` in the header on every width (phones move the streak into `BurgerMenu` instead). Large brand areas use `hero`/`hero-strong`/`on-hero` (not `accent`), black line-art icons use `.icon-ink` / `.icon-ink-on-accent`, icons with no background of their own sit on `bg-plate`. Never style for one theme only; OG images and the manifest stay light.
- Exam size/pass/mistakes: `getExamRules(categoryId)` in `@/CONSTS/categories` — not hardcoded 30/3.
- `/leaderboard`, `/createleaderboard`, `/exam/history` **redirect** (stubs). History is on `/profile`.
- Feature work: follow `.claude/rules/product-roadmap.md` **in order**. Do not add monetization until the study plan ships.

## Module sitemap (`src/app/[locale]/`)

```
/                      landing (hero with a playable ticket 13, plan steps, wall of real signs + plain feature list, exam rules table, three stages with a ticket photo / yard plan / route map, FAQ, closing block drawn as a blue road sign; `src/components/landingSections/`, class recipes in `CONSTS/landing.ts`). **No AI-template look (owner 12-14): no gradients, no pill badges, no spaced-out labels above headings, no icon-in-tinted-square cards; show our own content instead**
/tickets → /tickets/1  tickets index redirect
/tickets/[category]    practice tickets (?page&subjects&questionId)
/subjectpicker         pick subjects → /exam?category=&subjects=
/exam                  timed exam (no site header)
/profile               readiness, weak topics, attempt history (auth)
/practice              mistake trainer (auth, noindex) ?category&subjects — due mistakes one at a time
/blogs, /blogs/[id]    articles; the body is server-rendered by `BlogContent` (`@tiptap/html/server` generateJSON + `@tiptap/static-renderer` with the editor's `tiptapExtensions`), never the editor component, so the text is in the HTML (AI crawlers don't run JS) and unknown/unsafe markup is dropped. Keep all `@tiptap/*` on one version
/city-exam             practical technical Q&A (category switcher)
/city-exam/routes      routes hub (SEO landing for „საგამოცდო მარშრუტები“): 10 city cards with route-1 thumbnails, routes by category (which cities have C / D / E routes), FAQ + FAQPage/CollectionPage/Breadcrumb JSON-LD. All numbers come from `official.json`; title year = newest map date. `CITY_ROUTES_HUB_HREF`; static segment, wins over `[city]`
/city-exam/[city]      official exam route maps for the 10 exam cities (`EXAM_CITIES` in `CONSTS/cityRoutes.ts`, data `src/data/cityRoutes/official.json` from sa.gov.ge order №598, built by `scripts/city-routes/publish-official.mjs`); antd Select for city/category (not sticky on phones), routes by category, breadcrumb + CollectionPage JSON-LD, map images in the sitemap. Re-check sa.gov.ge every 1–2 months. Title = singular „<city>ის საგამოცდო მარშრუტი <year> — N ოფიციალური რუკა“, data-built intro (categories, map date), B-only cities point to the C/D cities, other-city links + hub link at the bottom.
/yard-exam             yard elements + penalty points (GIFs) + narrated walkthrough video (`YardExamVideo`, 9:16, S3, no preload, VideoObject JSON-LD; pinned right column on desktop); "yards by city" block (`YardCityLinks`)
/yard-exam/[city]      one page per exam yard × 11 (`EXAM_YARDS` in `data/yardExam/yards.ts`): usual element order (`YardOrderSteps`), our own SVG plan of the yard (`YardMap`, data `yardMaps.ts`, traced from emsi.ge schemes, no third-party images; an element in two places gets extra frames via `moreAreas`; how-to `plans/yard-maps.md`), rules in short, links to city routes + other yards, breadcrumb JSON-LD, in the sitemap. Settled (owner 12-09): no per-yard text, only plan-position fixes / new order dates
/signs                 road-sign atlas, opens on warning signs (grid 2/3/4 per row, click → explanation panel under the row; name search across groups)
/signs/category/[group] one page per sign group (own title/h1/ItemList JSON-LD); warning → redirects to /signs
                       Road markings: one column, picture + explanation always shown. No page per sign: a sign is `<group page>#<slug>`
/auth, /auth/logout    login/register; /auth/forgot-password, /auth/reset-password (noindex). Forgot-password link + page hidden while `PASSWORD_RESET_ENABLED` (`src/CONSTS/features.ts`) is `false`; the page then redirects to /auth
/driving-licence       how to get a licence (steps, min. age, documents, cost, FAQ) + /driving-licence/registration (booking on sa.gov.ge, cancel / no-show rules). Server only, ka/en/ru, FAQ + breadcrumb JSON-LD. Every number lives in `CONSTS/drivingLicence.ts` (sources + `LICENCE_FACTS_CHECKED`; re-check sa.gov.ge every 1–2 months), texts in `DrivingLicence` (server-only namespace)
/privacy               short privacy policy (server only; texts `Privacy` in messages, date + phone in `CONSTS/contact.ts`, bump `PRIVACY_UPDATED` on every text change); footer link
/createblog            admin only
```

SEO: `src/app/sitemap.ts` + `src/app/robots.ts` (public: home, tickets, subjectpicker, plan (picker; `PlanAbout` = server-rendered "how it works"; day pages stay noindex), city-exam + the 10 city route pages, yard-exam + the 11 yard pages, signs + sign group pages, blogs, privacy). Categories 0–9 (AM, B, A, C, D, …).

## Where code lives

| Area | Path |
|---|---|
| Exam UI | `src/components/ExamQuiz/`: `Quiz.tsx` wires `useExamQuiz` (type `ExamSession`, passed to the parts as `exam`), one screen tall (`h-dvh`), light like the rest of the site. `ExamTopBar` (✕, a segment per question, timer), `ExamQuestionView` (the only part that scrolls, keyed per question; photo pinned on phones, side by side in landscape; owns the swipe), `ExamAnswerList`, `ExamPhoto` (cuts the blank bar of road photos, shapes in the tested `ticketPhoto.ts`; **photos with an indicator light in the bar are listed there and never cropped**), `ExamBottomBar` + `ExamNumbersSheet`. A right answer moves on, a wrong one waits (`waitsForUser`, `goOn`). Shared: `answerState.ts`, `ui/BottomSheet`, `examQuestionStates.ts` |
| Tickets UI | `src/components/TicketsQuiz/`: `TicketsQuizList` holds the answers, each ticket is a memoised `TicketsQuizRow` (an answer re-renders only its ticket; keep handlers stable). `SlowTapReport` = Umami `slow_tap` once per page view when INP > 200 ms (`slowTapReport.ts`, web-vitals loaded after hydration) |
| Study plan day | `PlanDayClient` (page: wiring only) → `usePlanDaySession` (fetch + lookups), `usePlanDayNav` (`?step=`, focus), `PlanStepList` (path, order lock via `isStepOpen`), `PlanStepRunner` (lesson / quiz / day exam, then `PlanStepNext` flow screen via `flowNextStep`), `PlanMistakesRound`, `PlanDayDone`, layout in `PlanDayLayout` |
| Live tickets | `src/components/LiveTicket/`: `LiveTicketPhoto` (button under the photo, wraps it in `TicketQuiz`) → lazy `LiveTicketPlayer` + one scene per ticket (`scenes/ticket<ID>.tsx`, ids in `CONSTS/liveTickets.ts`). Scenes are data for a template: `crossroad.tsx`, `roadway.tsx` (straight road) and others. Only for "who goes first / who gives way" tickets. Copy the photo's road; order = correct answer; reasons = the official explanation. `scenes.test.ts` checks that nothing touches and routes are smooth. Movement is precomputed CSS transforms (no per-frame code). Umami `live_open` / `live_finish` (`liveTicketAnalytics.ts`). Hidden before the answer when `revealExplanation` (study plan) |
| Profile | `ProfileClient` (auth gate), `ProfileHeader`, `ProfileAttemptStats`, `ProfileExamHistory`, `ProfileOverviewSection` (+ `ProfileTrainerCard`) |
| Mistake trainer | `src/components/Trainer/` (`TrainerPageClient`, `TrainerFeedback`, `TrainerSummaryBar`, `TrainerEndState`), hook `useTrainerSession`; reuses `TicketQuiz` (`onRecorded` prop) |
| Auth UI | `src/components/AuthForm/` (`LoginForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `AuthPageShell`), `src/contexts/UserContext.tsx` |
| Header | `src/layoutComponents/Header/` (`HeaderNotifications` = bell panel; items come from `GET /auth/me` → `trainer: { categoryId, dueNow }[]`, one row per studied category. New sources such as the study plan add an item kind there, not a new badge) |
| Signs | `src/components/Signs/` (`SignsIndexView`, `SignsExplorer`, `SignGrid`, `SignMarkingsList`, `SignTile`, `SignLinkedText`), data `src/data/signs/` + `public/images/signs/`, helpers `src/lib/signs.ts` (server only) + `src/utills/helpers/signLinks.ts` |
| City routes | `src/components/CityRoutes/` (client: `CityRoutesViewer` → `RouteSidePanel`, `RoutePanel`, `MapFrame`, lazy `RouteZoomDialog`; server: `CityRoutesInfo`, `ExamCityLinks` (city chips on `/city-exam`); recipes `classes.ts`), hook `useCityRouteSelection`, server logic `src/lib/cityRoutes.ts` (groups, route numbers, updates; tested), data `src/data/cityRoutes/official.{json,ts}` |
| Yard pages | `src/components/YardExam/` (`YardMap` server SVG, tokens only, both themes; `YardOrderSteps`, `YardCityLinks`), helpers `utills/helpers/examYards.ts` (lookup, names, plan bounds) + `yardMapShapes.ts` (figure 8, ring islands, tree rows), both tested |
| Footer | `src/layoutComponents/Footer/SiteFooter.tsx` (server), rendered on every page by `AppShell` (`footer` prop from the locale layout). Shown only on content pages (`showsSiteFooter`, `utills/helpers/footerPlacement.ts`, tested: home, /driving-licence, /signs, /blogs, /yard-exam, /city-exam, /about, /privacy); app screens (plan, exam, tickets, trainer, profile, auth) have none. Header "More" links: `CONSTS/moreInfoLinks.ts`, `showInBurger: false` keeps a link out of the phone menu (it fills a 360×640 screen). Menu links are not in the HTML until opened, so they give no SEO value; footer and in-page links do |
| i18n / proxy | `src/i18n/`, `src/proxy.ts` |
| Types | `src/lib/types/` (`exam.ts` has `getAiTutorText`, `getQuestionAudioUrl`) |

## API (`src/api/`)

- `categories.ts` — `getCategories`, `getCategoryById`
- `examAttempts.ts` — `fetchExamClient`, `startPersonalizedExam`, `submitAnswer`, `finishExam`, `getAttemptsHistory`
- `examAttemptsServer.ts` — `fetchExamServer` (RSC)
- `userStats.ts` — `getReadiness`, `getWeakQuestions`, `getWeakSubjects`, `getSubjectProgress`, `getQuestionPool`
- `auth.ts` — `login`, `register`, `logout`, `getAuthConfig`, `forgotPassword`, `resetPassword`
- `trainer.ts` — `getTrainerSummary`, `getTrainerSession` (`GET /trainer/*`); `practiceAnswers.ts` response carries `progress` (review schedule is server-side)

Backend in use: `POST /exam-attempts/start`, answers/finish, `GET /exam-attempts`, `GET /user-stats/*`, `GET /auth/me`, blogs. **Auth is the httpOnly `access_token` cookie** set by the API (never stored in JS); signed-in state comes from `GET /auth/me`.

## Hooks (`src/utills/helpers/hooks/`)

`exam/useExamQuiz`, `useAutoAdvance`, `useExamRestart`, `useExamProgress`, `useQuizNavigation`, `useArrowNavigation`, `useAnswerKeyboard`, `useSwipeable`, `useMediaQuery`, `useWindowSize`, `useProfileOverview`, `useTrainerSession`, `usePracticeAnswers`. Prefer these over `src/hooks/useWindowSize.tsx`.

## Utils (`src/utills/helpers/`)

`normalizeQuestions`, `getAnswers`, `getQuestionImageSrc`, `questionLinks` (`getQuestionTicketPath`), `formatDate`, `formatExamDuration`, `getReadTime`, `pagination`.

## Signs (front-only, no API)

- Data comes from teoria.on.ge: `node scripts/signs/crawl.mjs` → `Desktop/pravage-signs`. English/Russian names + explanations live in `Desktop/pravage-signs/i18n/{en,ru}.json` (translated by Claude, not Gemini — keep sign numbers exact, ПДД / Vienna terms). `node scripts/signs/import.mjs` → `src/data/signs/signs.json` (ka, server only), `src/data/signs/i18n/{en,ru}.json` (server only), `lookup.{ka,en,ru}.json` (slim number → sign map, the client loads only its own language, lazily) and the SVGs. Sign translations never go into `messages/`. Don't hand-edit the JSON; re-run import.
- Slugs never contain dots (`3-24`, `1-4-1--1-4-6`, `marking-1-1`): `src/proxy.ts` skips any path with a dot.
- Group URLs: `src/CONSTS/signGroups.ts` (`signGroupHref`). Search is by sign name only, with a simple Georgian stem match (drops the final vowel of longer words).
- Every sign `<img>` has width/height and sits in an aspect-ratio box (no layout shift).
- Sign numbers in ticket explanations / AI tutor text / sign explanations become popover links via `SignLinkedText`. A number only links when the word next to it is ნიშანი/ნიშნ…/მონიშვნ…, sign(s)/marking(s), знак…/разметк… (`splitSignRefs`), so "დანართის 4.3 პუნქტის" / "clause 4.3" stays plain text. Touch devices use click, hover devices use hover.
- Every sign's explanation is in the HTML (a hidden copy under each grid item) so the group's text is indexed. Don't write the URL hash on click (Next router error); only read `#slug` on load / `hashchange`.
- Desktop picks groups with link chips at the top; phones use an antd `Select` (the chips stay in the HTML for crawlers).

## lib / CONSTS

- lib: `auth.ts` (`getUser` RSC), `legacyAuthStorage.ts`, `apiBaseUrl.ts`, `statsRefresh.ts`, `sanitize.ts`, `seo.ts`, `site-metadata.ts`, `sitemap.ts`, `searchParams.ts`
- CONSTS: `categories.ts` (`DEFAULT_CATEGORY_ID = 1`), `subjects.ts`, `QuizExamConstats.ts`, `pagination.ts`, `navLinks.ts`, `categoryAssets.ts`, `icons.ts`, `features.ts` (plain feature switches, not env), `yardExamVideo.ts` (video URL/poster/duration)
