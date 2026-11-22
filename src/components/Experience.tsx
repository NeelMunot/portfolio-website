import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { EvidenceCallout, getEvidenceCardClasses } from './EvidenceCallout';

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
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
          Career &amp; Security Impact
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Work Experience &amp; Internships
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          Key impact, disclosures, and architecture decisions surfaced upfront—click any skill tag
          to trace all related evidence.
        </p>

        <div className="mt-8 space-y-5">
          {experiences.map((exp) => {
            const isMatched = matchedIds.has(exp.id);
            const isPulsing = pulsingId === exp.id;

            return (
              <article
                key={exp.id}
                id={exp.id}
                data-evidence-id={exp.id}
                className={`${getEvidenceCardClasses(isMatched, isPulsing)} p-6`}
              >
                <EvidenceCallout activeSkill={activeSkill} targetId={exp.id} />

                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-emerald)]">
                        <Briefcase className="h-3 w-3" aria-hidden="true" />
                        {exp.kind}
                      </span>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">{exp.role}</h3>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[var(--accent-cyan)]">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 font-mono text-xs text-[var(--text-muted)] sm:items-end">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.duration}
                    </span>
                    {exp.secondaryDuration && (
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {exp.secondaryDuration}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

