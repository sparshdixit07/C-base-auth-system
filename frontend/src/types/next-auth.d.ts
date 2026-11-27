import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    createdAt?: string;
  }
  interface Session {
    user: {
      id: string;
      createdAt: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    createdAt?: string;
  }
}
