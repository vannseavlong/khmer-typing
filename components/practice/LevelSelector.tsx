'use client';
import { useSettingsStore } from '@/store/settingsStore';

const LEVELS = [
  { level: 1, label: 'Level 1', desc: 'Consonants & Vowels' },
  { level: 2, label: 'Level 2', desc: 'Basic Words' },
  { level: 3, label: 'Level 3', desc: 'Sentences & Paragraphs' },
  { level: 4, label: 'Level 4', desc: 'Coeng Clusters' },
  { level: 5, label: 'Level 5', desc: 'Speed Mix' },
] as const;

interface Props {
  bests?: Partial<Record<number, { wpm: number; accuracy: number }>>;
}

export function LevelSelector({ bests }: Props) {
  const { level, setLevel } = useSettingsStore();

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {LEVELS.map((l) => {
        const best = bests?.[l.level];
        const isActive = level === l.level;
        return (
          <button
            key={l.level}
            onClick={() => setLevel(l.level)}
            className={`
              relative flex flex-col items-center px-5 py-3 rounded-xl border transition-colors
              ${isActive
                ? 'border-blue-500 bg-blue-500/10 text-white'
                : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-slate-200'
              }
            `}
          >
            <span className="font-semibold text-sm">{l.label}</span>
            <span className="text-xs opacity-70 mt-0.5">{l.desc}</span>
            {best && (
              <span className="text-xs text-blue-400 mt-1 font-mono">
                {best.wpm} WPM · {best.accuracy}%
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
