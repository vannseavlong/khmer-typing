'use client';
import { motion } from 'framer-motion';
import type { FingerName } from '@/types';

interface Props {
  activeFinger?: FingerName | null;
}

// SVG hand positions for each finger (left hand mirrored for right)
const LEFT_FINGERS: Record<string, { x: number; y: number; label: string }> = {
  'left-pinky':  { x: 38,  y: 30, label: 'Pinky' },
  'left-ring':   { x: 58,  y: 20, label: 'Ring' },
  'left-middle': { x: 78,  y: 15, label: 'Middle' },
  'left-index':  { x: 98,  y: 22, label: 'Index' },
  'left-thumb':  { x: 108, y: 65, label: 'Thumb' },
};

const RIGHT_FINGERS: Record<string, { x: number; y: number; label: string }> = {
  'right-index':  { x: 22,  y: 22, label: 'Index' },
  'right-middle': { x: 42,  y: 15, label: 'Middle' },
  'right-ring':   { x: 62,  y: 20, label: 'Ring' },
  'right-pinky':  { x: 82,  y: 30, label: 'Pinky' },
  'right-thumb':  { x: 12,  y: 65, label: 'Thumb' },
};

const FINGER_ACTIVE_COLOR: Record<string, string> = {
  'left-pinky':   '#f43f5e',
  'left-ring':    '#f97316',
  'left-middle':  '#eab308',
  'left-index':   '#84cc16',
  'left-thumb':   '#14b8a6',
  'right-thumb':  '#14b8a6',
  'right-index':  '#0ea5e9',
  'right-middle': '#8b5cf6',
  'right-ring':   '#d946ef',
  'right-pinky':  '#ec4899',
};

function HandSVG({
  side,
  fingers,
  activeFinger,
}: {
  side: 'left' | 'right';
  fingers: Record<string, { x: number; y: number; label: string }>;
  activeFinger?: FingerName | null;
}) {
  const fingerKeys = Object.keys(fingers).filter((k) => k.startsWith(side));
  const handColor = '#1e293b';
  const defaultDot = '#334155';

  return (
    <svg width="130" height="110" viewBox="0 0 130 110">
      {/* Palm */}
      <ellipse cx="65" cy="80" rx="38" ry="28" fill={handColor} stroke="#334155" strokeWidth="1.5" />
      {/* Finger outlines */}
      {fingerKeys.map((fKey) => {
        const f = fingers[fKey];
        const isActive = activeFinger === fKey;
        const color = isActive ? FINGER_ACTIVE_COLOR[fKey] : defaultDot;
        return (
          <g key={fKey}>
            <ellipse cx={f.x} cy={f.y + 20} rx="9" ry="22" fill={handColor} stroke="#334155" strokeWidth="1.5" />
            <motion.circle
              cx={f.x}
              cy={f.y + 4}
              r={isActive ? 7 : 5}
              fill={color}
              animate={isActive ? { scale: [1, 1.3, 1], opacity: [1, 0.7, 1] } : { scale: 1, opacity: 0.6 }}
              transition={{ duration: 0.4, repeat: isActive ? Infinity : 0 }}
            />
          </g>
        );
      })}
      {/* Label */}
      <text x="65" y="108" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
        {side === 'left' ? 'LEFT' : 'RIGHT'}
      </text>
    </svg>
  );
}

export function FingerIndicator({ activeFinger }: Props) {
  return (
    <div className="flex items-center justify-center gap-8">
      <HandSVG side="left" fingers={LEFT_FINGERS} activeFinger={activeFinger} />
      <HandSVG side="right" fingers={RIGHT_FINGERS} activeFinger={activeFinger} />
    </div>
  );
}
