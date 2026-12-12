import { FiAward, FiExternalLink, FiTrash2 } from "react-icons/fi";
import { usePortfolio } from "../../context/PortfolioContext";

const Certificates = () => {
  const { certificates, isAdmin, deleteCertificate, setCertificates } =
    usePortfolio();

  const sortedCertificates = [...(certificates || [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );

  const handleDelete = async (cert) => {
    try {
      if (cert?._id && typeof deleteCertificate === "function") {
        await deleteCertificate(cert._id);
        return;
      }

      if (typeof setCertificates === "function") {
        setCertificates((prev) =>
          (prev || []).filter(
            (item) =>
              (item._id || item.title) !== (cert._id || cert.title)
          )
        );
      }
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to delete certificate");
    }
  };

  return (
    <section
      id="certificates"
      className="border-b border-slate-800/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
            Credentials
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Certifications
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Verified courses, technical assessments, and learning milestones
          </p>
        </div>

        {sortedCertificates.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
            No certificates added yet. Unlock Admin to add your certifications.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortedCertificates.map((cert) => (
              <article
                key={cert._id || cert.title}
                className="group interactive-card flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 hover:bg-slate-900/95"
              >
                <div className="relative z-10 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="interactive-card-media flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 group-hover:bg-sky-500/20 group-hover:text-sky-300">
                      <FiAward className="h-5 w-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {cert.issueDate && (
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300 transition duration-200 group-hover:border-sky-500/35">
                          {cert.issueDate}
                        </span>
                      )}

                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleDelete(cert)}
                          title="Delete Certificate"
                          className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 transition hover:border-rose-500 hover:text-rose-400"
                        >
                          <FiTrash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="break-words text-lg font-semibold text-white transition-colors duration-200 group-hover:text-sky-300">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 break-words text-sm font-medium text-sky-300">
                      {cert.issuer}
                    </p>
                  </div>

                  {cert.description && (
                    <p className="break-words text-sm leading-relaxed text-slate-300">
                      {cert.description}
                    </p>
                  )}

                  {cert.credentialId && (
                    <p className="break-all text-xs text-slate-400">
                      Credential ID:{" "}
                      <span className="font-mono text-slate-300">
                        {cert.credentialId}
                      </span>
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="relative z-10 mt-5 border-t border-slate-800/80 pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition hover:text-sky-300"
                    >
                      View Credential
                      <FiExternalLink className="interactive-card-arrow h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;