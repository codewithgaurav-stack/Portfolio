import { useEffect, useState } from "react";
import { FiCheckCircle, FiTrash2, FiX } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";

const ManageProfile = () => {
  const { profile, updateProfile, addResume, activateResume, deleteResume } =
    usePortfolio();

  const [info, setInfo] = useState({
    name: "",
    roleTitle: "",
    tagline: "",
    about: "",
    avatarUrl: "",
    email: "",
    github: "",
    linkedin: "",
    leetcode: "",
    neetcode: "",
    striverSheet: "",
  });

  const [resumeForm, setResumeForm] = useState({
    label: "",
    roleTag: "Full-Stack",
    url: "",
    isActive: true,
  });

  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (profile) {
      setInfo({
        name: profile.name || "",
        roleTitle: profile.roleTitle || "",
        tagline: profile.tagline || "",
        about: profile.about || "",
        avatarUrl: profile.avatarUrl || "",
        email: profile.email || "",
        github: profile.links?.github || "",
        linkedin: profile.links?.linkedin || "",
        leetcode: profile.links?.leetcode || "",
        neetcode: profile.links?.neetcode || "",
        striverSheet: profile.links?.striverSheet || "",
      });
    }
  }, [profile]);

  const clearField = (field) => {
    setInfo((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await updateProfile({
        name: info.name.trim(),
        roleTitle: info.roleTitle.trim(),
        tagline: info.tagline.trim(),
        about: info.about.trim(),
        avatarUrl: info.avatarUrl.trim(),
        email: info.email.trim(),
        links: {
          ...(profile?.links || {}),
          github: info.github.trim(),
          linkedin: info.linkedin.trim(),
          leetcode: info.leetcode.trim(),
          neetcode: info.neetcode.trim(),
          striverSheet: info.striverSheet.trim(),
        },
      });
      setMsg("Profile & links updated.");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed to update profile.");
    }
  };

  const handleAddResume = async (e) => {
    e.preventDefault();
    if (!resumeForm.label.trim() || !resumeForm.url.trim()) return;
    setMsg("");
    try {
      await addResume({
        label: resumeForm.label.trim(),
        roleTag: resumeForm.roleTag.trim() || "General",
        url: resumeForm.url.trim(),
        isActive: resumeForm.isActive,
      });
      setResumeForm({ label: "", roleTag: "Full-Stack", url: "", isActive: true });
      setMsg("Resume saved.");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed to add resume.");
    }
  };

  const linkInputs = [
    { key: "github", placeholder: "GitHub URL" },
    { key: "linkedin", placeholder: "LinkedIn URL" },
    { key: "leetcode", placeholder: "LeetCode URL" },
    { key: "neetcode", placeholder: "NeetCode URL" },
    { key: "striverSheet", placeholder: "Striver Sheet URL" },
  ];

  return (
    <div className="space-y-6">
      {/* Profile & Links Form */}
      <form
        onSubmit={handleSaveProfile}
        className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4"
      >
        <h4 className="text-sm font-semibold text-white">Profile &amp; Links</h4>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={info.name}
            onChange={(e) => setInfo({ ...info, name: e.target.value })}
            placeholder="Your Name"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            value={info.roleTitle}
            onChange={(e) => setInfo({ ...info, roleTitle: e.target.value })}
            placeholder="Role (e.g. Full-Stack MERN Developer)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
        </div>

        <input
          type="text"
          value={info.tagline}
          onChange={(e) => setInfo({ ...info, tagline: e.target.value })}
          placeholder="1-line hero tagline"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
        />

        <textarea
          rows="3"
          value={info.about}
          onChange={(e) => setInfo({ ...info, about: e.target.value })}
          placeholder="Short About Me (3-5 lines)"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="url"
            value={info.avatarUrl}
            onChange={(e) => setInfo({ ...info, avatarUrl: e.target.value })}
            placeholder="Photo URL"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="email"
            value={info.email}
            onChange={(e) => setInfo({ ...info, email: e.target.value })}
            placeholder="Contact Email"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
        </div>

        <div className="space-y-1">
          <p className="text-[11px] text-slate-400">
            DSA &amp; Social Links (leave blank or click × to hide from portfolio)
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {linkInputs.map(({ key, placeholder }) => (
              <div key={key} className="relative flex items-center">
                <input
                  type="url"
                  value={info[key]}
                  onChange={(e) => setInfo({ ...info, [key]: e.target.value })}
                  placeholder={placeholder}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 py-2 pr-8 pl-3 text-xs text-white"
                />
                {info[key] && (
                  <button
                    type="button"
                    onClick={() => clearField(key)}
                    title={`Remove ${placeholder}`}
                    className="absolute right-2 rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                  >
                    <FiX className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
        >
          Save Profile &amp; Links
        </button>
      </form>

      {/* Role-Based Resumes Manager */}
      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
        <h4 className="text-sm font-semibold text-white">
          Role-Based Resumes (Switch Per Interview)
        </h4>

        <form onSubmit={handleAddResume} className="space-y-2.5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              required
              value={resumeForm.label}
              onChange={(e) => setResumeForm({ ...resumeForm, label: e.target.value })}
              placeholder="Label (e.g. MERN Full-Stack Resume)"
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={resumeForm.roleTag}
              onChange={(e) =>
                setResumeForm({ ...resumeForm, roleTag: e.target.value })
              }
              placeholder="Role Tag (e.g. Frontend / MERN)"
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
            />
          </div>

          <input
            type="url"
            required
            value={resumeForm.url}
            onChange={(e) => setResumeForm({ ...resumeForm, url: e.target.value })}
            placeholder="Resume PDF / Drive Link (https://...)"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />

          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={resumeForm.isActive}
              onChange={(e) =>
                setResumeForm({ ...resumeForm, isActive: e.target.checked })
              }
            />
            Set as active resume immediately
          </label>

          <button
            type="submit"
            className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Add Resume Link
          </button>
        </form>

        {/* Saved Resumes List */}
        <div className="space-y-2 pt-2">
          {(profile?.resumes || []).map((res) => (
            <div
              key={res._id}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">
                  {res.label}{" "}
                  <span className="ml-1 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-sky-300">
                    {res.roleTag}
                  </span>
                </p>
                <p className="truncate text-[11px] text-slate-400">{res.url}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {res.isActive ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-1 text-[11px] font-semibold text-emerald-300">
                    <FiCheckCircle className="h-3 w-3" /> Active
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => activateResume(res._id)}
                    className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] text-slate-200 hover:border-sky-500"
                  >
                    Use This
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => deleteResume(res._id)}
                  className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                  title="Delete resume"
                >
                  <FiTrash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {msg && <p className="text-xs font-medium text-sky-300">{msg}</p>}
    </div>
  );
};

export default ManageProfile;