import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  /** "soft" gives a tinted background, "deep" a dark purple band. */
  tone?: "default" | "soft" | "deep";
  align?: "start" | "center";
  children: ReactNode;
  className?: string;
}

/** Page section with an accessible heading. Section padding lives here only. */
export function Section({
  id,
  title,
  subtitle,
  tone = "default",
  align = "center",
  children,
  className,
}: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        "py-16 sm:py-24",
        tone === "soft" && "bg-soft",
        tone === "deep" &&
          "from-deep bg-gradient-to-br via-[#2a1a8c] to-[#14112b] text-white",
        className,
      )}
    >
      <Container>
        {title && (
          <header
            className={cn(
              "mb-10 max-w-2xl sm:mb-14",
              align === "center" && "mx-auto text-center",
            )}
          >
            <h2 id={headingId} className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {subtitle && (
              <p
                className={cn(
                  "mt-4 text-lg",
                  tone === "deep" ? "text-white/80" : "text-muted",
                )}
              >
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
