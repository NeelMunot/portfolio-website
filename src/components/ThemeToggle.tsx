import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type StoredScheme = 'light' | 'dark' | null;

const STORAGE_KEY = 'color-scheme';

function readStoredScheme(): StoredScheme {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applyMetaColorScheme(value: StoredScheme): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = value ?? 'light dark';
  }
}

export function ThemeToggle() {
  const [stored, setStored] = useState<StoredScheme>(() => readStoredScheme());

  useEffect(() => {
    applyMetaColorScheme(stored);
  }, [stored]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        const next = readStoredScheme();
        setStored(next);
        applyMetaColorScheme(next);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleToggle = () => {
    const osScheme: 'light' | 'dark' = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
    const currentRendered = stored ?? osScheme;
    const target: 'light' | 'dark' = currentRendered === 'dark' ? 'light' : 'dark';

    if (target === osScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors in restricted environments
      }
      setStored(null);
      applyMetaColorScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors in restricted environments
      }
      setStored(target);
      applyMetaColorScheme(target);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
    >
      <span className="theme-opt-light items-center justify-center">
        <Sun className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="theme-opt-dark items-center justify-center">
        <Moon className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}

