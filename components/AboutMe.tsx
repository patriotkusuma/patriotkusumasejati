"use client";
import React from "react";
import { useLanguage } from "@/providers/LanguageProvider";

function AboutMe() {
  const { t } = useLanguage();

  return (
    <section className="flex flex-col gap-6 border-b border-stone-300/80 dark:border-zinc-800/80 pb-8">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-xs bg-[#c84b31] dark:hidden" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-zinc-500 font-medium dark:font-normal">
            {t.about.title}
          </h2>
        </div>
        <p className="text-stone-800 dark:text-zinc-300 leading-relaxed text-[15px] max-w-2xl">
          {t.about.content}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {t.about.stacks.map((group) => (
          <div
            key={group.label}
            className="p-3.5 rounded-lg bg-[#fffdf8] dark:bg-[#141519] border border-stone-300 dark:border-zinc-800/80 shadow-[2px_2px_0px_#e4dfd3] dark:shadow-none"
          >
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-[#c84b31] dark:text-zinc-500 mb-2 font-medium dark:font-normal">
              {group.label}
            </h3>
            <p className="text-xs text-stone-700 dark:text-zinc-300 leading-relaxed">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutMe;
