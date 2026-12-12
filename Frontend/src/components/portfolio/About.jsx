import { usePortfolio } from "../../context/PortfolioContext";

const About = () => {
  const { profile } = usePortfolio();

  return (
    <section id="about" className="border-b border-slate-800/70 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="group interactive-card rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:bg-slate-900/90 sm:p-8">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              About Me
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white transition-colors duration-200 group-hover:text-sky-300">
              How I Approach Building &amp; Problem Solving
            </h2>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {profile?.about ||
                "Developer focused on building clean, practical web applications step by step and solving problems through structured thinking."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;