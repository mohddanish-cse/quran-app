import type { Metadata } from "next";
import { Inter, Amiri, Lateef } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri"
});

const lateef = Lateef({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-lateef",
});

export const metadata: Metadata = {
  title: "Modern Quran",
  description: "A beautiful, mobile-first Quran experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} ${amiri.variable} ${lateef.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}