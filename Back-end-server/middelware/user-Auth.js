import jwt from "jsonwebtoken";

const userAuth = (req, res, next) => {
  const token =
    req.cookies?.token ||
    (req.headers.authorization
      ? String(req.headers.authorization).split(" ")[1]
      : null);

  if (!token) {
    return res.json({ success: false, message: "Not authorized, Login Again" });
  }

  try {
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

    if (tokenDecode.id) {
      req.userId = tokenDecode.id;
      if (!req.body) req.body = {};
      req.body.userId = tokenDecode.id;
      next();
    } else {
      return res.json({
        success: false,
        message: "Not authorized, Login Again",
      });
    }
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export default userAuth;
