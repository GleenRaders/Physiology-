import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { evaluateNephronAging } from '../../utils/studyLogic';

export function NephronAgingLab() {
  const [ageYears, setAgeYears] = useState(40);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setAgeYears((age) => {
        if (age >= 90) {
          setPlaying(false);
          return 90;
        }
        return age + 2;
      });
    }, 260);
    return () => window.clearInterval(timer);
  }, [playing]);

  const state = evaluateNephronAging(ageYears, 1_000_000);
  const activeCount = state.percentRemaining; // out of 100 units (1 unit = 10,000 nephrons)
  // Surviving nephrons hypertrophy slightly as count drops to maintain homeostasis
  const adaptiveRadius = 6.2 + (state.percentLostSince40 / 40) * 1.9;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* LEFT STAGE: 100-UNIT NEPHRON RESERVE MATRIX + AGING CURVE SVG */}
      <div className="lg:col-span-7 space-y-3">
        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-950/80 p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Single Kidney Complement (Each dot = 10,000 nephrons · Non-regenerating)
            </span>
            <button
              type="button"
              onClick={() => {
                if (ageYears >= 90) setAgeYears(25);
                setPlaying((p) => !p);
              }}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
            >
              {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
              <span>{playing ? 'Pause Aging' : 'Animate 25→90 yrs'}</span>
            </button>
          </div>

          <svg
            viewBox="0 0 640 270"
            role="img"
            aria-label="Nephron aging curve and surviving functional nephron grid showing 10 percent decline per decade after age 40"
            className="w-full h-auto rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800"
          >
            {/* Left Half: 10x10 Nephron Population Grid */}
            <text x="160" y="24" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Functioning Nephrons ({activeCount}%)
            </text>
            {Array.from({ length: 100 }).map((_, idx) => {
              const col = idx % 10;
              const row = Math.floor(idx / 10);
              const cx = 42 + col * 26;
              const cy = 44 + row * 21;
              const alive = idx < activeCount;
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={alive ? adaptiveRadius : 4}
                  fill={alive ? '#0f766e' : '#cbd5e1'}
                  opacity={alive ? 0.92 : 0.35}
                  style={{ transition: 'r 220ms ease, fill 220ms ease, opacity 220ms ease' }}
                />
              );
            })}

            {/* Right Half: Age vs Functional Nephrons Plot */}
            <text x="480" y="24" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Decline Curve (10% / Decade &gt; 40 yrs)
            </text>
            {/* Axes */}
            <line x1="350" y1="226" x2="612" y2="226" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="350" y1="48" x2="350" y2="226" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Curve: flat 20..40 at 100%, linear drop 40..90 down to 50% */}
            <polyline
              points="350,64 425,64 575,160 612,184"
              fill="none"
              stroke="#0f766e"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Vertical marker at Age 40 */}
            <line x1="425" y1="54" x2="425" y2="226" stroke="#d97706" strokeDasharray="4 4" strokeWidth="1.2" />
            <text x="425" y="242" textAnchor="middle" fontSize="9.5" fontWeight="600" className="fill-amber-700 dark:fill-amber-400">
              Age 40
            </text>
            <text x="575" y="242" textAnchor="middle" fontSize="9.5" fontWeight="600" className="fill-slate-500 dark:fill-slate-400">
              Age 80 (60%)
            </text>
            <text x="342" y="68" textAnchor="end" fontSize="9" className="fill-slate-500 dark:fill-slate-400">
              100%
            </text>
            <text x="342" y="164" textAnchor="end" fontSize="9" className="fill-slate-500 dark:fill-slate-400">
              60%
            </text>

            {/* Current Age Point */}
            {(() => {
              const px = 350 + ((ageYears - 20) / 70) * 262;
              const py = 64 + ((100 - state.percentRemaining) / 50) * 120;
              return (
                <g>
                  <circle cx={px} cy={py} r="7.5" fill="#e11d48" stroke="#ffffff" strokeWidth="2.5" />
                  <text x={Math.min(585, Math.max(380, px))} y={py - 12} textAnchor="middle" fontSize="10" fontWeight="700" className="fill-rose-700 dark:fill-rose-300">
                    Age {ageYears} ({state.percentRemaining}%)
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* 3 Key Numeric Readouts */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Per Kidney Remaining</p>
            <p data-testid="aging-count" className="font-mono tabular-nums text-base sm:text-lg font-bold text-teal-700 dark:text-teal-400">
              {state.remainingNephronsPerKidney.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Lost Since Age 40</p>
            <p className="font-mono tabular-nums text-base sm:text-lg font-bold text-rose-700 dark:text-rose-400">
              −{state.percentLostSince40}%
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Excretory Status</p>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1">
              Compensated
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT CONTROL DECK */}
      <div className="lg:col-span-5 space-y-4 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/70 dark:bg-teal-950/35 px-3.5 py-3 text-xs text-teal-950 dark:text-teal-200">
          <p className="font-bold">{state.adaptiveState}</p>
          <p className="mt-1 leading-relaxed">{state.summary}</p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="age-slider" className="font-semibold text-slate-800 dark:text-slate-200">
              Patient Age
            </label>
            <span className="font-mono tabular-nums font-bold text-teal-700 dark:text-teal-400">
              {ageYears} years
            </span>
          </div>
          <input
            id="age-slider"
            type="range"
            min={20}
            max={90}
            step={1}
            value={ageYears}
            onChange={(e) => {
              setPlaying(false);
              setAgeYears(Number(e.target.value));
            }}
            className="w-full accent-teal-700 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>20 yrs</span>
            <span>40 yrs (Peak)</span>
            <span>80 yrs (−40%)</span>
            <span>90 yrs</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {[25, 40, 60, 80].map((presetAge) => (
            <button
              key={presetAge}
              type="button"
              onClick={() => {
                setPlaying(false);
                setAgeYears(presetAge);
              }}
              className={`min-h-[36px] rounded-lg border px-2 py-1 text-xs font-mono font-semibold transition-colors cursor-pointer ${
                ageYears === presetAge
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-600'
              }`}
            >
              {presetAge}y
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
