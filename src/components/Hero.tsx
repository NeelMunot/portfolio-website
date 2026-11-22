import { ArrowDownRight, Github, Linkedin, Mail, ShieldAlert, Terminal } from 'lucide-react';
import profilePhoto from '../assets/Images/profilePhoto.jpg';
import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-security-grid py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-bg)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent-emerald)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" aria-hidden="true" />
              <span>{profile.role}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {profile.name}
            </h1>

            <p className="mt-3 font-mono text-base font-medium text-[var(--accent-cyan)] sm:text-lg">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.objective}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-5 py-2.5 text-sm font-semibold text-slate-950 no-underline shadow-sm transition-opacity hover:opacity-90"
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>Explore Proof-of-Skill</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="mx-auto flex flex-col items-center lg:mx-0">
            <div className="relative rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-lg">
              <img
                src={profilePhoto}
                alt="Portrait of Neel Sachin Munot"
                width={224}
                height={224}
                fetchPriority="high"
                className="h-48 w-48 rounded-xl object-cover sm:h-56 sm:w-56"
              />
              <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                  VAPT · AI Red Team
                </span>
                <span className="text-[var(--accent-emerald)]">GCP PCA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {profile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="surface-card rounded-xl px-4 py-3.5 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="font-mono text-xl font-bold text-[var(--text-primary)]">
                {metric.value}
              </div>
              <div className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

