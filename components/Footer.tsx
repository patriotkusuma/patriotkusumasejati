"use client";
import React from "react";
import { useLanguage } from "@/providers/LanguageProvider";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-zinc-500 border-t border-zinc-800/80 pt-6 text-xs font-mono">
      <div>© {new Date().getFullYear()} Patriot Kusuma Sejati</div>
      <div>
        {t.footer.inspired}{" "}
        <a
          href="https://dedepermana.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-400 hover:text-zinc-200 transition-colors underline underline-offset-4 decoration-zinc-700"
        >
          Dede Permana
        </a>
      </div>
    </footer>
  );
}

export default Footer;
