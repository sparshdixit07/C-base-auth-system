"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { ApiUnavailableError, apiPost } from "@/lib/api";
import {
  loginSchema,
  registerSchema,
  toFieldErrors,
  type FieldErrors,
  type LoginValues,
  type RegisterValues,
} from "@/lib/validation";

export type ActionResult = { ok: false; error: string; fieldErrors?: FieldErrors };

const UNAVAILABLE = "We can't reach the server right now. Please try again in a moment.";
const GENERIC = "Something went wrong. Please try again.";

/** Only allow same-site relative paths, to prevent open redirects. */
function safeCallback(url?: string | null): string {
  if (url && url.startsWith("/") && !url.startsWith("//") && !url.startsWith("/\\")) return url;
  return "/dashboard";
}

export async function registerAction(input: RegisterValues): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please correct the highlighted fields.", fieldErrors: toFieldErrors(parsed.error) };
  }

  let result;
  try {
    result = await apiPost("/api/auth/register", parsed.data);
  } catch (err) {
    if (err instanceof ApiUnavailableError) return { ok: false, error: UNAVAILABLE };
    return { ok: false, error: GENERIC };
  }

  if (result.status === 201) redirect("/login?registered=1");

  if (result.status === 400 || result.status === 409) {
    return {
      ok: false,
      error: result.data?.error ?? GENERIC,
      fieldErrors: result.data?.fieldErrors,
    };
  }
  return { ok: false, error: GENERIC };
}

export async function loginAction(
  input: LoginValues,
  callbackUrl?: string | null,
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please correct the highlighted fields.", fieldErrors: toFieldErrors(parsed.error) };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: safeCallback(callbackUrl),
    });
  } catch (err) {
    // signIn() signals a successful redirect by throwing; let Next.js handle that.
    if (err instanceof AuthError) {
      if ((err as AuthError & { code?: string }).code === "backend_unavailable") {
        return { ok: false, error: UNAVAILABLE };
      }
      if (err.type === "CredentialsSignin") {
        return { ok: false, error: "Incorrect email or password." };
      }
      return { ok: false, error: GENERIC };
    }
    throw err;
  }
  return { ok: false, error: GENERIC }; // unreachable: signIn always redirects or throws
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/login" });
}
