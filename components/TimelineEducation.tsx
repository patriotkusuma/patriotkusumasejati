"use client";
import React from "react";
import { useLanguage } from "@/providers/LanguageProvider";

function TimelineEducation() {
  const { lang, t } = useLanguage();
  const school = [
    {
      id: 1,
      name: "Universitas Amikom Yogyakarta",
      major: lang === "id" ? "S1 Informatika" : "B.Sc. in Informatics",
      duration: "2018 – 2023",
    },
    {
      id: 2,
      name: "SMAN 1 Bambanglipuro",
      major: lang === "id" ? "IPA" : "Science",
      duration: "2015 – 2018",
    },
  ];

  return (
    <div>
      <h2 className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-500 mb-4">
        {t.education.title}
      </h2>
      <div className="flex flex-col gap-y-4 border-l border-stone-300 dark:border-zinc-800 ml-1 pl-4">
        {school.map((item) => (
          <div key={item.id} className="relative">
            <span className="absolute w-2 h-2 rounded-full bg-[#c84b31] dark:bg-zinc-600 -left-[20.5px] top-1.5 ring-4 ring-[#fffdf8] dark:ring-[#141519]" />
            <div className="flex flex-col">
              <h3 className="font-medium text-stone-900 dark:text-zinc-200 text-sm leading-snug">
                {item.name}
              </h3>
              <p className="text-stone-600 dark:text-zinc-400 text-xs mt-0.5">
                {item.major}
              </p>
              <p className="text-stone-500 dark:text-zinc-500 font-mono text-[11px] mt-1">
                {item.duration}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TimelineEducation;
