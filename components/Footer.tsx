"use client";
import React from "react";
import { useLanguage } from "@/providers/LanguageProvider";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-stone-500 dark:text-zinc-500 border-t border-stone-300/80 dark:border-zinc-800/80 pt-6 text-xs font-mono">
      <div>© {new Date().getFullYear()} Patriot Kusuma Sejati</div>
      <div>
        {t.footer.inspired}{" "}
        <a
          href="https://dedepermana.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stone-700 hover:text-[#c84b31] dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors underline underline-offset-4 decoration-stone-400 dark:decoration-zinc-700"
        >
          Dede Permana
        </a>
      </div>
    </footer>
  );
}

export default Footer;
