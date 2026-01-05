import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";

import authRouter from "./routes/auth-Routes.js";
import userRouter from "./routes/user-Routes.js";

import connectDB from "./config/mongodb.js";

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = ["http://localhost:5173"];

/* Middlewares */
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: true, allowedOrigins, credentials: true }));

// API Routes   Endpoint: http://localhost:4000/api/auth/register

// { username, email, password }
app.get("/", (req, res) => {
  res.send(
    "<title>Login Page</title>" +
      "<h1>Welcome to Login Page API</h1>" +
      "<p>Use the following endpoints to interact with the API:</p>"
  );
});

app.use("/api/auth", authRouter);
// Mount user routes under /api/auth/user so endpoint becomes:
// GET /api/auth/user/data
app.use("/api/user", userRouter);

/* Connect to MongoDB */
connectDB();

/* Start Server */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

export default app;
