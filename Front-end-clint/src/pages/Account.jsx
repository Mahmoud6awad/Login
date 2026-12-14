import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  LockIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TrashIcon,
  UserIcon,
} from "../components/Icons.jsx";
import { useApp, useLanguage } from "../hooks/useContexts.js";
import { api, getApiErrorMessage } from "../lib/api.js";

const Account = () => {
  const navigate = useNavigate();
  const { isLoggedin, authLoading, userData, setUserData, setIsLoggedin } =
    useApp();
  const { t, lang } = useLanguage();

  const [activeTab, setActiveTab] = useState("profile");

  // Profile fields
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Password fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [updatingPassword, setUpdatingPassword] = useState(false);

  // Delete fields
  const [deletePassword, setDeletePassword] = useState("");
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);

  useEffect(() => {
    if (!authLoading && !isLoggedin) {
      navigate("/login", { replace: true });
    }
  }, [authLoading, isLoggedin, navigate]);

  useEffect(() => {
    if (userData) {
      setUsername(userData.username || "");
      setPhone(userData.phone || "");
      setBio(userData.bio || "");
    }
  }, [userData]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (savingProfile) return;

    if (username.trim().length < 2) {
      toast.error(t("auth.validation.usernameShort"));
      return;
    }

    setSavingProfile(true);
    try {
      const { data } = await api.put("/api/user/profile", {
        username: username.trim(),
        phone: phone.trim(),
        bio: bio.trim(),
      });
      if (data.success && data.user) {
        setUserData(data.user);
        toast.success(t("account.profileUpdated"));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (updatingPassword) return;

    if (newPassword.length < 6) {
      toast.error(t("auth.validation.passwordShort"));
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast.error(t("reset.passwordMismatch"));
      return;
    }

    setUpdatingPassword(true);
    try {
      const { data } = await api.put("/api/user/change-password", {
        currentPassword,
        newPassword,
      });
      if (data.success) {
        toast.success(t("account.passwordUpdated"));
        setCurrentPassword("");
        setNewPassword("");
        setConfirmNewPassword("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setUpdatingPassword(false);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    if (deletingAccount) return;

    if (!deletePassword) {
      toast.error(t("account.confirmDeletePrompt"));
      return;
    }

    setDeletingAccount(true);
    try {
      const { data } = await api.delete("/api/user/profile", {
        data: { password: deletePassword },
      });
      if (data.success) {
        setUserData(null);
        setIsLoggedin(false);
        toast.success(t("account.accountDeleted"));
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("common.errorGeneric")));
    } finally {
      setDeletingAccount(false);
    }
  };

  const handleSendVerifyOtp = async () => {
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

  if (authLoading || !userData) {
    return (
      <div className="min-h-screen flex flex-col mithaq-grid-bg">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {t("common.loading")}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const avatarLetter =
    userData.username?.trim()?.charAt(0)?.toUpperCase() || "M";
  const memberDate = userData.createdAt
    ? new Date(userData.createdAt).toLocaleDateString(
        lang === "ar" ? "ar-EG" : "en-US",
        { year: "numeric", month: "short", day: "numeric" }
      )
    : "—";

  return (
    <div className="min-h-screen flex flex-col mithaq-grid-bg">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t("account.title")}
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1">
            {t("account.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Identity Summary Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-6 shadow-sm space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white text-2xl font-bold flex items-center justify-center shadow-lg shadow-teal-600/20 shrink-0">
                  {avatarLetter}
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                    {userData.username}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {userData.email}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t("account.statusLabel")}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      userData.isAccountVerified
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                    }`}
                  >
                    <CheckCircleIcon className="w-3.5 h-3.5" />
                    {userData.isAccountVerified
                      ? t("nav.verified")
                      : t("nav.unverified")}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t("account.roleLabel")}
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {userData.role || "Member"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t("account.memberSince")}
                  </span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {memberDate}
                  </span>
                </div>
              </div>

              {!userData.isAccountVerified && (
                <button
                  type="button"
                  onClick={handleSendVerifyOtp}
                  disabled={sendingOtp}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <ShieldCheckIcon className="w-4 h-4" />
                  <span>{t("account.verifyNow")}</span>
                </button>
              )}
            </div>
          </aside>

          {/* Main Tabbed Workspace */}
          <div className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-6 sm:p-8 shadow-sm">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 pb-5 mb-6 border-b border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "profile"
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {t("account.profileTab")}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("security")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "security"
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {t("account.securityTab")}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("danger")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "danger"
                    ? "bg-rose-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                }`}
              >
                {t("account.dangerTab")}
              </button>
            </div>

            {activeTab === "profile" && (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t("account.usernameLabel")}
                    </label>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500">
                      <UserIcon className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t("account.emailLabel")}
                    </label>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/40 opacity-75">
                      <MailIcon className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="email"
                        value={userData.email}
                        disabled
                        className="w-full bg-transparent outline-none text-sm text-slate-600 dark:text-slate-300 cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t("account.phoneLabel")}
                  </label>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500">
                    <PhoneIcon className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t("account.phonePlaceholder")}
                      className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t("account.bioLabel")}
                  </label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder={t("account.bioPlaceholder")}
                    maxLength={300}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 outline-none focus:border-teal-500 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-md transition-all cursor-pointer disabled:opacity-60"
                  >
                    {savingProfile
                      ? t("account.saving")
                      : t("account.saveProfile")}
                  </button>
                </div>
              </form>
            )}

            {activeTab === "security" && (
              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t("account.currentPasswordLabel")}
                  </label>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500">
                    <LockIcon className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                      className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t("account.newPasswordLabel")}
                    </label>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500">
                      <LockIcon className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t("account.confirmNewPasswordLabel")}
                    </label>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 focus-within:border-teal-500">
                      <LockIcon className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        required
                        className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={updatingPassword}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-md transition-all cursor-pointer disabled:opacity-60"
                  >
                    {updatingPassword
                      ? t("auth.submitting")
                      : t("account.updatePassword")}
                  </button>
                </div>
              </form>
            )}

            {activeTab === "danger" && (
              <form onSubmit={handleDeleteAccount} className="space-y-5">
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/70 flex items-start gap-3">
                  <AlertTriangleIcon className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-rose-800 dark:text-rose-200">
                      {t("account.dangerTitle")}
                    </h3>
                    <p className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 mt-1 leading-relaxed">
                      {t("account.dangerDesc")}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t("account.confirmDeletePassword")}
                  </label>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-rose-200 dark:border-rose-900 bg-slate-50 dark:bg-slate-800/80 focus-within:border-rose-500">
                    <LockIcon className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="password"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      required
                      className="w-full bg-transparent outline-none text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={deletingAccount}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold shadow-md transition-all cursor-pointer disabled:opacity-60"
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    {deletingAccount
                      ? t("account.deleting")
                      : t("account.deleteButton")}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Account;
