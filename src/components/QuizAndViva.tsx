import { useState } from 'react';
import { RotateCcw, CheckCircle2, XCircle, Eye, EyeOff } from 'lucide-react';
import { QUIZ_QUESTIONS, VIVA_FLASHCARDS } from '../data/lecturesData';
import { evaluateQuiz } from '../utils/studyLogic';

export function QuizAndViva() {
  const [subTab, setSubTab] = useState<'mcq' | 'viva'>('mcq');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showMissedOnly, setShowMissedOnly] = useState(false);
  const [revealedViva, setRevealedViva] = useState<Record<string, boolean>>({});

  const stats = evaluateQuiz(answers, QUIZ_QUESTIONS);
  const displayedQuestions = showMissedOnly
    ? QUIZ_QUESTIONS.filter(
        (q) => typeof answers[q.id] === 'number' && answers[q.id] !== q.correctIndex
      )
    : QUIZ_QUESTIONS;

  const toggleVivaCard = (id: string) => {
    setRevealedViva((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllViva = (open: boolean) => {
    const next: Record<string, boolean> = {};
    VIVA_FLASHCARDS.forEach((c) => {
      next[c.id] = open;
    });
    setRevealedViva(next);
  };

  return (
    <section aria-labelledby="quiz-heading" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-stone-200 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
            Active Testing · High Term &amp; Prof Oral Exam Drill (Items 3.1 &amp; 3.2)
          </p>
          <h2 id="quiz-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Renal Exam MCQ Quiz &amp; Viva Practice
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Practice mode"
          className="flex items-center gap-1 rounded-xl bg-stone-200/70 dark:bg-slate-800 p-1 w-fit"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'mcq'}
            onClick={() => setSubTab('mcq')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'mcq'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {QUIZ_QUESTIONS.length}-Question MCQ Quiz
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'viva'}
            onClick={() => setSubTab('viva')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'viva'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {VIVA_FLASHCARDS.length} Viva-Voce Questions
          </button>
        </div>
      </div>

      {subTab === 'mcq' ? (
        <div className="space-y-5">
          {/* Score Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Score</p>
                <p
                  data-testid="quiz-score"
                  className="font-mono tabular-nums text-lg font-bold text-slate-900 dark:text-slate-100"
                >
                  {stats.correctCount} / {stats.totalCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Answered</p>
                <p className="font-mono tabular-nums text-lg font-semibold text-slate-700 dark:text-slate-300">
                  {stats.answeredCount} / {stats.totalCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy</p>
                <p className="font-mono tabular-nums text-lg font-semibold text-teal-700 dark:text-teal-400">
                  {stats.accuracyPercent}%
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMissedOnly((v) => !v)}
                className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  showMissedOnly
                    ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300'
                    : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-600'
                }`}
              >
                {showMissedOnly ? 'Showing Missed Only' : 'Filter Missed'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setShowMissedOnly(false);
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry Quiz</span>
              </button>
            </div>
          </div>

          {displayedQuestions.length === 0 ? (
            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                No missed questions right now.
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Turn off the missed filter to review all {QUIZ_QUESTIONS.length} questions.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {displayedQuestions.map((q) => {
                const qIndex = QUIZ_QUESTIONS.findIndex((item) => item.id === q.id);
                const selected = answers[q.id];
                const isAnswered = typeof selected === 'number';
                const isCorrect = selected === q.correctIndex;

                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">
                        Question {String(qIndex + 1).padStart(2, '0')}
                      </span>
                      <span>{q.source}</span>
                    </div>
                    <h3 className="text-[15px] sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-3.5">
                      {q.question}
                    </h3>

                    <div className="grid gap-2">
                      {q.options.map((opt, oIdx) => {
                        const letter = String.fromCharCode(65 + oIdx);
                        const isPicked = selected === oIdx;
                        const isRightOption = oIdx === q.correctIndex;

                        let btnStyle =
                          'border-stone-200 dark:border-slate-800 bg-stone-50/70 dark:bg-slate-950/60 text-slate-800 dark:text-slate-200 hover:border-teal-600 hover:bg-teal-50/40 dark:hover:bg-teal-950/30';

                        if (isAnswered) {
                          if (isRightOption) {
                            btnStyle =
                              'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100';
                          } else if (isPicked && !isRightOption) {
                            btnStyle =
                              'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100';
                          } else {
                            btnStyle =
                              'border-stone-200/70 dark:border-slate-800/70 bg-stone-50/40 dark:bg-slate-950/30 text-slate-500 dark:text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.id]: oIdx,
                              }))
                            }
                            className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                              isAnswered ? 'cursor-default' : 'cursor-pointer'
                            } ${btnStyle}`}
                          >
                            <span>
                              <span className="font-mono font-semibold mr-2">{letter}.</span>
                              {opt}
                            </span>
                            {isAnswered && isRightOption && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                            )}
                            {isAnswered && isPicked && !isRightOption && (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`mt-3 rounded-lg border px-3.5 py-2.5 text-sm leading-relaxed ${
                          isCorrect
                            ? 'border-teal-200 dark:border-teal-900 bg-teal-50/60 dark:bg-teal-950/30 text-teal-900 dark:text-teal-200'
                            : 'border-rose-200 dark:border-rose-900 bg-rose-50/60 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                        }`}
                      >
                        <strong className="font-semibold mr-1.5">
                          {isCorrect ? 'Correct.' : 'Review:'}
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Speak your oral answer aloud first, then tap to reveal the concise Prof exam model answer.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => revealAllViva(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-stone-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reveal All</span>
              </button>
              <button
                type="button"
                onClick={() => revealAllViva(false)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-stone-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-600 cursor-pointer whitespace-nowrap"
              >
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hide All</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VIVA_FLASHCARDS.map((card, idx) => {
              const isOpen = Boolean(revealedViva[card.id]);
              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">
                        Viva {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{card.topic}</span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {card.examinerQuestion}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800">
                    {isOpen ? (
                      <div className="space-y-3">
                        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {card.modelAnswer}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleVivaCard(card.id)}
                          className="text-xs font-semibold text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300 cursor-pointer"
                        >
                          Hide Answer
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleVivaCard(card.id)}
                        className="min-h-[40px] w-full rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/80 px-3 py-2 text-xs font-semibold text-teal-700 dark:text-teal-300 hover:border-teal-600 transition-colors cursor-pointer"
                      >
                        Show Model Viva Answer
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
