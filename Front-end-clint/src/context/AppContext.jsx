import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { AppContext } from "./contexts.js";
import { api, BACKEND_URL, getApiErrorMessage } from "../lib/api.js";

export const AppContextProvider = ({ children }) => {
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const getAuthState = useCallback(async () => {
    try {
      const { data } = await api.get("/api/auth/is-auth");
      if (data.success && data.userData) {
        setIsLoggedin(true);
        setUserData(data.userData);
      } else {
        setIsLoggedin(false);
        setUserData(null);
      }
    } catch {
      // Unauthenticated visitors return 401; fail silently on initial check
      setIsLoggedin(false);
      setUserData(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const getUserData = useCallback(async () => {
    try {
      const { data } = await api.get("/api/user/data");
      if (data.success) {
        const user = data.user || data.userData || null;
        setUserData(user);
        setIsLoggedin(Boolean(user));
        return user;
      }
      toast.error(data.message);
      return null;
    } catch (error) {
      toast.error(getApiErrorMessage(error));
      return null;
    }
  }, []);

  useEffect(() => {
    getAuthState();
  }, [getAuthState]);

  const value = {
    backendURL: BACKEND_URL,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    authLoading,
    getUserData,
    getAuthState,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
