import React from "react";
import { assets } from "../assets/assets/assets.js";
import { useNavigate } from "react-router-dom";
import Login from "./../pages/Login";
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { toast } from "react-toastify";

import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();

  const { userData, backendURL, setUserData, setIsLoggedin } =
    useContext(AppContext);

  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(
        `${backendURL}/api/auth/send-verify-otp`,
        {}
      );
      if (data.success) {
        navigate("/email-verify");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(`${backendURL}/api/auth/logout`, {});

      if (data.success) {
        data.success && setIsLoggedin(false);
        data.success && setUserData(null);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0">
      <img src={assets.logo} alt="Logo" className="w-28 sm:w-32" />
      {userData ? (
        <div className="w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group">
          {userData.username[0].toUpperCase()}
          <div className="absolute hidden group-hover:block top-full right-0 z-10 text-black rounded bg-white shadow-md">
            <ul className="list-none m-0 p-2 bg-white text-sm whitespace-nowrap">
              {!userData.isAccountVerified && (
                <li
                  onClick={sendVerificationOtp}
                  className="py-1 px-2 hover:bg-gray-200 cursor-pointer"
                >
                  EmailVerify
                </li>
              )}

              <li
                onClick={logout}
                className="py-1 px-2 hover:bg-gray-200 cursor-pointer pr-10"
              >
                {" "}
                logout
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          onClick={() => navigate("/Login")}
          className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all "
          style={{ cursor: "pointer" }}
        >
          Login
          <img src={assets.arrow_icon} alt="" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
