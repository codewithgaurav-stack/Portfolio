import { usePortfolio } from "../../context/PortfolioContext";

const Footer = () => {
  const { profile } = usePortfolio();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
        <p>
          © {year} {profile?.name || "Gaurav Kumar"}. Built with React &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
          <a href="#skills" className="hover:text-white">
            Skills
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;