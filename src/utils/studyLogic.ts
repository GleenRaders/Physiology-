export interface MasteryStats {
  completedCount: number;
  totalCount: number;
  percentage: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface QuizEvaluation {
  answeredCount: number;
  correctCount: number;
  totalCount: number;
  accuracyPercent: number;
  isComplete: boolean;
}

export interface SearchableSlideRef {
  id: string;
  title: string;
  chapterLabel: string;
  searchText: string;
}

export interface DualCapillaryInputs {
  /** Mean arterial pressure in mmHg (60 - 170) */
  mapMmHg: number;
  /** Afferent arteriolar tone: -2 (dilated) to +2 (constricted) */
  afferentTone: number;
  /** Efferent arteriolar tone: -2 (dilated) to +2 (constricted) */
  efferentTone: number;
  /** Whether renal autoregulation is active */
  autoregulationOn: boolean;
}

export interface DualCapillaryState {
  effectiveMapMmHg: number;
  glomerularPressureMmHg: number;
  peritubularPressureMmHg: number;
  netFiltrationPressureMmHg: number;
  gfrMlMin: number;
  rbfMlMin: number;
  reabsorptionDrive: 'Low' | 'Optimal' | 'Enhanced';
  statusLabel: string;
  statusTone: 'nominal' | 'warning' | 'alert';
  summary: string;
}

export interface JgaFeedbackInputs {
  /** Luminal NaCl delivery at Macula Densa (% of normal, 40 - 150) */
  maculaNaclPercent: number;
  /** Arterial pressure entering afferent arteriole (mmHg, 65 - 140) */
  arterialPressureMmHg: number;
  /** Whether RAAS (Angiotensin II) is intact (false simulates ACE inhibitor) */
  raasIntact: boolean;
}

export interface JgaFeedbackState {
  maculaState: 'Stimulated (Low NaCl)' | 'Baseline (Normal NaCl)' | 'Suppressed (High NaCl)';
  lacisSignal: 'High Relay' | 'Baseline' | 'Inhibitory Relay';
  reninReleaseLevel: 'High' | 'Normal' | 'Suppressed';
  angiotensinIILevel: 'High' | 'Normal' | 'Blocked' | 'Low';
  efferentState: 'Constricted' | 'Normal' | 'Dilated';
  afferentState: 'Dilated' | 'Normal' | 'Constricted';
  estimatedGfrMlMin: number;
  gfrStatusTone: 'nominal' | 'warning' | 'alert';
  summary: string;
}

export interface NephronAgingState {
  ageYears: number;
  baselineNephronsPerKidney: number;
  remainingNephronsPerKidney: number;
  percentRemaining: number;
  percentLostSince40: number;
  adaptiveState: string;
  statusTone: 'nominal' | 'warning' | 'alert';
  summary: string;
}

export function calculateMastery(completedIds: string[], totalModuleIds: string[]): MasteryStats {
  const validSet = new Set(totalModuleIds);
  const uniqueCompleted = new Set(completedIds.filter((id) => validSet.has(id)));
  const totalCount = totalModuleIds.length;
  const completedCount = uniqueCompleted.size;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  return { completedCount, totalCount, percentage };
}

export function evaluateQuiz(
  answers: Record<string, number>,
  questions: QuizQuestion[]
): QuizEvaluation {
  const totalCount = questions.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    const selected = answers[q.id];
    if (typeof selected === 'number') {
      answeredCount += 1;
      if (selected === q.correctIndex) {
        correctCount += 1;
      }
    }
  }

  const accuracyPercent = answeredCount === 0 ? 0 : Math.round((correctCount / answeredCount) * 100);
  return {
    answeredCount,
    correctCount,
    totalCount,
    accuracyPercent,
    isComplete: totalCount > 0 && answeredCount === totalCount,
  };
}

/**
 * Computes glomerular (normal ~60 mmHg) and peritubular (normal ~13 mmHg) capillary
 * hydrostatic pressures, RBF (normal 1100-1200 mL/min), and GFR (~125 mL/min)
 * grounded in Item 3.2 Slide 1 (Peculiarities of Renal Circulation).
 */
