import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import BrandLogo from "./BrandLogo.jsx";
import {
  ChevronDownIcon,
  CloseIcon,
  GlobeIcon,
  LogOutIcon,
  MenuIcon,
  MoonIcon,
  ShieldCheckIcon,
  SunIcon,
  UserIcon,
} from "./Icons.jsx";
import { useApp, useLanguage, useTheme } from "../hooks/useContexts.js";
import { api, getApiErrorMessage } from "../lib/api.js";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userData, setUserData, setIsLoggedin } = useApp();
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage, t } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const sendVerificationOtp = async () => {
    if (sendingOtp) return;
    setSendingOtp(true);
    try {
      const { data } = await api.post("/api/auth/send-verify-otp", {});
      if (data.success) {
        toast.success(data.message);
        setDropdownOpen(false);
        navigate("/email-verify");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setSendingOtp(false);
    }
  };

  const logout = async () => {
    try {
      const { data } = await api.post("/api/auth/logout", {});
      if (data.success) {
        setIsLoggedin(false);
        setUserData(null);
        setDropdownOpen(false);
        toast.success(t("common.logoutSuccess"));
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    }
  };

  const avatarLetter =
    userData?.username?.trim()?.charAt(0)?.toUpperCase() || "M";

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="shrink-0 focus:outline-none">
          <BrandLogo size="sm" />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive("/")
                ? "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70"
            }`}
          >
            {t("nav.home")}
          </Link>

          {userData && (
            <Link
              to="/account"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive("/account")
                  ? "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70"
              }`}
            >
              {t("nav.account")}
            </Link>
          )}

          {userData && !userData.isAccountVerified && (
            <button
              type="button"
              onClick={sendVerificationOtp}
              disabled={sendingOtp}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 dark:text-amber-300 dark:bg-amber-950/50 dark:hover:bg-amber-900/50 transition-colors cursor-pointer disabled:opacity-60"
            >
              {t("nav.verifyEmail")}
            </button>
          )}
        </nav>

        {/* Right Controls: Theme + Language + User/Login */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? t("nav.lightMode") : t("nav.darkMode")}
            aria-label={t("nav.toggleTheme")}
            className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            {theme === "dark" ? (
              <SunIcon className="w-4 h-4" />
            ) : (
              <MoonIcon className="w-4 h-4 text-indigo-600" />
            )}
          </button>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={toggleLanguage}
            title={t("nav.switchLanguage")}
            aria-label={t("nav.switchLanguage")}
            className="h-9 px-2.5 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-all cursor-pointer"
          >
            <GlobeIcon className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>{lang === "ar" ? "EN" : "AR"}</span>
          </button>

          {userData ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="h-9 ps-1.5 pe-2.5 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-600 to-indigo-600 text-white text-xs font-bold inline-flex items-center justify-center">
                  {avatarLetter}
                </span>
                <span className="hidden sm:inline text-xs font-semibold text-slate-800 dark:text-slate-100 max-w-[110px] truncate">
                  {userData.username}
                </span>
                <ChevronDownIcon className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {dropdownOpen && (
                <div className="absolute end-0 mt-2 w-56 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl py-2 z-50">
                  <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {userData.username}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {userData.email}
                    </p>
                    <span
                      className={`mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        userData.isAccountVerified
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      <ShieldCheckIcon className="w-3 h-3" />
                      {userData.isAccountVerified
                        ? t("nav.verified")
                        : t("nav.unverified")}
                    </span>
                  </div>

                  <div className="p-1.5 space-y-0.5">
                    <button
                      type="button"
                      onClick={() => navigate("/account")}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <UserIcon className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      <span>{t("nav.account")}</span>
                    </button>

                    {!userData.isAccountVerified && (
                      <button
                        type="button"
                        onClick={sendVerificationOtp}
                        disabled={sendingOtp}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/50 transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <ShieldCheckIcon className="w-4 h-4" />
                        <span>{t("nav.verifyEmail")}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                    >
                      <LogOutIcon className="w-4 h-4" />
                      <span>{t("nav.logout")}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              {t("nav.login")}
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {menuOpen ? (
              <CloseIcon className="w-4 h-4" />
            ) : (
              <MenuIcon className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1.5">
          <Link
            to="/"
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
              isActive("/")
                ? "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
                : "text-slate-700 dark:text-slate-200"
            }`}
          >
            {t("nav.home")}
          </Link>

          {userData ? (
            <>
              <Link
                to="/account"
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  isActive("/account")
                    ? "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
                    : "text-slate-700 dark:text-slate-200"
                }`}
              >
                {t("nav.account")}
              </Link>
              {!userData.isAccountVerified && (
                <button
                  type="button"
                  onClick={sendVerificationOtp}
                  className="w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40"
                >
                  {t("nav.verifyEmail")}
                </button>
              )}
              <button
                type="button"
                onClick={logout}
                className="w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400"
              >
                {t("nav.logout")}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white text-sm font-semibold text-center"
            >
              {t("nav.login")}
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
