interface ChapterAuraProps {
  chapterCode: string;
}

const CHAPTER_AURA_STYLES: Record<string, { primary: string; secondary: string }> = {
  '00': { primary: 'bg-teal-400/20 dark:bg-teal-400/14', secondary: 'bg-amber-300/18 dark:bg-sky-500/12' },
  '01': { primary: 'bg-emerald-400/20 dark:bg-emerald-400/14', secondary: 'bg-teal-300/18 dark:bg-teal-500/12' },
  '02': { primary: 'bg-sky-400/22 dark:bg-cyan-400/16', secondary: 'bg-teal-300/18 dark:bg-indigo-500/14' },
  '03': { primary: 'bg-amber-400/22 dark:bg-amber-400/14', secondary: 'bg-rose-300/18 dark:bg-orange-500/12' },
  '04': { primary: 'bg-teal-400/22 dark:bg-teal-400/15', secondary: 'bg-emerald-300/18 dark:bg-cyan-500/12' },
  '05': { primary: 'bg-indigo-400/18 dark:bg-indigo-400/16', secondary: 'bg-teal-300/18 dark:bg-teal-500/12' },
  '06': { primary: 'bg-violet-400/18 dark:bg-violet-400/16', secondary: 'bg-sky-300/18 dark:bg-cyan-500/12' },
  '07': { primary: 'bg-teal-400/20 dark:bg-teal-400/16', secondary: 'bg-amber-300/18 dark:bg-emerald-500/12' },
  '08': { primary: 'bg-rose-400/18 dark:bg-rose-400/14', secondary: 'bg-teal-300/18 dark:bg-indigo-500/12' },
};

/**
 * Subtle organic corner ambient aura that smoothly shifts color with each anatomical chapter.
 */
export function ChapterAuraBackdrop({ chapterCode }: ChapterAuraProps) {
  const palette = CHAPTER_AURA_STYLES[chapterCode] ?? CHAPTER_AURA_STYLES['00'];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`ambient-aura absolute -top-28 -right-24 h-72 w-72 rounded-full blur-3xl transition-colors duration-700 ${palette.primary}`}
      />
      <div
        className={`ambient-aura absolute -bottom-28 -left-24 h-64 w-64 rounded-full blur-3xl transition-colors duration-700 ${palette.secondary}`}
        style={{ animationDelay: '-4.2s' }}
      />
    </div>
  );
}

interface PeristalticProgressRailProps {
  percent: number;
}

/**
 * Living progress rail with a smooth traveling shimmer wave and glowing front tip.
 */
export function PeristalticProgressRail({ percent }: PeristalticProgressRailProps) {
  const clamped = Math.max(4, Math.min(100, percent));
  return (
    <div className="relative h-1.5 w-full overflow-hidden bg-stone-100 dark:bg-slate-800/90">
      <div
        className="relative h-full bg-gradient-to-r from-teal-700 via-teal-500 to-emerald-400 transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ width: `${clamped}%` }}
      >
        <div className="rail-sheen absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        <span
          aria-hidden="true"
          className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white shadow-[0_0_8px_2px_rgba(20,184,166,0.9)]"
        />
      </div>
    </div>
  );
}

interface EquilibriumSeesawProps {
  focus: 'left' | 'right';
  leftLabel: string;
  rightLabel: string;
  rightTone: 'teal' | 'rose' | 'amber' | 'indigo';
}

/**
 * Animated SVG physiological balance beam that tilts smoothly toward the active side.
 */
export function EquilibriumSeesaw({
  focus,
  leftLabel,
  rightLabel,
  rightTone,
}: EquilibriumSeesawProps) {
  const tiltDeg = focus === 'left' ? -6.5 : 6.5;
  const rightColor = rightTone === 'rose' ? '#e11d48' : rightTone === 'amber' ? '#d97706' : '#4f46e5';

  const rightTextClass =
    rightTone === 'rose'
      ? 'fill-rose-700 dark:fill-rose-400'
      : rightTone === 'amber'
        ? 'fill-amber-700 dark:fill-amber-400'
        : 'fill-indigo-700 dark:fill-indigo-400';

  return (
    <div className="flex flex-col items-center justify-center py-1" aria-hidden="true">
      <svg
        viewBox="0 0 360 70"
        className="h-14 sm:h-16 w-full max-w-[360px] overflow-visible"
      >
        {/* Center fulcrum */}
        <polygon points="180,32 170,50 190,50" className="fill-stone-300 dark:fill-slate-700" />
        <circle cx="180" cy="32" r="4.5" fill={focus === 'left' ? '#0f766e' : rightColor} className="transition-colors duration-300" />

        {/* Tilting physiological beam */}
        <g
          style={{
            transformOrigin: '180px 32px',
            transform: `rotate(${tiltDeg}deg)`,
            transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <line
            x1="46"
            y1="32"
            x2="314"
            y2="32"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="stroke-slate-400 dark:stroke-slate-500"
          />

          {/* Left weighted orb */}
          <g
            style={{
              transformOrigin: '46px 24px',
              transform: focus === 'left' ? 'scale(1.18)' : 'scale(0.86)',
              transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <circle
              cx="46"
              cy="20"
              r="11"
              fill="#0f766e"
              opacity={focus === 'left' ? 1 : 0.42}
            />
            <text x="46" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              +
            </text>
          </g>

          {/* Right weighted orb */}
          <g
            style={{
              transformOrigin: '314px 24px',
              transform: focus === 'right' ? 'scale(1.18)' : 'scale(0.86)',
              transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <circle
              cx="314"
              cy="20"
              r="11"
              fill={rightColor}
              opacity={focus === 'right' ? 1 : 0.42}
            />
            <text x="314" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              {rightTone === 'rose' ? '−' : '⇄'}
            </text>
          </g>
        </g>

        {/* Subtle baseline captions with generous clearance below tilted beam */}
        <text
          x="14"
          y="66"
          fontSize="10"
          fontWeight="600"
          className={focus === 'left' ? 'fill-teal-700 dark:fill-teal-400' : 'fill-slate-400 dark:fill-slate-500'}
        >
          {leftLabel.slice(0, 18)}
        </text>
        <text
          x="346"
          y="66"
          textAnchor="end"
          fontSize="10"
          fontWeight="600"
          className={focus === 'right' ? rightTextClass : 'fill-slate-400 dark:fill-slate-500'}
        >
          {rightLabel.slice(0, 18)}
        </text>
      </svg>
    </div>
  );
}

/**
 * Animated SVG Checkmark draw + crisp radial spark ring for correct Quick-Check answers.
 */
export function SuccessBurstIcon() {
  return (
    <span className="relative inline-flex h-5 w-5 items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
      <span className="spark-burst absolute inset-0 rounded-full border-2 border-emerald-500/80" />
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-600 dark:text-emerald-400">
        <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.16" />
        <path
          d="M7.5 12.5l3 3 6-6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="check-draw"
        />
      </svg>
    </span>
  );
}
