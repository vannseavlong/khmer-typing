'use client';
import { motion } from 'framer-motion';
import { useSettingsStore } from '@/store/settingsStore';
import { windowsKeyMap } from '@/lib/keyboards/windows';
import { macKeyMap } from '@/lib/keyboards/mac';
import type { KeyData, FingerName } from '@/types';

interface Props {
  pressedKeys: Set<string>;
  /** The Khmer char(s) the user should press next, for hint highlighting */
  targetChar?: string;
}

const FINGER_COLORS: Record<FingerName, string> = {
  'left-pinky':   'from-rose-600   to-rose-500',
  'left-ring':    'from-orange-600  to-orange-500',
  'left-middle':  'from-amber-600   to-amber-500',
  'left-index':   'from-lime-600    to-lime-500',
  'left-thumb':   'from-teal-600    to-teal-500',
  'right-thumb':  'from-teal-600    to-teal-500',
  'right-index':  'from-sky-600     to-sky-500',
  'right-middle': 'from-violet-600  to-violet-500',
  'right-ring':   'from-fuchsia-600 to-fuchsia-500',
  'right-pinky':  'from-pink-600    to-pink-500',
};

const FINGER_BORDER: Record<FingerName, string> = {
  'left-pinky':   'border-rose-500/60',
  'left-ring':    'border-orange-500/60',
  'left-middle':  'border-amber-500/60',
  'left-index':   'border-lime-500/60',
  'left-thumb':   'border-teal-500/60',
  'right-thumb':  'border-teal-500/60',
  'right-index':  'border-sky-500/60',
  'right-middle': 'border-violet-500/60',
  'right-ring':   'border-fuchsia-500/60',
  'right-pinky':  'border-pink-500/60',
};

function groupByRow(keys: KeyData[]): KeyData[][] {
  const rows: KeyData[][] = [[], [], [], [], []];
  for (const k of keys) {
    rows[k.row]?.push(k);
  }
  return rows.map((r) => r.sort((a, b) => a.col - b.col));
}

export function KeyboardVisualizer({ pressedKeys, targetChar }: Props) {
  const { os } = useSettingsStore();
  const keyMap = os === 'mac' ? macKeyMap : windowsKeyMap;
  const rows = groupByRow(keyMap);

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="inline-flex flex-col gap-1.5 min-w-[680px] mx-auto">
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-1.5 justify-center">
            {row.map((key) => (
              <KeyCap
                key={key.code}
                keyData={key}
                isPressed={pressedKeys.has(key.code)}
                isTarget={!!(targetChar && (key.khmer === targetChar || key.khmerShift === targetChar))}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function KeyCap({
  keyData,
  isPressed,
  isTarget,
}: {
  keyData: KeyData;
  isPressed: boolean;
  isTarget: boolean;
}) {
  const w = keyData.code === 'Space' ? 'w-48' : keyData.width === 1.5 ? 'w-14' : 'w-11';
  const fingerGradient = FINGER_COLORS[keyData.finger];
  const fingerBorder = FINGER_BORDER[keyData.finger];

  return (
    <motion.div
      animate={
        isPressed
          ? { scale: 0.92, y: 2 }
          : { scale: 1, y: 0 }
      }
      transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      className={`
        relative h-11 ${w} rounded-lg border-2 flex flex-col items-center justify-center
        cursor-default select-none overflow-hidden transition-all
        ${isPressed
          ? `bg-gradient-to-br ${fingerGradient} border-transparent shadow-inner`
          : isTarget
          ? `bg-slate-700 ${fingerBorder} ring-2 ring-white/40`
          : `bg-slate-800 ${fingerBorder}`
        }
      `}
    >
      {/* Latin label */}
      <span className="absolute top-0.5 left-1.5 text-[9px] text-slate-500 font-mono leading-none">
        {keyData.latin}
      </span>
      {/* Khmer character */}
      <span
        className={`text-base leading-none font-medium ${isPressed ? 'text-white' : 'text-slate-200'}`}
        style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
      >
        {keyData.khmer || keyData.latin}
      </span>
      {/* Shift Khmer */}
      {keyData.khmerShift && (
        <span
          className="absolute bottom-0.5 right-1 text-[8px] text-slate-500"
          style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
        >
          {keyData.khmerShift}
        </span>
      )}
    </motion.div>
  );
}

/** Color legend for finger assignment */
export function FingerLegend() {
  const fingers: { name: FingerName; label: string }[] = [
    { name: 'left-pinky',   label: 'L. Pinky' },
    { name: 'left-ring',    label: 'L. Ring' },
    { name: 'left-middle',  label: 'L. Middle' },
    { name: 'left-index',   label: 'L. Index' },
    { name: 'left-thumb',   label: 'L. Thumb' },
    { name: 'right-index',  label: 'R. Index' },
    { name: 'right-middle', label: 'R. Middle' },
    { name: 'right-ring',   label: 'R. Ring' },
    { name: 'right-pinky',  label: 'R. Pinky' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {fingers.map((f) => (
        <div key={f.name} className="flex items-center gap-1.5">
          <div className={`w-3 h-3 rounded-sm bg-gradient-to-br ${FINGER_COLORS[f.name]}`} />
          <span className="text-xs text-slate-400">{f.label}</span>
        </div>
      ))}
    </div>
  );
}
