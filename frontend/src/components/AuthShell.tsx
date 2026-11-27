import type { ReactNode } from "react";
import { Logo, LogoMark } from "./Logo";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[5fr_6fr]">
      {/* Brand panel (desktop only) */}
      <aside className="relative hidden overflow-hidden bg-ink text-white lg:flex lg:flex-col lg:p-12">
        <Logo className="text-white" />

        <div className="relative z-10 mt-20 max-w-md">
          <p className="font-display text-4xl font-semibold leading-[1.1] tracking-tight">
            Every account starts on solid ground.
          </p>
          <p className="mt-5 text-base leading-relaxed text-white/70">
            Passwords are hashed before they are stored, and sessions are signed so only you stay
            signed in.
          </p>
        </div>

        {/* Stepped plinth artwork */}
        <div className="pointer-events-none absolute -bottom-6 -right-6 flex flex-col items-end gap-3" aria-hidden="true">
          <div className="h-16 w-40 rounded-xl bg-saffron" />
          <div className="h-20 w-72 rounded-xl bg-brand" />
          <div className="h-24 w-[26rem] rounded-xl bg-ink-soft ring-1 ring-white/10" />
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex flex-col px-5 py-8 sm:px-10 lg:px-16">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="mx-auto flex w-full max-w-[26rem] flex-1 flex-col justify-center py-10">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-[2rem]">{title}</h1>
          <p className="mt-2 text-base text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-8 text-sm text-muted">{footer}</div>
        </div>
        <p className="mx-auto flex items-center gap-2 text-xs text-muted">
          <LogoMark className="h-4 w-4 text-ink" /> Plinth Base Authentication System
        </p>
      </main>
    </div>
  );
}
