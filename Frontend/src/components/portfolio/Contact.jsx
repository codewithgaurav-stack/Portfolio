import { useState } from "react";
import { FiCopy, FiCheck, FiMail, FiFileText, FiGithub, FiLinkedin } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";
import axiosInstance from "../../api/axiosInstance";

const Contact = () => {
  const { profile } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const activeResume =
    profile?.resumes?.find((r) => r.isActive) || profile?.resumes?.[0] || null;

  const handleCopyEmail = () => {
    if (!profile?.email) return;
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message || submitting) {
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      await axiosInstance.post("/contact", payload);
      setStatus({
        type: "success",
        text: "Thanks! Your message has been sent.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err?.response?.data?.message ||
          "Could not send message right now. Please try emailing directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="group interactive-card grid grid-cols-1 gap-10 rounded-2xl border border-slate-800 bg-slate-900/65 p-6 hover:bg-slate-900/90 sm:p-10 lg:grid-cols-12">
          {/* Left Direct Info */}
          <div className="relative z-10 space-y-5 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Get In Touch
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white transition-colors duration-200 group-hover:text-sky-300 sm:text-3xl">
                Let&apos;s Connect for Roles &amp; Builds
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Open to internships, entry-level developer opportunities, and
                frontend/full-stack collaborations.
              </p>
            </div>

            {profile?.email && (
              <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 transition duration-200 group-hover:border-sky-500/35">
                <FiMail className="h-4 w-4 text-sky-400" />
                <span className="text-sm text-slate-200">{profile.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="ml-auto inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:bg-slate-700"
                >
                  {copied ? (
                    <>
                      <FiCheck className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <FiCopy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {activeResume?.url && (
                <a
                  href={activeResume.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-400"
                >
                  <FiFileText className="h-4 w-4" />
                  Resume ({activeResume.label})
                </a>
              )}

              {profile?.links?.github && (
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-slate-700"
                >
                  <FiGithub className="h-4 w-4" />
                  GitHub
                </a>
              )}

              {profile?.links?.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-slate-700"
                >
                  <FiLinkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          {/* Right Simple Form */}
          <div className="relative z-10 lg:col-span-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Share role details, internship info, or project note..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>

              {status.text && (
                <p
                  className={`text-xs font-medium ${
                    status.type === "error" ? "text-rose-400" : "text-emerald-400"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;