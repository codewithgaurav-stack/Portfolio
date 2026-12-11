import jwt from "jsonwebtoken";

export const loginAdmin = (req, res) => {
  const { passcode } = req.body;

  if (!passcode) {
    return res.status(400).json({ message: "Passcode is required" });
  }

  if (passcode !== process.env.ADMIN_PASSCODE) {
    return res.status(401).json({ message: "Invalid admin passcode" });
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.status(200).json({
    message: "Admin authenticated",
    token,
  });
};

export const verifyAdmin = (req, res) => {
  res.status(200).json({ valid: true, role: req.admin.role });
};