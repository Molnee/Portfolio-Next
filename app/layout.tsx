import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jonathan Molnå — Webbutvecklare",
  description:
    "Jonathan Molnå är en junior webbutvecklare med fokus på React/Next.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv" className="scroll-smooth">
      <body className="min-h-screen bg-bg0 text-fg0 antialiased">
        {children}
      </body>
    </html>
  );
}
