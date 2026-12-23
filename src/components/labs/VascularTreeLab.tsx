import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface VesselNode {
  id: string;
  name: string;
  side: 'arterial' | 'capillary' | 'venous';
  pressure: string;
  x: number;
  y: number;
  note: string;
}

const VESSEL_NODES: VesselNode[] = [
  { id: 'aorta', name: 'Abdominal Aorta', side: 'arterial', pressure: '100 mmHg', x: 140, y: 36, note: 'High-pressure systemic trunk branching directly into the renal arteries.' },
  { id: 'renal-a', name: 'Renal Artery', side: 'arterial', pressure: '98 mmHg', x: 140, y: 74, note: 'Enters the medial hilum delivering 1100–1200 mL/min (20–22% cardiac output).' },
  { id: 'seg-a', name: 'Segmental Artery', side: 'arterial', pressure: '95 mmHg', x: 140, y: 112, note: 'End-arteries supplying distinct vascular segments of the kidney.' },
  { id: 'interlobar-a', name: 'Interlobar Artery', side: 'arterial', pressure: '92 mmHg', x: 140, y: 150, note: 'Ascends radially between adjacent medullary renal pyramids.' },
  { id: 'arcuate-a', name: 'Arcuate Artery', side: 'arterial', pressure: '88 mmHg', x: 140, y: 188, note: 'Arches along the corticomedullary border at the base of the pyramids.' },
  { id: 'interlobular-a', name: 'Interlobular Artery', side: 'arterial', pressure: '82 mmHg', x: 140, y: 226, note: 'Radiates outward through the renal cortex giving off afferent arterioles.' },
  { id: 'afferent', name: 'Afferent Arteriole', side: 'arterial', pressure: '80 → 60 mmHg', x: 140, y: 264, note: 'Major resistance vessel; houses granular JG cells in its smooth muscle media.' },
  { id: 'glom', name: 'Glomerular Capillary', side: 'capillary', pressure: '60 mmHg', x: 255, y: 294, note: 'Capillary Bed #1 (high pressure): drives rapid ultrafiltration of plasma into Bowman’s capsule.' },
  { id: 'efferent', name: 'Efferent Arteriole', side: 'capillary', pressure: '60 → 13 mmHg', x: 380, y: 294, note: 'Narrow high-resistance exit vessel; primary target of Angiotensin II vasoconstriction.' },
  { id: 'peritubular', name: 'Peritubular Cap. & Vasa Recta', side: 'capillary', pressure: '13 mmHg', x: 510, y: 264, note: 'Capillary Bed #2 (low pressure): reabsorbs desirable substances from tubular filtrate & preserves medullary osmolarity.' },
  { id: 'venule', name: 'Peritubular Venule', side: 'venous', pressure: '10 mmHg', x: 510, y: 226, note: 'Collects reabsorbed fluid and blood from cortical peritubular capillaries.' },
  { id: 'interlobular-v', name: 'Interlobular Vein', side: 'venous', pressure: '8 mmHg', x: 510, y: 188, note: 'Runs parallel to the interlobular artery back toward the corticomedullary border.' },
  { id: 'arcuate-v', name: 'Arcuate Vein', side: 'venous', pressure: '7 mmHg', x: 510, y: 150, note: 'Arches along the corticomedullary junction draining into interlobar veins.' },
  { id: 'interlobar-v', name: 'Interlobar Vein', side: 'venous', pressure: '6 mmHg', x: 510, y: 112, note: 'Errata Note: Omitted in Item 3.1 Slide 19 text, but correctly shown on Slide 20 diagram!' },
  { id: 'seg-v', name: 'Segmental & Renal Vein', side: 'venous', pressure: '4 mmHg', x: 510, y: 74, note: 'Exits the medial renal hilum anterior to the renal artery.' },
  { id: 'ivc', name: 'Inferior Vena Cava', side: 'venous', pressure: '2–4 mmHg', x: 510, y: 36, note: 'Returns filtered, rebalanced venous blood to the right atrium.' },
];

