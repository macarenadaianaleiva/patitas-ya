function requireAdmin(req, res, next) {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  return res.status(403).json({ error: "Solo administradores" });
}

module.exports = { requireAdmin };
