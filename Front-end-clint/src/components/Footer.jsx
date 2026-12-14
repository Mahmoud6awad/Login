import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo.jsx";
import { ShieldCheckIcon } from "./Icons.jsx";
import { useApp, useLanguage } from "../hooks/useContexts.js";

const Footer = () => {
  const { t } = useLanguage();
  const { userData } = useApp();
  const securityItems = t("footer.securityItems");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <BrandLogo size="sm" showTagline />
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              {t("brand.description")}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              {t("footer.linksTitle")}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/"
                  className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  {t("nav.home")}
                </Link>
              </li>
              {userData ? (
                <li>
                  <Link
                    to="/account"
                    className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    {t("nav.account")}
                  </Link>
                </li>
              ) : (
                <li>
                  <Link
                    to="/login"
                    className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    {t("nav.login")}
                  </Link>
                </li>
              )}
              <li>
                <Link
                  to="/reset-password"
                  className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  {t("auth.forgotPassword")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              {t("footer.securityTitle")}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {Array.isArray(securityItems) &&
                securityItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <ShieldCheckIcon className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; {currentYear} {t("brand.name")}. {t("footer.rights")}
          </p>
          <p>{t("footer.builtWith")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
