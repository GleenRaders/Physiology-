import { useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { evaluateJgaFeedback } from '../../utils/studyLogic';

export function JgaRaasLab() {
  const [maculaNaclPercent, setMaculaNaclPercent] = useState(65);
  const [arterialPressureMmHg, setArterialPressureMmHg] = useState(85);
  const [raasIntact, setRaasIntact] = useState(true);
  const [playing, setPlaying] = useState(true);

  const state = evaluateJgaFeedback({
    maculaNaclPercent,
    arterialPressureMmHg,
    raasIntact,
  });

  const isHighRenin = state.reninReleaseLevel === 'High';
  const efferentWidth = state.efferentState === 'Constricted' ? 8 : state.efferentState === 'Dilated' ? 16 : 12;
  const afferentWidth = state.afferentState === 'Dilated' ? 18 : state.afferentState === 'Constricted' ? 10 : 14;

  const toneBanner =
    state.gfrStatusTone === 'nominal'
      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
      : state.gfrStatusTone === 'warning'
        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
        : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* LEFT STAGE: ANIMATED JGA HISTOLOGICAL FEEDBACK SVG */}
      <div className="lg:col-span-7 space-y-3">
        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-950/80 p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Juxtaglomerular Apparatus · Macula Densa → Lacis → JG Cells → Ang II Loop
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
              >
                {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMaculaNaclPercent(100);
                  setArterialPressureMmHg(100);
                  setRaasIntact(true);
                }}
                aria-label="Reset JGA Simulator"
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Baseline</span>
              </button>
            </div>
          </div>

          <svg
            viewBox="0 0 660 320"
            role="img"
            aria-label="Interactive Juxtaglomerular Apparatus feedback diagram showing Macula Densa, Lacis cells, JG renin granules, and efferent arteriole constriction"
            className="w-full h-auto rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800"
          >
            {/* Glomerular Tuft & Bowman's Capsule (Top Center) */}
            <text x="330" y="23" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Glomerulus · GFR {state.estimatedGfrMlMin} mL/min
            </text>
            <circle cx="330" cy="84" r="50" className="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" strokeWidth="2.5" />
            <path
              d="M 298 90 C 298 56, 330 48, 330 84 C 330 110, 362 104, 362 74 C 362 52, 334 50, 314 74"
              fill="none"
              stroke="#e11d48"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Afferent Arteriole (Right Side) */}
            <path
              d="M 590 198 Q 455 190 366 112"
              fill="none"
              stroke="#dc2626"
              strokeWidth={afferentWidth}
              strokeLinecap="round"
              style={{ transition: 'stroke-width 300ms ease' }}
            />
            <path
              d="M 590 198 Q 455 190 366 112"
              fill="none"
              stroke="#fecdd3"
              strokeWidth="2.5"
              className={playing ? 'nerve-flow' : ''}
            />
            <text x="530" y="168" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-rose-700 dark:fill-rose-300">
              Afferent Arteriole
            </text>
            <text x="530" y="224" textAnchor="middle" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
              ({state.afferentState})
            </text>

            {/* JG (Granular) Cells along Afferent Arteriole media */}
            <g>
              {[
                { cx: 405, cy: 162 },
                { cx: 428, cy: 176 },
                { cx: 454, cy: 185 },
                { cx: 386, cy: 144 },
              ].map((cell, idx) => (
                <g key={idx} className={isHighRenin && playing ? 'bolus-pulse' : ''}>
                  <circle cx={cell.cx} cy={cell.cy} r="10" fill={isHighRenin ? '#7c3aed' : '#a78bfa'} opacity="0.92" />
                  <circle cx={cell.cx - 3} cy={cell.cy - 2} r="1.8" fill="#fef08a" />
                  <circle cx={cell.cx + 3} cy={cell.cy + 1} r="1.8" fill="#fef08a" />
                  <circle cx={cell.cx} cy={cell.cy + 4} r="1.6" fill="#fef08a" />
                </g>
              ))}
              <text x="505" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-violet-700 dark:fill-violet-300">
                1. JG (Granular) Cells
              </text>
              <text x="505" y="146" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" className="fill-violet-600 dark:fill-violet-400">
                Renin: {state.reninReleaseLevel}
              </text>
            </g>

            {/* Efferent Arteriole (Left Side — Constricts under Ang II!) */}
            <path
              d="M 294 112 Q 205 190 70 198"
              fill="none"
              stroke={state.efferentState === 'Constricted' ? '#9f1239' : '#e11d48'}
              strokeWidth={efferentWidth}
              strokeLinecap="round"
              style={{ transition: 'stroke-width 300ms ease, stroke 300ms ease' }}
            />
            <path
              d="M 294 112 Q 205 190 70 198"
              fill="none"
              stroke="#fecdd3"
              strokeWidth="2.2"
              className={playing ? 'nerve-flow' : ''}
            />
            <text x="130" y="168" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-rose-700 dark:fill-rose-300">
              Efferent Arteriole
            </text>
            <text x="130" y="224" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">
              ({state.efferentState})
            </text>

            {/* Angiotensin II Feedback Arc to Efferent Arteriole */}
            <path
              d="M 420 194 C 380 284, 175 284, 165 196"
              fill="none"
              stroke={state.angiotensinIILevel === 'High' ? '#d97706' : state.angiotensinIILevel === 'Blocked' ? '#94a3b8' : '#0d9488'}
              strokeWidth={state.angiotensinIILevel === 'High' ? '3.2' : '2'}
              strokeDasharray="6 5"
              className={playing && state.angiotensinIILevel !== 'Blocked' ? 'nerve-flow' : ''}
            />
            <rect x="145" y="276" width="370" height="28" rx="8" className="fill-amber-50 dark:fill-amber-950/60 stroke-amber-300 dark:stroke-amber-800" />
            <text x="330" y="294" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-amber-900 dark:fill-amber-200">
              {raasIntact
                ? `Renin → Ang I → Ang II (${state.angiotensinIILevel}) → Constricts Efferent`
                : 'RAAS BLOCKED (ACEi) · No Ang II Efferent Constriction'}
            </text>

            {/* Extraglomerular Mesangial (Lacis) Cells (Triangular Bridge) */}
            <polygon
              points="330,136 288,190 372,190"
              className="fill-sky-100 dark:fill-sky-900/50 stroke-sky-500"
              strokeWidth="2"
            />
            {/* Relay signal arrow routed cleanly along right edge of Lacis to JG cells */}
            <path
              d="M 342 192 L 352 162 L 392 160"
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              className={playing ? 'nerve-flow' : ''}
            />
            <text x="326" y="180" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-sky-900 dark:fill-sky-200">
              3. Lacis
            </text>

            {/* Macula Densa Plaque (Thick Ascending Limb cross-section at bottom center) */}
            <circle cx="330" cy="226" r="34" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600" strokeWidth="2.5" />
            <path
              d="M 300 212 A 34 34 0 0 1 360 212"
              fill="none"
              stroke={maculaNaclPercent < 85 ? '#059669' : '#10b981'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="330" cy="228" r="14" className="fill-white dark:fill-slate-900 stroke-emerald-300 dark:stroke-emerald-800" strokeWidth="1.5" />
            <text x="330" y="232" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace" className="fill-emerald-800 dark:fill-emerald-200">
              {maculaNaclPercent}%
            </text>
            <text x="450" y="246" textAnchor="start" fontSize="10.5" fontWeight="700" className="fill-emerald-800 dark:fill-emerald-300">
              2. Macula Densa (TAL)
            </text>
            <text x="450" y="260" textAnchor="start" fontSize="9.5" className="fill-slate-500 dark:fill-slate-400">
              NaCl Chemoreceptor
            </text>
          </svg>
        </div>

        {/* Live 4-Cell Readout Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Macula Densa</p>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">{state.maculaState}</p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Lacis Relay</p>
            <p className="text-xs font-bold text-sky-700 dark:text-sky-400 mt-0.5">{state.lacisSignal}</p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">JG Renin Release</p>
            <p data-testid="jga-renin" className="text-xs font-bold text-violet-700 dark:text-violet-400 mt-0.5">
              {state.reninReleaseLevel}
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Resulting GFR</p>
            <p data-testid="jga-gfr" className="font-mono tabular-nums text-sm font-bold text-slate-900 dark:text-white mt-0.5">
              {state.estimatedGfrMlMin} mL/min
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT CONTROL DECK */}
      <div className="lg:col-span-5 space-y-4 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className={`rounded-xl border px-3.5 py-2.5 text-xs ${toneBanner}`}>
          <p className="font-bold">JGA Response Summary</p>
          <p className="mt-1 leading-relaxed">{state.summary}</p>
        </div>

        {/* Macula Densa NaCl Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="nacl-slider" className="font-semibold text-slate-800 dark:text-slate-200">
              Intraluminal NaCl Load at Macula Densa
            </label>
            <span className="font-mono tabular-nums font-bold text-emerald-700 dark:text-emerald-400">
              {maculaNaclPercent}% of normal
            </span>
          </div>
          <input
            id="nacl-slider"
            type="range"
            min={40}
            max={150}
            step={5}
            value={maculaNaclPercent}
            onChange={(e) => setMaculaNaclPercent(Number(e.target.value))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>40% (Low NaCl → Renin ↑)</span>
            <span>100%</span>
            <span>150% (High NaCl)</span>
          </div>
        </div>

        {/* Arterial Pressure Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="jga-bp-slider" className="font-semibold text-slate-800 dark:text-slate-200">
              Renal Arterial Perfusion Pressure
            </label>
            <span className="font-mono tabular-nums font-bold text-rose-700 dark:text-rose-400">
              {arterialPressureMmHg} mmHg
            </span>
          </div>
          <input
            id="jga-bp-slider"
            type="range"
            min={65}
            max={140}
            step={5}
            value={arterialPressureMmHg}
            onChange={(e) => setArterialPressureMmHg(Number(e.target.value))}
            className="w-full accent-rose-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>65 (Hypotension)</span>
            <span>100 (Normal)</span>
            <span>140 (High)</span>
          </div>
        </div>

        {/* RAAS Intact vs ACE Inhibitor Toggle */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/60 px-3.5 py-2.5">
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Angiotensin II Pathway</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Toggle off to simulate ACE inhibitor blockade</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={raasIntact}
            onClick={() => setRaasIntact((v) => !v)}
            className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              raasIntact
                ? 'bg-teal-700 text-white'
                : 'bg-rose-700 text-white'
            }`}
          >
            {raasIntact ? 'RAAS Intact' : 'Blocked (ACEi)'}
          </button>
        </div>

        {/* Scenarios */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setMaculaNaclPercent(60);
              setArterialPressureMmHg(80);
              setRaasIntact(true);
            }}
            className="min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
          >
            Low NaCl + RAAS Rescue
          </button>
          <button
            type="button"
            onClick={() => {
              setMaculaNaclPercent(60);
              setArterialPressureMmHg(75);
              setRaasIntact(false);
            }}
            className="min-h-[38px] rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-500 cursor-pointer"
          >
            ACEi + Stenosis Drop
          </button>
        </div>
      </div>
    </div>
  );
}
