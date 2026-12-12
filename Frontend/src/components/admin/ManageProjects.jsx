import { useEffect, useRef, useState } from "react";
import { FiEdit2, FiTrash2, FiUpload, FiX } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";
import axiosInstance from "../../api/axiosInstance";

const EMPTY_FORM = {
  title: "",
  summary: "",
  problemSolved: "",
  resultOrLearning: "",
  techStackText: "",
  liveUrl: "",
  githubUrl: "",
  imageUrl: "",
  order: 0,
};

const ManageProjects = ({ editingProject, onClearEditingProject }) => {
  const { projects, addProject, updateProject, deleteProject } = usePortfolio();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (editingProject) {
      setEditingId(editingProject._id);
      setForm({
        title: editingProject.title || "",
        summary: editingProject.summary || "",
        problemSolved: editingProject.problemSolved || "",
        resultOrLearning: editingProject.resultOrLearning || "",
        techStackText: Array.isArray(editingProject.techStack)
          ? editingProject.techStack.join(", ")
          : "",
        liveUrl: editingProject.liveUrl || "",
        githubUrl: editingProject.githubUrl || "",
        imageUrl: editingProject.imageUrl || "",
        order: editingProject.order || 0,
      });
    }
  }, [editingProject]);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    onClearEditingProject?.();
  };

  const handleEditClick = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || "",
      summary: project.summary || "",
      problemSolved: project.problemSolved || "",
      resultOrLearning: project.resultOrLearning || "",
      techStackText: Array.isArray(project.techStack)
        ? project.techStack.join(", ")
        : "",
      liveUrl: project.liveUrl || "",
      githubUrl: project.githubUrl || "",
      imageUrl: project.imageUrl || "",
      order: project.order || 0,
    });
    setStatusMsg("");
  };

  const openFilePicker = () => {
    if (!uploadingImage) {
      fileInputRef.current?.click();
    }
  };

  const handleImageFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setStatusMsg("");

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await axiosInstance.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const uploadedUrl = res.data?.imageUrl || res.data?.url || "";

      if (uploadedUrl) {
        setForm((prev) => ({ ...prev, imageUrl: uploadedUrl }));
        setStatusMsg("Screenshot uploaded. Profile photo unchanged.");
      } else {
        setStatusMsg("Upload succeeded, but no image URL was returned.");
      }
    } catch (err) {
      setStatusMsg(err?.response?.data?.message || "Screenshot upload failed.");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    const payload = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      problemSolved: form.problemSolved.trim(),
      resultOrLearning: form.resultOrLearning.trim(),
      techStack: form.techStackText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      liveUrl: form.liveUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      imageUrl: form.imageUrl.trim(),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await updateProject(editingId, payload);
        setStatusMsg("Project updated.");
      } else {
        await addProject(payload);
        setStatusMsg("Project added.");
      }
      resetForm();
    } catch (err) {
      setStatusMsg(err?.response?.data?.message || "Save failed.");
    }
  };

  const handleDelete = async (id) => {
    setStatusMsg("");
    try {
      await deleteProject(id);
      if (editingId === id) resetForm();
      setStatusMsg("Project deleted.");
    } catch (err) {
      setStatusMsg(err?.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4"
      >
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-white">
            {editingId ? "Edit Project" : "Add New Project"}
          </h4>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
            >
              <FiX className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>

        <input
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Project Title (e.g. ExpenceTracker)"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />

        <input
          type="text"
          required
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          placeholder="1-line summary of what it does"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />

        <input
          type="text"
          value={form.problemSolved}
          onChange={(e) => setForm({ ...form, problemSolved: e.target.value })}
          placeholder="Problem solved / key technical challenge"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />

        <input
          type="text"
          value={form.resultOrLearning}
          onChange={(e) => setForm({ ...form, resultOrLearning: e.target.value })}
          placeholder="Result or main learning"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />

        <input
          type="text"
          value={form.techStackText}
          onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
          placeholder="Tech stack (comma separated: React, Node.js, MongoDB)"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="url"
            value={form.liveUrl}
            onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
            placeholder="Live Demo URL (optional)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />
          <input
            type="url"
            value={form.githubUrl}
            onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            placeholder="GitHub Repo URL"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-2 sm:col-span-2">
            <input
              type="text"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              onDoubleClick={openFilePicker}
              placeholder="Screenshot / Image URL (double-click to choose from PC)"
              title="Double-click to choose screenshot from PC"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={openFilePicker}
              disabled={uploadingImage}
              title="Choose screenshot from PC"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-slate-300 hover:border-sky-500 hover:text-sky-300 disabled:opacity-50"
            >
              <FiUpload className="h-3.5 w-3.5" />
              <span>{uploadingImage ? "..." : "Browse"}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageFileChange}
              className="hidden"
            />
          </div>

          <input
            type="number"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            placeholder="Order"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>

        {form.imageUrl && (
          <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900/60 p-1.5">
            <img
              src={form.imageUrl}
              alt="Project screenshot preview"
              className="h-24 w-full rounded object-cover"
            />
          </div>
        )}

        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
        >
          {editingId ? "Update Project" : "Add Project"}
        </button>

        {statusMsg && <p className="text-xs text-sky-300">{statusMsg}</p>}
      </form>

      {/* Existing Projects List */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Projects ({projects.length})
        </h4>
        <div className="divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-slate-950/50">
          {projects.map((proj) => (
            <div
              key={proj._id}
              className="flex items-center justify-between px-3.5 py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold text-white">{proj.title}</p>
                <p className="text-[11px] text-slate-400">{proj.summary}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleEditClick(proj)}
                  className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-sky-300"
                  title="Edit"
                >
                  <FiEdit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(proj._id)}
                  className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                  title="Delete"
                >
                  <FiTrash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageProjects;