/**
 * optionalAuth — like protect, but doesn't block unauthenticated requests.
 * Attaches req.user if a valid JWT is present, otherwise continues.
 * Used for AI endpoints that work for both guests and logged-in users.
 */
const jwt  = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (header?.startsWith("Bearer ")) {
      const token = header.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
    }
  } catch {
    // Invalid or expired token — continue as guest
  }
  next();
};
