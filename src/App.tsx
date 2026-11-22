import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link2, X } from 'lucide-react';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Research } from './components/Research';
import { Skills } from './components/Skills';
import { skillMap } from './data/skills';
import type { EvidenceLink } from './data/types';

export function App() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [pulsingId, setPulsingId] = useState<string | null>(null);
  const pulseTimerRef = useRef<number | null>(null);

  const matchedIds = useMemo(() => {
    if (!activeSkill) return new Set<string>();
    const item = skillMap.get(activeSkill);
    return new Set(item?.evidence.map((e) => e.targetId) ?? []);
  }, [activeSkill]);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const handleSelectSkill = useCallback((skillName: string | null) => {
    setActiveSkill((prev) => (skillName === null || prev === skillName ? null : skillName));
  }, []);

  const handleJumpToEvidence = useCallback((evidence: EvidenceLink) => {
    const targetEl =
      document.querySelector<HTMLElement>(`[data-evidence-id="${evidence.targetId}"]`) ??
      document.getElementById(evidence.sectionId);

    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }

    setPulsingId(null);
    window.requestAnimationFrame(() => {
      setPulsingId(evidence.targetId);
    });

    pulseTimerRef.current = window.setTimeout(() => {
      setPulsingId(null);
    }, 4200);
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-cyan)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Experience
          activeSkill={activeSkill}
          matchedIds={matchedIds}
          pulsingId={pulsingId}
          onSelectSkill={handleSelectSkill}
        />
        <Skills
          activeSkill={activeSkill}
          onSelectSkill={handleSelectSkill}
          onJumpToEvidence={handleJumpToEvidence}
        />
        <Research
          activeSkill={activeSkill}
          matchedIds={matchedIds}
          pulsingId={pulsingId}
          onSelectSkill={handleSelectSkill}
        />
        <Projects
          activeSkill={activeSkill}
          matchedIds={matchedIds}
          pulsingId={pulsingId}
          onSelectSkill={handleSelectSkill}
        />
        <Certifications
          activeSkill={activeSkill}
          matchedIds={matchedIds}
          pulsingId={pulsingId}
          onSelectSkill={handleSelectSkill}
        />
        <Achievements
          activeSkill={activeSkill}
          matchedIds={matchedIds}
          pulsingId={pulsingId}
        />
        <Contact />
      </main>

      {activeSkill && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-30 flex items-center gap-2.5 rounded-full border border-[var(--accent-cyan-border)] bg-[var(--bg-surface)]/95 px-4 py-2 shadow-lg backdrop-blur-md"
        >
          <Link2 className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
          <a
            href="#skills"
            className="font-mono text-xs font-medium text-[var(--text-primary)] no-underline hover:text-[var(--accent-cyan)]"
          >
            Skill: <span className="text-[var(--accent-cyan)]">{activeSkill}</span> (
            {matchedIds.size})
          </a>
          <button
            type="button"
            onClick={() => setActiveSkill(null)}
            aria-label={`Clear ${activeSkill} filter`}
            className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;

