"use client";
import React from "react";
import { useLanguage } from "@/providers/LanguageProvider";

function TimelineEducation() {
  const { lang, t } = useLanguage();
  const school = [
    {
      id:1,
      nama: "Universitas Amikom Yogyakarta",
      jurusan: lang === 'id' ? "Sarjana Informatika" : "Bachelor of Informatics",
      duration: "2018-2023",
    },
    { id:2,nama: "SMAN 1 Bambanglipuro", jurusan: lang === 'id' ? "IPA" : "SCIENCE", duration: "2015-2018" },
  ];
  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold text-slate-300 mb-5 tracking-wider flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
        {lang === 'id' ? 'Edukasi' : 'Education'}
      </h3>
      <div className="flex flex-col gap-y-6 border-l-2 border-slate-800 ml-1.5 pl-5">
        {school.map((item) => {
          return (
            <div key={item.id} className="relative group">
              <div className="absolute w-3 h-3 rounded-full bg-slate-800 group-hover:bg-indigo-500 transition-colors -left-[27px] top-1 border-2 border-slate-900 ring-4 ring-slate-900/80"></div>
              <div className="flex flex-col">
                <h3 className="font-bold text-white text-sm group-hover:text-indigo-300 transition-colors">{item.nama}</h3>
                <p className="text-indigo-400 text-xs mt-0.5 font-medium">
                  {item.jurusan}
                </p>
                <p className="text-slate-500 text-xs mt-1">
                  {item.duration}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TimelineEducation;
