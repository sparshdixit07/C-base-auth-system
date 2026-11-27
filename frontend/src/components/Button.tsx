import type { ButtonHTMLAttributes } from "react";
import { SpinnerIcon } from "./icons";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

/** Shared class builder so <Link> and <button> look identical. */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 " +
    "disabled:cursor-not-allowed disabled:opacity-70 select-none";
  const sizes = size === "lg" ? "h-12 px-6 text-base" : "h-10 px-4 text-sm";
  const variants: Record<Variant, string> = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "border border-line bg-white text-ink hover:bg-brand-tint",
    ghost: "text-ink hover:bg-ink/5",
  };
  return `${base} ${sizes} ${variants[variant]} ${extra}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  loadingText?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  loadingText,
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonClasses(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && <SpinnerIcon width={18} height={18} />}
      {loading && loadingText ? loadingText : children}
    </button>
  );
}
