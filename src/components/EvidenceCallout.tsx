import { CheckCircle2 } from 'lucide-react';
import { skillMap } from '../data/skills';

export function getEvidenceCardClasses(isMatched: boolean, isPulsing: boolean): string {
  const base = 'surface-card rounded-2xl transition-all duration-200';
  const pulse = isPulsing ? 'evidence-pulse-active' : '';
  if (isMatched) {
    return `${base} ${pulse} border-[var(--accent-cyan)] ring-1 ring-[var(--accent-cyan-border)]`;
  }
  return `${base} ${pulse} hover:border-[var(--border-strong)]`;
}

interface EvidenceCalloutProps {
  activeSkill: string | null;
  targetId: string;
}

export function EvidenceCallout({ activeSkill, targetId }: EvidenceCalloutProps) {
  if (!activeSkill) return null;
  const skillItem = skillMap.get(activeSkill);
  const match = skillItem?.evidence.find((e) => e.targetId === targetId);
  if (!match) return null;

  return (
    <div className="mb-3 flex items-start gap-2 rounded-lg border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-bg)] px-3 py-2 text-xs text-[var(--text-primary)]">
      <CheckCircle2
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]"
        aria-hidden="true"
      />
      <div>
        <span className="font-mono font-semibold text-[var(--accent-cyan)]">
          Proof for {activeSkill}:
        </span>{' '}
        <span className="text-[var(--text-secondary)]">{match.context}</span>
      </div>
    </div>
  );
}

