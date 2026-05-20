'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { KhmerKeystroke, FingerName } from '@/types';
import { KhmerCharTypeBadge } from './KhmerCharTypeBadge';

interface Props {
  keystrokes: KhmerKeystroke[];
  /** Number of keystrokes already completed (strictly before current unit). */
  completedCount: number;
  /** Number of keystrokes in the current unit (1 for regular chars, 2 for coeng clusters). */
  activeCount: number;
  defaultOpen?: boolean;
}

const FINGER_BORDER: Record<FingerName, string> = {
  'left-pinky':   'border-rose-500/50',
  'left-ring':    'border-orange-500/50',
  'left-middle':  'border-amber-500/50',
  'left-index':   'border-lime-500/50',
  'left-thumb':   'border-teal-500/50',
  'right-thumb':  'border-teal-500/50',
  'right-index':  'border-sky-500/50',
  'right-middle': 'border-violet-500/50',
  'right-ring':   'border-fuchsia-500/50',
  'right-pinky':  'border-pink-500/50',
};

const FINGER_GLOW: Record<FingerName, string> = {
  'left-pinky':   'shadow-rose-500/40',
  'left-ring':    'shadow-orange-500/40',
  'left-middle':  'shadow-amber-500/40',
  'left-index':   'shadow-lime-500/40',
  'left-thumb':   'shadow-teal-500/40',
  'right-thumb':  'shadow-teal-500/40',
  'right-index':  'shadow-sky-500/40',
  'right-middle': 'shadow-violet-500/40',
  'right-ring':   'shadow-fuchsia-500/40',
  'right-pinky':  'shadow-pink-500/40',
};

const FINGER_KEYCAP: Record<FingerName, string> = {
  'left-pinky':   'bg-rose-700/80   border-rose-500/60',
  'left-ring':    'bg-orange-700/80 border-orange-500/60',
  'left-middle':  'bg-amber-700/80  border-amber-500/60',
  'left-index':   'bg-lime-700/80   border-lime-500/60',
  'left-thumb':   'bg-teal-700/80   border-teal-500/60',
  'right-thumb':  'bg-teal-700/80   border-teal-500/60',
  'right-index':  'bg-sky-700/80    border-sky-500/60',
  'right-middle': 'bg-violet-700/80 border-violet-500/60',
  'right-ring':   'bg-fuchsia-700/80 border-fuchsia-500/60',
  'right-pinky':  'bg-pink-700/80   border-pink-500/60',
};

function KeystrokeCard({
  keystroke,
  state,
  cardRef,
}: {
  keystroke: KhmerKeystroke;
  state: 'done' | 'active' | 'pending';
  cardRef?: (el: HTMLDivElement | null) => void;
}) {
  const isDone    = state === 'done';
  const isActive  = state === 'active';
  const isPending = state === 'pending';

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 10, scale: 0.88 }}
      animate={{
        opacity: isDone ? 0.3 : isPending ? 0.55 : 1,
        y: 0,
        scale: isActive ? 1.08 : 1,
      }}
      transition={{ duration: 0.18 }}
      className={`
        relative flex-shrink-0 flex flex-col items-center gap-1.5 px-3 py-3
        rounded-xl border-2 min-w-[76px] cursor-default select-none
        ${FINGER_BORDER[keystroke.fingerZone]}
        ${isActive ? `shadow-xl ${FINGER_GLOW[keystroke.fingerZone]} bg-slate-800/80` : 'bg-slate-900/50'}
      `}
    >
      {/* Done checkmark */}
      {isDone && (
        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[9px] text-white font-bold leading-none">
          ✓
        </span>
      )}

      {/* Pulse ring on active */}
      {isActive && (
        <motion.div
          className={`absolute inset-0 rounded-[10px] border-2 ${FINGER_BORDER[keystroke.fingerZone]}`}
          animate={{ opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Khmer character — show placeholder for space */}
      <span
        className={`text-2xl font-bold leading-none ${isDone ? 'text-slate-500' : 'text-slate-100'}`}
        style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
      >
        {keystroke.char === ' ' ? '␣' : keystroke.char}
      </span>

      {/* Type badge */}
      <KhmerCharTypeBadge type={keystroke.type} />

      {/* Keycap */}
      <span
        className={`
          px-2 py-0.5 rounded border text-[11px] font-mono font-semibold text-white
          shadow-sm shadow-black/40 ${FINGER_KEYCAP[keystroke.fingerZone]}
        `}
      >
        {keystroke.keyLabel}
      </span>
    </motion.div>
  );
}

export function KeystrokeBreakdownPanel({
  keystrokes,
  completedCount,
  activeCount,
  defaultOpen = true,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeCardRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll active card into view
  useEffect(() => {
    if (!open || !activeCardRef.current || !scrollRef.current) return;
    const card = activeCardRef.current;
    const container = scrollRef.current;
    const cardLeft = card.offsetLeft;
    const cardRight = cardLeft + card.offsetWidth;
    const visibleLeft = container.scrollLeft;
    const visibleRight = visibleLeft + container.clientWidth;
    if (cardLeft < visibleLeft + 40) {
      container.scrollTo({ left: cardLeft - 40, behavior: 'smooth' });
    } else if (cardRight > visibleRight - 40) {
      container.scrollTo({ left: cardRight - container.clientWidth + 40, behavior: 'smooth' });
    }
  }, [completedCount, open]);

  // Reset panel open state when the word changes (keystrokes array identity changes)
  useEffect(() => {
    setOpen(defaultOpen);
  }, [keystrokes, defaultOpen]);

  const activeEnd = completedCount + activeCount;

  return (
    <div className="w-full max-w-2xl">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 transition-colors mb-2 px-1"
        style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
      >
        <span
          className={`inline-block transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
          style={{ fontSize: 10 }}
        >
          ▶
        </span>
        <span>មើលរបៀបវាយ</span>
        <span className="text-slate-600 ml-0.5">/ Show How to Type</span>
        {open && (
          <span className="ml-auto text-slate-600 text-[10px]">
            {completedCount}/{keystrokes.length} keystrokes
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div ref={scrollRef} className="overflow-x-auto pb-2 scroll-smooth">
              <div className="inline-flex gap-2.5 px-1 py-2">
                {keystrokes.map((ks, i) => {
                  const state =
                    i < completedCount ? 'done'
                    : i < activeEnd    ? 'active'
                    : 'pending';
                  return (
                    <KeystrokeCard
                      key={i}
                      keystroke={ks}
                      state={state}
                      cardRef={state === 'active' ? (el) => { activeCardRef.current = el; } : undefined}
                    />
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
