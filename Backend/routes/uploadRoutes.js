import express from "express";
import multer from "multer";
import { uploadBufferToCloudinary } from "../config/cloudinary.js";

const router = express.Router();

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed."), false);
  }
};

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

router.post("/", (req, res) => {
  upload.single("image")(req, res, async (err) => {
    if (err) {
      return res
        .status(400)
        .json({ message: err.message || "Image upload failed." });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No image file provided." });
    }

    try {
      const result = await uploadBufferToCloudinary(
        req.file.buffer,
        "portfolio/projects"
      );

      return res.status(201).json({
        imageUrl: result.secure_url,
        publicId: result.public_id,
      });
    } catch (uploadErr) {
      return res.status(500).json({
        message: uploadErr.message || "Cloudinary upload failed.",
      });
    }
  });
});

export default router;