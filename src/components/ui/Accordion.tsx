import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  question: string;
  answer: ReactNode;
}

/**
 * Accessible accordion built on native <details>/<summary>.
 * Keyboard and screen-reader support come for free and it ships zero JavaScript.
 */
export function Accordion({
  items,
  className,
}: {
  items: AccordionItem[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "divide-line border-line bg-surface shadow-card divide-y rounded-2xl border",
        className,
      )}
    >
      {items.map((item) => (
        <details key={item.id} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start text-base font-semibold sm:px-6 sm:py-5 sm:text-lg">
            <span>{item.question}</span>
            <ChevronDown aria-hidden className="chevron text-accent size-5 shrink-0" />
          </summary>
          <div className="text-muted px-5 pb-5 sm:px-6">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
