import React from "react";
import { useLanguage } from "../hooks/useContexts.js";

const BrandLogo = ({ size = "md", showTagline = false }) => {
  const { t } = useLanguage();
  const dimensions = size === "sm" ? "w-8 h-8" : "w-10 h-10";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`${dimensions} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brandShieldGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#brandShieldGrad)" />
        <path
          d="M32 14L47 20.5V31.5C47 41.2 40.5 49.4 32 52C23.5 49.4 17 41.2 17 31.5V20.5L32 14Z"
          stroke="white"
          strokeWidth="3"
          strokeLinejoin="round"
          fill="white"
          fillOpacity="0.14"
        />
        <circle cx="32" cy="29" r="4.5" fill="white" />
        <path d="M32 33.5V41" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <div className="flex flex-col leading-tight">
        <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t("brand.name")}
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-teal-600 dark:text-teal-400">
            {t("brand.tagline")}
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
