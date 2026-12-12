import mongoose from "mongoose";

const resumeItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true }, // e.g. "Full-Stack MERN Resume"
    roleTag: { type: String, trim: true, default: "General" }, // e.g. "Frontend", "Full-Stack"
    url: { type: String, required: true, trim: true }, // Google Drive / cloud PDF link
    isActive: { type: Boolean, default: false },
  },
  { _id: true }
);

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    roleTitle: { type: String, required: true, trim: true },
    tagline: { type: String, trim: true },
    about: { type: String, trim: true },
    avatarUrl: { type: String, trim: true, default: "" },
    email: { type: String, trim: true, default: "" },
    links: {
      github: { type: String, trim: true, default: "" },
      linkedin: { type: String, trim: true, default: "" },
      twitter: { type: String, trim: true, default: "" },
      leetcode: { type: String, trim: true, default: "" },
      neetcode: { type: String, trim: true, default: "" },
      striverSheet: { type: String, trim: true, default: "" },
    },
    resumes: [resumeItemSchema],
  },
  { timestamps: true }
);

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;