import { FiPlus, FiTrash2 } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";

const CATEGORIES = ["Languages", "Frontend", "Backend", "Database", "Tools"];

const Skills = ({ onOpenManageSkills }) => {
  const { skills, isAdmin, deleteSkill } = usePortfolio();

  const handleDelete = async (id) => {
    try {
      await deleteSkill(id);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to delete skill");
    }
  };

  const groupedSkills = CATEGORIES.map((cat) => ({
    category: cat,
    items: skills.filter((s) => s.category === cat),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="skills" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              Technical Stack
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Skills &amp; Tools
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Organized by domain so interviewers can quickly scan core strengths.
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={onOpenManageSkills}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <FiPlus className="h-4 w-4" />
              Add / Manage Skills
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groupedSkills.map((group) => (
            <div
              key={group.category}
              className="group interactive-card rounded-2xl border border-slate-800 bg-slate-900/65 p-5 hover:bg-slate-900/90"
            >
              <div className="relative z-10">
                <h3 className="mb-3.5 text-sm font-semibold uppercase tracking-wider text-slate-200 transition-colors duration-200 group-hover:text-sky-300">
                  {group.category}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill._id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-slate-800 hover:text-sky-200"
                    >
                      {skill.name}
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleDelete(skill._id)}
                          title="Delete skill"
                          className="text-slate-400 transition hover:text-rose-400"
                        >
                          <FiTrash2 className="h-3 w-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;