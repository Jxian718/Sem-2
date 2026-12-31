module.exports = (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Admins only" });
    }
    next();
  } catch (error) {
    res.status(403).json({ error: "Admins only" });
  }
};
