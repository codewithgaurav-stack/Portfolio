const MILESTONES = [
  {
    period: "Current",
    title: "B.Tech in Computer Science & Engineering",
    subtitle: "Full-Stack Web Development & Core CS Foundations",
    detail:
      "Building end-to-end MERN applications with REST APIs, database schemas, authentication, and deployment workflows.",
  },
  {
    period: "Consistent Practice",
    title: "Data Structures & Algorithms (Java)",
    subtitle: "Problem Solving & Interview Pattern Practice",
    detail:
      "Practicing arrays, two pointers, sliding window, hashing, trees, graphs, and dynamic programming with step-by-step dry runs.",
  },
  {
    period: "Verified Learning",
    title: "Technical Certifications & Coursework",
    subtitle: "Python, JavaScript, PHP & MySQL",
    detail:
      "Completed structured assessments and coursework to reinforce programming fundamentals and relational database concepts.",
  },
];

const Journey = () => {
  return (
    <section id="journey" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
            Background &amp; Consistency
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Education &amp; Journey
          </h2>
        </div>

        <div className="space-y-4">
          {MILESTONES.map((item) => (
            <div
              key={item.title}
              className="group interactive-card rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:bg-slate-900/90 sm:p-6"
            >
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white transition-colors duration-200 group-hover:text-sky-300 sm:text-lg">
                    {item.title}
                  </h3>
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-0.5 text-xs font-medium text-sky-300 transition duration-200 group-hover:border-sky-500/40">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                  {item.subtitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;