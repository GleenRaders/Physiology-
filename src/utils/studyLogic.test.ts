import test from 'node:test';
import assert from 'node:assert/strict';
import { VERBATIM_SLIDES, ERRATA_ITEMS, QUIZ_QUESTIONS, VIVA_FLASHCARDS } from '../data/lecturesData';
import { PRESENTATION_DECK } from '../data/presentationDeck';
import {
  calculateMastery,
  clampSlideIndex,
  evaluateDualCapillaryState,
  evaluateJgaFeedback,
  evaluateNephronAging,
  evaluateQuiz,
  getNextSlideIndex,
  getPrevSlideIndex,
  searchPresentationSlides,
  type QuizQuestion,
} from './studyLogic';

test('calculateMastery handles duplicates and invalid IDs', () => {
  const result = calculateMastery(['s1', 's1', 's2', 'invalid'], ['s1', 's2', 's3', 's4']);
  assert.equal(result.completedCount, 2);
  assert.equal(result.totalCount, 4);
  assert.equal(result.percentage, 50);
});

test('evaluateQuiz scores answers accurately', () => {
  const questions: QuizQuestion[] = [
    { id: 'q1', question: 'Q1', options: ['A', 'B'], correctIndex: 1, explanation: '', source: '' },
    { id: 'q2', question: 'Q2', options: ['A', 'B'], correctIndex: 0, explanation: '', source: '' },
    { id: 'q3', question: 'Q3', options: ['A', 'B'], correctIndex: 0, explanation: '', source: '' },
  ];

  const partial = evaluateQuiz({ q1: 1, q2: 1 }, questions);
  assert.equal(partial.answeredCount, 2);
  assert.equal(partial.correctCount, 1);
  assert.equal(partial.accuracyPercent, 50);
  assert.equal(partial.isComplete, false);

  const complete = evaluateQuiz({ q1: 1, q2: 0, q3: 0 }, questions);
  assert.equal(complete.correctCount, 3);
  assert.equal(complete.accuracyPercent, 100);
  assert.equal(complete.isComplete, true);
});

test('evaluateDualCapillaryState returns exact baseline pressures (60 mmHg & 13 mmHg)', () => {
  const baseline = evaluateDualCapillaryState({
    mapMmHg: 100,
    afferentTone: 0,
    efferentTone: 0,
    autoregulationOn: true,
  });
  assert.equal(baseline.glomerularPressureMmHg, 60);
  assert.equal(baseline.peritubularPressureMmHg, 13);
  assert.equal(baseline.rbfMlMin, 1150);
  assert.equal(baseline.gfrMlMin, 125);
  assert.equal(baseline.statusTone, 'nominal');

  // Efferent constriction elevates glomerular pressure while lowering peritubular pressure
  const efferentConstrict = evaluateDualCapillaryState({
    mapMmHg: 100,
    afferentTone: 0,
    efferentTone: 2,
    autoregulationOn: true,
  });
  assert.ok(efferentConstrict.glomerularPressureMmHg > baseline.glomerularPressureMmHg);
  assert.ok(efferentConstrict.peritubularPressureMmHg < baseline.peritubularPressureMmHg);

  // Autoregulation keeps GFR steadier than unbuffered MAP swings at 150 mmHg
  const autoHigh = evaluateDualCapillaryState({
    mapMmHg: 150,
    afferentTone: 0,
    efferentTone: 0,
    autoregulationOn: true,
  });
  const noAutoHigh = evaluateDualCapillaryState({
    mapMmHg: 150,
    afferentTone: 0,
    efferentTone: 0,
    autoregulationOn: false,
  });
  assert.ok(autoHigh.glomerularPressureMmHg < noAutoHigh.glomerularPressureMmHg);
});

test('evaluateJgaFeedback triggers Renin and efferent constriction on low NaCl delivery', () => {
  const lowNacl = evaluateJgaFeedback({
    maculaNaclPercent: 60,
    arterialPressureMmHg: 80,
    raasIntact: true,
  });
  assert.equal(lowNacl.maculaState, 'Stimulated (Low NaCl)');
  assert.equal(lowNacl.reninReleaseLevel, 'High');
  assert.equal(lowNacl.angiotensinIILevel, 'High');
  assert.equal(lowNacl.efferentState, 'Constricted');
  assert.ok(lowNacl.estimatedGfrMlMin >= 110);

  // Blocking RAAS causes GFR to drop markedly
  const raasBlocked = evaluateJgaFeedback({
    maculaNaclPercent: 60,
    arterialPressureMmHg: 80,
    raasIntact: false,
  });
  assert.equal(raasBlocked.angiotensinIILevel, 'Blocked');
  assert.ok(raasBlocked.estimatedGfrMlMin < lowNacl.estimatedGfrMlMin);
});

test('evaluateNephronAging models 10% loss per decade after age 40 (40% fewer at age 80)', () => {
  const age30 = evaluateNephronAging(30, 1_000_000);
  assert.equal(age30.percentRemaining, 100);
  assert.equal(age30.percentLostSince40, 0);

  const age40 = evaluateNephronAging(40, 1_000_000);
  assert.equal(age40.remainingNephronsPerKidney, 1_000_000);

  const age80 = evaluateNephronAging(80, 1_000_000);
  assert.equal(age80.percentLostSince40, 40);
  assert.equal(age80.percentRemaining, 60);
  assert.equal(age80.remainingNephronsPerKidney, 600_000);
});

test('slide navigation helpers clamp bounds and filter keywords cleanly', () => {
  assert.equal(clampSlideIndex(-3, 20), 0);
  assert.equal(clampSlideIndex(45, 20), 19);
  assert.equal(getNextSlideIndex(19, 20), 19);
  assert.equal(getPrevSlideIndex(0, 20), 0);

  const sample = [
    { id: '1', title: 'Juxtaglomerular Apparatus', chapterLabel: 'JGA', searchText: 'macula densa renin lacis' },
    { id: '2', title: 'Cortical vs Juxtamedullary', chapterLabel: 'Nephrons', searchText: 'vasa recta 85% 15%' },
  ];
  assert.equal(searchPresentationSlides(sample, 'macula').length, 1);
  assert.equal(searchPresentationSlides(sample, 'vasa recta')[0].id, '2');
  assert.equal(searchPresentationSlides(sample, '   ').length, 2);
});

test('all 30 source PDF slides (Item 3.1 S1-21 & Item 3.2 S1-9) exist verbatim and are mapped in PRESENTATION_DECK', () => {
  const allSlideIds = Object.keys(VERBATIM_SLIDES);
  assert.equal(allSlideIds.length, 30);

  const mappedIds = new Set(PRESENTATION_DECK.flatMap((s) => s.verbatimSlideIds));
  for (const id of allSlideIds) {
    assert.ok(mappedIds.has(id), `Expected verbatim slide ${id} to be mapped in PRESENTATION_DECK`);
  }

  assert.ok(ERRATA_ITEMS.length >= 12);
  assert.equal(QUIZ_QUESTIONS.length, 15);
  assert.equal(VIVA_FLASHCARDS.length, 10);
});

