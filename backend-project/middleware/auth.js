export const isAuthenticated = (req, res, next) => {
  if (!req.session?.uid) {
    return res.status(401).json({ message: "Please login" });
  }

  next();
};

export const isAdmin = (req, res, next) => {
  if (req.session?.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  next();
};