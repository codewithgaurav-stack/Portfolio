import { FiExternalLink, FiGithub, FiEdit2, FiTrash2 } from "react-icons/fi";

const ProjectCard = ({ project, isAdmin, onEdit, onDelete }) => {
  return (
    <article className="group interactive-card flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 hover:bg-slate-900/95">
      <div className="relative z-10">
        {/* Preview Image */}
        {project.imageUrl ? (
          <div className="h-44 w-full overflow-hidden border-b border-slate-800 bg-slate-950">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="interactive-card-media h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex h-36 w-full items-center justify-center border-b border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 px-4">
            <span className="interactive-card-media text-base font-semibold tracking-wide text-slate-300 group-hover:text-sky-200">
              {project.title}
            </span>
          </div>
        )}

        {/* Content */}
        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-white transition-colors duration-200 group-hover:text-sky-300">
              {project.title}
            </h3>

            {isAdmin && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onEdit?.(project)}
                  title="Edit Project"
                  className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 transition hover:border-sky-500 hover:text-sky-300"
                >
                  <FiEdit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete?.(project._id)}
                  title="Delete Project"
                  className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 transition hover:border-rose-500 hover:text-rose-400"
                >
                  <FiTrash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <p className="text-sm text-slate-300">{project.summary}</p>

          {project.problemSolved && (
            <div className="text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">Problem: </span>
              {project.problemSolved}
            </div>
          )}

          {project.resultOrLearning && (
            <div className="text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-emerald-400">
                Impact / Learning:{" "}
              </span>
              {project.resultOrLearning}
            </div>
          )}

          {/* Tech Stack Tags */}
          {Array.isArray(project.techStack) && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="rounded-md border border-slate-700/80 bg-slate-800/80 px-2.5 py-0.5 text-xs font-medium text-sky-300 transition duration-200 group-hover:border-sky-500/35"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Links */}
      <div className="relative z-10 flex items-center gap-4 border-t border-slate-800/80 bg-slate-950/50 px-5 py-3.5 text-xs font-semibold">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sky-400 transition hover:text-sky-300"
          >
            <FiExternalLink className="interactive-card-arrow h-3.5 w-3.5" />
            Live Demo
          </a>
        ) : (
          <span className="text-slate-500">Live link not added</span>
        )}

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
          >
            <FiGithub className="interactive-card-arrow h-3.5 w-3.5" />
            GitHub
          </a>
        ) : (
          <span className="text-slate-500">Repo link pending</span>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;