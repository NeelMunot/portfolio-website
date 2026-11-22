import { GraduationCap, Trophy, Users } from 'lucide-react';
import { achievements, education, leadership } from '../data/portfolio';
import { EvidenceCallout, getEvidenceCardClasses } from './EvidenceCallout';

interface AchievementsProps {
  activeSkill: string | null;
  matchedIds: Set<string>;
  pulsingId: string | null;
}

export function Achievements({ activeSkill, matchedIds, pulsingId }: AchievementsProps) {
  return (
    <section
      id="achievements"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
          Recognition, Leadership &amp; Academics
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Achievements &amp; Education
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[var(--accent-amber)]" aria-hidden="true" />
              <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Key Achievements
              </h3>
            </div>

            <div className="space-y-3.5">
              {achievements.map((item) => {
                const isMatched = matchedIds.has(item.id);
                const isPulsing = pulsingId === item.id;
                return (
                  <article
                    key={item.id}
                    id={item.id}
                    data-evidence-id={item.id}
                    className={`${getEvidenceCardClasses(isMatched, isPulsing)} p-4`}
                  >
                    <EvidenceCallout activeSkill={activeSkill} targetId={item.id} />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[var(--text-primary)]">{item.title}</h4>
                      <span className="rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-amber)]">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Users className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  Leadership &amp; Co-Curriculars
                </h3>
              </div>

              <div className="space-y-3">
                {leadership.map((item) => (
                  <div key={item.id} className="surface-card rounded-xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.role}
                      </h4>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-[var(--accent-cyan)]">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
                <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  Education
                </h3>
              </div>

              <div className="space-y-3">
                {education.map((edu) => {
                  const isMatched = matchedIds.has(edu.id);
                  const isPulsing = pulsingId === edu.id;
                  return (
                    <article
                      key={edu.id}
                      id={edu.id}
                      data-evidence-id={edu.id}
                      className={`${getEvidenceCardClasses(isMatched, isPulsing)} p-4`}
                    >
                      <EvidenceCallout activeSkill={activeSkill} targetId={edu.id} />
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold text-[var(--text-primary)]">
                            {edu.degree}
                          </h4>
                          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                            {edu.institution}
                          </p>
                        </div>
                        <div className="text-right font-mono text-xs">
                          <div className="font-semibold text-[var(--accent-emerald)]">
                            {edu.score}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)]">{edu.period}</div>
                        </div>
                      </div>
                      {edu.notes && (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          {edu.notes}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

