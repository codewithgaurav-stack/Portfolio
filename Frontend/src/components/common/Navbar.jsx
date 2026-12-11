import { useState } from "react";
import { FiMenu, FiX, FiFileText, FiShield } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";

const Navbar = ({ onOpenAdmin }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile, isAdmin } = usePortfolio();

  const activeResume =
    profile?.resumes?.find((r) => r.isActive) || profile?.resumes?.[0] || null;

  const navLinks = [
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Certificates", href: "#certificates" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand Logo + Name */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white transition hover:text-sky-400"
        >
          <img
            src="/logo.jpg"
            alt={`${profile?.name || "Gaurav Kumar"} logo`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="h-8 w-8 rounded-lg border border-slate-700/80 object-cover shadow-xs"
          />
          <span>
            {profile?.name || "Portfolio"}
            <span className="text-sky-400">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}

          {activeResume?.url && (
            <a
              href={activeResume.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20"
              title={activeResume.label}
            >
              <FiFileText className="h-4 w-4" />
              Resume
            </a>
          )}

          <button
            type="button"
            onClick={onOpenAdmin}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isAdmin
                ? "border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
            }`}
          >
            <FiShield className="h-3.5 w-3.5" />
            {isAdmin ? "Manage" : "Admin"}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white md:hidden"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-white"
              >
                {item.label}
              </a>
            ))}

            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3">
              {activeResume?.url && (
                <a
                  href={activeResume.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300"
                >
                  <FiFileText className="h-3.5 w-3.5" />
                  Resume
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAdmin();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                <FiShield className="h-3.5 w-3.5" />
                {isAdmin ? "Open Manage Panel" : "Admin Login"}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;