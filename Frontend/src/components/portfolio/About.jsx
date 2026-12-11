import { usePortfolio } from "../../context/PortfolioContext";

const About = () => {
  const { profile } = usePortfolio();

  return (
    <section id="about" className="border-b border-slate-800/70 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
            About Me
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">
            How I Approach Building &amp; Problem Solving
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {profile?.about ||
              "Developer focused on building clean, practical web applications step by step and solving problems through structured thinking."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;