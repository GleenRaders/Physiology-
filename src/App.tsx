import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PRESENTATION_DECK } from './data/presentationDeck';
import { clampSlideIndex } from './utils/studyLogic';
import { PresentationStage } from './components/PresentationStage';
import { LabsHub } from './components/LabsHub';
import { ErrataView } from './components/ErrataView';
import { QuizAndViva } from './components/QuizAndViva';
import { ProfSurvivalSheet } from './components/ProfSurvivalSheet';

type ActiveView = 'presentation' | 'labs' | 'errata' | 'quiz' | 'prof';

const STORAGE_SLIDES_DONE_KEY = 'renalPhysAtlas_slidesDone_v1';
const STORAGE_SLIDE_INDEX_KEY = 'renalPhysAtlas_slideIdx_v1';
const STORAGE_THEME_KEY = 'renalPhysAtlas_theme_v1';

const NAV_ITEMS: Array<{ id: ActiveView; label: string }> = [
  { id: 'presentation', label: 'Presentation' },
  { id: 'labs', label: 'Labs' },
  { id: 'errata', label: 'Slide Errata' },
  { id: 'quiz', label: 'Quiz & Viva' },
  { id: 'prof', label: 'Prof Sheet' },
];

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('presentation');
  const [recallMode, setRecallMode] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SLIDE_INDEX_KEY);
      const parsed = raw ? Number.parseInt(raw, 10) : 0;
      return Number.isNaN(parsed) ? 0 : clampSlideIndex(parsed, PRESENTATION_DECK.length);
    } catch {
      return 0;
    }
  });
  const [completedSlideIds, setCompletedSlideIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SLIDES_DONE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SLIDES_DONE_KEY, JSON.stringify(completedSlideIds));
    } catch {
      // ignore storage quota errors
    }
  }, [completedSlideIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SLIDE_INDEX_KEY, String(currentSlideIndex));
    } catch {
      // ignore storage quota errors
    }
  }, [currentSlideIndex]);

  const toggleCompleteSlide = (slideId: string) => {
    setCompletedSlideIds((prev) =>
      prev.includes(slideId) ? prev.filter((id) => id !== slideId) : [...prev, slideId]
    );
  };

  const navigateToView = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] dark:bg-[#0B1117] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Strict 3-Zone Top Navigation Bar (56px tall on mobile — well under 15% sticky cap) */}
      <header className="sticky top-0 z-40 h-14 border-b border-stone-200/90 dark:border-slate-800 bg-[#FAF8F4]/95 dark:bg-[#0F1720]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-element Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setCurrentSlideIndex(0);
              navigateToView('presentation');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            Renal Physiology Atlas
          </a>

          {/* Zone 2: 5 Concise Single-Line Text Navigation Links */}
          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToView(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-teal-700 dark:text-teal-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-teal-700 dark:bg-teal-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme Icon + 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={darkMode ? 'Light Mode' : 'Night Mode'}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-600 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => navigateToView(activeView === 'quiz' ? 'prof' : 'quiz')}
              className="rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeView === 'quiz' ? 'Survival Sheet' : 'Take Exam Quiz'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-stone-200/70 dark:hover:bg-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-stone-200 dark:border-slate-800 bg-[#FAF8F4] dark:bg-[#0F1720] px-4 py-3 shadow-lg">
            <nav aria-label="Mobile sections" className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToView(item.id)}
                    className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-stone-200/60 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-800 px-3 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-stone-200/60 dark:hover:bg-slate-800 cursor-pointer"
              >
                {darkMode ? <Sun className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span>{darkMode ? 'Light Mode' : 'Night Mode'}</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8 py-3 sm:py-5">
        {/* VIEW 1: KEYNOTE PRESENTATION STAGE */}
        {activeView === 'presentation' && (
          <PresentationStage
            currentIndex={currentSlideIndex}
            onChangeIndex={setCurrentSlideIndex}
            recallMode={recallMode}
            onToggleRecallMode={() => setRecallMode((r) => !r)}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            completedSlideIds={completedSlideIds}
            onToggleCompleteSlide={toggleCompleteSlide}
            onOpenProfSheet={() => navigateToView('prof')}
            onOpenQuiz={() => navigateToView('quiz')}
            onOpenErrata={() => navigateToView('errata')}
          />
        )}

        {/* VIEW 2: INTERACTIVE LABS HUB */}
        {activeView === 'labs' && <LabsHub />}

        {/* VIEW 3: SLIDE ERRATA */}
        {activeView === 'errata' && <ErrataView />}

        {/* VIEW 4: QUIZ & VIVA */}
        {activeView === 'quiz' && <QuizAndViva />}

        {/* VIEW 5: PROF EXAM SURVIVAL SHEET */}
        {activeView === 'prof' && <ProfSurvivalSheet />}
      </main>

      <footer className="no-print border-t border-stone-200/80 dark:border-slate-800 mt-8 py-4">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>Renal Physiology Atlas · Items 3.1 &amp; 3.2 (Dr Farjana Kabir, Rajshahi Medical College)</p>
          <p>100% Verbatim Slide Preservation · PC, Tablet &amp; Smartphone</p>
        </div>
      </footer>
    </div>
  );
}
