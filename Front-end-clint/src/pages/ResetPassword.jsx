import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import {
  EyeIcon,
  EyeOffIcon,
  KeyRoundIcon,
  LockIcon,
  MailIcon,
} from "../components/Icons.jsx";
import { useLanguage } from "../hooks/useContexts.js";
import { api, getApiErrorMessage } from "../lib/api.js";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
  const [otp, setOtp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  const inputRefs = useRef([]);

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

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    try {
      const { data } = await api.post("/api/auth/send-reset-otp", {
        email: email.trim(),
      });
      if (data.success) {
        toast.success(data.message);
        setStep(2);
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
      const { data } = await api.post("/api/auth/send-reset-otp", {
        email: email.trim(),
      });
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

  const onSubmitOtp = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const code = inputRefs.current.map((el) => el?.value || "").join("");
    if (code.length < 6) {
      toast.error(t("verify.incompleteOtp"));
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post("/api/auth/verify-reset-otp", {
        email: email.trim(),
        otp: code,
      });
      if (data.success) {
        setOtp(code);
        setStep(3);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setSubmitting(false);
    }
  };

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (newPassword.length < 6) {
      toast.error(t("auth.validation.passwordShort"));
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error(t("reset.passwordMismatch"));
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post("/api/auth/reset-password", {
        email: email.trim(),
        otp,
        newPassword,
      });
      if (data.success) {
        toast.success(data.message);
        navigate("/login");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col mithaq-grid-bg">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-9 shadow-2xl shadow-slate-900/10 dark:shadow-black/40">
          {/* Progress Indicator */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              <span>{t("reset.stepLabel", { step })}</span>
              <span>{Math.round((step / 3) * 100)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-600 to-indigo-600 transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {step === 1 && (
            <form onSubmit={onSubmitEmail} className="space-y-5">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/20 mb-3">
                  <KeyRoundIcon className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {t("reset.emailTitle")}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t("reset.emailSubtitle")}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t("auth.emailLabel")}
                </label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20">
                  <MailIcon className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="email"
                    placeholder={t("auth.emailPlaceholder")}
                    className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-teal-600/20 transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? t("auth.submitting") : t("reset.emailSubmit")}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={onSubmitOtp} className="space-y-5">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/20 mb-3">
                  <KeyRoundIcon className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {t("reset.otpTitle")}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t("reset.otpSubtitle")}{" "}
                  <span className="font-semibold text-teal-600 dark:text-teal-400">
                    {email}
                  </span>
                </p>
              </div>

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
                      className="w-11 h-12 sm:w-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-center text-xl font-bold outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/25"
                    />
                  ))}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-teal-600/20 transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? t("auth.submitting") : t("reset.otpSubmit")}
              </button>

              <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resending}
                  className="font-semibold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer disabled:opacity-60"
                >
                  {resending ? t("verify.resending") : t("reset.resendCode")}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  {t("reset.changeEmail")}
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={onSubmitNewPassword} className="space-y-4">
              <div className="text-center space-y-1.5 mb-4">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/20 mb-3">
                  <LockIcon className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {t("reset.passwordTitle")}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t("reset.passwordSubtitle")}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t("reset.newPasswordLabel")}
                </label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20">
                  <LockIcon className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder={t("reset.newPasswordPlaceholder")}
                    className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="w-4 h-4" />
                    ) : (
                      <EyeIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t("reset.confirmPasswordLabel")}
                </label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20">
                  <LockIcon className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder={t("reset.confirmPasswordPlaceholder")}
                    className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-teal-600/20 transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? t("auth.submitting") : t("reset.passwordSubmit")}
              </button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 cursor-pointer"
            >
              {t("reset.backToLogin")}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResetPassword;
