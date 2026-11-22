import { ArrowUpRight, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="surface-card rounded-3xl p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                Get In Touch
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Connect for Security Engineering &amp; AI Research
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Open to discussions around VAPT, AI Red Teaming, secure-by-design agentic
                architectures, and MS Computer Science research collaborations. Technical writeups
                and security notes are published externally on GitHub and Medium.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent-cyan)]"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                  <span>{profile.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent-cyan)]"
              >
                <span className="inline-flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                  <span>LinkedIn · Neel Munot</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent-cyan)]"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                  <span>GitHub · @NeelMunot</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
              <span>{profile.name} · Information Security Engineer</span>
            </span>
            <span>Built with React, TypeScript &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

