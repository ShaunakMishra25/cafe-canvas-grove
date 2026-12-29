import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { cafe } from "@/data/cafe";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${cafe.name} | Concept Demo`,
  description: `${cafe.tagline} in ${cafe.city}`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0c0a09", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${fraunces.variable}`}
    >
      <body className="bg-stone-950 text-stone-100 antialiased">{children}</body>
    </html>
  );
}
