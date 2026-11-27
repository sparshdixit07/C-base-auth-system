import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { ApiUnavailableError, apiPost } from "@/lib/api";
import { loginSchema } from "@/lib/validation";

/** Surfaced to the login form when the Express API is down or erroring. */
export class BackendUnavailableError extends CredentialsSignin {
  code = "backend_unavailable";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  // Lets Auth.js work on localhost in production mode (`npm run start`) and behind proxies.
  // When you deploy, also set AUTH_URL to your public site URL.
  trustHost: true,
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 }, // 7 days
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;

        let result;
        try {
          // Credentials are verified by the Express API against PostgreSQL (bcrypt compare).
          result = await apiPost("/api/auth/login", parsed.data);
        } catch (err) {
          if (err instanceof ApiUnavailableError) throw new BackendUnavailableError();
          throw err;
        }

        if (result.status === 200 && result.data?.user) {
          const { id, name, email, createdAt } = result.data.user;
          return { id, name, email, createdAt };
        }
        if (result.status >= 500) throw new BackendUnavailableError();
        return null; // 400 / 401 -> invalid credentials
      },
    }),
  ],
  callbacks: {
    // Runs on sign-in (user is defined) and on every later token read.
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.createdAt = user.createdAt;
      }
      return token;
    },
    // Shapes what auth() / useSession() expose to the app.
    session({ session, token }) {
      session.user.id = (token.id as string) ?? token.sub ?? "";
      session.user.createdAt = (token.createdAt as string) ?? "";
      return session;
    },
  },
});
