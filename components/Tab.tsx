"use client";
import React from "react";

type TabProps = {
  tab: Array<string>;
  isActive: string;
  handleClick: (label: string) => void;
};

export const Tab = ({ tab, isActive, handleClick }: TabProps) => {
  return (
    <div className="flex items-center gap-6 border-b border-zinc-800/80 w-full">
      {tab.map((mytab) => {
        const active = isActive === mytab;
        return (
          <button
            type="button"
            key={mytab}
            onClick={() => handleClick(mytab)}
            className={`pb-3 text-sm font-medium transition-colors relative -mb-px border-b-2 ${
              active
                ? "text-zinc-100 border-zinc-100"
                : "text-zinc-500 border-transparent hover:text-zinc-300"
            }`}
          >
            {mytab}
          </button>
        );
      })}
    </div>
  );
};
