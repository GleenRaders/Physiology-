import { Printer } from 'lucide-react';

const NEPHRON_MATRIX = [
  {
    feature: 'Glomerulus Location',
    cortical: 'Outer renal cortex',
    juxtamedullary: 'Deep cortex · Medulla-cortex junction',
    pearl: 'Basis of nephron classification (Item 3.1 Slide 16).',
  },
  {
    feature: 'Proportion of Nephrons',
    cortical: '85% (Guyton: 70–80%)',
    juxtamedullary: '15% (Guyton: 20–30%)',
    pearl: 'Write 85% / 15% per lecture table; know Guyton range for external viva.',
  },
  {
    feature: 'Loop of Henle Length',
    cortical: 'Short (barely enters outer medulla)',
    juxtamedullary: 'Long (plunges deep into inner medulla)',
    pearl: 'Long loops generate the corticomedullary countercurrent multiplier.',
  },
  {
    feature: 'Ascending Limb Segments*',
    cortical: 'Thick ascending limb present (thin ascending short/absent)',
    juxtamedullary: 'Both long thin AND thick ascending segments',
    pearl: '*Errata Fix (Slide 18): Original table wrongly wrote "Thin segment only" for cortical!',
  },
  {
    feature: 'Vasa Recta',
    cortical: 'Absent',
    juxtamedullary: 'Present (hairpin countercurrent exchanger)',
    pearl: 'Sluggish ≤5% medullary flow preserves hyperosmolarity for concentrated urine.',
  },
  {
    feature: 'Peritubular Network & Function',
    cortical: 'Large network · Filtration & bulk reabsorption',
    juxtamedullary: 'Small network · Filtration, reabsorption & medullary osmolar gradient',
    pearl: 'Peritubular pressure is 13 mmHg (not mm of Mg!) → reabsorption from filtrate.',
  },
];

const GOLDEN_NUMBERS = [
  { metric: 'Weight of each adult kidney', value: '150 grams', note: 'Retroperitoneal on posterior abdominal wall; tough fibrous capsule' },
  { metric: 'Nephrons per human kidney', value: '800,000 – 1,000,000', note: 'Cannot regenerate new nephrons after injury or aging' },
  { metric: 'Age-related nephron decline', value: '−10% / 10 yrs (>40y)', note: 'By age 80 → 40% fewer functioning nephrons (compensated by adaptation)' },
  { metric: 'Glomerulus capillary tuft diameter', value: '200 μm', note: 'Supplied by afferent arteriole; drained by efferent arteriole' },
  { metric: 'Cortical collecting tubules joining', value: '8 – 10 tubules', note: 'Join and run downward into medulla as medullary collecting duct' },
  { metric: 'Total renal blood flow (both kidneys)', value: '1100 – 1200 mL/min', note: '20–22% of cardiac output (always include /min!)' },
  { metric: 'Glomerular capillary pressure', value: '60 mmHg', note: 'High hydrostatic pressure → drives filtration of plasma' },
  { metric: 'Peritubular capillary pressure', value: '13 mmHg', note: 'Low hydrostatic pressure → reabsorption from tubular filtrate into blood' },
  { metric: 'Regional renal blood flow split', value: 'Cortex ≥95% · Medulla ≤5%', note: 'Slow medullary vasa recta prevent osmolar gradient washout' },
  { metric: 'Cortical vs. Juxtamedullary share', value: '85% vs. 15%', note: 'Lecture table standard (Guyton Ch. 26: 70–80% vs. 20–30%)' },
];

const ROW_HOVER_CLASS =
  'prof-table-row align-top bg-white dark:bg-slate-900/95 transition-[transform,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.012] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-10px_rgba(15,118,110,0.28)] dark:hover:shadow-[0_12px_30px_-10px_rgba(45,212,191,0.22)] hover:bg-teal-50/50 dark:hover:bg-slate-800/95 relative hover:z-10';

