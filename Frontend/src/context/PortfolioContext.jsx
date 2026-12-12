import { createContext, useContext, useEffect, useState, useCallback } from "react";
import axiosInstance from "../api/axiosInstance";

const PortfolioContext = createContext(null);

const DEFAULT_PROFILE = {
  name: "Gaurav Kumar",
  roleTitle: "Full-Stack MERN Developer",
  tagline:
    "Building practical, clean, and responsive web applications with React, Node.js, Express, and MongoDB.",
  about:
    "B.Tech Computer Science student focused on MERN full-stack development and Data Structures & Algorithms in Java. I prefer building step-by-step from clean UI and REST APIs to real-world deployment.",
  avatarUrl: "",
  email: "gaurav@example.com",
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    leetcode: "https://leetcode.com",
  },
  resumes: [],
};

const DEFAULT_SKILLS = [
  { _id: "s1", name: "React", category: "Frontend", order: 1 },
  { _id: "s2", name: "JavaScript (ES6+)", category: "Languages", order: 2 },
  { _id: "s3", name: "Java (DSA)", category: "Languages", order: 3 },
  { _id: "s4", name: "Node.js & Express", category: "Backend", order: 4 },
  { _id: "s5", name: "MongoDB", category: "Database", order: 5 },
  { _id: "s6", name: "Git & GitHub", category: "Tools", order: 6 },
];

const DEFAULT_PROJECTS = [
  {
    _id: "p1",
    title: "ExpenceTracker",
    summary: "Personal expense and budget tracker with authentication and analytics.",
    problemSolved:
      "Tracking daily expenses across categories without clutter or losing historical records.",
    resultOrLearning:
      "Built modular REST APIs, token-based auth flow, and responsive dashboard views.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "",
    githubUrl: "",
    imageUrl: "",
    featured: true,
    order: 1,
  },
];

const DEFAULT_CERTIFICATES = [
  {
    _id: "c1",
    title: "Python",
    issuer: "IIT Bombay",
    issueDate: "2026",
    credentialId: "",
    credentialUrl: "",
    description: "Score: 98%",
    order: 1,
  },
];

const isMongoObjectId = (id) => typeof id === "string" && /^[a-f\d]{24}$/i.test(id);

export const PortfolioProvider = ({ children }) => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [certificates, setCertificates] = useState(DEFAULT_CERTIFICATES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(
    Boolean(localStorage.getItem("portfolio_admin_token"))
  );

  const fetchPortfolioData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [profileRes, projectsRes, skillsRes, certificatesRes] = await Promise.all([
        axiosInstance.get("/portfolio"),
        axiosInstance.get("/projects"),
        axiosInstance.get("/skills"),
        axiosInstance.get("/certificates"),
      ]);

      if (profileRes.data) setProfile(profileRes.data);
      if (Array.isArray(projectsRes.data) && projectsRes.data.length > 0) {
        setProjects(projectsRes.data);
      }
      if (Array.isArray(skillsRes.data) && skillsRes.data.length > 0) {
        setSkills(skillsRes.data);
      }
      if (Array.isArray(certificatesRes.data) && certificatesRes.data.length > 0) {
        setCertificates(certificatesRes.data);
      }
    } catch (err) {
      console.warn("Using starter data until backend DB is connected:", err.message);
      setError("Backend sync pending—showing starter data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolioData();
  }, [fetchPortfolioData]);

  // Auth
  const loginAdmin = async (passcode) => {
    const res = await axiosInstance.post("/auth/login", { passcode });
    localStorage.setItem("portfolio_admin_token", res.data.token);
    setIsAdmin(true);
    return res.data;
  };

  const logoutAdmin = () => {
    localStorage.removeItem("portfolio_admin_token");
    setIsAdmin(false);
  };

  // Profile & Resumes
  const updateProfile = async (payload) => {
    const res = await axiosInstance.put("/portfolio", payload);
    setProfile(res.data);
    return res.data;
  };

  const uploadPhoto = async (file) => {
    const formData = new FormData();
    formData.append("photo", file);

    const res = await axiosInstance.post("/portfolio/upload-photo", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (res.data?.profile) {
      setProfile(res.data.profile);
    } else if (res.data?.avatarUrl) {
      setProfile((prev) => ({ ...prev, avatarUrl: res.data.avatarUrl }));
    }
    return res.data;
  };

  const addResume = async (resumeData) => {
    const res = await axiosInstance.post("/portfolio/resumes", resumeData);
    setProfile(res.data);
    return res.data;
  };

  const activateResume = async (resumeId) => {
    const res = await axiosInstance.patch(`/portfolio/resumes/${resumeId}/activate`);
    setProfile(res.data);
    return res.data;
  };

  const deleteResume = async (resumeId) => {
    const res = await axiosInstance.delete(`/portfolio/resumes/${resumeId}`);
    setProfile(res.data);
    return res.data;
  };

  // Projects CRUD
  const addProject = async (projectData) => {
    const res = await axiosInstance.post("/projects", projectData);
    setProjects((prev) => [...prev, res.data]);
    return res.data;
  };

  const updateProject = async (id, projectData) => {
    const res = await axiosInstance.put(`/projects/${id}`, projectData);
    setProjects((prev) => prev.map((item) => (item._id === id ? res.data : item)));
    return res.data;
  };

  const deleteProject = async (id) => {
    if (isMongoObjectId(id)) {
      await axiosInstance.delete(`/projects/${id}`);
    }
    setProjects((prev) => prev.filter((item) => item._id !== id));
  };

  // Skills CRUD
  const addSkill = async (skillData) => {
    const res = await axiosInstance.post("/skills", skillData);
    setSkills((prev) => [...prev, res.data]);
    return res.data;
  };

  const updateSkill = async (id, skillData) => {
    const res = await axiosInstance.put(`/skills/${id}`, skillData);
    setSkills((prev) => prev.map((item) => (item._id === id ? res.data : item)));
    return res.data;
  };

  const deleteSkill = async (id) => {
    if (isMongoObjectId(id)) {
      await axiosInstance.delete(`/skills/${id}`);
    }
    setSkills((prev) => prev.filter((item) => item._id !== id));
  };

  // Certificates CRUD
  const addCertificate = async (certificateData) => {
    const res = await axiosInstance.post("/certificates", certificateData);
    setCertificates((prev) => [...prev, res.data]);
    return res.data;
  };

  const updateCertificate = async (id, certificateData) => {
    const res = await axiosInstance.put(`/certificates/${id}`, certificateData);
    setCertificates((prev) =>
      prev.map((item) => (item._id === id ? res.data : item))
    );
    return res.data;
  };

  const deleteCertificate = async (id) => {
    if (isMongoObjectId(id)) {
      await axiosInstance.delete(`/certificates/${id}`);
    }
    setCertificates((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        projects,
        skills,
        certificates,
        loading,
        error,
        isAdmin,
        fetchPortfolioData,
        loginAdmin,
        logoutAdmin,
        updateProfile,
        uploadPhoto,
        addResume,
        activateResume,
        deleteResume,
        addProject,
        updateProject,
        deleteProject,
        addSkill,
        updateSkill,
        deleteSkill,
        addCertificate,
        updateCertificate,
        deleteCertificate,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};