export function evaluateDualCapillaryState(inputs: DualCapillaryInputs): DualCapillaryState {
  const { mapMmHg, afferentTone, efferentTone, autoregulationOn } = inputs;
  const clampedMap = Math.max(60, Math.min(170, mapMmHg));

  // Autoregulation keeps renal hemodynamics nearly flat across 80-160 mmHg
  let effectiveMap = clampedMap;
  if (autoregulationOn) {
    if (clampedMap >= 80 && clampedMap <= 160) {
      effectiveMap = 100 + (clampedMap - 100) * 0.12;
    } else if (clampedMap < 80) {
      effectiveMap = 97.6 - (80 - clampedMap) * 1.15;
    } else {
      effectiveMap = 107.2 + (clampedMap - 160) * 1.1;
    }
  }

  const mapDelta = effectiveMap - 100;
  // Glomerular hydrostatic pressure baseline 60 mmHg:
  // Afferent constriction drops Pgc; Efferent constriction raises Pgc
  const rawPgc = 60 + mapDelta * 0.42 - afferentTone * 6.5 + efferentTone * 5.2;
  const glomerularPressureMmHg = Math.round(Math.max(25, Math.min(85, rawPgc)));

  // Peritubular hydrostatic pressure baseline 13 mmHg:
  // Both afferent and efferent constriction reduce downstream peritubular hydrostatic pressure
  const rawPpc = 13 + mapDelta * 0.14 - afferentTone * 1.8 - efferentTone * 2.4;
  const peritubularPressureMmHg = Math.round(Math.max(5, Math.min(28, rawPpc)));

  // Opposing forces (Bowman's ~18 + Glomerular colloid osmotic ~32 = 50 mmHg) -> NFP ~10 mmHg at baseline
  const netFiltrationPressureMmHg = Math.max(0, glomerularPressureMmHg - 50);
  const gfrMlMin = Math.round(Math.max(0, Math.min(190, netFiltrationPressureMmHg * 12.5)));

  // Total RBF baseline 1150 mL/min (1100-1200 mL/min both kidneys)
  const rawRbf = 1150 + mapDelta * 7.2 - afferentTone * 145 - efferentTone * 115;
  const rbfMlMin = Math.round(Math.max(350, Math.min(1650, rawRbf)));

  const reabsorptionDrive: DualCapillaryState['reabsorptionDrive'] =
    peritubularPressureMmHg <= 10 ? 'Enhanced' : peritubularPressureMmHg <= 16 ? 'Optimal' : 'Low';

  let statusLabel = 'Balanced Dual-Capillary Physiology';
  let statusTone: DualCapillaryState['statusTone'] = 'nominal';
  let summary =
    'High glomerular hydrostatic pressure (~60 mmHg) drives plasma filtration, while low peritubular hydrostatic pressure (~13 mmHg) favors rapid reabsorption of desirable substances from tubular filtrate back into blood.';

  if (glomerularPressureMmHg < 52 || gfrMlMin < 75) {
    statusLabel = 'Hypofiltration Risk · Low Glomerular Pressure';
    statusTone = 'alert';
    summary =
      'Glomerular hydrostatic pressure has fallen sharply below 60 mmHg, reducing Net Filtration Pressure and GFR. Notice how efferent arteriolar constriction (via Angiotensin II) helps restore glomerular pressure toward normal.';
  } else if (glomerularPressureMmHg > 68) {
    statusLabel = 'Glomerular Hyperfiltration · Elevated Pressure';
    statusTone = 'warning';
    summary =
      'Elevated glomerular capillary pressure above 68 mmHg increases GFR and filtration strain; when autoregulation is active within 80–160 mmHg, the kidney buffers arterial pressure surges to protect the glomerulus.';
  } else if (autoregulationOn && (clampedMap <= 85 || clampedMap >= 145)) {
    statusLabel = 'Autoregulation Active · GFR Stabilized';
    statusTone = 'nominal';
    summary =
      'Despite systemic blood pressure shifts, intrinsic renal autoregulation stabilizes glomerular capillary pressure near 60 mmHg and total RBF near 1100–1200 mL/min to maintain normal GFR.';
  }

  return {
    effectiveMapMmHg: Math.round(effectiveMap),
    glomerularPressureMmHg,
    peritubularPressureMmHg,
    netFiltrationPressureMmHg,
    gfrMlMin,
    rbfMlMin,
    reabsorptionDrive,
    statusLabel,
    statusTone,
    summary,
  };
}

/**
 * Evaluates Juxtaglomerular Apparatus (JGA) & Tubuloglomerular Feedback + RAAS response
 * grounded in Item 3.2 Slides 4-9.
 */
export function evaluateJgaFeedback(inputs: JgaFeedbackInputs): JgaFeedbackState {
  const { maculaNaclPercent, arterialPressureMmHg, raasIntact } = inputs;
  const lowNacl = maculaNaclPercent < 85;
  const highNacl = maculaNaclPercent > 115;
  const lowBp = arterialPressureMmHg < 90;

  if (lowNacl || lowBp) {
    const maculaState = lowNacl ? 'Stimulated (Low NaCl)' : 'Baseline (Normal NaCl)';
    const lacisSignal = 'High Relay';
    const reninReleaseLevel = 'High';
    const angiotensinIILevel = raasIntact ? 'High' : 'Blocked';
    const efferentState = raasIntact ? 'Constricted' : 'Dilated';
    const afferentState = 'Dilated';

    // When RAAS is intact, efferent constriction restores GFR close to normal (~118-125)
    // When RAAS is blocked (e.g. ACE inhibitor), GFR drops significantly
    const pressurePenalty = Math.max(0, (95 - arterialPressureMmHg) * 0.95);
    const naclPenalty = Math.max(0, (90 - maculaNaclPercent) * 0.55);
    const rawDrop = pressurePenalty + naclPenalty;
    const estimatedGfrMlMin = Math.round(
      Math.max(45, raasIntact ? 125 - rawDrop * 0.22 : 125 - rawDrop * 0.95)
    );

    return {
      maculaState,
      lacisSignal,
      reninReleaseLevel,
      angiotensinIILevel,
      efferentState,
      afferentState,
      estimatedGfrMlMin,
      gfrStatusTone: raasIntact ? 'nominal' : 'alert',
      summary: raasIntact
        ? 'Decreased luminal NaCl load stimulates Macula Densa chemoreceptors → Lacis (extraglomerular mesangial) cells relay signals to JG cells → Renin granules release Renin → Angiotensin I → Angiotensin II constricts efferent arterioles, raising glomerular hydrostatic pressure to return GFR toward normal.'
        : 'Macula Densa and JG cells still release high Renin, but blocking Angiotensin II formation prevents efferent arteriolar constriction — glomerular hydrostatic pressure cannot recover and GFR falls sharply.',
    };
  }

  if (highNacl) {
    return {
      maculaState: 'Suppressed (High NaCl)',
      lacisSignal: 'Inhibitory Relay',
      reninReleaseLevel: 'Suppressed',
      angiotensinIILevel: raasIntact ? 'Low' : 'Blocked',
      efferentState: 'Normal',
      afferentState: 'Constricted',
      estimatedGfrMlMin: 122,
      gfrStatusTone: 'warning',
      summary:
        'Excessive NaCl delivery to the Macula Densa suppresses Renin release and triggers afferent arteriolar constriction (tubuloglomerular feedback), bringing elevated GFR safely back down toward normal.',
    };
  }

  return {
    maculaState: 'Baseline (Normal NaCl)',
    lacisSignal: 'Baseline',
    reninReleaseLevel: 'Normal',
    angiotensinIILevel: raasIntact ? 'Normal' : 'Blocked',
    efferentState: 'Normal',
    afferentState: 'Normal',
    estimatedGfrMlMin: 125,
    gfrStatusTone: 'nominal',
    summary:
      'Normal NaCl delivery at the thick ascending limb Macula Densa maintains steady baseline JGA tone, balanced afferent/efferent resistance, and normal GFR (~125 mL/min).',
  };
}

/**
 * Models nephron count over aging based strictly on Item 3.1 Slide 8:
 * Each kidney has 800,000 to 1,000,000 nephrons; cannot regenerate new nephrons;
 * after age 40, functioning nephrons decrease ~10% every 10 years -> 40% fewer by age 80.
 */
export function evaluateNephronAging(ageYears: number, baselinePerKidney = 1_000_000): NephronAgingState {
  const clampedAge = Math.max(20, Math.min(90, Math.round(ageYears)));
  const yearsPast40 = Math.max(0, clampedAge - 40);
  // 10% loss per 10 years (1% per year after age 40, matching slide's 40% loss at age 80)
  const percentLostSince40 = Math.min(50, Math.round(yearsPast40));
  const percentRemaining = 100 - percentLostSince40;
  const remainingNephronsPerKidney = Math.round((baselinePerKidney * percentRemaining) / 100);

  if (clampedAge <= 40) {
    return {
      ageYears: clampedAge,
      baselineNephronsPerKidney: baselinePerKidney,
      remainingNephronsPerKidney,
      percentRemaining,
      percentLostSince40,
      adaptiveState: 'Full Peak Complement',
      statusTone: 'nominal',
      summary:
        'Each human kidney holds ~800,000 to 1,000,000 functioning nephrons. Because the kidney cannot regenerate new nephrons, protecting nephron reserve early in life is vital.',
    };
  }

  if (clampedAge < 70) {
    return {
      ageYears: clampedAge,
      baselineNephronsPerKidney: baselinePerKidney,
      remainingNephronsPerKidney,
      percentRemaining,
      percentLostSince40,
      adaptiveState: 'Mild Decline · Full Compensation',
      statusTone: 'nominal',
      summary: `After age 40, functioning nephrons decline by ~10% per decade (${percentLostSince40}% lost by age ${clampedAge}). Adaptive hypertrophy in remaining nephrons easily maintains normal water, electrolyte, and waste excretion.`,
    };
  }

  return {
    ageYears: clampedAge,
    baselineNephronsPerKidney: baselinePerKidney,
    remainingNephronsPerKidney,
    percentRemaining,
    percentLostSince40,
    adaptiveState: clampedAge >= 80 ? '40%+ Loss · Adaptive Hypertrophy Active' : 'Moderate Decline · Compensated',
    statusTone: 'warning',
    summary: `By age ${clampedAge}, roughly ${percentLostSince40}% fewer functioning nephrons remain compared to age 40. This normal age-related loss is not life-threatening because adaptive changes in the surviving nephrons maintain fluid and electrolyte homeostasis.`,
  };
}

/**
 * Clamps a presentation slide index within valid bounds [0, total - 1].
 */
export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(index, totalSlides - 1));
}

export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex + 1, totalSlides);
}

export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex - 1, totalSlides);
}

export function searchPresentationSlides<T extends SearchableSlideRef>(
  slides: T[],
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return slides;
  return slides.filter(
    (slide) =>
      slide.title.toLowerCase().includes(q) ||
      slide.chapterLabel.toLowerCase().includes(q) ||
      slide.searchText.toLowerCase().includes(q)
  );
}
