import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ERRATA_ITEMS, type ErrataItem } from '../data/lecturesData';

type ErrataFilter = 'all' | ErrataItem['category'];

const FILTER_LABELS: Record<ErrataFilter, string> = {
  all: 'All Errata',
  critical: 'Critical Physiology',
  'unit-omission': 'Units & Omissions',
  spelling: 'Spelling & Grammar',
  clinical: 'Exam Clarifications',
};

export function ErrataView() {
  const [filter, setFilter] = useState<ErrataFilter>('all');
  const [query, setQuery] = useState('');

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ERRATA_ITEMS.filter((item) => {
      if (filter !== 'all' && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.slideLocation.toLowerCase().includes(q) ||
        item.originalText.toLowerCase().includes(q) ||
        item.correction.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <section aria-labelledby="errata-heading" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-stone-200 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 mb-1">
            Medical Accuracy Audit Across Item 3.1 (21 Slides) &amp; Item 3.2 (9 Slides)
          </p>
          <h2 id="errata-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Master Slide Errata &amp; Physiological Corrections
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Original slides in the Presentation Deck remain 100% verbatim. Use this searchable log to catch every critical unit slip (“13 mm of Mg”), physiological error (Cortical ascending limb), omitted vessel (Interlobar vein), and spelling typo (“plague” → “plaque”).
          </p>
        </div>

        <p className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 shrink-0">
          Showing {visibleItems.length} of {ERRATA_ITEMS.length} items
        </p>
      </div>

      {/* Filter + Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter slide errata"
          className="flex flex-wrap items-center gap-1 rounded-xl bg-stone-200/70 dark:bg-slate-800 p-1 w-fit max-w-full"
        >
          {(Object.keys(FILTER_LABELS) as ErrataFilter[]).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {FILTER_LABELS[key]}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search errata (Mg, plague, vein...)"
            aria-label="Search slide errata"
            className="w-full min-h-[40px] rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-teal-600 focus:outline-hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear errata search"
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            No errata entries match “{query}”.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Clear the search query or switch back to All Errata.
          </p>
        </div>
      ) : (
        <>
          {/* Responsive Table (Desktop/Tablet) */}
          <div className="hidden md:block overflow-hidden rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-950/60 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <th className="py-3.5 px-4 w-44">Slide Location</th>
                  <th className="py-3.5 px-4 w-1/3">Verbatim Slide Text</th>
                  <th className="py-3.5 px-4">Medically Accurate Correction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-slate-800">
                {visibleItems.map((item) => (
                  <tr key={item.id} className="align-top hover:bg-stone-50/70 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-4">
                      <p className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {item.slideLocation}
                      </p>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          item.category === 'critical'
                            ? 'text-rose-700 dark:text-rose-400'
                            : item.category === 'unit-omission'
                              ? 'text-amber-700 dark:text-amber-400'
                              : item.category === 'clinical'
                                ? 'text-indigo-700 dark:text-indigo-400'
                                : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.categoryLabel}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-slate-600 dark:text-slate-400 italic leading-relaxed">
                      {item.originalText}
                    </td>
                    <td className="py-4 px-4 text-slate-800 dark:text-slate-200 leading-relaxed">
                      {item.correction}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile card stack */}
          <div className="grid gap-3 md:hidden">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    {item.slideLocation}
                  </span>
                  <span
                    className={`font-semibold ${
                      item.category === 'critical'
                        ? 'text-rose-700 dark:text-rose-400'
                        : item.category === 'unit-omission'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.categoryLabel}
                  </span>
                </div>
                <p className="text-xs italic text-slate-600 dark:text-slate-400 bg-stone-50 dark:bg-slate-950 rounded-lg p-2.5 border border-stone-100 dark:border-slate-800">
                  {item.originalText}
                </p>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {item.correction}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
