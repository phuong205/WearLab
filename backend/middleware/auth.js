const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// Kiểm tra token
exports.verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: "Thiếu token" });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Token không hợp lệ" });
    req.user = user;
    console.log('✓ Token verified, req.user:', JSON.stringify(req.user, null, 2));
    next();
  });
};

// Kiểm tra quyền admin
exports.verifyAdmin = (req, res, next) => {
  const role = req.user?.user?.role || req.user?.role;
  console.error(`[ADMIN CHECK] role="${role}", user=${JSON.stringify(req.user?.user || {})}`);
  if (role !== "admin") {
    return res.status(403).json({ 
      message: "ADMIN_REQUIRED_ROLE_IS_" + role,
      debug: { receivedRole: role, userObj: req.user?.user }
    });
  }
  next();
};
