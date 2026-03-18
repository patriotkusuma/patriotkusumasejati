"use client";
import Link from "next/link";
import React from "react";
import { FaCode, FaEnvelope, FaLinkedin, FaWhatsapp, FaGithub } from "react-icons/fa";
import { MdLocationPin } from "react-icons/md";
import TimelineEducation from "./TimelineEducation";
import Image from "next/image";
import { useLanguage } from "@/providers/LanguageProvider";

function Profile() {
  const { lang, t, setLang } = useLanguage();

  return (
    <div className="flex flex-col w-full h-full">
      {/* Window Controls & Language */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800/60 bg-slate-900/80">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
        </div>
        <button 
             onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
             className="text-xs font-mono text-slate-400 hover:text-indigo-400 transition-colors px-2 py-1 rounded bg-slate-800/50 hover:bg-slate-800 border border-slate-700"
           >
             {lang.toUpperCase()}
        </button>
      </div>
      
      {/* Body */}
      <div className="flex flex-col p-6 w-full gap-y-6">
        <div className="flex justify-center">
          <img
            src="/img/iot.jpg"
            className="w-[140px] h-[140px] object-cover object-top rounded-full ring-4 ring-indigo-500/20 shadow-lg shadow-indigo-500/10"
            alt="Profile"
          />
        </div>
        
        <div className="text-center">
          <h1 className="text-white font-bold text-2xl mb-2 tracking-tight">
            Patriot Kusuma Sejati
          </h1>
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-3">
            <FaCode />
            <span>{t.profile.role}</span>
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-6">
            <MdLocationPin className="text-lg" />
            <span>{t.profile.location}</span>
          </div>

          <div className="flex justify-center items-center gap-4 w-full border-t border-slate-800/60 pt-6">
            <Link href="https://github.com/patriotkusuma" className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-indigo-500 hover:text-white transition-all duration-300" target="_blank">
              <FaGithub className="text-xl" />
            </Link>
            <Link href="https://www.linkedin.com/in/patriot-kusuma-sejati/" className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white transition-all duration-300" target="_blank">
              <FaLinkedin className="text-xl" />
            </Link>
            <Link href="mailto://patriotkusuma05@gmail.com" className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-rose-500 hover:text-white transition-all duration-300" target="_blank">
              <FaEnvelope className="text-xl" />
            </Link>
          </div>
        </div>

        <Link
          href="https://wa.me/6281223008363"
          target="_blank"
          className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white rounded-lg shadow-lg shadow-indigo-500/25 transition-all text-sm font-medium flex items-center justify-center gap-2"
        >
          <FaWhatsapp className="text-lg" />
          <span>{lang === 'id' ? 'Hubungi Saya' : 'Contact Me'}</span>
        </Link>
        
        <div className="border-t border-slate-800/60 pt-4 mt-2">
          <TimelineEducation />
        </div>
      </div>
    </div>
  );
}

export default Profile;
