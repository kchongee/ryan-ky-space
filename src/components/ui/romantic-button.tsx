import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variantClassName: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 active:bg-primary/85",
  secondary:
    "border border-secondary/45 bg-secondary/25 text-secondary-foreground hover:bg-secondary/35 active:bg-secondary/45",
  ghost:
    "border border-border/80 bg-white/55 text-foreground hover:bg-white/80 active:bg-white",
};

const baseClassName =
  "inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-center text-[15px] font-medium leading-6 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-55";

type RomanticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function RomanticButton({
  className,
  variant = "primary",
  ...props
}: RomanticButtonProps) {
  return (
    <button
      className={cn(baseClassName, variantClassName[variant], className)}
      {...props}
    />
  );
}

type RomanticLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: Variant;
  "aria-label"?: string;
};

export function RomanticLink({
  href,
  children,
  className,
  variant = "primary",
  "aria-label": ariaLabel,
}: RomanticLinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn(baseClassName, variantClassName[variant], className)}
    >
      {children}
    </Link>
  );
}
