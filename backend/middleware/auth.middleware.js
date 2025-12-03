const jwt = require('jsonwebtoken');

module.exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1]; // بعد كلمة Bearer

  if (!token) {
    return res.status(401).json({ error: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("DECODED JWT:", decoded);
    if (!decoded.id) {
      return res.status(401).json({ error: "Token invalid: missing user id" });
    }
    req.user = decoded; 
    next(); // هنا مهم جدًا: لا نلمس next
  } catch (err) {
    console.error("JWT VERIFY ERROR:", err.message);
    return res.status(401).json({ error: "Invalid token" });
  }
};
