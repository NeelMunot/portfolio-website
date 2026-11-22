import { BadgeCheck, ExternalLink } from 'lucide-react';
import { certifications } from '../data/portfolio';
import type { CertificationItem } from '../data/types';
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
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {cert.issuer}
                    {cert.dateLabel ? ` · ${cert.dateLabel}` : ''}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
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

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-emerald)] no-underline hover:underline"
                    >
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verify on Credly</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

