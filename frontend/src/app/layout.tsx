import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Plinth — secure accounts, ready to build on", template: "%s · Plinth" },
  description:
    "Registration, sign-in and protected pages for your product, built on Auth.js, Express and PostgreSQL.",
};

export const viewport: Viewport = {
  themeColor: "#f2f5f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
