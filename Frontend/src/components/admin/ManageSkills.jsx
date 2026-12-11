import { useState } from "react";
import { FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";

const CATEGORIES = ["Languages", "Frontend", "Backend", "Database", "Tools"];

const ManageSkills = () => {
  const { skills, addSkill, updateSkill, deleteSkill } = usePortfolio();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Frontend");
  const [order, setOrder] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");

  const resetForm = () => {
    setName("");
    setCategory("Frontend");
    setOrder(0);
    setEditingId(null);
  };

  const handleEditClick = (skill) => {
    setEditingId(skill._id);
    setName(skill.name);
    setCategory(skill.category);
    setOrder(skill.order || 0);
    setStatusMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setStatusMsg("");
    try {
      const payload = { name: name.trim(), category, order: Number(order) || 0 };
      if (editingId) {
        await updateSkill(editingId, payload);
        setStatusMsg("Skill updated.");
      } else {
        await addSkill(payload);
        setStatusMsg("Skill added.");
      }
      resetForm();
    } catch (err) {
      setStatusMsg(err?.response?.data?.message || "Action failed.");
    }
  };

  const handleDelete = async (id) => {
    setStatusMsg("");
    try {
      await deleteSkill(id);
      if (editingId === id) resetForm();
      setStatusMsg("Skill deleted.");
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
            {editingId ? "Edit Skill" : "Add New Skill"}
          </h4>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
            >
              <FiX className="h-3.5 w-3.5" /> Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. React.js or Java"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-sky-500 focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            placeholder="Order (0)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
        >
          {editingId ? "Update Skill" : "Add Skill"}
        </button>

        {statusMsg && <p className="text-xs text-sky-300">{statusMsg}</p>}
      </form>

      {/* Existing Skills List */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Current Skills ({skills.length})
        </h4>
        <div className="divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-slate-950/50">
          {skills.map((skill) => (
            <div
              key={skill._id}
              className="flex items-center justify-between px-3.5 py-2.5 text-xs"
            >
              <div>
                <span className="ml-2 rounded bg-slate-800 px-2 py-0.5 text-[11px] text-sky-300">
                  {skill.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleEditClick(skill)}
                  className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-sky-300"
                  title="Edit"
                >
                  <FiEdit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(skill._id)}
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

export default ManageSkills;