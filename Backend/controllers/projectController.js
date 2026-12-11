import Project from "../models/Project.js";

// GET /api/projects (Public)
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/projects (Admin Only)
export const createProject = async (req, res) => {
  try {
    const {
      title,
      summary,
      problemSolved,
      resultOrLearning,
      techStack,
      liveUrl,
      githubUrl,
      imageUrl,
      featured,
      order,
    } = req.body;

    if (!title || !summary) {
      return res.status(400).json({ message: "Title and summary are required" });
    }

    const project = await Project.create({
      title,
      summary,
      problemSolved,
      resultOrLearning,
      techStack: Array.isArray(techStack) ? techStack : [],
      liveUrl,
      githubUrl,
      imageUrl,
      featured: featured !== undefined ? featured : true,
      order: order || 0,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/projects/:id (Admin Only)
export const updateProject = async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/projects/:id (Admin Only)
export const deleteProject = async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json({ message: "Project deleted", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};