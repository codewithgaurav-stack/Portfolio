import Profile from "../models/Profile.js";

// GET /api/portfolio (Public)
export const getPortfolioProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();

    if (!profile) {
      profile = await Profile.create({
        name: "Gaurav Kumar",
        roleTitle: "Full-Stack MERN Developer",
        tagline:
          "Building practical, clean, and scalable web applications with React, Node.js, and MongoDB.",
        about:
          "Computer Science engineering student focused on full-stack web development and Data Structures & Algorithms in Java. I enjoy building end-to-end applications from clean UI to REST APIs and cloud deployment.",
        email: "",
        links: {
          github: "",
          linkedin: "",
          twitter: "",
          leetcode: "",
          neetcode: "",
          striverSheet: "",
        },
        resumes: [],
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/portfolio (Admin Only - Update basic info & social links)
export const updatePortfolioProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile(req.body);
    } else {
      const { name, roleTitle, tagline, about, avatarUrl, email, links } = req.body;
      if (name !== undefined) profile.name = name;
      if (roleTitle !== undefined) profile.roleTitle = roleTitle;
      if (tagline !== undefined) profile.tagline = tagline;
      if (about !== undefined) profile.about = about;
      if (avatarUrl !== undefined) profile.avatarUrl = avatarUrl;
      if (email !== undefined) profile.email = email;
      if (links !== undefined) {
        const currentLinks =
          typeof profile.links?.toObject === "function"
            ? profile.links.toObject()
            : profile.links || {};
        profile.links = { ...currentLinks, ...links };
      }
    }

    const updated = await profile.save();
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/portfolio/resumes (Admin Only - Add role-specific resume)
export const addResume = async (req, res) => {
  try {
    const { label, roleTag, url, isActive } = req.body;
    if (!label || !url) {
      return res.status(400).json({ message: "Label and Resume URL are required" });
    }

    const profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    if (isActive || profile.resumes.length === 0) {
      profile.resumes.forEach((r) => (r.isActive = false));
    }

    profile.resumes.push({
      label,
      roleTag: roleTag || "General",
      url,
      isActive: isActive || profile.resumes.length === 0,
    });

    await profile.save();
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PATCH /api/portfolio/resumes/:resumeId/activate (Admin Only - Switch active resume before interview)
export const setActiveResume = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    const target = profile.resumes.id(req.params.resumeId);
    if (!target) return res.status(404).json({ message: "Resume not found" });

    profile.resumes.forEach((r) => {
      r.isActive = r._id.toString() === req.params.resumeId;
    });

    await profile.save();
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/portfolio/resumes/:resumeId (Admin Only - Delete a resume)
export const deleteResume = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    profile.resumes = profile.resumes.filter(
      (r) => r._id.toString() !== req.params.resumeId
    );

    if (profile.resumes.length > 0 && !profile.resumes.some((r) => r.isActive)) {
      profile.resumes[0].isActive = true;
    }

    await profile.save();
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};