export function VascularTreeLab() {
  const [activeIndex, setActiveIndex] = useState(7);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((idx) => (idx + 1) % VESSEL_NODES.length);
    }, 950);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const current = VESSEL_NODES[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* LEFT SVG TREE */}
      <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-950/80 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Renal Circulation Path · Click Any Vessel or Auto-Trace
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
            >
              {autoPlay ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
              <span>{autoPlay ? 'Pause Trace' : 'Auto-Trace'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setActiveIndex((i) => (i - 1 + VESSEL_NODES.length) % VESSEL_NODES.length);
              }}
              aria-label="Previous vessel"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setActiveIndex((i) => (i + 1) % VESSEL_NODES.length);
              }}
              aria-label="Next vessel"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 650 326"
          role="img"
          aria-label="Renal circulation arterial to venous vascular tree from Abdominal Aorta to Inferior Vena Cava"
          className="w-full h-auto rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800"
        >
          {/* Arterial & Venous Columns */}
          <rect x="34" y="14" width="212" height="270" rx="18" className="fill-rose-50/75 dark:fill-rose-950/20 stroke-rose-200 dark:stroke-rose-900/50" />
          <rect x="404" y="14" width="212" height="270" rx="18" className="fill-sky-50/75 dark:fill-sky-950/20 stroke-sky-200 dark:stroke-sky-900/50" />

          {/* Connecting Path Line */}
          <polyline
            points={VESSEL_NODES.map((n) => `${n.x},${n.y}`).join(' ')}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Glowing Active Bolus */}
          <circle
            cx={current.x}
            cy={current.y}
            r="14"
            fill={current.side === 'arterial' ? '#e11d48' : current.side === 'capillary' ? '#d97706' : '#0284c7'}
            opacity="0.22"
            style={{ transition: 'cx 340ms ease, cy 340ms ease' }}
          />

          {/* Nodes */}
          {VESSEL_NODES.map((node, idx) => {
            const isActive = idx === activeIndex;
            const fill =
              node.side === 'arterial' ? '#dc2626' : node.side === 'capillary' ? '#d97706' : '#0284c7';
            const textAnchor = node.side === 'arterial' ? 'start' : node.side === 'venous' ? 'end' : 'middle';
            const labelX = node.side === 'arterial' ? node.x - 94 : node.side === 'venous' ? node.x + 94 : node.x;
            const labelY = node.side === 'capillary' ? node.y + 22 : node.y + 4;

            return (
              <g
                key={node.id}
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIndex(idx);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 8.5 : 5.5}
                  fill={isActive ? fill : '#ffffff'}
                  stroke={fill}
                  strokeWidth={isActive ? 3 : 2}
                  style={{ transition: 'r 200ms ease' }}
                />
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor={textAnchor}
                  fontSize={isActive ? '10.5' : '9.5'}
                  fontWeight={isActive ? '700' : '500'}
                  className={
                    isActive
                      ? 'fill-slate-950 dark:fill-white'
                      : 'fill-slate-600 dark:fill-slate-400'
                  }
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* RIGHT DETAIL PANEL */}
      <div className="lg:col-span-5 space-y-3.5 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">
            Step {String(activeIndex + 1).padStart(2, '0')} of {VESSEL_NODES.length}
          </span>
          <span className="font-mono tabular-nums font-bold text-slate-700 dark:text-slate-200">
            Pressure: {current.pressure}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{current.name}</h3>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{current.note}</p>

        <div className="pt-1 border-t border-stone-200 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Jump to Key Landmarks</p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { idx: 1, label: 'Renal Artery' },
              { idx: 7, label: 'Glomerular (60)' },
              { idx: 9, label: 'Peritubular (13)' },
              { idx: 13, label: 'Interlobar Vein*' },
            ].map((item) => (
              <button
                key={item.idx}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIndex(item.idx);
                }}
                className={`min-h-[36px] rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activeIndex === item.idx
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
