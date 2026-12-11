import { useRef, useState } from "react";
import { FiArrowRight, FiCamera, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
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

          {/* Quick Social Links */}
          <div className="flex items-center gap-4 pt-2 text-slate-400">
            {profile?.links?.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 transition hover:border-slate-600 hover:text-white"
              >
                <FiGithub className="h-4 w-4" />
              </a>
            )}
            {profile?.links?.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 transition hover:border-slate-600 hover:text-white"
              >
                <FiLinkedin className="h-4 w-4" />
              </a>
            )}
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 transition hover:border-slate-600 hover:text-white"
              >
                <FiMail className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Right Profile Photo */}
        <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileSelect}
            className="hidden"
          />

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
            className="group relative h-60 w-60 cursor-pointer overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl transition hover:border-sky-500/60 sm:h-72 sm:w-72"
          >
            {profile?.avatarUrl ? (
              <>
                <img
                  src={profile.avatarUrl}
                  alt={profile?.name || "Profile"}
                  className="h-full w-full object-cover"
                />
                {isAdmin && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/65 opacity-0 transition group-hover:opacity-100">
                    <FiCamera className="mb-1.5 h-5 w-5 text-sky-400" />
                    <span className="text-xs font-semibold text-white">
                      {uploading ? "Uploading..." : "Change Photo"}
                    </span>
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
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
                  {isAdmin ? "JPG, PNG, WEBP (max 3MB)" : "Clean headshot works best"}
                </p>
              </div>
            )}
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