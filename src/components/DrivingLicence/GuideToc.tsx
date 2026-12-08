import { guideCardClass } from "./classes";

/** One entry: the section's anchor id and its heading. */
export type GuideTocItem = { id: string; title: string };

type Props = { label: string; items: GuideTocItem[] };

/** Contents of a guide page (a box on phones, a pinned side column on desktop): plain `#id` links, no client code. */
export default function GuideToc({ label, items }: Props) {
  return (
    <nav aria-labelledby="guide-toc" className={guideCardClass}>
      <p id="guide-toc" className="text-sm font-semibold text-fg-subtle">
        {label}
      </p>
      <ol className="mt-2 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="flex min-h-11 items-center gap-3 text-sm font-semibold text-fg hover:text-accent sm:text-body"
            >
              <span aria-hidden className="w-4 shrink-0 text-fg-subtle">
                {i + 1}
              </span>
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
