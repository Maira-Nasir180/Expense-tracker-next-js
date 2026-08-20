import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ledger - Expense Tracker",
  description: "A simple, local-first way to track daily expenses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
