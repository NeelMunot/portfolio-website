import { useState } from 'react';
import { BookOpen, ExternalLink, FileText, Lock } from 'lucide-react';
import { researchPapers } from '../data/portfolio';
import { DetailDialog } from './DetailDialog';
import { EvidenceCallout, getEvidenceCardClasses } from './EvidenceCallout';

interface SelectedDoc {
  title: string;
  subtitle: string;
  url: string;
}

interface ResearchProps {
  activeSkill: string | null;
  matchedIds: Set<string>;
  pulsingId: string | null;
  onSelectSkill: (skillName: string) => void;
}

export function Research({
  activeSkill,
  matchedIds,
  pulsingId,
  onSelectSkill,
}: ResearchProps) {
  const [selectedDoc, setSelectedDoc] = useState<SelectedDoc | null>(null);

  return (
    <section
      id="research"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
          Peer-Reviewed AI &amp; Multimodal Research
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Research Publications
        </h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {researchPapers.map((paper) => {
            const isMatched = matchedIds.has(paper.id);
            const isPulsing = pulsingId === paper.id;

            return (
              <article
                key={paper.id}
                id={paper.id}
                data-evidence-id={paper.id}
                className={`${getEvidenceCardClasses(isMatched, isPulsing)} flex flex-col justify-between p-5`}
              >
                <div>
                  <EvidenceCallout activeSkill={activeSkill} targetId={paper.id} />

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-violet-border)] bg-[var(--accent-violet-bg)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-violet)]">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      {paper.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold leading-snug text-[var(--text-primary)]">
                    {paper.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-xs text-[var(--accent-cyan)]">
                    {paper.venue}
                  </p>

                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {paper.authors.map((author, idx) => {
                      const isSelf = author.includes('Neel');
                      return (
                        <span key={author}>
                          {idx > 0 && ', '}
                          {isSelf ? (
                            <strong className="font-semibold text-[var(--text-primary)]">
                              {author}
                            </strong>
                          ) : (
                            author
                          )}
                        </span>
                      );
                    })}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {paper.summary}
                  </p>
                </div>

                {(paper.metrics.length > 0 ||
                  paper.skills.length > 0 ||
                  Boolean(paper.url) ||
                  Boolean(paper.documentUrl) ||
                  paper.status === 'Manuscript in Preparation') && (
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                    {paper.metrics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {paper.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}

                    {paper.skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {paper.skills.map((skill) => {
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
                    )}

                    {(paper.url || paper.documentUrl) && (
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {paper.url && (
                          <a
                            href={paper.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-cyan)] no-underline hover:underline"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Read on IEEE Xplore</span>
                          </a>
                        )}

                        {paper.documentUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedDoc({
                                title: paper.documentLabel ?? 'Presentation Certificate',
                                subtitle: paper.title,
                                url: paper.documentUrl!,
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-cyan)] hover:underline"
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{paper.documentLabel ?? 'Presentation Certificate'}</span>
                          </button>
                        )}
                      </div>
                    )}

                    {paper.status === 'Manuscript in Preparation' &&
                      paper.metrics.length === 0 && (
                        <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Under embargo until publication</span>
                        </p>
                      )}
                  </div>
                )}
              </article>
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
              <span className="font-mono text-xs text-[var(--text-muted)]">Certificate Preview</span>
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

