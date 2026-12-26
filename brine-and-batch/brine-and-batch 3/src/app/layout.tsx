import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Brine & Batch | Salt Brine & Fermentation Calculator",
  description:
    "Free, mobile-first salt brine percentage calculator, brine rescue tool, jar tare chart, and weight-based fermentation recipes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#223327",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 bg-[#f7f5f0]/95 backdrop-blur-xs border-b border-stone-200/80">
          <nav className="max-w-3xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <Link
              href="/"
              className="text-sm font-extrabold text-[#223327] tracking-tight shrink-0"
            >
              Brine &amp; Batch
            </Link>
            <div className="flex items-center justify-between gap-3.5 text-xs font-semibold text-stone-600 whitespace-nowrap">
              <Link href="/recipes" className="hover:text-[#223327] transition">
                Recipes
              </Link>
              <Link
                href="/brine-rescue-calculator"
                className="hover:text-[#223327] transition"
              >
                Brine Rescue
              </Link>
              <Link
                href="/jar-tare-weight-chart"
                className="hover:text-[#223327] transition"
              >
                Jar Tare
              </Link>
              <Link
                href="/salt-weight-conversion-table"
                className="hover:text-[#223327] transition"
              >
                Salt Chart
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1 px-4 py-6 sm:py-10">{children}</main>
        <footer className="py-6 text-center text-xs text-stone-500 border-t border-stone-200/80">
          © {new Date().getFullYear()} Brine &amp; Batch · Precision Home Fermentation ·{" "}
          <Link href="/privacy" className="underline">
            Privacy
          </Link>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
