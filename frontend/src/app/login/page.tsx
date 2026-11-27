import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string; callbackUrl?: string }>;
}) {
  const { registered, callbackUrl } = await searchParams;

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to open your dashboard."
      footer={
        <>
          New to Plinth?{" "}
          <Link href="/register" className="font-semibold text-brand underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm justRegistered={registered === "1"} callbackUrl={callbackUrl} />
    </AuthShell>
  );
}
