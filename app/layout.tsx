import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LanguageProvider } from "@/providers/LanguageProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-fira-code" });

export const metadata = {
  // Keeping the default metadata export implicit or explicit, we shouldn't delete user's metadata that might be elsewhere. Wait, no metadata was here.
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} ${inter.variable} ${firaCode.variable} bg-slate-950 text-slate-300 selection:bg-indigo-500/30 selection:text-white antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Analytics/>
        <SpeedInsights/>
      </body>
    </html>
  );
}
