import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

// Authentication
const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    // console.log("Middleware:", token);
    if (!token) {
      res.status(401).json({
        error: "User not athenticated",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await User.findById(decoded.userId);
    if (!user) {
      res.status(404).json({
        error: "USer not found",
      });
    }
    req.user = user;
    next();
  } catch (error) {
    console.log("Error occur in Authentication:" + error);
    res.status(401).json({ error: "user is  not authenticated" });
  }
};

// Authorization
const isAdmin = (...role) => {
  return (req, res, next) => {
    if (!role.includes(req.user.role)) {
      return res
        .status(403)
        .json({ error: `User with given role ${req.user.role} not allowed` });
    }
    next();
  };
};
export { isAuthenticated, isAdmin };
