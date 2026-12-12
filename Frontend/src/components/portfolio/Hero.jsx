import { useRef, useState } from "react";
import { FaReact } from "react-icons/fa";
import { SiExpress, SiJavascript, SiMongodb } from "react-icons/si";
import {
  FiArrowRight,
  FiCamera,
  FiCode,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";

const Hero = () => {
  const { profile, isAdmin, openAdminModal, uploadPhoto } = usePortfolio();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState("");

  const initials = (profile?.name || "GK")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const githubUrl = profile?.links?.github?.trim();
  const linkedinUrl = profile?.links?.linkedin?.trim();
  const leetcodeUrl = profile?.links?.leetcode?.trim();
  const neetcodeUrl = profile?.links?.neetcode?.trim();
  const striverSheetUrl = profile?.links?.striverSheet?.trim();
  const emailValue = profile?.email?.trim();

  const handlePhotoBoxClick = () => {
    setUploadMsg("");
    if (!isAdmin) {
      openAdminModal?.();
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadMsg("");
    try {
      await uploadPhoto(file);
      setUploadMsg("Photo uploaded!");
    } catch (err) {
      setUploadMsg(err?.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <section className="border-b border-slate-800/70 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Intro */}
        <div className="space-y-5 lg:col-span-7">
          <p className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-sky-300">
            {profile?.roleTitle || "Full-Stack Developer"}
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Hi, I&apos;m {profile?.name || "Gaurav Kumar"}.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile?.tagline ||
              "Developer who builds fast, clean, and practical web applications."}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              View Projects
              <FiArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Contact Me
            </a>
          </div>

          {/* Quick Social & DSA Links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2 text-slate-300">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium transition hover:border-slate-600 hover:text-white"
              >
                <FiGithub className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium transition hover:border-slate-600 hover:text-white"
              >
                <FiLinkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            )}
            {leetcodeUrl && (
              <a
                href={leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium transition hover:border-amber-500/50 hover:text-amber-300"
              >
                <FiCode className="h-4 w-4" />
                <span>LeetCode</span>
              </a>
            )}
            {neetcodeUrl && (
              <a
                href={neetcodeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="NeetCode"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium transition hover:border-sky-500/50 hover:text-sky-300"
              >
                <FiLayers className="h-4 w-4" />
                <span>NeetCode</span>
              </a>
            )}
            {striverSheetUrl && (
              <a
                href={striverSheetUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Striver Sheet"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium transition hover:border-emerald-500/50 hover:text-emerald-300"
              >
                <FiExternalLink className="h-4 w-4" />
                <span>Striver Sheet</span>
              </a>
            )}
            {emailValue && (
              <a
                href={`mailto:${emailValue}`}
                aria-label="Email"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium transition hover:border-slate-600 hover:text-white"
              >
                <FiMail className="h-4 w-4" />
                <span>Email</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Profile Photo with Glowing Orbital Backdrop */}
        <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div className="group relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            {/* Soft Neon Aura */}
            <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-sky-500/35 via-indigo-500/30 to-fuchsia-500/25 blur-2xl transition duration-500 group-hover:scale-110 group-hover:opacity-95" />

            {/* Tilted Orbit Rings */}
            <div className="pointer-events-none absolute inset-2 -rotate-12 scale-x-110 rounded-full border border-sky-400/20 transition duration-500 group-hover:rotate-6 group-hover:border-sky-400/45" />
            <div className="animate-spin-slow pointer-events-none absolute -inset-1 rounded-full border border-dashed border-indigo-400/25" />

            {/* Circular Gradient Ring + Photo */}
            <div
              onClick={handlePhotoBoxClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handlePhotoBoxClick();
                }
              }}
              title={
                isAdmin
                  ? "Click to choose and upload photo from device"
                  : "Unlock Admin to upload photo"
              }
              className="relative z-10 h-56 w-56 cursor-pointer rounded-full bg-gradient-to-tr from-sky-400 via-indigo-500 to-fuchsia-500 p-[3px] shadow-[0_0_35px_rgba(56,189,248,0.35)] transition duration-300 group-hover:scale-[1.03] group-hover:shadow-[0_0_50px_rgba(99,102,241,0.5)] sm:h-64 sm:w-64"
            >
              <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-900">
                {profile?.avatarUrl ? (
                  <>
                    <img
                      src={profile.avatarUrl}
                      alt={profile?.name || "Profile"}
                      className="h-full w-full rounded-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    {isAdmin && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-slate-950/65 opacity-0 transition group-hover:opacity-100">
                        <FiCamera className="mb-1.5 h-5 w-5 text-sky-400" />
                        <span className="text-xs font-semibold text-white">
                          {uploading ? "Uploading..." : "Change Photo"}
                        </span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full p-6 text-center">
                    <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-sky-500/15 text-2xl font-bold text-sky-400">
                      {initials}
                    </div>
                    <p className="text-sm font-medium text-slate-300">
                      {uploading
                        ? "Uploading photo..."
                        : isAdmin
                        ? "Click to choose photo"
                        : "Add your photo in Admin"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {isAdmin
                        ? "JPG, PNG, WEBP (max 3MB)"
                        : "Clean headshot works best"}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Floating Tech Badges */}
            <span
              aria-hidden="true"
              className="animate-float-badge pointer-events-none absolute top-6 left-3 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/35 bg-slate-900/90 text-sky-400 shadow-lg backdrop-blur transition duration-300 group-hover:-translate-x-1 group-hover:border-sky-300"
            >
              <FaReact className="h-5 w-5" />
            </span>

            <span
              aria-hidden="true"
              className="animate-float-badge-delayed pointer-events-none absolute top-4 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-slate-900/90 text-emerald-300 shadow-lg backdrop-blur transition duration-300 group-hover:translate-x-1 group-hover:border-emerald-300"
            >
              <SiJavascript className="h-4 w-4" />
            </span>

            <span
              aria-hidden="true"
              className="animate-float-badge-delayed pointer-events-none absolute bottom-16 left-0 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-slate-300 shadow-lg backdrop-blur transition duration-300 group-hover:-translate-x-1 group-hover:border-slate-500"
            >
              <SiExpress className="h-4 w-4" />
            </span>

            <span
              aria-hidden="true"
              className="animate-float-badge pointer-events-none absolute right-2 bottom-9 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/35 bg-slate-900/90 text-emerald-400 shadow-lg backdrop-blur transition duration-300 group-hover:translate-x-1 group-hover:border-emerald-300"
            >
              <SiMongodb className="h-4 w-4" />
            </span>

            <span
              aria-hidden="true"
              className="animate-float-badge pointer-events-none absolute bottom-3 left-10 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/35 bg-slate-900/90 text-indigo-300 shadow-lg backdrop-blur transition duration-300 group-hover:translate-y-1 group-hover:border-indigo-300"
            >
              <FiCode className="h-4 w-4" />
            </span>
          </div>

          {uploadMsg && (
            <p className="mt-2 text-xs font-medium text-sky-400">{uploadMsg}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;