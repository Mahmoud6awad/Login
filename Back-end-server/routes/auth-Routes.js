import express from "express";
import userAuth from "../middelware/user-Auth.js";

import {
  registerUser,
  loginUser,
  logoutUser,
  sendVerifyOtp,
  verifyEmail,
    isAuthenticated,
    sendRestOtp,
    resetPassword,

} from "../controllers/auth-Controller.js";

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logoutUser);
authRouter.post("/send-verify-otp", userAuth, sendVerifyOtp);
authRouter.post("/verify-account", userAuth, verifyEmail);
authRouter.get("/is-auth", userAuth, isAuthenticated);


authRouter.post("/send-reset-otp", sendRestOtp);
authRouter.post("/reset-password", resetPassword);



export default authRouter;
