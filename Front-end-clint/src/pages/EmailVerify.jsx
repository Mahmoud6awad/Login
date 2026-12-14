import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { ShieldCheckIcon } from "../components/Icons.jsx";
import { useApp, useLanguage } from "../hooks/useContexts.js";
import { api, getApiErrorMessage } from "../lib/api.js";

const EmailVerify = () => {
  const navigate = useNavigate();
  const { isLoggedin, authLoading, userData, getUserData } = useApp();
  const { t } = useLanguage();

  const inputRefs = useRef([]);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (!authLoading && !isLoggedin) {
      toast.info(t("verify.loginRequired"));
      navigate("/login", { replace: true });
    }
  }, [authLoading, isLoggedin, navigate, t]);

  useEffect(() => {
    if (isLoggedin && userData?.isAccountVerified) {
      navigate("/", { replace: true });
    }
  }, [isLoggedin, userData, navigate]);

  const handleInput = (e, index) => {
    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 1);
    e.target.value = cleaned;
    if (cleaned && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const digits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6)
      .split("");

    digits.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });

    const focusIdx = Math.min(digits.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const otp = inputRefs.current.map((input) => input?.value || "").join("");
    if (otp.length < 6) {
      toast.error(t("verify.incompleteOtp"));
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post("/api/auth/verify-account", { otp });
      if (data.success) {
        toast.success(data.message);
        await getUserData();
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    if (resending) return;
    setResending(true);
    try {
      const { data } = await api.post("/api/auth/send-verify-otp", {});
      if (data.success) {
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col mithaq-grid-bg">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-9 shadow-2xl shadow-slate-900/10 dark:shadow-black/40">
          <div className="flex flex-col items-center text-center mb-7">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/20 mb-4">
              <ShieldCheckIcon className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {t("verify.title")}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              {userData?.email ? (
                <>
                  {t("verify.subtitle")}{" "}
                  <span className="font-semibold text-teal-600 dark:text-teal-400">
                    {userData.email}
                  </span>
                </>
              ) : (
                t("verify.subtitleFallback")
              )}
            </p>
          </div>

          <form onSubmit={onSubmitHandler} className="space-y-6">
            <div
              dir="ltr"
              className="flex justify-between gap-2"
              onPaste={handlePaste}
            >
              {Array(6)
                .fill(0)
                .map((_, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    required
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    onChange={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-11 h-12 sm:w-12 sm:h-13 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-center text-xl font-bold outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/25 transition-all"
                  />
                ))}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-teal-600/20 transition-all cursor-pointer disabled:opacity-60"
            >
              {submitting ? t("verify.verifying") : t("verify.submit")}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between text-xs sm:text-sm">
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={resending}
              className="font-semibold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer disabled:opacity-60"
            >
              {resending ? t("verify.resending") : t("verify.resend")}
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              {t("verify.backHome")}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EmailVerify;
