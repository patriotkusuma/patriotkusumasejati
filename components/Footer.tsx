"use client";
import React from "react";
import { useLanguage } from "@/providers/LanguageProvider";

function Footer() {
  const { t } = useLanguage();

  return (
    <div className="w-full flex items-center justify-between text-slate-400 bg-slate-900/30 border border-slate-800/60 py-4 px-6 rounded-2xl text-sm mt-4 backdrop-blur-md">
      <div>
        © {new Date().getFullYear()} Patriot Kusuma Sejati.
      </div>
      <div>
        {t.footer.inspired} <a href="https://dedepermana.vercel.app" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium">Dede Permana</a>
      </div>
    </div>
  );
}

export default Footer;
