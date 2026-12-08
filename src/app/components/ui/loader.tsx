import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface LoaderProps {
  variant?: 'default' | 'inline';
  className?: string;
}

export function Loader({ variant = 'default', className = '' }: LoaderProps) {
  const [phase, setPhase] = useState<'entering' | 'opening' | 'done'>('entering');

  useEffect(() => {
    if (variant !== 'default') return;

    try {
      if (sessionStorage.getItem('aj_portfolio_loader_seen')) {
        setPhase('done');
        return;
      }
      sessionStorage.setItem('aj_portfolio_loader_seen', '1');
    } catch {}

    const openTimer = setTimeout(() => {
      setPhase('opening');
    }, 450);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 820);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [variant]);

  if (variant === 'inline') {
    return (
      <Loader2
        className={`animate-spin text-current ${className}`}
        size={16}
      />
    );
  }

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden ${
        isOpening ? 'pointer-events-none' : ''
      }`}
    >
      {/* Top & bottom curtains */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-white dark:bg-[#0c0c0e] transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpening ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-white dark:bg-[#0c0c0e] transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpening ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Centered Stage */}
      <div
        className={`relative z-10 flex flex-col items-center transition-all duration-400 ${
          isOpening ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100" fill="none">
            <circle
              cx="50"
              cy="50"
              r="45"
              className="stroke-zinc-200 dark:stroke-zinc-800"
              strokeWidth="2"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              className="stroke-emerald-500 animate-spin"
              strokeWidth="2.5"
              strokeDasharray="175 283"
              strokeLinecap="round"
              style={{ transformOrigin: 'center', animationDuration: '1.1s' }}
            />
          </svg>

          <div className="w-[74px] h-[74px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-sm">
            <img
              src="/images/hero_main.jpg"
              alt="Azizbek Jo'rayev"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center gap-2">
          <span className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-zinc-900 dark:text-zinc-100">
            Azizbek Jo&apos;rayev
          </span>
          <div className="w-32 h-[2px] rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div className="h-full w-full bg-emerald-500 origin-left animate-[loader-fill_0.55s_ease-out_forwards]" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loader-fill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
