import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true }, // 1-line hook
    problemSolved: { type: String, trim: true, default: "" },
    resultOrLearning: { type: String, trim: true, default: "" },
    techStack: [{ type: String, trim: true }],
    liveUrl: { type: String, trim: true, default: "" },
    githubUrl: { type: String, trim: true, default: "" },
    imageUrl: { type: String, trim: true, default: "" },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;