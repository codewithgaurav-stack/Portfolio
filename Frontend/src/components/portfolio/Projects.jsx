import { FiPlus } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";
import ProjectCard from "./ProjectCard";

const Projects = ({ onOpenManageProjects, onEditProject }) => {
  const { projects, isAdmin, deleteProject } = usePortfolio();

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to delete project");
    }
  };

  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              Proof of Work
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Focused builds highlighting problem-solving, clean architecture, and
              working implementations.
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={onOpenManageProjects}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <FiPlus className="h-4 w-4" />
              Add / Manage Projects
            </button>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-10 text-center text-sm text-slate-400">
            No projects added yet. Use Admin mode to add your featured projects.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                isAdmin={isAdmin}
                onEdit={onEditProject}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;