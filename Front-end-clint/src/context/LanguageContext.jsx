import React, { useCallback, useEffect, useState } from "react";
import { LanguageContext } from "./contexts.js";
import { translations } from "../i18n/translations.js";

const LANG_STORAGE_KEY = "mithaq_lang";

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "en";
};

const getNestedValue = (obj, path) => {
  return path.split(".").reduce((acc, part) => {
    if (acc && typeof acc === "object" && part in acc) {
      return acc[part];
    }
    return undefined;
  }, obj);
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLanguage);
  const isRTL = lang === "ar";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isRTL ? "rtl" : "ltr";
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, isRTL]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const t = useCallback(
    (key, params = {}) => {
      const value =
        getNestedValue(translations[lang], key) ??
        getNestedValue(translations.en, key) ??
        key;

      if (typeof value !== "string") return value;

      return Object.entries(params).reduce(
        (str, [paramKey, paramVal]) =>
          str.replaceAll(`{{${paramKey}}}`, String(paramVal ?? "")),
        value
      );
    },
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLanguage, isRTL, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
