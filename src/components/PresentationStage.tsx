import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Grid2x2,
  Layers,
  Lightbulb,
  Moon,
  Pause,
  Play,
  RotateCw,
  Search,
  Sparkles,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import { ERRATA_ITEMS, MEDICAL_IMAGES } from '../data/lecturesData';
import {
  PRESENTATION_CHAPTERS,
  PRESENTATION_DECK,
  buildSearchableDeckIndex,
  getCalloutsForDeckSlide,
  getVerbatimSlidesForDeckSlide,
  type PresentationSlide,
} from '../data/presentationDeck';
import {
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  searchPresentationSlides,
} from '../utils/studyLogic';
import { MedicalFigure } from './MedicalFigure';
import { CalloutPanel, SlideCard } from './SlideCard';
import {
  ChapterAuraBackdrop,
  EquilibriumSeesaw,
  PeristalticProgressRail,
  SuccessBurstIcon,
} from './StageMotionVisuals';
import { DualCapillaryLab } from './labs/DualCapillaryLab';
import { JgaRaasLab } from './labs/JgaRaasLab';
import { VascularTreeLab } from './labs/VascularTreeLab';
import { NephronTypesLab } from './labs/NephronTypesLab';
import { NephronAgingLab } from './labs/NephronAgingLab';

type SlideLayer = 'stage' | 'verbatim' | 'notes';
type GlideDirection = 'next' | 'prev';

interface PresentationStageProps {
  currentIndex: number;
  onChangeIndex: (nextIdx: number) => void;
  recallMode: boolean;
  onToggleRecallMode: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  completedSlideIds: string[];
  onToggleCompleteSlide: (slideId: string) => void;
  onOpenProfSheet: () => void;
  onOpenQuiz: () => void;
  onOpenErrata: () => void;
}

function renderEmbeddedLab(labId: PresentationSlide['labId']) {
  switch (labId) {
    case 'dualCapillary':
      return <DualCapillaryLab />;
    case 'jgaRaas':
      return <JgaRaasLab />;
    case 'vascularTree':
      return <VascularTreeLab />;
    case 'nephronTypes':
      return <NephronTypesLab />;
    case 'aging':
      return <NephronAgingLab />;
    default:
      return null;
  }
}

function staggerStyle(index: number): CSSProperties {
  return { '--stagger': index } as CSSProperties;
}

