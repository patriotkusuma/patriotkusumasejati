import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LanguageProvider } from "@/providers/LanguageProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Patriot Kusuma Sejati — Software Engineer",
  description:
    "Software Engineer focused on backend systems, APIs, and native desktop applications with Rust, Tauri, Laravel, and Next.js.",
  authors: { name: "Patriot Kusuma Sejati" },
  keywords: [
    "Patriot Kusuma Sejati",
    "Software Engineer",
    "Backend Developer",
    "Rust",
    "Tauri",
    "Laravel",
    "Next.js",
    "Yogyakarta",
  ],
  creator: "Patriot Kusuma Sejati",
  publisher: "Patriot Kusuma Sejati",
  icons: {
    icon: "/img/iot.jpg",
    shortcut: "/img/iot.jpg",
    apple: "/img/iot.jpg",
  },
  openGraph: {
    title: "Patriot Kusuma Sejati — Software Engineer",
    description:
      "Software Engineer focused on backend systems, APIs, and native desktop applications with Rust, Tauri, Laravel, and Next.js.",
    url: "https://patriotkusuma.my.id",
    type: "website",
    images: {
      url: "https://patriotkusuma.my.id/img/iot.jpg",
      alt: "Patriot Kusuma Sejati",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "Software Engineer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${inter.className} ${inter.variable} ${jetbrainsMono.variable} bg-[#0e0f12] text-zinc-300 selection:bg-zinc-700 selection:text-white antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
