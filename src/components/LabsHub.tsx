import { useState } from 'react';
import { DualCapillaryLab } from './labs/DualCapillaryLab';
import { JgaRaasLab } from './labs/JgaRaasLab';
import { VascularTreeLab } from './labs/VascularTreeLab';
import { NephronTypesLab } from './labs/NephronTypesLab';
import { NephronAgingLab } from './labs/NephronAgingLab';
import type { RenalLabId } from '../data/presentationDeck';

const LAB_TABS: Array<{ id: RenalLabId; code: string; label: string }> = [
  { id: 'dualCapillary', code: '01', label: 'Dual-Capillary (60 vs 13)' },
  { id: 'jgaRaas', code: '02', label: 'JGA & RAAS Loop' },
  { id: 'vascularTree', code: '03', label: 'Renal Vascular Tree' },
  { id: 'nephronTypes', code: '04', label: 'Cortical vs Juxtamedullary' },
  { id: 'aging', code: '05', label: 'Nephron Aging Reserve' },
];

export function LabsHub() {
  const [activeLab, setActiveLab] = useState<RenalLabId>('dualCapillary');

  return (
    <section aria-labelledby="all-labs-heading" className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
            Hands-On Visual Physiology Workbench · One Simulator at a Time
          </p>
          <h2 id="all-labs-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Interactive Renal Physiology Labs
          </h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Manipulate pressures, NaCl delivery, vascular flow &amp; aging live
        </p>
      </div>

      {/* Single-row responsive lab selector */}
      <div
        role="tablist"
        aria-label="Choose renal physiology simulator"
        className="-mx-1 px-1 overflow-x-auto pb-1"
      >
        <div className="flex items-center gap-2 w-max">
          {LAB_TABS.map((tab) => {
            const active = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveLab(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-teal-700 dark:border-teal-400 bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 shadow-xs'
                    : 'border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                }`}
              >
                <span className="font-mono text-[11px] opacity-80">{tab.code}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single focused active simulator */}
      <div key={activeLab} className="slide-stage-enter">
        {activeLab === 'dualCapillary' && <DualCapillaryLab />}
        {activeLab === 'jgaRaas' && <JgaRaasLab />}
        {activeLab === 'vascularTree' && <VascularTreeLab />}
        {activeLab === 'nephronTypes' && <NephronTypesLab />}
        {activeLab === 'aging' && <NephronAgingLab />}
      </div>
    </section>
  );
}
