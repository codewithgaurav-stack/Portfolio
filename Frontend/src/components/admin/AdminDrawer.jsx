import { useState } from "react";
import { FiLogOut, FiX } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";
import ManageProjects from "./ManageProjects";
import ManageSkills from "./ManageSkills";
import ManageCertificates from "./ManageCertificates";
import ManageProfile from "./ManageProfile";

const AdminDrawer = ({
  isOpen,
  onClose,
  activeTab = "projects",
  onTabChange,
  editingProject,
  onClearEditingProject,
}) => {
  const { logoutAdmin } = usePortfolio();
  const [tab, setTab] = useState(activeTab);

  const currentTab = onTabChange ? activeTab : tab;
  const setCurrentTab = onTabChange || setTab;

  if (!isOpen) return null;

  const handleLogout = () => {
    logoutAdmin();
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-slate-800 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <h3 className="text-base font-bold text-white">Portfolio Manager</h3>
            <p className="text-xs text-slate-400">
              Add, edit, or delete projects, skills, certificates, links &amp; resumes
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 hover:text-rose-400"
            >
              <FiLogOut className="h-3.5 w-3.5" /> Lock
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 bg-slate-950/50 px-5 py-2.5 text-xs font-semibold">
          {[
            { id: "projects", label: "Projects & Links" },
            { id: "skills", label: "Skills" },
            { id: "certificates", label: "Certificates" },
            { id: "profile", label: "Profile & Resumes" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCurrentTab(t.id)}
              className={`rounded-lg px-3 py-1.5 transition ${
                currentTab === t.id
                  ? "bg-sky-500 text-slate-950"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {currentTab === "projects" && (
            <ManageProjects
              editingProject={editingProject}
              onClearEditingProject={onClearEditingProject}
            />
          )}
          {currentTab === "skills" && <ManageSkills />}
          {currentTab === "certificates" && <ManageCertificates />}
          {currentTab === "profile" && <ManageProfile />}
        </div>
      </div>
    </div>
  );
};

export default AdminDrawer;