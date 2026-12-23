import { useState } from 'react';
import { Maximize2, X, Activity } from 'lucide-react';

interface MedicalFigureProps {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  label?: string;
}

export function MedicalFigure({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  label = 'Anatomical Plate',
}: MedicalFigureProps) {
  const [hasError, setHasError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <figure className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className={`relative w-full ${aspectClass} bg-slate-100 dark:bg-slate-800/60 overflow-hidden`}>
          {hasError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-slate-100 to-teal-50/60 dark:from-slate-900 dark:to-teal-950/30">
              <Activity className="h-8 w-8 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
              <p className="max-w-sm text-xs text-slate-500 dark:text-slate-400">{caption}</p>
            </div>
          ) : (
            <>
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.015]"
              />
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                aria-label={`Inspect ${label} full size`}
                className="no-print absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </>
          )}
        </div>
        <figcaption className="border-t border-slate-200 dark:border-slate-800 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-800 dark:text-slate-200">{label}</span>
          <span className="mx-1.5 text-slate-400" aria-hidden="true">·</span>
          <span>{caption}</span>
        </figcaption>
      </figure>

      {isZoomed && !hasError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-5xl w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <p className="text-sm font-semibold text-slate-100 truncate pr-4">{label}</p>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Close full size figure"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto bg-slate-950 p-2 flex items-center justify-center">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>
            <div className="border-t border-slate-800 px-4 py-3 text-xs text-slate-300">
              {caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
