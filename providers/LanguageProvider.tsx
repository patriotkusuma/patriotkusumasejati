"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { en, Dictionary } from "../locales/en";
import { id } from "../locales/id";

type LanguageContextType = {
  lang: "en" | "id";
  t: Dictionary;
  setLang: (lang: "en" | "id") => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<"en" | "id">("id");

  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang === "en" || savedLang === "id") {
      setLangState(savedLang);
    }
  }, []);

  const setLang = (newLang: "en" | "id") => {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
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
