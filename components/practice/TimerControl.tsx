'use client';
import { useSettingsStore } from '@/store/settingsStore';

const COUNTDOWN_OPTIONS = [30, 60, 90, 120] as const;

export function TimerControl() {
  const { timerMode, setTimerMode, countdownSeconds, setCountdownSeconds } = useSettingsStore();

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Mode toggle */}
      <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-lg p-1">
        {(['countup', 'countdown'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setTimerMode(m)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              timerMode === m
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {m === 'countup' ? '⏱ Count Up' : '⏳ Countdown'}
          </button>
        ))}
      </div>

      {/* Countdown duration */}
      {timerMode === 'countdown' && (
        <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-lg p-1">
          {COUNTDOWN_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setCountdownSeconds(s)}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                countdownSeconds === s
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {s}s
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
