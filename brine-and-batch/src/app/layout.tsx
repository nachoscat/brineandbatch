import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brine & Batch | Salt Brine & Fermentation Calculator",
  description:
    "Free, mobile-first salt brine percentage calculator for sauerkraut, dill pickles, kimchi, and fermented hot sauce.",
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
        <main className="flex-1 px-4 py-6 sm:py-10">{children}</main>
        <footer className="py-6 text-center text-xs text-stone-500 border-t border-stone-200/80">
          © {new Date().getFullYear()} Brine &amp; Batch · Precision Home Fermentation
        </footer>
      </body>
    </html>
  );
}
