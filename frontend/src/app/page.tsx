import Link from "next/link";
import { auth } from "@/auth";
import { buttonClasses } from "@/components/Button";
import { KeyIcon, LockIcon, ShieldIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";

const FEATURES = [
  {
    icon: LockIcon,
    title: "Passwords are never stored as typed",
    body: "Each password is salted and hashed with bcrypt before it reaches the database, so a leaked table reveals nothing usable.",
  },
  {
    icon: KeyIcon,
    title: "Sessions are signed and encrypted",
    body: "Auth.js issues a JWT session that lasts seven days. It is encrypted, so it can’t be read or edited in the browser.",
  },
  {
    icon: ShieldIcon,
    title: "Private pages stay private",
    body: "The dashboard is checked on the server before anything renders. Signed-out visitors go straight to sign in.",
  },
];

const SESSION_ROWS = [
  ["Name", "Ada Lovelace"],
  ["Email", "ada@analytical.dev"],
  ["Session", "Signed JWT"],
  ["Expires", "In 7 days"],
];

export default async function Home() {
  const session = await auth();
  const signedIn = !!session?.user;

  return (
    <div className="min-h-dvh overflow-x-clip">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <nav className="flex items-center gap-2" aria-label="Account">
          {signedIn ? (
            <Link href="/dashboard" className={buttonClasses("primary")}>
              Open dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className={buttonClasses("ghost")}>
                Sign in
              </Link>
              <Link href="/register" className={buttonClasses("primary")}>
                Create account
              </Link>
            </>
          )}
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
          <div>
            <h1 className="font-display text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl">
              The sign-in your product starts on.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">
              Registration, sign-in and a protected dashboard, wired to PostgreSQL and ready to
              build on. Nothing to bolt on, nothing extra to maintain.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {signedIn ? (
                <Link href="/dashboard" className={buttonClasses("primary", "lg")}>
                  Open dashboard
                </Link>
              ) : (
                <>
                  <Link href="/register" className={buttonClasses("primary", "lg")}>
                    Create account
                  </Link>
                  <Link href="/login" className={buttonClasses("secondary", "lg")}>
                    Sign in
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Example session */}
          <div className="mx-auto w-full max-w-md pb-8 pr-8 lg:mx-0 lg:ml-auto">
            <div className="relative">
              <div className="absolute inset-0 translate-x-8 translate-y-8 rounded-2xl bg-saffron" aria-hidden="true" />
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-brand" aria-hidden="true" />
              <div className="session-card relative rounded-2xl border border-line bg-white p-6 shadow-lift">
                <div className="flex items-center justify-between">
                  <p className="font-display text-lg font-semibold">Example session</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-tint px-2.5 py-1 text-xs font-medium text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    Active
                  </span>
                </div>
                <dl className="mt-5 divide-y divide-line">
                  {SESSION_ROWS.map(([label, value], i) => (
                    <div
                      key={label}
                      className="session-row flex items-center justify-between gap-4 py-3 text-sm"
                      style={{ "--i": i } as React.CSSProperties}
                    >
                      <dt className="text-muted">{label}</dt>
                      <dd className="font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-y border-line bg-white">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <Icon />
                </span>
                <h2 className="mt-5 font-display text-xl font-semibold tracking-tight">{title}</h2>
                <p className="mt-2 max-w-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:px-8">
        <Logo className="text-ink" />
        <p>Built with Next.js, Auth.js, Express and PostgreSQL.</p>
      </footer>
    </div>
  );
}
