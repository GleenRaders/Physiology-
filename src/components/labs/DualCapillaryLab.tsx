import { useState } from 'react';
import { Pause, Play, RotateCcw, ShieldCheck, ShieldOff } from 'lucide-react';
import { evaluateDualCapillaryState } from '../../utils/studyLogic';

const TONE_LABELS: Record<number, string> = {
  [-2]: 'Strongly Dilated',
  [-1]: 'Mildly Dilated',
  [0]: 'Normal Baseline',
  [1]: 'Mildly Constricted',
  [2]: 'Strongly Constricted',
};

export function DualCapillaryLab() {
  const [mapMmHg, setMapMmHg] = useState(100);
  const [afferentTone, setAfferentTone] = useState(0);
  const [efferentTone, setEfferentTone] = useState(0);
  const [autoregulationOn, setAutoregulationOn] = useState(true);
  const [playing, setPlaying] = useState(true);

  const state = evaluateDualCapillaryState({
    mapMmHg,
    afferentTone,
    efferentTone,
    autoregulationOn,
  });

  // Visual vessel wall radii respond directly to afferent/efferent resistance
  const afferentStroke = Math.max(8, 16 - afferentTone * 3.2);
  const efferentStroke = Math.max(6, 12 - efferentTone * 2.6);
  const filtrationOpacity = Math.max(0.2, Math.min(1, state.netFiltrationPressureMmHg / 14));
  const reabsorbOpacity = state.reabsorptionDrive === 'Enhanced' ? 1 : state.reabsorptionDrive === 'Optimal' ? 0.8 : 0.4;
  const flowDuration = playing ? `${Math.max(0.55, 2.2 - state.rbfMlMin / 950).toFixed(2)}s` : '0s';

  const statusToneStyles =
    state.statusTone === 'nominal'
      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200'
      : state.statusTone === 'warning'
        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
        : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200';

  const resetAll = () => {
    setMapMmHg(100);
    setAfferentTone(0);
    setEfferentTone(0);
    setAutoregulationOn(true);
    setPlaying(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* LEFT STAGE: LIVE ANIMATED DUAL-CAPILLARY SVG */}
      <div className="lg:col-span-7 space-y-3">
        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-950/80 p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Serial Capillary Circuit · Glomerular (60 mmHg) → Efferent → Peritubular (13 mmHg)
            </div>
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
                onClick={resetAll}
                aria-label="Reset Dual Capillary Simulator"
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <svg
            viewBox="0 0 680 310"
            role="img"
            aria-label="Interactive dual capillary hydrostatic pressure simulation showing glomerular filtration and peritubular reabsorption"
            className="w-full h-auto rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800"
          >
            {/* Background region labels */}
            <rect x="135" y="20" width="185" height="225" rx="16" className="fill-rose-50/70 dark:fill-rose-950/20 stroke-rose-200 dark:stroke-rose-900/50" strokeDasharray="5 4" />
            <text x="227" y="42" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-rose-700 dark:fill-rose-300">
              1. GLOMERULAR BED
            </text>

            <rect x="405" y="20" width="235" height="225" rx="16" className="fill-teal-50/70 dark:fill-teal-950/20 stroke-teal-200 dark:stroke-teal-900/50" strokeDasharray="5 4" />
            <text x="522" y="42" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-teal-700 dark:fill-teal-300">
              2. PERITUBULAR BED
            </text>

            {/* Bowman's Capsule + Renal Tubule (Golden lumen) */}
            <path
              d="M 162 155 C 162 215, 290 215, 290 155 L 290 212 C 290 232, 315 232, 340 232 L 615 232"
              fill="none"
              stroke="#eab308"
              strokeWidth="20"
              strokeLinecap="round"
              opacity="0.26"
            />
            <path
              d="M 162 155 C 162 215, 290 215, 290 155 L 290 212 C 290 232, 315 232, 340 232 L 615 232"
              fill="none"
              stroke="#ca8a04"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <text x="227" y="220" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-amber-800 dark:fill-amber-300">
              Bowman’s Capsule
            </text>
            <text x="522" y="236" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-amber-900 dark:fill-amber-200">
              Renal Tubular Filtrate Lumen
            </text>

            {/* Afferent Arteriole */}
            <path
              d="M 24 115 L 165 115"
              fill="none"
              stroke="#dc2626"
              strokeWidth={afferentStroke}
              strokeLinecap="round"
              style={{ transition: 'stroke-width 250ms ease' }}
            />
            <text x="82" y="92" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              Afferent Arteriole
            </text>
            <text x="82" y="144" textAnchor="middle" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
              MAP: {mapMmHg} mmHg
            </text>

            {/* Glomerular Capillary Loops */}
            <path
              d="M 165 115 C 185 68, 220 68, 228 115 C 236 162, 268 162, 286 115 M 176 115 C 198 158, 232 158, 244 115 C 254 74, 276 74, 286 115"
              fill="none"
              stroke="#e11d48"
              strokeWidth="6.5"
              strokeLinecap="round"
            />

            {/* Efferent Arteriole (Pressure-reducing valve!) */}
            <path
              d="M 286 115 L 430 115"
              fill="none"
              stroke="#b91c1c"
              strokeWidth={efferentStroke}
              strokeLinecap="round"
              style={{ transition: 'stroke-width 250ms ease' }}
            />
            <text x="358" y="92" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              Efferent Arteriole
            </text>
            <text x="358" y="142" textAnchor="middle" fontSize="9.5" className="fill-slate-500 dark:fill-slate-400">
              Resistance Valve
            </text>

            {/* Peritubular Capillary Mesh */}
            <path
              d="M 430 115 C 455 78, 520 78, 550 115 C 575 148, 600 148, 620 115 L 660 115 M 430 115 C 460 155, 535 155, 565 115 C 585 84, 608 84, 620 115"
              fill="none"
              stroke="#0284c7"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <text x="646" y="94" textAnchor="end" fontSize="10" fontWeight="600" className="fill-sky-700 dark:fill-sky-300">
              To Renal Vein
            </text>

            {/* Animated Blood Flow Pulse Line */}
            <path
              d="M 28 115 L 165 115 C 185 68, 220 68, 228 115 C 236 162, 268 162, 286 115 L 430 115 C 455 78, 520 78, 550 115 C 575 148, 600 148, 620 115 L 658 115"
              fill="none"
              stroke="#fef2f2"
              strokeWidth="2.5"
              strokeLinecap="round"
              className={playing ? 'nerve-flow' : ''}
              style={{ animationDuration: flowDuration }}
            />

            {/* Filtration Arrows (Glomerulus -> Bowman's Capsule) */}
            <g opacity={filtrationOpacity} style={{ transition: 'opacity 250ms ease' }}>
              {[180, 274].map((x) => (
                <g key={x}>
                  <line x1={x} y1="150" x2={x} y2="188" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="4 3" className={playing ? 'nerve-flow' : ''} />
                  <polygon points={`${x},195 ${x - 5},185 ${x + 5},185`} fill="#e11d48" />
                </g>
              ))}
              <text x="227" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-rose-700 dark:fill-rose-300">
                FILTRATION ↓
              </text>
            </g>

            {/* Reabsorption Arrows (Tubular Filtrate -> Peritubular Capillary!) */}
            <g opacity={reabsorbOpacity} style={{ transition: 'opacity 250ms ease' }}>
              {[436, 608].map((x) => (
                <g key={x}>
                  <line x1={x} y1="216" x2={x} y2="162" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="4 3" className={playing ? 'nerve-flow' : ''} />
                  <polygon points={`${x},154 ${x - 5},164 ${x + 5},164`} fill="#0d9488" />
                </g>
              ))}
              <text x="522" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-teal-800 dark:fill-teal-300">
                REABSORPTION ↑ (Filtrate → Blood)
              </text>
            </g>

            {/* Pressure Gauges Bar */}
            <rect x="148" y="258" width="160" height="36" rx="10" className="fill-rose-600/12 dark:fill-rose-500/20 stroke-rose-400/70" />
            <text x="228" y="274" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-rose-800 dark:fill-rose-200">
              Glomerular Hydrostatic
            </text>
            <text x="228" y="288" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace" className="fill-rose-700 dark:fill-rose-300">
              {state.glomerularPressureMmHg} mmHg
            </text>

            <rect x="420" y="258" width="205" height="36" rx="10" className="fill-teal-600/12 dark:fill-teal-500/20 stroke-teal-400/70" />
            <text x="522" y="274" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-teal-800 dark:fill-teal-200">
              Peritubular Hydrostatic
            </text>
            <text x="522" y="288" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace" className="fill-teal-700 dark:fill-teal-300">
              {state.peritubularPressureMmHg} mmHg (not Mg!)
            </text>
          </svg>
        </div>

        {/* Live 4-Metric Physiological Readout Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Glomerular Pgc</p>
            <p data-testid="lab-pgc" className="font-mono tabular-nums text-lg font-bold text-rose-700 dark:text-rose-400">
              {state.glomerularPressureMmHg} mmHg
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Peritubular Ppc</p>
            <p data-testid="lab-ppc" className="font-mono tabular-nums text-lg font-bold text-teal-700 dark:text-teal-400">
              {state.peritubularPressureMmHg} mmHg
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Estimated GFR</p>
            <p data-testid="lab-gfr" className="font-mono tabular-nums text-lg font-bold text-slate-900 dark:text-white">
              {state.gfrMlMin} mL/min
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Total RBF (2 Kidneys)</p>
            <p className="font-mono tabular-nums text-lg font-bold text-sky-700 dark:text-sky-400">
              {state.rbfMlMin} mL/min
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT CONTROL DECK */}
      <div className="lg:col-span-5 space-y-3.5 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className={`rounded-xl border px-3.5 py-2.5 text-xs ${statusToneStyles}`}>
          <p className="font-bold">{state.statusLabel}</p>
          <p className="mt-1 leading-relaxed">{state.summary}</p>
        </div>

        {/* Autoregulation Toggle */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/60 px-3.5 py-2.5">
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">Intrinsic Renal Autoregulation</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Buffers MAP swings (80–160 mmHg) to protect GFR</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={autoregulationOn}
            onClick={() => setAutoregulationOn((v) => !v)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              autoregulationOn
                ? 'bg-teal-700 text-white'
                : 'bg-stone-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {autoregulationOn ? <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> : <ShieldOff className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{autoregulationOn ? 'Active' : 'Off'}</span>
          </button>
        </div>

        {/* MAP Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="map-slider" className="font-semibold text-slate-800 dark:text-slate-200">
              Mean Arterial Pressure (MAP)
            </label>
            <span className="font-mono tabular-nums font-bold text-teal-700 dark:text-teal-400">
              {mapMmHg} mmHg
            </span>
          </div>
          <input
            id="map-slider"
            type="range"
            min={60}
            max={170}
            step={5}
            value={mapMmHg}
            onChange={(e) => setMapMmHg(Number(e.target.value))}
            className="w-full accent-teal-700 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>60 (Shock)</span>
            <span>100 (Normal)</span>
            <span>170 (Severe HTN)</span>
          </div>
        </div>

        {/* Afferent Tone Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="afferent-slider" className="font-semibold text-slate-800 dark:text-slate-200">
              Afferent Arteriole Tone
            </label>
            <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {TONE_LABELS[afferentTone]}
            </span>
          </div>
          <input
            id="afferent-slider"
            type="range"
            min={-2}
            max={2}
            step={1}
            value={afferentTone}
            onChange={(e) => setAfferentTone(Number(e.target.value))}
            className="w-full accent-rose-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>Dilated (PGs)</span>
            <span>Baseline</span>
            <span>Constricted (SNS)</span>
          </div>
        </div>

        {/* Efferent Tone Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="efferent-slider" className="font-semibold text-slate-800 dark:text-slate-200">
              Efferent Arteriole Tone (Ang II Target)
            </label>
            <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {TONE_LABELS[efferentTone]}
            </span>
          </div>
          <input
            id="efferent-slider"
            type="range"
            min={-2}
            max={2}
            step={1}
            value={efferentTone}
            onChange={(e) => setEfferentTone(Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>Dilated (ACEi)</span>
            <span>Baseline</span>
            <span>Constricted (Ang II)</span>
          </div>
        </div>

        {/* Quick Clinical Presets */}
        <div className="pt-1 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={resetAll}
            className="min-h-[36px] rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-2 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
          >
            Normal (60/13)
          </button>
          <button
            type="button"
            onClick={() => {
              setMapMmHg(75);
              setAfferentTone(-1);
              setEfferentTone(2);
              setAutoregulationOn(false);
            }}
            className="min-h-[36px] rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-2 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
          >
            Ang II Rescue
          </button>
          <button
            type="button"
            onClick={() => {
              setMapMmHg(150);
              setAfferentTone(0);
              setEfferentTone(0);
              setAutoregulationOn(true);
            }}
            className="min-h-[36px] rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-2 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
          >
            HTN Buffer
          </button>
        </div>
      </div>
    </div>
  );
}
