import type { TocItem } from "@/types";
import { cn } from "@/lib/utils";

/** Anchor list for legal pages. Wrapped by LegalLayout (sticky on desktop, collapsible on mobile). */
export function TableOfContents({ items, label }: { items: TocItem[]; label: string }) {
  return (
    <nav aria-label={label}>
      <ol className="space-y-1 text-sm">
        {items.map((item) => (
          <li key={item.id} className={cn(item.level === 3 && "ps-4")}>
            <a
              href={`#${item.id}`}
              className="text-muted hover:bg-soft hover:text-ink block rounded-lg px-2.5 py-1.5"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
