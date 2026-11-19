import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors " +
  "min-h-11 select-none disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-deep shadow-card",
  secondary: "border border-line bg-surface text-ink hover:bg-soft",
  ghost: "text-ink hover:bg-soft",
  light: "bg-white text-deep hover:bg-soft",
};

const sizes: Record<Size, string> = {
  sm: "px-4 text-sm",
  md: "px-6 text-base",
  lg: "px-8 text-lg min-h-14",
};

export function buttonStyles(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonStyles(variant, size, className)} {...props} />
  );
}

/** Internal, locale-aware link styled as a button. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: StyleProps & ComponentProps<typeof Link>) {
  return <Link className={buttonStyles(variant, size, className)} {...props} />;
}

/** External link (new tab, safe rel) or mailto styled as a button. */
export function ButtonAnchor({
  variant,
  size,
  className,
  href,
  ...props
}: StyleProps & ComponentProps<"a">) {
  const external = typeof href === "string" && /^https?:/.test(href);
  return (
    <a
      href={href}
      className={buttonStyles(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}
