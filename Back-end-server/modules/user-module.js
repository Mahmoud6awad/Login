import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    bio: { type: String, default: "", maxlength: 300, trim: true },
    phone: { type: String, default: "", maxlength: 30, trim: true },
    role: { type: String, default: "Member" },
    verifyOtp: { type: String, default: "" },
    verifyOtpExpiryAt: { type: Number, default: 0 },
    isAccountVerified: { type: Boolean, default: false },
    resetOtp: { type: String, default: "" },
    resetOtpExpiryAt: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: "dbLogin",
  }
);

const userModel = mongoose.models.User || mongoose.model("User", userSchema, "dbLogin");

export default userModel;
