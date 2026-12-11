import { useEffect, useState, type SyntheticEvent } from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ChevronsUpDown,
  ExternalLink,
  FileText,
  MapPin,
} from 'lucide-react';
import { experiences } from '../data/portfolio';
import { DetailDialog } from './DetailDialog';
import { EvidenceCallout, getEvidenceCardClasses } from './EvidenceCallout';

interface SelectedDoc {
  title: string;
  subtitle: string;
  url: string;
}

interface ExperienceProps {
  activeSkill: string | null;
  matchedIds: Set<string>;
  pulsingId: string | null;
  onSelectSkill: (skillName: string) => void;
}

export function Experience({
  activeSkill,
  matchedIds,
  pulsingId,
  onSelectSkill,
}: ExperienceProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const [selectedDoc, setSelectedDoc] = useState<SelectedDoc | null>(null);

  const allExpanded = experiences.length > 0 && openIds.size === experiences.length;

  useEffect(() => {
    if (!pulsingId) return;
    if (!experiences.some((exp) => exp.id === pulsingId)) return;

    setOpenIds((prev) => {
      if (prev.has(pulsingId)) return prev;
      const next = new Set(prev);
      next.add(pulsingId);
      return next;
    });
  }, [pulsingId]);

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(experiences.map((exp) => exp.id)));
    }
  };

  const handleDetailsToggle = (id: string, event: SyntheticEvent<HTMLDetailsElement>) => {
    const isNowOpen = event.currentTarget.open;
    setOpenIds((prev) => {
      const hasId = prev.has(id);
      if (isNowOpen === hasId) return prev;
      const next = new Set(prev);
      if (isNowOpen) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
              Career &amp; Security Impact
            </p>
            <h2
              id="experience-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Work Experience &amp; Internships
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              Click any role to expand what I worked on, or pick a skill tag to jump to related
              evidence.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={allExpanded}
            onClick={handleToggleAll}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
          >
            <ChevronsUpDown className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
            <span>{allExpanded ? 'Collapse all' : 'Expand all'}</span>
          </button>
        </div>

        <div className="mt-8 space-y-3">
          {experiences.map((exp) => {
            const isMatched = matchedIds.has(exp.id);
            const isPulsing = pulsingId === exp.id;
            const isOpen = openIds.has(exp.id);

            return (
              <details
                key={exp.id}
                id={exp.id}
                data-evidence-id={exp.id}
                open={isOpen}
                onToggle={(e) => handleDetailsToggle(exp.id, e)}
                className={`experience-details ${getEvidenceCardClasses(isMatched, isPulsing)}`}
              >
                <summary className="flex flex-col justify-between gap-3 rounded-2xl px-5 py-4 transition-colors hover:bg-[var(--bg-elevated)]/50 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <ChevronRight
                      className="experience-chevron mt-1 h-4 w-4 shrink-0 text-[var(--accent-cyan)]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                          {exp.role}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-emerald)]">
                          <Briefcase className="h-3 w-3" aria-hidden="true" />
                          {exp.kind}
                        </span>
                        {isMatched && !isOpen && activeSkill && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-cyan)]">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Proof: {activeSkill}
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[var(--accent-cyan)]">
                        {exp.organization}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-7 font-mono text-xs text-[var(--text-muted)] sm:flex-col sm:items-end sm:gap-1 sm:pl-0">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </summary>

                <div className="border-t border-[var(--border-subtle)] px-5 pb-5 pt-4">
                  <EvidenceCallout activeSkill={activeSkill} targetId={exp.id} />

                  {exp.secondaryDuration && (
                    <p className="mb-3 font-mono text-xs text-[var(--text-muted)]">
                      {exp.secondaryDuration}
                    </p>
                  )}

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                    {exp.highlights.map((item) => (
                      <li key={item.label} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-semibold text-[var(--text-primary)]">
                            {item.label}:
                          </strong>{' '}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => {
                      const isActive = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(skill)}
                          className={`cursor-pointer rounded-md border px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                            isActive
                              ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan-bg)] text-[var(--accent-cyan)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>

                  {exp.documentUrl && (
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedDoc({
                            title: `${exp.organization} — ${exp.documentLabel ?? 'Certificate'}`,
                            subtitle: `${exp.role} · ${exp.duration}`,
                            url: exp.documentUrl!,
                          })
                        }
                        className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-cyan)] hover:underline"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View {exp.documentLabel ?? 'Certificate'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </div>

      <DetailDialog
        isOpen={selectedDoc !== null}
        onClose={() => setSelectedDoc(null)}
        title={selectedDoc?.title ?? ''}
        subtitle={selectedDoc?.subtitle}
      >
        {selectedDoc && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
              <span className="font-mono text-xs text-[var(--text-muted)]">Document Preview</span>
              <a
                href={encodeURI(selectedDoc.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open PDF in New Tab</span>
              </a>
            </div>

            <iframe
              title={`${selectedDoc.title} PDF`}
              src={encodeURI(selectedDoc.url)}
              className="h-[62vh] w-full rounded-xl border border-[var(--border-subtle)] bg-white"
            />
          </div>
        )}
      </DetailDialog>
    </section>
  );
}
