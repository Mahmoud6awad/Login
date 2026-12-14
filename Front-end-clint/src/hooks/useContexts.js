import { useContext } from "react";
import { AppContext, LanguageContext, ThemeContext } from "../context/contexts.js";

export const useApp = () => useContext(AppContext);
export const useTheme = () => useContext(ThemeContext);
export const useLanguage = () => useContext(LanguageContext);
