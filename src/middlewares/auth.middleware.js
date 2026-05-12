const jwt = require("jsonwebtoken")
const { verifyToken } = require("../utils/jwt")

/**
 * Validates the Bearer token, verifies JWT and attaches req.user
 */
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"]

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ success: false, message: "Unauthorized: no token provided" })
  }

  const token = authHeader.split(" ")[1]

  try {
    const decoded = verifyToken(token)
    req.user = decoded
    next()
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ success: false, message: "Token expired" })
    }
    return res.status(401).json({ success: false, message: "Invalid token" })
  }
}

module.exports = authMiddleware
