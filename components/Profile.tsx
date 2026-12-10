"use client";
import Link from "next/link";
import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdLocationPin } from "react-icons/md";
import TimelineEducation from "./TimelineEducation";
import { useLanguage } from "@/providers/LanguageProvider";

function Profile() {
  const { lang, t, setLang } = useLanguage();

  return (
    <div className="flex flex-col w-full bg-[#141519] border border-zinc-800/90 rounded-xl p-6 gap-6">
      <div className="flex items-start justify-between gap-4">
        <img
          src="/img/iot.jpg"
          className="w-20 h-20 object-cover object-top rounded-xl border border-zinc-700/80"
          alt="Patriot Kusuma Sejati"
        />
        <div className="inline-flex items-center rounded-md border border-zinc-800 bg-[#0e0f12] p-0.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => setLang("id")}
            className={`px-2 py-1 rounded transition-colors ${
              lang === "id"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`px-2 py-1 rounded transition-colors ${
              lang === "en"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            EN
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <h1 className="text-zinc-100 font-semibold text-xl tracking-tight">
          Patriot Kusuma Sejati
        </h1>
        <p className="text-sm text-zinc-400">
          {t.profile.role} · <span className="text-zinc-300">{t.profile.focus}</span>
        </p>
        <div className="flex items-center gap-1.5 text-zinc-500 text-xs mt-1">
          <MdLocationPin className="text-sm shrink-0" />
          <span>{t.profile.location}</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-400 text-xs mt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span>{t.profile.availability}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <Link
          href="https://github.com/patriotkusuma"
          aria-label="GitHub"
          className="p-2 rounded-lg bg-[#0e0f12] border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub className="text-base" />
        </Link>
        <Link
          href="https://www.linkedin.com/in/patriot-kusuma-sejati/"
          aria-label="LinkedIn"
          className="p-2 rounded-lg bg-[#0e0f12] border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin className="text-base" />
        </Link>
        <Link
          href="mailto:patriotkusuma05@gmail.com"
          aria-label="Email"
          className="p-2 rounded-lg bg-[#0e0f12] border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
        >
          <FaEnvelope className="text-base" />
        </Link>
      </div>

      <Link
        href="https://wa.me/6281223008363"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-2.5 px-3.5 bg-zinc-100 hover:bg-white text-zinc-950 rounded-lg transition-colors text-xs font-medium flex items-center justify-center gap-2"
      >
        <FaWhatsapp className="text-sm" />
        <span>{t.profile.contactCmd}</span>
      </Link>

      <div className="border-t border-zinc-800/80 pt-5">
        <TimelineEducation />
      </div>
    </div>
  );
}

export default Profile;
