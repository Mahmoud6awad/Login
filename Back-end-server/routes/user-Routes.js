import express from "express";
import userAuth from "../middelware/user-Auth.js";
import {
  getUserData,
  updateUserProfile,
  changeUserPassword,
  deleteUserAccount,
} from "../controllers/user-Controller.js";

const userRouter = express.Router();

userRouter.get("/data", userAuth, getUserData);
userRouter.put("/profile", userAuth, updateUserProfile);
userRouter.put("/change-password", userAuth, changeUserPassword);
userRouter.delete("/profile", userAuth, deleteUserAccount);

export default userRouter;
