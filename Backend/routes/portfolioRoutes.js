import express from "express";
import multer from "multer";
import {
  getPortfolioProfile,
  updatePortfolioProfile,
  addResume,
  setActiveResume,
  deleteResume,
} from "../controllers/portfolioController.js";
import Profile from "../models/Profile.js";
import protectAdmin from "../middleware/authMiddleware.js";
import { uploadBufferToCloudinary } from "../config/cloudinary.js";

const router = express.Router();

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, and WEBP images are allowed"), false);
  }
};

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 3 * 1024 * 1024 }, // 3MB limit
});

// Public route
router.get("/", getPortfolioProfile);

// Admin-protected routes
router.put("/", protectAdmin, updatePortfolioProfile);

router.post(
  "/upload-photo",
  protectAdmin,
  (req, res, next) => {
    upload.single("photo")(req, res, (err) => {
      if (err) {
        return res.status(400).json({ message: err.message });
      }
      next();
    });
  },
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "Please select an image file" });
      }

      const result = await uploadBufferToCloudinary(
        req.file.buffer,
        "portfolio/avatar"
      );
      const avatarUrl = result.secure_url;

      let profile = await Profile.findOne();
      if (!profile) {
        profile = new Profile({
          name: "Gaurav Kumar",
          roleTitle: "Full-Stack MERN Developer",
        });
      }
      profile.avatarUrl = avatarUrl;
      await profile.save();

      res.status(200).json({ avatarUrl, profile });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

router.post("/resumes", protectAdmin, addResume);
router.patch("/resumes/:resumeId/activate", protectAdmin, setActiveResume);
router.delete("/resumes/:resumeId", protectAdmin, deleteResume);

export default router;