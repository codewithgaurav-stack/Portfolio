import express from "express";
import {
  getCertificates,
  createCertificate,
  updateCertificate,
  deleteCertificate,
} from "../controllers/certificateController.js";
import protectAdmin from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.get("/", getCertificates);

// Admin-protected routes
router.post("/", protectAdmin, createCertificate);
router.put("/:id", protectAdmin, updateCertificate);
router.delete("/:id", protectAdmin, deleteCertificate);

export default router;