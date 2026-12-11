import express from "express";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import protectAdmin from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.get("/", getProjects);

// Admin-protected routes
router.post("/", protectAdmin, createProject);
router.put("/:id", protectAdmin, updateProject);
router.delete("/:id", protectAdmin, deleteProject);

export default router;