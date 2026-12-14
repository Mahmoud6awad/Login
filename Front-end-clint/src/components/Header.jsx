import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import heroShieldImg from "../assets/hero-shield.jpg";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DatabaseIcon,
  GlobeIcon,
  KeyRoundIcon,
  LockIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserIcon,
} from "./Icons.jsx";
import { useApp, useLanguage } from "../hooks/useContexts.js";
import { api, getApiErrorMessage } from "../lib/api.js";

const featureIcons = [LockIcon, KeyRoundIcon, UserIcon, GlobeIcon];

const Header = () => {
  const navigate = useNavigate();
  const { userData } = useApp();
  const { t, isRTL } = useLanguage();
  const [sendingOtp, setSendingOtp] = useState(false);

  const features = t("home.features");

  const handleSendVerification = async () => {
    if (sendingOtp) return;
    setSendingOtp(true);
    try {
      const { data } = await api.post("/api/auth/send-verify-otp", {});
      if (data.success) {
        toast.success(data.message);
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

  return (
    <section className="flex-1">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/80 text-teal-700 dark:text-teal-300 text-xs font-semibold">
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>{t("home.badge")}</span>
            </div>

            <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-300">
              {userData
                ? t("home.greetingUser", { name: userData.username })
                : t("home.greetingGuest")}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              {t("home.heroTitlePrefix")}{" "}
              <span className="bg-gradient-to-r from-teal-600 via-emerald-500 to-indigo-600 dark:from-teal-400 dark:via-emerald-300 dark:to-indigo-400 bg-clip-text text-transparent">
                {t("home.heroTitleHighlight")}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t("home.heroSubtitle")}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              {userData ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate("/account")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm sm:text-base font-semibold shadow-lg shadow-teal-600/20 transition-all cursor-pointer"
                  >
                    <span>{t("home.ctaPrimaryUser")}</span>
                    <ArrowRightIcon
                      className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`}
                    />
                  </button>

                  {!userData.isAccountVerified && (
                    <button
                      type="button"
                      onClick={handleSendVerification}
                      disabled={sendingOtp}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-sm sm:text-base font-semibold transition-all cursor-pointer disabled:opacity-60"
                    >
                      <ShieldCheckIcon className="w-4 h-4" />
                      <span>{t("home.ctaVerifyPrompt")}</span>
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => navigate("/login?mode=signup")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm sm:text-base font-semibold shadow-lg shadow-teal-600/20 transition-all cursor-pointer"
                  >
                    <span>{t("home.ctaPrimaryGuest")}</span>
                    <ArrowRightIcon
                      className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/login?mode=login")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm sm:text-base font-semibold transition-all cursor-pointer"
                  >
                    <span>{t("home.ctaSecondaryGuest")}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 p-5 shadow-2xl shadow-slate-900/10 dark:shadow-black/40 backdrop-blur-md">
              <div className="overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800 aspect-[4/3] bg-slate-950">
                <img
                  src={heroShieldImg}
                  alt={t("brand.name")}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t("home.statusCardTitle")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {t("home.statusConnected")}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-2">
                    <DatabaseIcon className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                      {userData
                        ? t("home.statusSessionAuth")
                        : t("home.statusSessionGuest")}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-2">
                    <CheckCircleIcon
                      className={`w-4 h-4 shrink-0 ${
                        userData?.isAccountVerified
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-500 dark:text-amber-400"
                      }`}
                    />
                    <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                      {userData?.isAccountVerified
                        ? t("home.statusEmailVerified")
                        : t("home.statusEmailPending")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t("home.featuresHeading")}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {t("home.featuresSubheading")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.isArray(features) &&
            features.map((feat, idx) => {
              const IconComp = featureIcons[idx % featureIcons.length];
              return (
                <div
                  key={feat.title}
                  className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/80 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500/15 to-indigo-500/15 dark:from-teal-400/20 dark:to-indigo-400/20 text-teal-700 dark:text-teal-300 flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
};

export default Header;
