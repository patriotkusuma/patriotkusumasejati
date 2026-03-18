"use client";
import React from 'react';
import { useLanguage } from "@/providers/LanguageProvider";

function AboutMe() {
  const { t } = useLanguage();

  return (
    <div className='flex flex-col gap-y-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-xl'>
        <div className='flex items-center gap-3'>
            <div className='w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shadow-inner'>
              <span className='text-indigo-400 font-mono font-bold text-lg'>{'</>'}</span>
            </div>
            <h2 className='font-bold text-xl text-white tracking-tight'>{t.about.title}</h2>
        </div>
        <p className='text-slate-400 leading-relaxed text-[15px]'>
          {t.about.content}
        </p>
    </div>
  );
}

export default AboutMe;