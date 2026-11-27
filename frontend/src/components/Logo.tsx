import Link from "next/link";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="3" y="21" width="26" height="8" rx="2" fill="currentColor" />
      <rect x="7" y="12" width="18" height="7" rx="2" fill="currentColor" opacity="0.7" />
      <rect x="11" y="4" width="10" height="6" rx="2" fill="#f2b03d" />
    </svg>
  );
}

export function Logo({ href = "/", className = "" }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-tight">Plinth</span>
    </Link>
  );
}
