"use client";
import Link from "next/link";
import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdLocationPin, MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import TimelineEducation from "./TimelineEducation";
import { useLanguage } from "@/providers/LanguageProvider";
import { useTheme } from "@/providers/ThemeProvider";

function Profile() {
  const { lang, t, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex flex-col w-full bg-[#fffdf8] dark:bg-[#141519] border border-stone-300 dark:border-zinc-800/90 shadow-[4px_4px_0px_#e3ddd0] dark:shadow-none rounded-xl p-6 gap-6 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <img
          src="/img/iot.jpg"
          className="w-20 h-20 object-cover object-top rounded-xl border border-stone-300 dark:border-zinc-700/80"
          alt="Patriot Kusuma Sejati"
        />
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.theme.toLight : t.theme.toDark}
            title={theme === "dark" ? t.theme.toLight : t.theme.toDark}
            className="p-1.5 rounded-md border border-stone-300 dark:border-zinc-800 bg-[#f4f0e6] dark:bg-[#0e0f12] text-stone-700 dark:text-zinc-400 hover:text-[#c84b31] dark:hover:text-zinc-100 hover:border-[#c84b31]/50 dark:hover:border-zinc-700 transition-colors"
          >
            {theme === "dark" ? (
              <MdOutlineLightMode className="text-base" />
            ) : (
              <MdOutlineDarkMode className="text-base" />
            )}
          </button>

          <div className="inline-flex items-center rounded-md border border-stone-300 dark:border-zinc-800 bg-[#f4f0e6] dark:bg-[#0e0f12] p-0.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`px-2 py-1 rounded transition-colors ${
                lang === "id"
                  ? "bg-stone-900 text-[#fffdf8] dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-stone-500 hover:text-stone-900 dark:text-zinc-500 dark:hover:text-zinc-300"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-1 rounded transition-colors ${
                lang === "en"
                  ? "bg-stone-900 text-[#fffdf8] dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-stone-500 hover:text-stone-900 dark:text-zinc-500 dark:hover:text-zinc-300"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <h1 className="text-stone-900 dark:text-zinc-100 font-semibold text-xl tracking-tight">
          Patriot Kusuma Sejati
        </h1>
        <p className="text-sm text-stone-600 dark:text-zinc-400">
          {t.profile.role} ·{" "}
          <span className="text-stone-900 dark:text-zinc-300 font-medium dark:font-normal">
            {t.profile.focus}
          </span>
        </p>
        <div className="flex items-center gap-1.5 text-stone-500 dark:text-zinc-500 text-xs mt-1">
          <MdLocationPin className="text-sm shrink-0 text-[#c84b31] dark:text-zinc-500" />
          <span>{t.profile.location}</span>
        </div>
        <div className="flex items-center gap-2 text-stone-700 dark:text-zinc-400 text-xs mt-1 font-medium dark:font-normal">
          <span className="w-2 h-2 rounded-full bg-[#c84b31] dark:bg-emerald-500 shrink-0" />
          <span>{t.profile.availability}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <Link
          href="https://github.com/patriotkusuma"
          aria-label="GitHub"
          className="p-2 rounded-lg bg-[#f4f0e6] dark:bg-[#0e0f12] border border-stone-300 dark:border-zinc-800 text-stone-700 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-zinc-100 hover:border-stone-500 dark:hover:border-zinc-700 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub className="text-base" />
        </Link>
        <Link
          href="https://www.linkedin.com/in/patriot-kusuma-sejati/"
          aria-label="LinkedIn"
          className="p-2 rounded-lg bg-[#f4f0e6] dark:bg-[#0e0f12] border border-stone-300 dark:border-zinc-800 text-stone-700 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-zinc-100 hover:border-stone-500 dark:hover:border-zinc-700 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin className="text-base" />
        </Link>
        <Link
          href="mailto:patriotkusuma05@gmail.com"
          aria-label="Email"
          className="p-2 rounded-lg bg-[#f4f0e6] dark:bg-[#0e0f12] border border-stone-300 dark:border-zinc-800 text-stone-700 dark:text-zinc-400 hover:text-stone-950 dark:hover:text-zinc-100 hover:border-stone-500 dark:hover:border-zinc-700 transition-colors"
        >
          <FaEnvelope className="text-base" />
        </Link>
      </div>

      <Link
        href="https://wa.me/6281223008363"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-2.5 px-3.5 bg-[#c84b31] hover:bg-[#b03e26] text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-950 rounded-lg transition-colors text-xs font-medium flex items-center justify-center gap-2 shadow-sm dark:shadow-none"
      >
        <FaWhatsapp className="text-sm" />
        <span>{t.profile.contactCmd}</span>
      </Link>

      <div className="border-t border-stone-200 dark:border-zinc-800/80 pt-5">
        <TimelineEducation />
      </div>
    </div>
  );
}

export default Profile;
