"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/data/translations";
import type { BusinessTypeOption } from "@/data/pricing";

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  selectedPlan: BusinessTypeOption;
  setSelectedPlan: (plan: BusinessTypeOption) => void;
  includeSeo: boolean;
  setIncludeSeo: (val: boolean) => void;
  selectPlanAndScroll: (plan: BusinessTypeOption, withSeo?: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [selectedPlan, setSelectedPlan] = useState<BusinessTypeOption>("Standard Retail Pharmacy");
  const [includeSeo, setIncludeSeo] = useState<boolean>(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("upmeds_lang");
      if (saved === "hi" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("upmeds_lang", next);
    } catch {
      // Ignore storage restrictions
    }
  };

  const selectPlanAndScroll = (plan: BusinessTypeOption, withSeo?: boolean) => {
    setSelectedPlan(plan);
    if (typeof withSeo === "boolean") {
      setIncludeSeo(withSeo);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        selectedPlan,
        setSelectedPlan,
        includeSeo,
        setIncludeSeo,
        selectPlanAndScroll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside LanguageProvider");
  }
  return ctx;
}
