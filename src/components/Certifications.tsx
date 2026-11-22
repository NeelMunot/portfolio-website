import { useEffect, useState } from 'react';
import { BadgeCheck, Check, Copy, ExternalLink, FileText } from 'lucide-react';
import { certifications } from '../data/portfolio';
import type { CertificationItem } from '../data/types';
import { DetailDialog } from './DetailDialog';
import { EvidenceCallout, getEvidenceCardClasses } from './EvidenceCallout';

interface CertificationsProps {
  activeSkill: string | null;
  matchedIds: Set<string>;
  pulsingId: string | null;
  onSelectSkill: (skillName: string) => void;
}

const CATEGORY_BADGE: Record<CertificationItem['category'], string> = {
  Security:
    'border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)]',
  Cloud:
    'border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-bg)] text-[var(--accent-cyan)]',
  AI: 'border-[var(--accent-violet-border)] bg-[var(--accent-violet-bg)] text-[var(--accent-violet)]',
};

export function Certifications({
  activeSkill,
  matchedIds,
  pulsingId,
  onSelectSkill,
}: CertificationsProps) {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    setCopiedId(false);
  }, [selectedCert]);

  const handleCopyCredentialId = async (credentialId: string) => {
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="certifications"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
          Verified Industry Credentials
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Certifications
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => {
            const isMatched = matchedIds.has(cert.id);
            const isPulsing = pulsingId === cert.id;

            return (
              <article
                key={cert.id}
                id={cert.id}
                data-evidence-id={cert.id}
                className={`${getEvidenceCardClasses(isMatched, isPulsing)} flex flex-col justify-between p-4`}
              >
                <div>
                  <EvidenceCallout activeSkill={activeSkill} targetId={cert.id} />

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${CATEGORY_BADGE[cert.category]}`}
                    >
                      {cert.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                      {cert.shortCode}
                    </span>
                  </div>

                  <h3 className="mt-3 text-sm font-bold leading-snug text-[var(--text-primary)]">
                    {cert.pdfUrl ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="cursor-pointer text-left transition-colors hover:text-[var(--accent-cyan)]"
                      >
                        {cert.name}
                      </button>
                    ) : (
                      cert.name
                    )}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {cert.issuer}
                    {cert.dateLabel ? ` · ${cert.dateLabel}` : ''}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill) => {
                      const isActive = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(skill)}
                          className={`cursor-pointer rounded border px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                            isActive
                              ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan-bg)] text-[var(--accent-cyan)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>

                  {(cert.pdfUrl || cert.verifyUrl) && (
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {cert.pdfUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs font-medium text-[var(--accent-cyan)] hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View PDF</span>
                        </button>
                      )}

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-emerald)] no-underline hover:underline"
                        >
                          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{cert.verifyLabel ?? 'Verify Credential'}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <DetailDialog
        isOpen={selectedCert !== null}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.name ?? ''}
        subtitle={
          selectedCert
            ? `${selectedCert.issuer}${selectedCert.dateLabel ? ` · ${selectedCert.dateLabel}` : ''}`
            : undefined
        }
      >
        {selectedCert && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {selectedCert.credentialId ? (
                  <>
                    <span className="font-mono text-[var(--text-muted)]">ID:</span>
                    <code className="rounded bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]">
                      {selectedCert.credentialId}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopyCredentialId(selectedCert.credentialId!)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      {copiedId ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--accent-emerald)]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <span className="font-mono text-[var(--text-muted)]">
                    Certificate Preview
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedCert.pdfUrl && (
                  <a
                    href={encodeURI(selectedCert.pdfUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open PDF in New Tab</span>
                  </a>
                )}

                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-emerald)] px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 no-underline transition-opacity hover:opacity-90"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{selectedCert.verifyLabel ?? 'Verify Credential'}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {selectedCert.pdfUrl && (
              <iframe
                title={`${selectedCert.name} certificate PDF`}
                src={encodeURI(selectedCert.pdfUrl)}
                className="h-[62vh] w-full rounded-xl border border-[var(--border-subtle)] bg-white"
              />
            )}
          </div>
        )}
      </DetailDialog>
    </section>
  );
}
