import { ArrowUpRight, Link2, Sparkles, X } from 'lucide-react';
import { skillCategories, skillMap, skills } from '../data/skills';
import type { EvidenceKind, EvidenceLink } from '../data/types';

interface SkillsProps {
  activeSkill: string | null;
  onSelectSkill: (skillName: string | null) => void;
  onJumpToEvidence: (evidence: EvidenceLink) => void;
}

const KIND_STYLES: Record<EvidenceKind, string> = {
  experience:
    'border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)]',
  research:
    'border-[var(--accent-violet-border)] bg-[var(--accent-violet-bg)] text-[var(--accent-violet)]',
  project:
    'border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-bg)] text-[var(--accent-cyan)]',
  certification:
    'border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] text-[var(--accent-amber)]',
  achievement:
    'border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] text-[var(--accent-amber)]',
  education:
    'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]',
};

const KIND_LABELS: Record<EvidenceKind, string> = {
  experience: 'Experience',
  research: 'Research',
  project: 'Project',
  certification: 'Certification',
  achievement: 'Achievement',
  education: 'Education',
};

export function Skills({ activeSkill, onSelectSkill, onJumpToEvidence }: SkillsProps) {
  const selectedSkillItem = activeSkill ? skillMap.get(activeSkill) ?? null : null;

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
              Interactive Proof-of-Skill Matrix
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Skills Backed by Verifiable Evidence
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              Select any skill below to trace every role, research paper, project, certification, or
              milestone where it was acquired and applied.
            </p>
          </div>

          {selectedSkillItem && (
            <button
              type="button"
              onClick={() => onSelectSkill(null)}
              className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear selection</span>
            </button>
          )}
        </div>

        {selectedSkillItem && (
          <div
            role="region"
            aria-label={`Evidence for ${selectedSkillItem.name}`}
            className="mt-6 rounded-2xl border border-[var(--accent-cyan-border)] bg-[var(--bg-surface)] p-5 shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-cyan-bg)] text-[var(--accent-cyan)]">
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {selectedSkillItem.name}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    {selectedSkillItem.evidence.length} linked proof{' '}
                    {selectedSkillItem.evidence.length === 1 ? 'point' : 'points'} across the
                    portfolio
                  </p>
                </div>
              </div>
              <span className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                {selectedSkillItem.category}
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {selectedSkillItem.evidence.map((ev) => (
                <div
                  key={`${selectedSkillItem.name}-${ev.targetId}`}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${KIND_STYLES[ev.kind]}`}
                      >
                        {KIND_LABELS[ev.kind]}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {ev.subtitle}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                      {ev.label}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ev.context}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onJumpToEvidence(ev)}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:underline"
                    >
                      <span>Jump to evidence</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            return (
              <div key={category} className="surface-card rounded-2xl p-5">
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <h3 className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {category}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {categorySkills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => {
                    const isSelected = activeSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectSkill(isSelected ? null : skill.name)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan-bg)] text-[var(--accent-cyan)] shadow-sm'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {isSelected && <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />}
                        <span>{skill.name}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                            isSelected
                              ? 'bg-[var(--accent-cyan)] text-slate-950'
                              : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                          }`}
                        >
                          {skill.evidence.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

