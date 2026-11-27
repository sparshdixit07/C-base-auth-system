import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Logo } from "@/components/Logo";
import { SignOutButton } from "@/components/SignOutButton";

export const metadata: Metadata = { title: "Dashboard" };

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

function formatDate(value: string | undefined, withTime = false) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    ...(withTime ? { timeStyle: "short" } : {}),
    timeZone: "UTC",
  }).format(date) + (withTime ? " UTC" : "");
}

export default async function DashboardPage() {
  // Server-side protection: nothing below renders without a valid session.
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard");

  const { name, email, id, createdAt } = session.user;
  const displayName = name ?? "there";
  const firstName = displayName.split(/\s+/)[0];

  const profile = [
    ["Full name", displayName],
    ["Email", email ?? "—"],
    ["Member since", formatDate(createdAt)],
  ];

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <Logo href="/dashboard" />
          <div className="flex items-center gap-3">
            <span
              className="hidden h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white sm:flex"
              aria-hidden="true"
            >
              {initials(displayName)}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome back, {firstName}
        </h1>
        <p className="mt-2 text-muted">You’re signed in. Here’s what we have on your account.</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="profile-heading" className="rounded-2xl border border-line bg-white p-6 shadow-lift sm:p-8">
            <div className="flex items-center gap-4">
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand font-display text-xl font-bold text-white"
                aria-hidden="true"
              >
                {initials(displayName)}
              </span>
              <h2 id="profile-heading" className="font-display text-xl font-semibold">
                Your profile
              </h2>
            </div>

            <dl className="mt-6 divide-y divide-line border-t border-line">
              {profile.map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="break-all font-medium sm:text-right">{value}</dd>
                </div>
              ))}
              <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <dt className="text-sm text-muted">Account ID</dt>
                <dd className="break-all font-mono text-sm sm:text-right">{id}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="session-heading" className="h-fit rounded-2xl border border-line bg-white p-6 shadow-lift sm:p-8">
            <div className="flex items-center justify-between">
              <h2 id="session-heading" className="font-display text-xl font-semibold">
                Session
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success-tint px-2.5 py-1 text-xs font-medium text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                Active
              </span>
            </div>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-muted">Signed in with</dt>
                <dd className="mt-0.5 font-medium">Email and password</dd>
              </div>
              <div>
                <dt className="text-muted">Session type</dt>
                <dd className="mt-0.5 font-medium">Encrypted JWT</dd>
              </div>
              <div>
                <dt className="text-muted">Expires</dt>
                <dd className="mt-0.5 font-medium">{formatDate(session.expires, true)}</dd>
              </div>
            </dl>
          </section>
        </div>
      </main>
    </div>
  );
}
