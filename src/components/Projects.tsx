import { useState } from 'react';
import { Award, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { projects } from '../data/portfolio';
import type { ProjectItem } from '../data/types';
import { DetailDialog } from './DetailDialog';
import { EvidenceCallout, getEvidenceCardClasses } from './EvidenceCallout';

interface ProjectsProps {
  activeSkill: string | null;
  matchedIds: Set<string>;
  pulsingId: string | null;
  onSelectSkill: (skillName: string) => void;
}

export function Projects({
  activeSkill,
  matchedIds,
  pulsingId,
  onSelectSkill,
}: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
          Engineering &amp; Cloud Systems
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Featured Projects
        </h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => {
            const isMatched = matchedIds.has(project.id);
            const isPulsing = pulsingId === project.id;

            return (
              <article
                key={project.id}
                id={project.id}
                data-evidence-id={project.id}
                className={`${getEvidenceCardClasses(isMatched, isPulsing)} flex flex-col justify-between p-6`}
              >
                <div>
                  <EvidenceCallout activeSkill={activeSkill} targetId={project.id} />

                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-bg)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-cyan)]">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    {project.badge}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.skills.map((skill) => {
                      const isActive = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onSelectSkill(skill)}
                          className={`cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                            isActive
                              ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan-bg)] text-[var(--accent-cyan)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                    >
                      <span>View Architecture &amp; Details</span>
                    </button>

                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--accent-cyan)] no-underline transition-colors hover:bg-[var(--accent-cyan-bg)]"
                      >
                        {link.kind === 'github' && (
                          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {link.kind === 'badge' && (
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {link.kind === 'live' && (
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <DetailDialog
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={selectedProject?.subtitle}
      >
        {selectedProject && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedProject.summary}
            </p>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                Architecture &amp; Engineering Breakdown
              </h4>
              <div className="mt-3 space-y-3">
                {selectedProject.architectureHighlights.map((item) => (
                  <div
                    key={item.heading}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5"
                  >
                    <h5 className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.heading}
                    </h5>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {selectedProject.subItems && (
              <div className="space-y-3">
                {selectedProject.subItems.map((group) => (
                  <div key={group.category}>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {group.category}
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {group.items.map((sub) => (
                        <li key={sub.url}>
                          <a
                            href={sub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-cyan)] no-underline hover:underline"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sub.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Technologies Used
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.links.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                {selectedProject.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-cyan)] px-3.5 py-2 text-xs font-semibold text-slate-950 no-underline transition-opacity hover:opacity-90"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </DetailDialog>
    </section>
  );
}

