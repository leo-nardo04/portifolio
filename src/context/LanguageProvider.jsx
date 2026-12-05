import { useState, useEffect } from "react";
import { LanguageContext } from "./languageContext";
import { translations } from "../data/translations";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("pt");

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en-US";
    document.title = translations[language].meta.title;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
