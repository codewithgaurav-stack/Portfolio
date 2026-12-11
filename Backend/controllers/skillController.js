import Skill from "../models/Skill.js";

// GET /api/skills (Public)
export const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1, createdAt: 1 });
    res.status(200).json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/skills (Admin Only)
export const createSkill = async (req, res) => {
  try {
    const { name, category, order } = req.body;

    if (!name || !category) {
      return res.status(400).json({ message: "Skill name and category are required" });
    }

    const skill = await Skill.create({
      name,
      category,
      order: order || 0,
    });

    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/skills/:id (Admin Only)
export const updateSkill = async (req, res) => {
  try {
    const updated = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Skill not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/skills/:id (Admin Only)
export const deleteSkill = async (req, res) => {
  try {
    const deleted = await Skill.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Skill not found" });
    }

    res.status(200).json({ message: "Skill deleted", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};