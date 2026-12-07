# Keep the status files current (owner, 2026-12-07)

Same rules as `.cursor/rules/keep-docs-current.mdc`. Keep both in sync.

Why: a new session only knows what these files say. On 2026-12-07 the agent suggested the Umami and Search Console checks
again because they were done on 12-06 but written only in `plans/`, not in the roadmap.

## When something is finished, update the files in the same task

"Finished" = merged, deployed, SQL run on prod, a blog/post published, a measurement read (Umami, Search Console, Bing),
an owner decision, or a plan changed / dropped. Before saying "done":

1. **Detail file** in `plans/` for that topic (handoff / data / next file): what changed, numbers, commit, date.
2. **Roadmap** `.claude/rules/product-roadmap.md` **and** `.cursor/rules/product-roadmap.mdc` (same text):
   - the "Where we stand" block at the top: move the item to "Done recently", update "Waiting on the owner" / "Scheduled" /
     "Open small items", bump its date;
   - the topic's own section: replace "~date: do X" with "**Done date:** result (→ detail file)". Never leave a past-dated
     to-do that is already done. Mark "NOT committed" / "not merged" lines when that changes.
3. **Architecture** `project-architecture.md` / `.mdc` only when code structure, a module or a workflow rule changed.
4. **Memory** only for owner preferences / decisions that are not in these files.

Keep "Done recently" to ~2 weeks; older items live in their sections.

## Before suggesting next steps

Read the "Where we stand" block first. If a dated item looks overdue, check `git log` (both repos: front `prava`, back
`Desktop/nneesstt`) and the topic's `plans/` file before proposing it: it may be done but not yet written up. If it was,
fix the roadmap first, then suggest.

At the end of a long session (or when the owner says "update the docs"), run through steps 1–3 for everything done in it.
