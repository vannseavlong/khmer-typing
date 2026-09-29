'use client';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  /** Optional content rendered on the right side (toggles, actions). */
  right?: React.ReactNode;
  /** Optional back button label + handler. Omit to hide. */
  onBack?: () => void;
}

export function AppHeader({ right, onBack }: Props) {
  return (
    <header className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center gap-4 min-w-0">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Back"
            className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
          <Image
            src="/logo-128.png"
            alt="Vann Seavlong logo"
            width={28}
            height={28}
            className="rounded-md shrink-0"
            priority
          />
          <span className="text-sm font-semibold text-slate-200 truncate group-hover:text-white transition-colors">
            Khmer Typing Practice
          </span>
        </Link>
      </div>

      {right && <div className="flex items-center gap-3 shrink-0">{right}</div>}
    </header>
  );
}