export function ProfSurvivalSheet() {
  return (
    <section aria-labelledby="prof-sheet-heading" className="print-sheet-container space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-stone-200 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
            Last-Night Revision · High Term &amp; MBBS Prof Exam (Items 3.1 &amp; 3.2)
          </p>
          <h2 id="prof-sheet-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Prof Exam Survival Sheet
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Everything you must memorize the night before the exam — Cortical vs. Juxtamedullary matrix, all 10 Golden Numbers, the 5 Circulation Peculiarities, complete Vascular Tree, JGA–RAAS cascade, and verified errata fixes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* 1. Master Comparison Matrix — Cortical vs Juxtamedullary */}
      <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/60 p-3 sm:p-5">
        <div className="flex items-baseline justify-between gap-2 px-2 mb-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Master Matrix · Cortical vs. Juxtamedullary Nephrons (Corrected)
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">Hover any row to spotlight</span>
        </div>
        <div className="overflow-x-auto px-1 py-1">
          <table className="w-full min-w-[680px] text-left border-separate border-spacing-y-1.5 text-sm">
            <thead>
              <tr className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                <th className="py-2 px-4 w-44">Criterion</th>
                <th className="py-2 px-4 w-56">Cortical Nephron</th>
                <th className="py-2 px-4 w-60">Juxtamedullary Nephron</th>
                <th className="py-2 px-4">Exam / Errata Pearl</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              {NEPHRON_MATRIX.map((row) => (
                <tr key={row.feature} className={ROW_HOVER_CLASS}>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100 rounded-l-xl border-y border-l border-stone-200/90 dark:border-slate-800">
                    {row.feature}
                  </td>
                  <td className="py-3 px-4 border-y border-stone-200/90 dark:border-slate-800">
                    {row.cortical}
                  </td>
                  <td className="py-3 px-4 font-medium text-teal-800 dark:text-teal-300 border-y border-stone-200/90 dark:border-slate-800">
                    {row.juxtamedullary}
                  </td>
                  <td className="py-3 px-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 rounded-r-xl border-y border-r border-stone-200/90 dark:border-slate-800">
                    {row.pearl}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Golden Numbers Table */}
      <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/60 p-3 sm:p-5">
        <div className="flex items-baseline justify-between gap-2 px-2 mb-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Golden Numbers (Guaranteed MCQ &amp; Viva Values)
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">10 must-know figures</span>
        </div>
        <div className="overflow-x-auto px-1 py-1">
          <table className="w-full min-w-[540px] text-left border-separate border-spacing-y-1.5 text-sm">
            <thead>
              <tr className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                <th className="py-2 px-4 w-64">Physiological Parameter</th>
                <th className="py-2 px-4 w-52">Golden Value</th>
                <th className="py-2 px-4">High-Yield Exam Context</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              {GOLDEN_NUMBERS.map((row) => (
                <tr key={row.metric} className={ROW_HOVER_CLASS}>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100 rounded-l-xl border-y border-l border-stone-200/90 dark:border-slate-800">
                    {row.metric}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs font-semibold text-teal-700 dark:text-teal-400 border-y border-stone-200/90 dark:border-slate-800 whitespace-nowrap">
                    {row.value}
                  </td>
                  <td className="py-3 px-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 rounded-r-xl border-y border-r border-stone-200/90 dark:border-slate-800">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Three High-Yield Pillars Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Pillar A · Mnemonic "A WET BED"</p>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Functions &amp; 4 Hormones</h3>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            <li><strong>Excretory:</strong> Urine formation, metabolic wastes &amp; foreign chemicals.</li>
            <li><strong>Regulatory:</strong> Water/electrolytes, osmolarity, arterial BP, acid-base, RBCs, gluconeogenesis.</li>
            <li><strong>4 Secretions:</strong> Erythropoietin, <strong>Renin (enzyme!)</strong>, Calcitriol (1,25-(OH)₂D₃), Prostaglandins.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Pillar B · Mnemonic "H-T-U-A-V"</p>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">5 Circulation Peculiarities</h3>
          <ol className="list-decimal pl-4 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            <li><strong>High RBF:</strong> 1100–1200 mL/min (20–22% CO).</li>
            <li><strong>Two capillary sets:</strong> Glomerular (60 mmHg) &amp; Peritubular (13 mmHg).</li>
            <li><strong>Uneven flow:</strong> Cortex ≥95%, Medulla ≤5%.</li>
            <li><strong>Autoregulation:</strong> Maintains normal GFR.</li>
            <li><strong>Vasa recta:</strong> Medullary hyperosmolarity → concentrated urine.</li>
          </ol>
        </div>

        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">Pillar C · Complete Pathway</p>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Renal Vascular Tree</h3>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong>Arterial ("Real Surgeons Insist Always Inspecting"):</strong> Abdominal Aorta → Renal → Segmental → Interlobar → Arcuate → Interlobular → Afferent → <strong>Glomerular Cap.</strong> → Efferent → <strong>Peritubular Cap. &amp; Vasa Recta</strong>.
          </p>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong>Venous:</strong> Peritubular Venule → Interlobular → Arcuate → <strong>Interlobar Vein</strong> (omitted in Slide 19!) → Segmental → Renal Vein → IVC.
          </p>
        </div>
      </div>

      {/* 4. JGA & RAAS 4-Step Prof Answer */}
      <div className="rounded-2xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/50 dark:bg-teal-950/30 p-5">
        <p className="text-xs font-semibold text-teal-800 dark:text-teal-300 mb-1.5">
          Pillar D · Juxtaglomerular Apparatus (JGA) &amp; GFR Restoration ("J-M-M" Triad)
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          <li>
            <strong>Macula Densa Cells (Chemoreceptors):</strong> Plaque of specialized epithelial cells at the end of the thick ascending limb between afferent &amp; efferent arterioles; stimulated by <strong>decreased intraluminal NaCl (Na⁺ / Cl⁻) load</strong>.
          </li>
          <li>
            <strong>Extraglomerular Mesangial / Lacis Cells (Relay + Plug):</strong> Interstitial cells contacting both Macula Densa and JG cells; structurally act as a supporting/plugging device and functionally modulate &amp; relay signals to JG cells.
          </li>
          <li>
            <strong>Juxtaglomerular (JG / Granular) Cells (Renin Factory):</strong> Modified vascular smooth muscle (myoepithelial) cells in the media of the afferent arteriole (rich in Golgi, ER, mitochondria, ribosomes, secretory granules) that synthesize, store, and release the enzyme <strong>Renin</strong>.
          </li>
          <li>
            <strong>RAAS Effect on GFR:</strong> Renin → increases <strong>Angiotensin I</strong> → converted to <strong>Angiotensin II</strong> → constricts <strong>efferent arterioles</strong> → raises <strong>glomerular hydrostatic pressure</strong> → returns <strong>GFR toward normal</strong>.
          </li>
        </ol>
      </div>
    </section>
  );
}