export function PresentationStage({
  currentIndex,
  onChangeIndex,
  recallMode,
  onToggleRecallMode,
  darkMode,
  onToggleDarkMode,
  completedSlideIds,
  onToggleCompleteSlide,
  onOpenProfSheet,
  onOpenQuiz,
  onOpenErrata,
}: PresentationStageProps) {
  const totalSlides = PRESENTATION_DECK.length;
  const safeIndex = clampSlideIndex(currentIndex, totalSlides);
  const slide = PRESENTATION_DECK[safeIndex];

  const [glideDir, setGlideDir] = useState<GlideDirection>('next');
  const [activeLayer, setActiveLayer] = useState<SlideLayer>('stage');

  // Per-format smooth transition states
  const [activePinIndex, setActivePinIndex] = useState(0);
  const [openCurtainIndex, setOpenCurtainIndex] = useState(0);
  const [versusFocus, setVersusFocus] = useState<'left' | 'right'>('left');
  const [activeCascadeTrack, setActiveCascadeTrack] = useState(0);
  const [cascadeCount, setCascadeCount] = useState(1);
  const [cascadeAutoPlay, setCascadeAutoPlay] = useState(false);
  const [stackIndex, setStackIndex] = useState(0);
  const [stackRevealed, setStackRevealed] = useState(false);
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});

  // Sleek overlay modals (Slide Sorter + Quick Search)
  const [sorterOpen, setSorterOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const verbatimSlides = useMemo(() => getVerbatimSlidesForDeckSlide(slide), [slide]);
  const callouts = useMemo(() => getCalloutsForDeckSlide(slide), [slide]);
  const searchableDeck = useMemo(() => buildSearchableDeckIndex(), []);
  const searchMatches = useMemo(
    () => searchPresentationSlides(searchableDeck, searchQuery).slice(0, 10),
    [searchableDeck, searchQuery]
  );

  const goToIndex = (targetIdx: number) => {
    const clamped = clampSlideIndex(targetIdx, totalSlides);
    setGlideDir(clamped >= safeIndex ? 'next' : 'prev');
    onChangeIndex(clamped);
  };

  // Reset per-slide reveal states when changing slides
  useEffect(() => {
    setActiveLayer('stage');
    setActivePinIndex(0);
    setOpenCurtainIndex(0);
    setVersusFocus('left');
    setActiveCascadeTrack(0);
    setCascadeCount(1);
    setCascadeAutoPlay(false);
    setStackIndex(0);
    setStackRevealed(false);
  }, [slide.id]);

  // Smooth Auto-Play timer for Signal Cascades
  useEffect(() => {
    if (!cascadeAutoPlay || slide.kind !== 'cascade' || !slide.cascades) return;
    const track = slide.cascades[activeCascadeTrack] ?? slide.cascades[0];
    if (!track) return;
    if (cascadeCount >= track.steps.length) {
      setCascadeAutoPlay(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setCascadeCount((c) => Math.min(c + 1, track.steps.length));
    }, 820);
    return () => window.clearTimeout(timer);
  }, [cascadeAutoPlay, cascadeCount, activeCascadeTrack, slide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (e.key === 'Escape') {
        if (sorterOpen) setSorterOpen(false);
        if (searchOpen) setSearchOpen(false);
        return;
      }
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (sorterOpen || searchOpen) return;
      if (e.key === 'ArrowRight') {
        goToIndex(getNextSlideIndex(safeIndex, totalSlides));
      } else if (e.key === 'ArrowLeft') {
        goToIndex(getPrevSlideIndex(safeIndex, totalSlides));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeIndex, totalSlides, sorterOpen, searchOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const end = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToIndex(getNextSlideIndex(safeIndex, totalSlides));
      else goToIndex(getPrevSlideIndex(safeIndex, totalSlides));
    }
  };

  const isCompleted = completedSlideIds.includes(slide.id);
  const deckPercent = Math.round(((safeIndex + 1) / totalSlides) * 100);
  const masteryPercent = Math.round((completedSlideIds.length / totalSlides) * 100);
  const fig = slide.figureKey ? MEDICAL_IMAGES[slide.figureKey] : null;
  const hasVerbatim = verbatimSlides.length > 0;
  const hasNotes = callouts.length > 0;
  const glideClass = glideDir === 'next' ? 'slide-glide-next' : 'slide-glide-prev';

  return (
    <div className="mx-auto max-w-[1320px] flex flex-col gap-3 sm:gap-4">
      {/* ================================================================== */}
      {/* WHISPER-THIN SINGLE-LINE STUDIO RIBBON                             */}
      {/* ================================================================== */}
      <div className="no-print flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setSorterOpen(true)}
            aria-label="Open chapter and slide map"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-teal-600 active:scale-[0.97] transition-all cursor-pointer min-w-0"
          >
            <span className="font-mono tabular-nums text-teal-700 dark:text-teal-400 shrink-0">
              {String(safeIndex + 1).padStart(2, '0')}/{String(totalSlides).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-stone-300 dark:text-slate-700">·</span>
            <span className="truncate">{slide.chapterLabel}</span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          </button>

          <span
            data-testid="mastery-readout"
            className="hidden sm:inline font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap"
          >
            {completedSlideIds.length}/{totalSlides} mastered ({masteryPercent}%)
          </span>
        </div>

        {/* Compact Icon Utility Cluster */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search slides"
            title="Search slides"
            className="inline-flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 active:scale-[0.96] transition-all cursor-pointer"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={onToggleRecallMode}
            aria-pressed={recallMode}
            aria-label={recallMode ? 'Disable Recall Blur' : 'Enable Recall Blur'}
            title={recallMode ? 'Recall Blur ON' : 'Recall Blur OFF'}
            className={`inline-flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold active:scale-[0.96] transition-all cursor-pointer ${
              recallMode
                ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                : 'border-stone-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-600'
            }`}
          >
            {recallMode ? <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span className="hidden md:inline">{recallMode ? 'Blur: ON' : 'Recall Blur'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={darkMode ? 'Light Mode' : 'Night Mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 dark:bg-slate-900 border border-stone-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-600 active:scale-[0.96] transition-all cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Desktop Chapter Jump Controls */}
      <nav
        aria-label="Presentation chapters"
        className="hidden lg:flex items-center justify-between gap-1 rounded-2xl bg-white/75 dark:bg-slate-900/75 border border-stone-200/80 dark:border-slate-800/80 p-1.5"
      >
        {PRESENTATION_CHAPTERS.map((chap) => {
          const active = slide.chapterCode === chap.chapterCode;
          return (
            <button
              key={chap.chapterCode}
              type="button"
              onClick={() => goToIndex(chap.firstSlideIndex)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-[0.97] ${
                active
                  ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-stone-100/80 dark:hover:bg-slate-800/80'
              }`}
            >
              <span className="font-mono text-[10px] opacity-75">{chap.chapterCode}</span>
              <span>{chap.chapterLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* ================================================================== */}
      {/* MAIN KEYNOTE PRESENTATION CANVAS WITH LIVING AMBIENT AURA          */}
      {/* ================================================================== */}
      <section
        aria-label={`Slide ${safeIndex + 1} of ${totalSlides}: ${slide.title}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_22px_60px_-28px_rgba(15,23,42,0.2)] dark:shadow-[0_26px_64px_-26px_rgba(0,0,0,0.72)]"
      >
        <ChapterAuraBackdrop chapterCode={slide.chapterCode} />
        <PeristalticProgressRail percent={deckPercent} />

        {/* Slide Stage Header */}
        {slide.kind !== 'cover' && (
          <div className="relative z-10 flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between border-b border-stone-100/90 dark:border-slate-800/80 px-4 sm:px-8 pt-4 pb-3.5">
            <div key={`hdr-${slide.id}`} className="slide-stage-enter min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-teal-700 dark:text-teal-400">{slide.formatLabel}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="truncate">{slide.sourceNote}</span>
              </div>
              <h1 className="mt-0.5 text-lg sm:text-2xl lg:text-[27px] font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
                {slide.title}
              </h1>
              <p className="hidden sm:block mt-0.5 text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
                {slide.subtitle}
              </p>
            </div>

            {/* Clean Layer Switcher: Visual | Original | Notes */}
            {(hasVerbatim || hasNotes) && (
              <div
                role="tablist"
                aria-label="Slide viewing layer"
                className="inline-flex w-full sm:w-auto items-center gap-1 rounded-xl bg-stone-100/90 dark:bg-slate-950/90 p-1 shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLayer === 'stage'}
                  onClick={() => setActiveLayer('stage')}
                  className={`flex-1 sm:flex-none inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    activeLayer === 'stage'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Visual</span>
                </button>

                {hasVerbatim && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeLayer === 'verbatim'}
                    onClick={() => setActiveLayer('verbatim')}
                    className={`flex-1 sm:flex-none inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      activeLayer === 'verbatim'
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Original</span>
                  </button>
                )}

                {hasNotes && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeLayer === 'notes'}
                    onClick={() => setActiveLayer('notes')}
                    className={`flex-1 sm:flex-none inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      activeLayer === 'notes'
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Notes</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Animated Choreographed Slide Stage Body */}
        <div
          key={`${slide.id}-${activeLayer}`}
          className={`relative z-10 ${
            activeLayer === 'stage' ? glideClass : 'layer-iris-enter'
          } px-4 sm:px-8 py-5 sm:py-6 min-h-[420px] sm:min-h-[500px] flex flex-col justify-center`}
        >
          {/* LAYER B: 100% VERBATIM ORIGINAL LECTURE SLIDES */}
          {activeLayer === 'verbatim' && hasVerbatim && (
            <div className="space-y-4 max-w-4xl mx-auto w-full">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>100% Unaltered Original Slide Text · Toggle Recall Blur above to hide key exam terms</span>
                <button
                  type="button"
                  onClick={() => setActiveLayer('stage')}
                  className="font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  Return to Visual Stage →
                </button>
              </div>
              {verbatimSlides.map((vSlide, idx) => (
                <div key={vSlide.id} className="stagger-item" style={staggerStyle(idx)}>
                  <SlideCard slide={vSlide} recallMode={recallMode} />
                </div>
              ))}
            </div>
          )}

          {/* LAYER C: COACH NOTES (ERRATA, EXPLANATIONS, MNEMONICS) */}
          {activeLayer === 'notes' && hasNotes && (
            <div className="space-y-4 max-w-4xl mx-auto w-full">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>Verified Errata, Physiological Mechanisms &amp; Exam Mnemonics</span>
                <button
                  type="button"
                  onClick={() => setActiveLayer('stage')}
                  className="font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  Return to Visual Stage →
                </button>
              </div>
              {callouts.map((c, idx) => (
                <div key={idx} className="stagger-item" style={staggerStyle(idx)}>
                  <CalloutPanel callout={c} />
                </div>
              ))}
            </div>
          )}

          {/* LAYER A: INTERACTIVE VISUAL KEYNOTE FORMATS */}
          {activeLayer === 'stage' && (
            <>
              {/* FORMAT 1: CHOREOGRAPHED KEYNOTE COVER */}
              {slide.kind === 'cover' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <p className="stagger-item text-xs font-semibold text-teal-700 dark:text-teal-400" style={staggerStyle(0)}>
                        {slide.sourceNote}
                      </p>
                      <h1 className="stagger-item text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]" style={staggerStyle(1)}>
                        {slide.title}
                      </h1>
                      <p className="stagger-item text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl" style={staggerStyle(2)}>
                        {slide.subtitle}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="stagger-item grid grid-cols-3 gap-3 border-y border-stone-200/80 dark:border-slate-800 py-3.5" style={staggerStyle(3)}>
                        <div>
                          <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                            {totalSlides}
                          </p>
                          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Guided Slides</p>
                        </div>
                        <div>
                          <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-teal-700 dark:text-teal-400">
                            5
                          </p>
                          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Live SVG Labs</p>
                        </div>
                        <div>
                          <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-rose-700 dark:text-rose-400">
                            {ERRATA_ITEMS.length}
                          </p>
                          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Errata Caught</p>
                        </div>
                      </div>

                      <div className="stagger-item flex flex-wrap items-center gap-2.5" style={staggerStyle(4)}>
                        <button
                          type="button"
                          onClick={() => goToIndex(1)}
                          className="group inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                          <span>Start Presentation</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={onOpenProfSheet}
                          className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-stone-300 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-teal-600 hover:text-teal-700 dark:hover:text-teal-300 hover:-translate-y-0.5 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <span>Prof Survival Sheet</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="stagger-item lg:col-span-6" style={staggerStyle(2)}>
                    {fig && (
                      <MedicalFigure
                        src={fig.src}
                        alt={fig.alt}
                        caption={fig.caption}
                        aspectClass="aspect-[16/9] lg:h-full"
                        label="Plate 01 · Human Urinary System & Coronal Kidney"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* FORMAT 2: ANATOMY EXPLORER WITH FLYING TARGETING RETICLE */}
              {slide.kind === 'anatomy' && slide.hotspots && fig && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
                  {(() => {
                    const activePin = slide.hotspots[activePinIndex] ?? slide.hotspots[0];
                    return (
                      <>
                        <div className="stagger-item lg:col-span-7" style={staggerStyle(0)}>
                          <div className="relative overflow-hidden rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-100 dark:bg-slate-950 shadow-sm">
                            <img
                              src={fig.src}
                              alt={fig.alt}
                              referrerPolicy="no-referrer"
                              className="w-full h-auto block"
                            />

                            {/* Flying Rotating SVG Targeting Reticle */}
                            <div
                              aria-hidden="true"
                              data-testid="anatomy-reticle"
                              style={{
                                left: `${activePin.xPercent}%`,
                                top: `${activePin.yPercent}%`,
                                transition: 'left 480ms cubic-bezier(0.16, 1, 0.3, 1), top 480ms cubic-bezier(0.16, 1, 0.3, 1)',
                              }}
                              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-11 w-11 sm:h-16 sm:w-16"
                            >
                              <svg viewBox="0 0 80 80" className="h-full w-full reticle-spin">
                                <circle
                                  cx="40"
                                  cy="40"
                                  r="32"
                                  fill="none"
                                  stroke="#0f766e"
                                  strokeWidth="2.5"
                                  strokeDasharray="10 7"
                                  opacity="0.9"
                                />
                                <circle
                                  cx="40"
                                  cy="40"
                                  r="24"
                                  fill="rgba(20,184,166,0.14)"
                                  stroke="#ffffff"
                                  strokeWidth="1.5"
                                />
                              </svg>
                            </div>

                            {slide.hotspots.map((pin, idx) => {
                              const active = idx === activePinIndex;
                              return (
                                <button
                                  key={pin.id}
                                  type="button"
                                  onClick={() => setActivePinIndex(idx)}
                                  aria-label={`Inspect ${pin.label}`}
                                  aria-pressed={active}
                                  style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                                  className="absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                                >
                                  {active && (
                                    <span
                                      aria-hidden="true"
                                      className="hotspot-halo absolute inset-1 sm:inset-0 rounded-full bg-teal-500"
                                    />
                                  )}
                                  <span
                                    className={`relative flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full font-mono text-[11px] sm:text-xs font-bold shadow-md transition-all duration-300 ${
                                      active
                                        ? 'scale-115 bg-teal-700 text-white ring-2 ring-white shadow-teal-700/40'
                                        : 'bg-white/95 text-slate-900 hover:scale-110 ring-1 ring-slate-300'
                                    }`}
                                  >
                                    {idx + 1}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="lg:col-span-5 flex flex-col gap-3">
                          <div className="stagger-item grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5" style={staggerStyle(1)}>
                            {slide.hotspots.map((pin, idx) => {
                              const active = idx === activePinIndex;
                              return (
                                <button
                                  key={pin.id}
                                  type="button"
                                  onClick={() => setActivePinIndex(idx)}
                                  className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-left text-xs font-semibold transition-all duration-200 cursor-pointer truncate active:scale-[0.97] ${
                                    active
                                      ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                                      : 'border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:border-teal-500 hover:-translate-y-0.5'
                                  }`}
                                >
                                  {pin.label}
                                </button>
                              );
                            })}
                          </div>

                          <div
                            key={activePin.id}
                            className="slide-stage-enter shimmer-once relative overflow-hidden rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/90 dark:bg-slate-800/65 p-4 sm:p-5 space-y-2.5 shadow-xs"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-semibold text-teal-700 dark:text-teal-400">
                                {activePin.label}
                              </span>
                              <span className="font-mono tabular-nums font-semibold text-slate-600 dark:text-slate-300">
                                {activePin.metric}
                              </span>
                            </div>
                            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                              {activePin.headline}
                            </h2>
                            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                              {activePin.detail}
                            </p>
                            {activePin.examNote && (
                              <p className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/60 px-3 py-2 text-xs font-medium text-rose-800 dark:text-rose-200">
                                {activePin.examNote}
                              </p>
                            )}
                            <div className="pt-1 flex items-center justify-between">
                              <span className="font-mono text-[11px] text-slate-400">
                                Pin {activePinIndex + 1} of {slide.hotspots.length}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setActivePinIndex((i) => (i + 1) % slide.hotspots!.length)
                                }
                                className="group inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                              >
                                <span>Next Pin</span>
                                <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {/* FORMAT 3: SMOOTH CURTAIN REVEALS */}
              {slide.kind === 'curtain' && slide.curtains && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <span>Tap any point to glide it open</span>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenCurtainIndex((i) => (i + 1) % slide.curtains!.length)
                        }
                        className="group inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                      >
                        <span>Next Point</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                    </div>

                    {slide.curtains.map((item, idx) => {
                      const isOpen = idx === openCurtainIndex;
                      return (
                        <div
                          key={item.id}
                          style={staggerStyle(idx)}
                          className={`stagger-item relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                            isOpen
                              ? 'shimmer-once border-teal-500/75 dark:border-teal-400/70 bg-teal-50/50 dark:bg-slate-800/85 shadow-sm'
                              : 'border-stone-200 dark:border-slate-800 bg-stone-50/50 dark:bg-slate-900/50 hover:border-stone-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenCurtainIndex(idx)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                          >
                            <div className="min-w-0">
                              <p className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                                {item.kicker}
                              </p>
                              <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                                {item.heading}
                              </h2>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {item.metric && (
                                <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                                  {item.metric}
                                </span>
                              )}
                              <ChevronDown
                                className={`h-4 w-4 text-slate-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                  isOpen ? 'rotate-180 text-teal-600 dark:text-teal-400' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </div>
                          </button>

                          <div className="curtain-grid" data-open={isOpen ? 'true' : 'false'}>
                            <div className="curtain-inner">
                              <div className="px-4 pb-4 pt-0.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                <p>{item.body}</p>
                                {item.pearl && (
                                  <p className="rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 px-3 py-2 text-xs font-medium text-amber-900 dark:text-amber-200">
                                    {item.pearl}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="stagger-item lg:col-span-6 space-y-4" style={staggerStyle(2)}>
                    {fig && (
                      <MedicalFigure
                        src={fig.src}
                        alt={fig.alt}
                        caption={fig.caption}
                        aspectClass={slide.figureKey === 'corticalVsJuxtamedullary' ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                        label={`Chapter ${slide.chapterCode} · Anatomical Plate`}
                      />
                    )}
                  </div>
                </div>
              )}

              {/* FORMAT 4: SPLIT VERSUS / TUG-OF-WAR ARENA WITH TILTING SVG SEESAW */}
              {slide.kind === 'versus' && slide.versus && (
                <div className="max-w-5xl mx-auto w-full space-y-3.5">
                  <div className="stagger-item" style={staggerStyle(0)}>
                    <EquilibriumSeesaw
                      focus={versusFocus}
                      leftLabel={slide.versus.left.label}
                      rightLabel={slide.versus.right.label}
                      rightTone={slide.versus.right.tone}
                    />
                  </div>

                  <div
                    style={staggerStyle(1)}
                    className="stagger-item relative grid grid-cols-2 rounded-2xl bg-stone-100 dark:bg-slate-950 p-1.5 border border-stone-200 dark:border-slate-800"
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl shadow-sm transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        versusFocus === 'left'
                          ? 'translate-x-0 bg-teal-700 dark:bg-teal-500'
                          : 'translate-x-full bg-indigo-700 dark:bg-indigo-500'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setVersusFocus('left')}
                      aria-pressed={versusFocus === 'left'}
                      className={`relative z-10 min-h-[44px] rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        versusFocus === 'left'
                          ? 'text-white dark:text-slate-950'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {slide.versus.left.label}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVersusFocus('right')}
                      aria-pressed={versusFocus === 'right'}
                      className={`relative z-10 min-h-[44px] rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        versusFocus === 'right'
                          ? 'text-white dark:text-slate-950'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {slide.versus.right.label}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {[slide.versus.left, slide.versus.right].map((side, sIdx) => {
                      const isFocused =
                        (sIdx === 0 && versusFocus === 'left') ||
                        (sIdx === 1 && versusFocus === 'right');
                      const isRose = side.tone === 'rose';
                      const isIndigo = side.tone === 'indigo';
                      return (
                        <div
                          key={side.id}
                          onClick={() => setVersusFocus(sIdx === 0 ? 'left' : 'right')}
                          className={`relative overflow-hidden rounded-2xl border p-4 sm:p-5 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                            isFocused
                              ? isRose
                                ? 'scale-[1.01] border-rose-400 dark:border-rose-500/80 bg-rose-50/55 dark:bg-rose-950/25 shadow-md'
                                : isIndigo
                                  ? 'scale-[1.01] border-indigo-400 dark:border-indigo-500/80 bg-indigo-50/55 dark:bg-indigo-950/25 shadow-md'
                                  : 'scale-[1.01] border-teal-500 dark:border-teal-500/80 bg-teal-50/55 dark:bg-teal-950/25 shadow-md'
                              : 'hidden lg:block scale-[0.985] border-stone-200 dark:border-slate-800 bg-stone-50/50 dark:bg-slate-900/50 opacity-50 hover:opacity-85'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs mb-1">
                            <span
                              className={`font-semibold ${
                                isRose
                                  ? 'text-rose-700 dark:text-rose-300'
                                  : isIndigo
                                    ? 'text-indigo-700 dark:text-indigo-300'
                                    : 'text-teal-700 dark:text-teal-300'
                              }`}
                            >
                              {side.badge}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">
                              {isFocused ? 'Active Focus' : 'Click to focus'}
                            </span>
                          </div>
                          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3">
                            {side.headline}
                          </h2>
                          <div className="space-y-2.5">
                            {side.points.map((pt, pIdx) => (
                              <div
                                key={pt.title}
                                style={staggerStyle(pIdx + 1)}
                                className="stagger-item rounded-xl bg-white/95 dark:bg-slate-900/85 border border-stone-200/80 dark:border-slate-800 px-3.5 py-2.5 transition-transform duration-200 hover:-translate-y-0.5"
                              >
                                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                  {pt.title}
                                </p>
                                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                  {pt.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    style={staggerStyle(3)}
                    className="stagger-item rounded-2xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-3 text-xs sm:text-sm leading-relaxed text-amber-950 dark:text-amber-100"
                  >
                    <strong className="font-semibold">High-Yield Exam Pearl: </strong>
                    {slide.versus.trapCallout}
                  </div>
                </div>
              )}

              {/* FORMAT 5: AUTO-PLAYING SIGNAL CASCADE */}
              {slide.kind === 'cascade' && slide.cascades && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className={fig ? 'lg:col-span-7 space-y-4' : 'lg:col-span-12 max-w-3xl mx-auto w-full space-y-4'}>
                    {slide.cascades.length > 1 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {slide.cascades.map((tr, tIdx) => (
                          <button
                            key={tr.id}
                            type="button"
                            onClick={() => {
                              setActiveCascadeTrack(tIdx);
                              setCascadeCount(1);
                              setCascadeAutoPlay(false);
                            }}
                            className={`min-h-[42px] rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                              activeCascadeTrack === tIdx
                                ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                                : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-600'
                            }`}
                          >
                            {tr.title}
                          </button>
                        ))}
                      </div>
                    )}

                    {(() => {
                      const track = slide.cascades[activeCascadeTrack] ?? slide.cascades[0];
                      const visibleCount = Math.min(cascadeCount, track.steps.length);
                      const spinePercent =
                        track.steps.length <= 1
                          ? 100
                          : Math.round(((visibleCount - 1) / (track.steps.length - 1)) * 100);

                      return (
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs text-slate-500 dark:text-slate-400">{track.subtitle}</p>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  if (cascadeAutoPlay) {
                                    setCascadeAutoPlay(false);
                                  } else {
                                    if (visibleCount >= track.steps.length) setCascadeCount(1);
                                    setCascadeAutoPlay(true);
                                  }
                                }}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 active:scale-[0.97] transition-all cursor-pointer"
                              >
                                {cascadeAutoPlay ? (
                                  <>
                                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Pause Flow</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                                    <span>Auto-Play Flow</span>
                                  </>
                                )}
                              </button>

                              {visibleCount < track.steps.length ? (
                                <button
                                  type="button"
                                  onClick={() => setCascadeCount((c) => Math.min(c + 1, track.steps.length))}
                                  className="min-h-[38px] rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 active:scale-[0.97] transition-all cursor-pointer"
                                >
                                  Step +1
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCascadeAutoPlay(false);
                                    setCascadeCount(1);
                                  }}
                                  className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-stone-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 active:scale-[0.97] transition-all cursor-pointer"
                                >
                                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Reset</span>
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="relative pl-7 space-y-2.5">
                            <div aria-hidden="true" className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-stone-200 dark:bg-slate-800" />
                            <div
                              aria-hidden="true"
                              className="absolute left-[11px] top-4 w-0.5 bg-gradient-to-b from-teal-700 via-teal-500 to-emerald-400 transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                              style={{ height: `calc((100% - 2rem) * ${spinePercent / 100})` }}
                            >
                              <span className="absolute -bottom-1.5 -left-[4px] h-2.5 w-2.5 rounded-full bg-teal-400 shadow-[0_0_10px_3px_rgba(20,184,166,0.85)]" />
                            </div>

                            {track.steps.map((step, sIdx) => {
                              const active = sIdx < visibleCount;
                              const isNewest = sIdx === visibleCount - 1;
                              return (
                                <div key={step.label} className="relative">
                                  <span
                                    aria-hidden="true"
                                    className={`absolute -left-7 top-4 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-bold transition-all duration-300 ${
                                      active
                                        ? 'bg-teal-700 dark:bg-teal-400 text-white dark:text-slate-950 scale-100 shadow-xs'
                                        : 'bg-stone-200 dark:bg-slate-800 text-slate-500 scale-90'
                                    }`}
                                  >
                                    {isNewest && (
                                      <span
                                        key={`rip-${sIdx}-${visibleCount}`}
                                        className="node-ripple absolute inset-0 rounded-full bg-teal-500"
                                      />
                                    )}
                                    <span className="relative">{sIdx + 1}</span>
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setCascadeAutoPlay(false);
                                      setCascadeCount(sIdx + 1);
                                    }}
                                    className={`relative overflow-hidden w-full rounded-2xl border px-4 py-3 text-left transition-all duration-300 cursor-pointer ${
                                      active
                                        ? step.highlight
                                          ? 'shimmer-once border-teal-400 dark:border-teal-600 bg-teal-50/90 dark:bg-teal-950/45 shadow-xs'
                                          : isNewest
                                            ? 'shimmer-once border-teal-300/90 dark:border-teal-700 bg-stone-50/95 dark:bg-slate-800/80 shadow-xs'
                                            : 'border-stone-200 dark:border-slate-700 bg-stone-50/85 dark:bg-slate-800/65'
                                        : 'border-dashed border-stone-200 dark:border-slate-800 bg-transparent opacity-60 hover:opacity-95'
                                    }`}
                                  >
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{step.label}</p>
                                    <div className="curtain-grid" data-open={active ? 'true' : 'false'}>
                                      <div className="curtain-inner">
                                        <p className="pt-1 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                          {step.detail}
                                        </p>
                                      </div>
                                    </div>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {fig && (
                    <div className="stagger-item lg:col-span-5" style={staggerStyle(2)}>
                      <MedicalFigure
                        src={fig.src}
                        alt={fig.alt}
                        caption={fig.caption}
                        aspectClass="aspect-[4/3]"
                        label={`Chapter ${slide.chapterCode} · Anatomical Reference`}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* FORMAT 6: CLINICAL VEIL STACK */}
              {slide.kind === 'stack' && slide.veilCards && (
                <div className="max-w-3xl mx-auto w-full space-y-5">
                  {(() => {
                    const card = slide.veilCards[stackIndex] ?? slide.veilCards[0];
                    return (
                      <>
                        <div className="stagger-item grid grid-cols-2 sm:grid-cols-4 gap-2" style={staggerStyle(0)}>
                          {slide.veilCards.map((c, idx) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setStackIndex(idx);
                                setStackRevealed(false);
                              }}
                              className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.97] cursor-pointer truncate ${
                                idx === stackIndex
                                  ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                                  : 'border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                              }`}
                            >
                              0{idx + 1}. {c.prompt.split('—')[0].trim()}
                            </button>
                          ))}
                        </div>

                        <div
                          key={card.id}
                          className="slide-stage-enter rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/75 dark:bg-slate-800/55 p-5 sm:p-7 space-y-4 shadow-xs"
                        >
                          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">{card.kicker}</p>
                          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                            {card.prompt}
                          </h2>

                          <button
                            type="button"
                            onClick={() => setStackRevealed((r) => !r)}
                            aria-expanded={stackRevealed}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800 active:scale-[0.97] transition-all cursor-pointer"
                          >
                            <span>{stackRevealed ? 'Hide Mechanism' : 'Reveal Clinical Mechanism'}</span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-300 ${stackRevealed ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>

                          <div className="curtain-grid" data-open={stackRevealed ? 'true' : 'false'}>
                            <div className="curtain-inner">
                              <div className="shimmer-once relative overflow-hidden rounded-2xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-1.5">
                                <p className="font-display text-base sm:text-lg font-bold text-teal-800 dark:text-teal-300">
                                  {card.answerHeadline}
                                </p>
                                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                  {card.answerDetail}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="stagger-item flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/60 dark:bg-teal-950/30 p-4" style={staggerStyle(2)}>
                          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                            Completed all 30 source slides! Lock in exam recall with the 15-Q Quiz or Prof Survival Sheet.
                          </p>
                          <div className="flex flex-wrap gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={onOpenQuiz}
                              className="min-h-[42px] rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 active:scale-[0.97] transition-all cursor-pointer"
                            >
                              Take 15-Q Quiz
                            </button>
                            <button
                              type="button"
                              onClick={onOpenProfSheet}
                              className="min-h-[42px] rounded-xl border border-teal-700 dark:border-teal-400 px-4 py-2 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-100/60 dark:hover:bg-teal-900/40 active:scale-[0.97] transition-all cursor-pointer"
                            >
                              Prof Survival Sheet
                            </button>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {/* FORMAT 7: EMBEDDED LIVE SVG SIMULATOR */}
              {slide.kind === 'lab' && slide.labId && (
                <div className="stagger-item w-full" style={staggerStyle(0)}>
                  {renderEmbeddedLab(slide.labId)}
                </div>
              )}

              {/* FORMAT 8: QUICK-CHECK PIT STOP */}
              {slide.kind === 'quickcheck' && slide.quickChecks && (
                <div className="max-w-3xl mx-auto w-full space-y-3.5">
                  {slide.quickChecks.map((qc, idx) => {
                    const picked = quickAnswers[qc.id];
                    const hasPicked = typeof picked === 'number';
                    const isRight = picked === qc.correctIndex;
                    return (
                      <div
                        key={qc.id}
                        style={staggerStyle(idx)}
                        className={`stagger-item rounded-2xl border border-stone-200 dark:border-slate-800 bg-stone-50/65 dark:bg-slate-800/55 p-4 space-y-2.5 ${
                          hasPicked && !isRight ? 'wrong-nudge' : ''
                        }`}
                      >
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          <span className="font-mono text-teal-700 dark:text-teal-400 mr-2">0{idx + 1}.</span>
                          {qc.prompt}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {qc.options.map((opt, optIdx) => {
                            const selected = picked === optIdx;
                            const isCorrectOpt = optIdx === qc.correctIndex;
                            let btnCls =
                              'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-teal-600 hover:-translate-y-0.5';
                            if (hasPicked) {
                              if (isCorrectOpt) {
                                btnCls =
                                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold shadow-xs';
                              } else if (selected) {
                                btnCls =
                                  'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 font-semibold';
                              } else {
                                btnCls =
                                  'border-stone-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 text-slate-400';
                              }
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setQuickAnswers((prev) => ({ ...prev, [qc.id]: optIdx }))}
                                className={`min-h-[42px] rounded-xl border px-3 py-2 text-left text-xs sm:text-sm active:scale-[0.98] transition-all cursor-pointer ${btnCls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        <div className="curtain-grid" data-open={hasPicked ? 'true' : 'false'}>
                          <div className="curtain-inner">
                            <div
                              className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm ${
                                isRight
                                  ? 'bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                                  : 'bg-rose-50/90 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                              }`}
                            >
                              {isRight ? (
                                <SuccessBurstIcon key={`ok-${qc.id}-${picked}`} />
                              ) : (
                                <XCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                              )}
                              <span>{qc.feedback}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* SLEEK THUMB-FRIENDLY PRESENTER FOOTER DOCK */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-stone-200/80 dark:border-slate-800 bg-stone-50/90 dark:bg-slate-950/75 px-3.5 sm:px-8 py-3">
          <button
            type="button"
            onClick={() => goToIndex(getPrevSlideIndex(safeIndex, totalSlides))}
            disabled={safeIndex === 0}
            aria-label="Previous slide"
            className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-teal-600 active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCompleteSlide(slide.id)}
              aria-pressed={isCompleted}
              aria-label={isCompleted ? 'Unmark slide done' : 'Mark slide done'}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 sm:px-3.5 py-2 text-xs font-semibold active:scale-[0.96] transition-all cursor-pointer whitespace-nowrap ${
                isCompleted
                  ? 'border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                  : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-600'
              }`}
            >
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isCompleted ? 'Done' : 'Mark Done'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSorterOpen(true)}
              aria-label="Slide Sorter"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 active:scale-[0.96] transition-all cursor-pointer whitespace-nowrap"
            >
              <Grid2x2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>All Slides</span>
            </button>

            <button
              type="button"
              onClick={onOpenErrata}
              className="hidden md:inline-flex min-h-[44px] items-center px-2 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              {ERRATA_ITEMS.length} Errata
            </button>
          </div>

          <button
            type="button"
            onClick={() => goToIndex(getNextSlideIndex(safeIndex, totalSlides))}
            disabled={safeIndex === totalSlides - 1}
            aria-label="Next slide"
            className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800 hover:shadow-md active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* QUICK SEARCH COMMAND MODAL */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search presentation slides"
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 p-4 pt-16 sm:pt-24 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="layer-iris-enter w-full max-w-xl overflow-hidden rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-stone-200 dark:border-slate-800 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search slides, JGA, macula densa, 60 mmHg, vasa recta..."
                aria-label="Search slides by keyword"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-stone-100 dark:divide-slate-800">
              {searchMatches.length === 0 ? (
                <p className="px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  No slides matched “{searchQuery}”.
                </p>
              ) : (
                searchMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      goToIndex(m.index);
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    className="flex w-full flex-col gap-0.5 px-4 py-3 text-left hover:bg-teal-50/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[11px] text-teal-700 dark:text-teal-400">
                      Slide {String(m.index + 1).padStart(2, '0')} · {m.chapterLabel} · {m.formatLabel}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{m.title}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* VISUAL SLIDE SORTER / CHAPTER MAP MODAL */}
      {sorterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Slide Sorter Overview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSorterOpen(false)}
        >
          <div
            className="layer-iris-enter flex max-h-[86vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 px-5 py-4">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Jump to Any Slide ({totalSlides} Total · All 30 Source Slides Covered)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSorterOpen(false)}
                aria-label="Close slide sorter"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {PRESENTATION_DECK.map((item, idx) => {
                const isCurrent = idx === safeIndex;
                const done = completedSlideIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      goToIndex(idx);
                      setSorterOpen(false);
                    }}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.98] cursor-pointer ${
                      isCurrent
                        ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/40 ring-1 ring-teal-600'
                        : 'border-stone-200 dark:border-slate-800 bg-stone-50/50 dark:bg-slate-950/50 hover:border-teal-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                        {String(idx + 1).padStart(2, '0')} · {item.chapterLabel}
                      </span>
                      {done && <Check className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />}
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{item.formatLabel}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
