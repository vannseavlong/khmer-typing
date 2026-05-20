import type { KhmerKeystrokeType } from '@/types';

interface Props {
  type: KhmerKeystrokeType;
}

const TYPE_CONFIG: Record<KhmerKeystrokeType, { label: string; className: string }> = {
  consonant:       { label: 'ព្យញ្ជនៈ',  className: 'bg-sky-500/20 text-sky-300 border-sky-500/30' },
  vowel:           { label: 'ស្រៈ',       className: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
  coeng_marker:    { label: 'coeng ្',    className: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  coeng_consonant: { label: 'coeng',      className: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  diacritic:       { label: 'វណ្ណយុត្តិ', className: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
  number:          { label: 'លេខ',        className: 'bg-slate-500/20 text-slate-300 border-slate-500/30' },
};

export function KhmerCharTypeBadge({ type }: Props) {
  const { label, className } = TYPE_CONFIG[type];
  return (
    <span
      className={`inline-block px-1.5 py-0.5 rounded border text-[9px] leading-none font-medium ${className}`}
      style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
    >
      {label}
    </span>
  );
}
