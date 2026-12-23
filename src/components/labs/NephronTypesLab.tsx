import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

type FocusType = 'both' | 'cortical' | 'juxtamedullary';

export function NephronTypesLab() {
  const [focus, setFocus] = useState<FocusType>('both');
  const [concentrating, setConcentrating] = useState(true);
  const [playing, setPlaying] = useState(true);

  const innerMedullaOsm = concentrating ? 1200 : 600;
  const urineOsm = concentrating ? '1200 mOsm/L (Concentrated)' : '100 mOsm/L (Dilute)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* LEFT ANIMATED NEPHRON COMPARISON SVG */}
      <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-950/80 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Cortical (85%) vs. Juxtamedullary (15%) &amp; Vasa Recta Gradient
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{playing ? 'Pause Flow' : 'Play Flow'}</span>
          </button>
        </div>

        <svg
          viewBox="0 0 660 320"
          role="img"
          aria-label="Comparison of cortical nephron with short loop and juxtamedullary nephron with long loop and vasa recta across cortex and medulla"
          className="w-full h-auto rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800"
        >
          {/* Three Kidney Osmolarity Zones */}
          <rect x="0" y="0" width="660" height="122" className="fill-amber-50/75 dark:fill-amber-950/20" />
          <rect x="0" y="122" width="660" height="90" className="fill-rose-50/75 dark:fill-rose-950/25" />
          <rect
            x="0"
            y="212"
            width="660"
            height="108"
            className={concentrating ? 'fill-rose-100/90 dark:fill-rose-950/45' : 'fill-sky-50/70 dark:fill-sky-950/30'}
          />

          {/* Zone Borders & Osmolality Labels */}
          <line x1="0" y1="122" x2="660" y2="122" stroke="#94a3b8" strokeDasharray="6 4" strokeWidth="1.5" />
          <line x1="0" y1="212" x2="660" y2="212" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />

          <text x="14" y="20" fontSize="10.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            CORTEX · 300 mOsm/L
          </text>
          <text x="14" y="140" fontSize="10.5" fontWeight="700" className="fill-rose-800 dark:fill-rose-300">
            OUTER MEDULLA · 600 mOsm/L
          </text>
          <text x="14" y="232" fontSize="10.5" fontWeight="700" className="fill-rose-900 dark:fill-rose-200">
            INNER MEDULLA · {innerMedullaOsm} mOsm/L
          </text>

          {/* Central Collecting Duct -> Duct of Bellini */}
          <path d="M 330 28 L 330 302" stroke="#d97706" strokeWidth="14" strokeLinecap="round" opacity="0.82" />
          <text x="330" y="314" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-amber-900 dark:fill-amber-300">
            Duct of Bellini → Pelvis
          </text>

          {/* LEFT: CORTICAL NEPHRON (85%) */}
          <g opacity={focus === 'juxtamedullary' ? 0.28 : 1} style={{ transition: 'opacity 280ms ease' }}>
            <text x="180" y="38" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-teal-800 dark:fill-teal-300">
              Cortical Nephron (85%)
            </text>
            {/* Glomerulus in outer cortex */}
            <circle cx="135" cy="64" r="14" fill="#e11d48" opacity="0.88" />
            <circle cx="135" cy="64" r="18" fill="none" stroke="#ca8a04" strokeWidth="2.5" />
            {/* Short Loop dipping barely into outer medulla */}
            <path
              d="M 153 64 C 175 50, 195 85, 205 90 L 205 168 C 205 182, 226 182, 226 168 L 226 78 C 245 64, 285 64, 323 68"
              fill="none"
              stroke="#eab308"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            {/* Abundant Peritubular Capillary Web */}
            <path
              d="M 148 76 C 172 110, 232 105, 248 76 C 258 118, 225 148, 192 140"
              fill="none"
              stroke="#0284c7"
              strokeWidth="3"
              strokeDasharray="5 4"
              className={playing ? 'nerve-flow' : ''}
            />
            <text x="200" y="200" textAnchor="middle" fontSize="9.5" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">
              Short Loop · No Vasa Recta
            </text>
          </g>

          {/* RIGHT: JUXTAMEDULLARY NEPHRON (15%) */}
          <g opacity={focus === 'cortical' ? 0.28 : 1} style={{ transition: 'opacity 280ms ease' }}>
            <text x="495" y="38" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-indigo-800 dark:fill-indigo-300">
              Juxtamedullary Nephron (15%)
            </text>
            {/* Glomerulus near corticomedullary junction */}
            <circle cx="432" cy="102" r="14" fill="#e11d48" opacity="0.88" />
            <circle cx="432" cy="102" r="18" fill="none" stroke="#ca8a04" strokeWidth="2.5" />
            {/* Very Long Loop plunging deep into inner medulla */}
            <path
              d="M 450 102 C 470 86, 488 108, 492 126 L 492 276 C 492 294, 520 294, 520 276 L 520 120 C 520 75, 420 68, 337 82"
              fill="none"
              stroke="#eab308"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            {/* Thick Ascending Segment visual thickening */}
            <path d="M 520 200 L 520 116" fill="none" stroke="#b45309" strokeWidth="9" strokeLinecap="round" opacity="0.55" />

            {/* Hairpin Vasa Recta hugging long loop */}
            <path
              d="M 444 114 L 478 134 L 478 282 C 478 304, 534 304, 534 282 L 534 128"
              fill="none"
              stroke="#e11d48"
              strokeWidth="3.2"
              strokeDasharray="6 5"
              className={playing ? 'nerve-flow' : ''}
            />
            <text x="588" y="255" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-rose-700 dark:fill-rose-300">
              Vasa Recta
            </text>
            <text x="588" y="269" textAnchor="middle" fontSize="9" className="fill-slate-600 dark:fill-slate-300">
              (≤5% RBF)
            </text>
          </g>
        </svg>
      </div>

      {/* RIGHT CONTROL DECK */}
      <div className="lg:col-span-5 space-y-4 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Highlight Nephron Population</p>
          <div className="grid grid-cols-3 gap-1.5">
            {([
              ['both', 'Compare Both'],
              ['cortical', 'Cortical 85%'],
              ['juxtamedullary', 'Juxta 15%'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFocus(key)}
                className={`min-h-[38px] rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  focus === key
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/60 px-3.5 py-2.5">
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Urine Concentration State</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Test medullary hyperosmolarity &amp; ADH effect</p>
          </div>
          <button
            type="button"
            onClick={() => setConcentrating((c) => !c)}
            className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              concentrating ? 'bg-indigo-700 text-white' : 'bg-sky-600 text-white'
            }`}
          >
            {concentrating ? 'Concentrated' : 'Dilute'}
          </button>
        </div>

        <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/60 dark:bg-slate-800/50 p-3.5 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Final Urine Output</span>
            <span className="font-mono font-bold text-slate-900 dark:text-white">{urineOsm}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Cortical Blood Flow Share</span>
            <span className="font-mono font-bold text-teal-700 dark:text-teal-400">≥ 95%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Medullary Blood Flow Share</span>
            <span className="font-mono font-bold text-rose-700 dark:text-rose-400">≤ 5% (Vasa Recta)</span>
          </div>
        </div>

        <p className="rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/60 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
          <strong>Slide 18 Errata Reminder:</strong> Notice that BOTH cortical and juxtamedullary nephrons have a thick ascending limb — cortical nephrons simply have a short loop with a short/absent <em>thin</em> ascending segment.
        </p>
      </div>
    </div>
  );
}
