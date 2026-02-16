import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// 1. Load Local Uthmani Font
const uthmaniFont = localFont({
  src: "../fonts/UthmanicHafs1Ver18.ttf",
  variable: "--font-uthmani",
  display: "swap",
});

// 2. Load Local IndoPak Font
const indopakFont = localFont({
  src: "../fonts/indopak.ttf",
  variable: "--font-indopak",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quran",
  description: "A beautiful, mobile-first Quran experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      {/* Inject variables into the body */}
      <body className={`${inter.className} ${uthmaniFont.variable} ${indopakFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}