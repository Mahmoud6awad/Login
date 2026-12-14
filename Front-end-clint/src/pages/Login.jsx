import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import {
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  ShieldCheckIcon,
  UserIcon,
} from "../components/Icons.jsx";
import { useApp, useLanguage } from "../hooks/useContexts.js";
import { api, getApiErrorMessage } from "../lib/api.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isLoggedin, authLoading, setIsLoggedin, setUserData, getUserData } =
    useApp();
  const { t } = useLanguage();

  const initialMode =
    searchParams.get("mode") === "signup" ? "Sign Up" : "Login";

  const [mode, setMode] = useState(initialMode);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const queryMode = searchParams.get("mode");
    if (queryMode === "signup") setMode("Sign Up");
    else if (queryMode === "login") setMode("Login");
  }, [searchParams]);

  useEffect(() => {
    if (!authLoading && isLoggedin) {
      navigate("/account", { replace: true });
    }
  }, [authLoading, isLoggedin, navigate]);

  const validateForm = () => {
    if (mode === "Sign Up" && username.trim().length < 2) {
      toast.error(t("auth.validation.usernameShort"));
      return false;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      toast.error(t("auth.validation.emailInvalid"));
      return false;
    }
    if (password.length < 6) {
      toast.error(t("auth.validation.passwordShort"));
      return false;
    }
    return true;
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (submitting || !validateForm()) return;

    setSubmitting(true);
    try {
      const endpoint =
        mode === "Sign Up" ? "/api/auth/register" : "/api/auth/login";
      const payload =
        mode === "Sign Up"
          ? { username: username.trim(), email: email.trim(), password }
          : { email: email.trim(), password };

      const { data } = await api.post(endpoint, payload);

      if (data.success) {
        if (data.user) {
          setUserData(data.user);
        } else {
          await getUserData();
        }
        setIsLoggedin(true);
        if (mode === "Sign Up" && data.emailSent === false) {
          toast.info(t("auth.welcomeMailNote"));
        } else {
          toast.success(
            mode === "Sign Up"
              ? t("auth.registeredSuccess")
              : t("auth.loginSuccess")
          );
        }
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

  return (
    <div className="min-h-screen flex flex-col mithaq-grid-bg">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-9 shadow-2xl shadow-slate-900/10 dark:shadow-black/40 backdrop-blur-md">
          <div className="flex flex-col items-center text-center mb-7">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/20 mb-4">
              <ShieldCheckIcon className="w-6 h-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {mode === "Sign Up"
                ? t("auth.createTitle")
                : t("auth.loginTitle")}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              {mode === "Sign Up"
                ? t("auth.createSubtitle")
                : t("auth.loginSubtitle")}
            </p>
          </div>

          <form onSubmit={onSubmitHandler} className="space-y-4">
            {mode === "Sign Up" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t("auth.usernameLabel")}
                </label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">
                  <UserIcon className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={t("auth.usernamePlaceholder")}
                    required
                    className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {t("auth.emailLabel")}
              </label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">
                <MailIcon className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("auth.emailPlaceholder")}
                  required
                  className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t("auth.passwordLabel")}
                </label>
                <button
                  type="button"
                  onClick={() => navigate("/reset-password")}
                  className="text-xs font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 cursor-pointer"
                >
                  {t("auth.forgotPassword")}
                </button>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">
                <LockIcon className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("auth.passwordPlaceholder")}
                  required
                  className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? t("auth.hidePassword")
                      : t("auth.showPassword")
                  }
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

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-teal-600/20 transition-all cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? t("auth.submitting")
                : mode === "Sign Up"
                ? t("auth.submitSignUp")
                : t("auth.submitLogin")}
            </button>
          </form>

          <p className="text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-6">
            {mode === "Sign Up" ? (
              <>
                {t("auth.haveAccount")}{" "}
                <button
                  type="button"
                  onClick={() => setMode("Login")}
                  className="font-semibold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  {t("auth.switchToLogin")}
                </button>
              </>
            ) : (
              <>
                {t("auth.noAccount")}{" "}
                <button
                  type="button"
                  onClick={() => setMode("Sign Up")}
                  className="font-semibold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  {t("auth.switchToSignUp")}
                </button>
              </>
            )}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;
