import { useState, Fragment } from 'react';
import { AlertTriangle, Lightbulb, Sparkles, Stethoscope, ArrowDown } from 'lucide-react';
import type { SlideCallout, VerbatimSlide } from '../data/lecturesData';

interface RecallTextProps {
  text: string;
  recallMode: boolean;
}

export function RecallText({ text, recallMode }: RecallTextProps) {
  const [revealedKeys, setRevealedKeys] = useState<Record<number, boolean>>({});
  const parts = text.split(/(\[\[.*?\]\])/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const inner = part.slice(2, -2);
          const isRevealed = !recallMode || Boolean(revealedKeys[idx]);

          if (!recallMode) {
            return (
              <span
                key={idx}
                className="font-semibold text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-1 rounded-xs"
              >
                {inner}
              </span>
            );
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() =>
                setRevealedKeys((prev) => ({
                  ...prev,
                  [idx]: !prev[idx],
                }))
              }
              aria-label={isRevealed ? `Hide ${inner}` : 'Reveal hidden exam term'}
              className={`recall-keyword inline font-semibold px-1.5 py-0.5 mx-0.5 rounded-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-600 ${
                isRevealed
                  ? 'text-teal-900 dark:text-teal-200 bg-teal-100/80 dark:bg-teal-900/50'
                  : 'recall-blurred bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
              }`}
            >
              {inner}
            </button>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}

interface SlideCardProps {
  slide: VerbatimSlide;
  recallMode: boolean;
}

export function SlideCard({ slide, recallMode }: SlideCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium text-teal-700 dark:text-teal-400">{slide.sourceLabel}</span>
        <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">100% Verbatim Source Text</span>
      </div>

      <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
        {slide.title}
      </h3>

      <div className="space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
        {slide.blocks.map((block, bIdx) => {
          if (block.type === 'paragraph') {
            return (
              <p key={bIdx}>
                {block.lead && (
                  <strong className="font-semibold text-slate-900 dark:text-slate-100 mr-1.5">
                    {block.lead}
                  </strong>
                )}
                <RecallText text={block.text} recallMode={recallMode} />
              </p>
            );
          }

          if (block.type === 'bullets') {
            return (
              <div key={bIdx}>
                {block.lead && (
                  <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1.5">{block.lead}</p>
                )}
                <ul className="list-disc pl-5 space-y-1.5">
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx}>
                      <RecallText text={item.text} recallMode={recallMode} />
                      {item.subitems && item.subitems.length > 0 && (
                        <ul className="list-[circle] pl-5 mt-1.5 space-y-1">
                          {item.subitems.map((sub, sIdx) => (
                            <li key={sIdx}>
                              <RecallText text={sub} recallMode={recallMode} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          }

          if (block.type === 'numbered') {
            return (
              <div key={bIdx}>
                {block.lead && (
                  <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1.5">{block.lead}</p>
                )}
                <ol className="list-decimal pl-5 space-y-1.5">
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx}>
                      <RecallText text={item} recallMode={recallMode} />
                    </li>
                  ))}
                </ol>
              </div>
            );
          }

          if (block.type === 'table') {
            return (
              <div key={bIdx} className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-teal-700 text-white">
                      {block.headers.map((header, hIdx) => (
                        <th key={hIdx} className="py-2.5 px-3 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {block.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="odd:bg-slate-50/70 dark:odd:bg-slate-950/40 even:bg-white dark:even:bg-slate-900"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 px-3 align-top ${
                              cIdx === 0 ? 'font-semibold text-slate-900 dark:text-slate-100' : ''
                            }`}
                          >
                            <RecallText text={cell} recallMode={recallMode} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          if (block.type === 'flowchart') {
            return (
              <div key={bIdx} className="my-2 flex flex-col items-center gap-1.5">
                {block.steps.map((step, sIdx) => {
                  const isFinal = sIdx === block.steps.length - 1;
                  return (
                    <Fragment key={sIdx}>
                      <div
                        className={`w-full max-w-2xl rounded-lg border px-4 py-2.5 text-center text-xs sm:text-sm font-medium ${
                          isFinal
                            ? 'border-teal-300 dark:border-teal-700 bg-teal-50/80 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200 font-semibold'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <RecallText text={step} recallMode={recallMode} />
                      </div>
                      {!isFinal && (
                        <ArrowDown className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                      )}
                    </Fragment>
                  );
                })}
              </div>
            );
          }

          return (
            <p
              key={bIdx}
              className="rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 italic"
            >
              {block.text}
            </p>
          );
        })}
      </div>
    </article>
  );
}

interface CalloutPanelProps {
  callout: SlideCallout;
}

export function CalloutPanel({ callout }: CalloutPanelProps) {
  const styles = {
    correction: {
      wrap: 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/70',
      label: 'text-rose-800 dark:text-rose-300',
      kindText: 'Slide Errata & Correction',
      Icon: AlertTriangle,
    },
    explanation: {
      wrap: 'bg-teal-50/60 dark:bg-teal-950/30 border-teal-200 dark:border-teal-900/70',
      label: 'text-teal-800 dark:text-teal-300',
      kindText: 'Physiology Explanation',
      Icon: Lightbulb,
    },
    mnemonic: {
      wrap: 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/70',
      label: 'text-amber-800 dark:text-amber-300',
      kindText: 'Memory Hack & Viva Pearl',
      Icon: Sparkles,
    },
    clinical: {
      wrap: 'bg-indigo-50/60 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-900/70',
      label: 'text-indigo-800 dark:text-indigo-300',
      kindText: 'Clinical Correlation',
      Icon: Stethoscope,
    },
  }[callout.kind];

  const Icon = styles.Icon;

  return (
    <div className={`rounded-xl border p-4 sm:p-5 ${styles.wrap}`}>
      <div className={`flex items-center gap-2 text-xs font-semibold mb-1.5 ${styles.label}`}>
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{styles.kindText}</span>
        <span aria-hidden="true" className="opacity-50">·</span>
        <span className="font-bold">{callout.title}</span>
      </div>
      <div className="space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {callout.body.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
