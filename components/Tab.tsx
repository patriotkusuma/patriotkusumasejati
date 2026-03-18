"use client";
import React from "react";

type tabDescribableFunction = {
  tab: Array<string>;
  isActive: string;
  handleClick: any;
};

export const Tab = (fn: tabDescribableFunction) => {
  return (
    <div className="flex p-1 bg-slate-800/50 rounded-xl w-fit border border-slate-700/50">
      {fn.tab.map((mytab, index) => (
        <button
          key={index}
          onClick={() => fn.handleClick(mytab)}
          className={`px-5 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
            fn.isActive === mytab
              ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/20"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
          }`}
        >
          {mytab}
        </button>
      ))}
    </div>
  );
};
