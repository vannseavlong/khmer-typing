'use client';
import { motion } from 'framer-motion';
import { useSettingsStore } from '@/store/settingsStore';

export function OSToggle() {
  const { os, setOS } = useSettingsStore();

  return (
    <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1 border border-slate-700">
      {(['windows', 'mac'] as const).map((o) => (
        <button
          key={o}
          onClick={() => setOS(o)}
          className={`relative px-4 py-1.5 rounded-md text-sm font-medium transition-colors z-10 ${
            os === o ? 'text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {os === o && (
            <motion.div
              layoutId="os-pill"
              className="absolute inset-0 bg-indigo-600 rounded-md -z-10"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
            />
          )}
          {o === 'windows' ? '⊞ Windows' : ' Mac'}
        </button>
      ))}
    </div>
  );
}
