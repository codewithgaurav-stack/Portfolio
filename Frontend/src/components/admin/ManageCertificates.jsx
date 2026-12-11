import { useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";

const EMPTY_FORM = {
  title: "",
  issuer: "",
  issueDate: "",
  credentialId: "",
  credentialUrl: "",
  description: "",
  order: 0,
};

const ManageCertificates = () => {
  const {
    certificates,
    addCertificate,
    updateCertificate,
    deleteCertificate,
  } = usePortfolio();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleEdit = (cert) => {
    setEditingId(cert._id);
    setForm({
      title: cert.title || "",
      issuer: cert.issuer || "",
      issueDate: cert.issueDate || "",
      credentialId: cert.credentialId || "",
      credentialUrl: cert.credentialUrl || "",
      description: cert.description || "",
      order: cert.order ?? 0,
    });
    setMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.issuer.trim()) return;

    setSaving(true);
    setMsg("");

    const payload = {
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      issueDate: form.issueDate.trim(),
      credentialId: form.credentialId.trim(),
      credentialUrl: form.credentialUrl.trim(),
      description: form.description.trim(),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await updateCertificate(editingId, payload);
        setMsg("Certificate updated.");
      } else {
        await addCertificate(payload);
        setMsg("Certificate added.");
      }
      resetForm();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed to save certificate.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setMsg("");
    try {
      await deleteCertificate(id);
      if (editingId === id) resetForm();
      setMsg("Certificate deleted.");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Failed to delete certificate.");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4"
      >
        <h4 className="text-sm font-semibold text-white">
          {editingId ? "Edit Certificate" : "Add New Certificate"}
        </h4>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Certificate Title (e.g. Python Test)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            required
            value={form.issuer}
            onChange={(e) => setForm({ ...form, issuer: e.target.value })}
            placeholder="Issuer (e.g. IIT Bombay / NPTEL)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={form.issueDate}
            onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
            placeholder="Date / Year (e.g. Oct 2026)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            value={form.credentialId}
            onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
            placeholder="Credential ID (optional)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="number"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            placeholder="Order (0, 1, 2...)"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
          />
        </div>

        <input
          type="url"
          value={form.credentialUrl}
          onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
          placeholder="Verification / Certificate Link (https://...)"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
        />

        <textarea
          rows="2"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Short note or score/highlights (optional)"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
        />

        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-50"
          >
            <FiPlus className="h-3.5 w-3.5" />
            {saving
              ? "Saving..."
              : editingId
              ? "Update Certificate"
              : "Add Certificate"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2.5">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Saved Certificates ({(certificates || []).length})
        </h4>

        {(certificates || []).map((cert) => (
          <div
            key={cert._id || cert.title}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs"
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{cert.title}</p>
              <p className="truncate text-[11px] text-slate-400">
                {cert.issuer}
                {cert.issueDate ? ` • ${cert.issueDate}` : ""}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {cert._id && (
                <>
                  <button
                    type="button"
                    onClick={() => handleEdit(cert)}
                    className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:border-sky-500 hover:text-sky-400"
                    title="Edit certificate"
                  >
                    <FiEdit2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cert._id)}
                    className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:border-rose-500 hover:text-rose-400"
                    title="Delete certificate"
                  >
                    <FiTrash2 className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {msg && <p className="text-xs font-medium text-sky-300">{msg}</p>}
    </div>
  );
};

export default ManageCertificates;