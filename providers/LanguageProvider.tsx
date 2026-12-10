"use client";
import React, { createContext, useContext, useSyncExternalStore, ReactNode } from "react";
import { en, Dictionary } from "../locales/en";
import { id } from "../locales/id";

type Lang = "en" | "id";

type LanguageContextType = {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_EVENT = "app:lang-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getSnapshot(): Lang {
  const saved = localStorage.getItem("lang");
  return saved === "en" || saved === "id" ? saved : "id";
}

function getServerSnapshot(): Lang {
  return "id";
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = (newLang: Lang) => {
    localStorage.setItem("lang", newLang);
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  const t = lang === "id" ? id : en;

  return (
    <LanguageContext.Provider value={{ lang, t, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
