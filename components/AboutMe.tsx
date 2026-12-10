"use client";
import React from "react";
import { useLanguage } from "@/providers/LanguageProvider";

function AboutMe() {
  const { t } = useLanguage();

  return (
    <section className="flex flex-col gap-6 border-b border-zinc-800/80 pb-8">
      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
          {t.about.title}
        </h2>
        <p className="text-zinc-300 leading-relaxed text-[15px] max-w-2xl">
          {t.about.content}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {t.about.stacks.map((group) => (
          <div
            key={group.label}
            className="p-3.5 rounded-lg bg-[#141519] border border-zinc-800/80"
          >
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
              {group.label}
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutMe;
