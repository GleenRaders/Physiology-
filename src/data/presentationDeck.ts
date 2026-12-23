import {
  VERBATIM_SLIDES,
  type MedicalImageKey,
  type SlideCallout,
  type VerbatimSlide,
} from './lecturesData';
import type { SearchableSlideRef } from '../utils/studyLogic';

export type DeckSlideKind =
  | 'cover'
  | 'anatomy'
  | 'curtain'
  | 'versus'
  | 'cascade'
  | 'stack'
  | 'lab'
  | 'quickcheck';

export type RenalLabId = 'aging' | 'nephronTypes' | 'vascularTree' | 'dualCapillary' | 'jgaRaas';

export interface AnatomyHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  metric: string;
  headline: string;
  detail: string;
  examNote?: string;
}

export interface CurtainItem {
  id: string;
  kicker: string;
  heading: string;
  metric?: string;
  body: string;
  pearl?: string;
}

export interface VersusSide {
  id: string;
  label: string;
  badge: string;
  tone: 'teal' | 'rose' | 'amber' | 'indigo';
  headline: string;
  points: Array<{ title: string; detail: string }>;
}

export interface CascadeTrack {
  id: string;
  title: string;
  subtitle: string;
  steps: Array<{
    label: string;
    detail: string;
    highlight?: boolean;
  }>;
}

export interface VeilCard {
  id: string;
  kicker: string;
  prompt: string;
  answerHeadline: string;
  answerDetail: string;
}

export interface QuickCheckItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface PresentationSlide {
  id: string;
  chapterCode: string;
  chapterLabel: string;
  formatLabel: string;
  kind: DeckSlideKind;
  title: string;
  subtitle: string;
  sourceNote: string;
  verbatimSlideIds: string[];
  callouts: SlideCallout[];
  figureKey?: MedicalImageKey;
  hotspots?: AnatomyHotspot[];
  curtains?: CurtainItem[];
  versus?: {
    left: VersusSide;
    right: VersusSide;
    trapCallout: string;
  };
  cascades?: CascadeTrack[];
  veilCards?: VeilCard[];
  labId?: RenalLabId;
  quickChecks?: QuickCheckItem[];
}

export const PRESENTATION_DECK: PresentationSlide[] = [
  // =========================================================================
  // 00 · COVER
  // =========================================================================
  {
    id: 'slide-01-cover',
    chapterCode: '00',
    chapterLabel: 'Overview',
    formatLabel: 'Cover Slide',
    kind: 'cover',
    title: 'Renal Physiology Atlas',
    subtitle:
      'Complete interactive MBBS study deck for Items 3.1 & 3.2 (Dr Farjana Kabir, Rajshahi Medical College): Kidney Functions, Nephron Structure & Types, Renal Circulation Peculiarities, and the Juxtaglomerular Apparatus.',
    sourceNote: 'Item 3.1 (21 slides) · Item 3.2 (9 slides) · 100% Verbatim + 14 Errata Audited',
    verbatimSlideIds: ['item31-s1'],
    callouts: [
      {
        kind: 'explanation',
        title: 'How to Master These 2 Lectures Fast',
        body: [
          'Every slide includes three instant tabs: Visual (interactive diagrams, seesaw comparisons, auto-play cascades, and live SVG labs), Original (100% unaltered verbatim text from all 30 source slides), and Notes (verified slide errata, mechanisms, and Prof exam mnemonics).',
          'Use Recall Blur in the Original tab to test yourself on high-yield numbers (150 g, 800k–1M nephrons, 1100–1200 mL/min, 60 vs. 13 mmHg, 85% vs. 15%) before your exam.',
        ],
      },
    ],
    figureKey: 'renalSystemPlate',
  },

  // =========================================================================
  // 01 · GROSS ANATOMY & FUNCTIONS
  // =========================================================================
  {
    id: 'slide-02-gross-anatomy',
    chapterCode: '01',
    chapterLabel: 'Kidney & Functions',
    formatLabel: 'Anatomy Hotspot Explorer',
    kind: 'anatomy',
    title: 'Urinary System & Gross Kidney Organization',
    subtitle:
      'Click each numbered pin (or step Next Pin) to explore the retroperitoneal kidneys, hilum, cortex, medullary pyramids, calyces, and urinary tract.',
    sourceNote: 'Item 3.1 · Slides 2–5 (Guyton Figure 26.2)',
    verbatimSlideIds: ['item31-s2', 'item31-s3', 'item31-s4', 'item31-s5'],
    figureKey: 'renalSystemPlate',
    hotspots: [
      {
        id: 'pin-retroperitoneal',
        label: 'Paired Kidneys',
        xPercent: 14,
        yPercent: 31,
        metric: '150 g each',
        headline: 'Retroperitoneal Excretory & Regulatory Organs',
        detail:
          'The two kidneys lie on the posterior abdominal wall outside the peritoneal cavity (retroperitoneal). Each weighs ~150 grams and performs its core role by filtering plasma and removing substances at variable rates depending on body needs.',
        examNote: 'Viva check: Kidney is NOT only excretory — always emphasize it is a vital REGULATORY organ.',
      },
      {
        id: 'pin-hilum',
        label: 'Medial Hilum',
        xPercent: 61,
        yPercent: 48,
        metric: 'Vascular & Pelvic Gateway',
        headline: 'Indented Medial Border (Renal Hilum)',
        detail:
          'The medial indentation through which the renal artery, renal vein, lymphatics, nerves, and the ureter (exiting from the renal pelvis) pass.',
        examNote: 'Slide 3 Errata: Original slide lists artery, vein, lymphatics & nerve but omits the URETER passing through the hilum.',
      },
      {
        id: 'pin-cortex-capsule',
        label: 'Capsule & Cortex',
        xPercent: 86,
        yPercent: 18,
        metric: '≥95% Renal Flow',
        headline: 'Tough Fibrous Capsule & Outer Renal Cortex',
        detail:
          'A tough fibrous capsule surrounds the kidney. Just beneath it lies the renal cortex housing all glomeruli, proximal/distal convoluted tubules, and receiving ≥95% of renal blood flow.',
      },
      {
        id: 'pin-medulla-calyces',
        label: 'Pyramids & Pelvis',
        xPercent: 76,
        yPercent: 52,
        metric: 'Papilla → Calyx → Pelvis',
        headline: 'Renal Medulla, Pyramids, Minor/Major Calyces & Pelvis',
        detail:
          'Cone-shaped renal pyramids form the medulla. Urine drains from collecting ducts at the renal papilla → minor calyx → major calyx → funnel-shaped renal pelvis → ureter.',
      },
      {
        id: 'pin-lower-tract',
        label: 'Bladder & Urethra',
        xPercent: 20,
        yPercent: 76,
        metric: '4 System Components',
        headline: 'Complete 4-Part Renal/Urinary System',
        detail:
          'Slide 2 lists all 4 components: (1) A pair of kidneys, (2) Ureters, (3) Urinary bladder, and (4) Urethra — storing and voiding formed urine.',
        examNote: 'Slide 3 Errata: Slide 3 accidentally drops the Urethra; always include all 4 parts on exams.',
      },
    ],
    callouts: [
      {
        kind: 'correction',
        title: 'Two Omissions Caught on Item 3.1 Slide 3',
        body: [
          '1) Slide 3 states "The kidney, the bladder, and the ureters make up the urinary system" — omitting the URETHRA that Slide 2 correctly included.',
          '2) Slide 3 lists structures passing through the hilum as "renal artery and vein, lymphatics, nerve" — omitting the URETER (renal pelvis).',
        ],
      },
      {
        kind: 'mnemonic',
        title: 'Hilum Structures From Anterior to Posterior: "V-A-U"',
        body: [
          'Remember V-A-U at the renal hilum (front to back): Renal Vein → Renal Artery → Ureter (renal pelvis), accompanied by lymphatics and nerves.',
        ],
      },
    ],
  },

  {
    id: 'slide-03-functions-hormones',
    chapterCode: '01',
    chapterLabel: 'Kidney & Functions',
    formatLabel: 'Smooth Curtain Reveals',
    kind: 'curtain',
    title: '9 Homeostatic Functions & 4 Renal Hormones',
    subtitle:
      'Tap each pillar to smoothly reveal how the kidneys maintain volume, osmolarity, blood pressure, pH, red blood cells, vitamin D, and fasting glucose.',
    sourceNote: 'Item 3.1 · Slides 6–7',
    verbatimSlideIds: ['item31-s6', 'item31-s7'],
    figureKey: 'kidneyVasculature',
    curtains: [
      {
        id: 'fn-excretion',
        kicker: 'Pillar 01 · Filtration & Clearance',
        heading: 'Urine Formation & Excretion of Wastes / Foreign Chemicals',
        metric: 'Functions 1–2',
        body: 'Forms and excretes urine while clearing metabolic waste products (urea, creatinine, uric acid, bilirubin metabolites) and foreign chemicals (drugs, toxins, food additives).',
      },
      {
        id: 'fn-fluid-bp',
        kicker: 'Pillar 02 · Fluid, Osmolarity & Pressure',
        heading: 'Water-Electrolyte Balance, Osmolarity & Arterial Pressure',
        metric: 'Functions 3–5',
        body: 'Matches intake to output for water and electrolytes, tightly regulates body fluid osmolarity (~280–300 mOsm/L), and governs long-term arterial blood pressure via sodium-water balance and the renin-angiotensin system.',
      },
      {
        id: 'fn-acid-glucose',
        kicker: 'Pillar 03 · Acid-Base & Metabolism',
        heading: 'Acid-Base Balance & Gluconeogenesis',
        metric: 'Functions 6 & 9',
        body: 'Excretes fixed acids (H⁺) and reabsorbs/generates HCO₃⁻ alongside the lungs to protect blood pH. During prolonged fasting, kidneys synthesize new glucose from amino acids (gluconeogenesis) rivaling the liver.',
      },
      {
        id: 'fn-hormones',
        kicker: 'Pillar 04 · Endocrine Quartet (Slide 7)',
        heading: 'Erythropoietin, Renin, Calcitriol & Prostaglandins',
        metric: 'Functions 7–8',
        body: 'Kidneys secrete (I) Erythropoietin (key stimulus for erythropoiesis), (II) Renin (RAAS activation), (III) 1,25-dihydroxycholecalciferol (calcitriol — active vitamin D for Ca²⁺ absorption), and (IV) Prostaglandins (local renal vasodilation).',
        pearl: 'Viva Trap: Renin is strictly an ENZYME (not a classical hormone), and prostaglandins act locally as autacoids!',
      },
    ],
    callouts: [
      {
        kind: 'mnemonic',
        title: 'Memorize All Kidney Functions with "A WET BED"',
        body: [
          'A = Acid-base balance · W = Water balance · E = Electrolyte & osmolarity balance · T = Toxin/waste removal & urine formation · B = Blood pressure (Renin) · E = Erythropoietin (RBC production) · D = Vitamin D (Calcitriol) + Gluconeogenesis & Prostaglandins.',
        ],
      },
      {
        kind: 'clinical',
        title: 'Why Chronic Kidney Disease (CKD) Causes Anemia & Bone Disease',
        body: [
          'Loss of renal interstitial cells drops Erythropoietin → normocytic normochromic anemia. Loss of 1α-hydroxylase drops 1,25-(OH)₂D₃ (calcitriol) → low intestinal Ca²⁺ absorption → secondary hyperparathyroidism and renal osteodystrophy.',
        ],
      },
    ],
  },

  {
    id: 'slide-04-aging-lab',
    chapterCode: '01',
    chapterLabel: 'Kidney & Functions',
    formatLabel: 'Embedded Interactive Lab',
    kind: 'lab',
    title: 'Nephron Complement & Aging Reserve Simulator',
    subtitle:
      'Slide age from 20 to 90 years to visualize non-regenerating nephron loss (10% per decade after age 40 → 40% fewer by age 80) and compensatory adaptation.',
    sourceNote: 'Item 3.1 · Slide 8',
    verbatimSlideIds: ['item31-s8'],
    labId: 'aging',
    callouts: [
      {
        kind: 'explanation',
        title: 'Why 800,000–1,000,000 Nephrons Have Massive Built-In Reserve',
        body: [
          'Because the human kidney cannot regenerate new nephrons, aging, injury, or disease permanently reduces total nephron number (~10% per decade after age 40).',
          'At age 80, ~40% fewer nephrons remain, yet surviving nephrons undergo adaptive hypertrophy so excretion of water, electrolytes, and waste remains normal unless severe disease intervenes.',
        ],
      },
      {
        kind: 'correction',
        title: 'Minor Grammar Note on Item 3.1 Slide 8',
        body: [
          'Original slide reads "cannot regenerate new nephron" and "thus, the age 80 years" → grammatically "new nephrons" and "thus, at age 80 years".',
        ],
      },
    ],
  },

  {
    id: 'slide-05-pitstop-1',
    chapterCode: '01',
    chapterLabel: 'Kidney & Functions',
    formatLabel: 'Quick-Check Pit Stop',
    kind: 'quickcheck',
    title: 'Checkpoint 1: Gross Kidney, Hormones & Aging',
    subtitle: 'Lock in the Chapter 01 Golden Numbers before diving into microscopic nephron anatomy.',
    sourceNote: 'Self-Test · Item 3.1 Slides 2–8',
    verbatimSlideIds: [],
    callouts: [],
    quickChecks: [
      {
        id: 'qc-1',
        prompt: 'Each human kidney weighs ~150 g and starts with 800,000–1,000,000 nephrons. By age 80, how many fewer functioning nephrons remain compared to age 40?',
        options: ['10% fewer', '25% fewer', '40% fewer'],
        correctIndex: 2,
        feedback: 'Correct! Functioning nephrons drop ~10% every 10 years after age 40 → 4 decades = 40% fewer nephrons by age 80.',
      },
      {
        id: 'qc-2',
        prompt: 'Which substance listed under "Hormones secreted by kidneys" is strictly a proteolytic enzyme?',
        options: ['Erythropoietin', 'Renin', 'Calcitriol'],
        correctIndex: 1,
        feedback: 'Spot on! Renin is a proteolytic enzyme secreted by JG cells (as confirmed on Item 3.2 Slide 7), though grouped in MBBS endocrine lists.',
      },
    ],
  },

  // =========================================================================
  // 02 · NEPHRON STRUCTURE
  // =========================================================================
  {
    id: 'slide-06-nephron-anatomy',
    chapterCode: '02',
    chapterLabel: 'Nephron Structure',
    formatLabel: 'Anatomy Hotspot Explorer',
    kind: 'anatomy',
    title: 'Complete Nephron Architecture & Segments',
    subtitle:
      'Inspect every segment of the structural and functional unit of the kidney across the Cortex and Medulla.',
    sourceNote: 'Item 3.1 · Slides 9–12 & 15 (Guyton Figure 26.4)',
    verbatimSlideIds: ['item31-s9', 'item31-s10', 'item31-s11', 'item31-s12', 'item31-s15'],
    figureKey: 'nephronSegments',
    hotspots: [
      {
        id: 'pin-corpuscle',
        label: 'Renal Corpuscle',
        xPercent: 25,
        yPercent: 23,
        metric: 'Glomerulus 200 μm',
        headline: 'Malpighian Corpuscle: Glomerulus + Bowman’s Capsule',
        detail:
          'A 200 μm tuft of glomerular capillaries supplied by the afferent arteriole and drained by the efferent arteriole, covered by visceral epithelial cells (podocytes) and encased in the outer parietal layer of Bowman’s capsule.',
        examNote: 'Errata (Slide 9): Spell it "Malpighian corpuscle" (NOT "Mulpighian").',
      },
      {
        id: 'pin-pct',
        label: 'Proximal Tubule',
        xPercent: 42,
        yPercent: 24,
        metric: 'Lies in Cortex',
        headline: 'Proximal Convoluted Tubule (PCT)',
        detail:
          'Receives initial filtrate directly from Bowman’s capsule and lies entirely within the renal cortex (followed by its straight/thick descending portion entering the medulla).',
      },
      {
        id: 'pin-henle-thin',
        label: 'Thin Loop & Hairpin',
        xPercent: 52,
        yPercent: 84,
        metric: 'Dips into Medulla',
        headline: 'Descending Limb, Hairpin Bend & Thin Ascending Limb',
        detail:
          'Dips down into the renal medulla. The walls of the descending limb and the lower end of the ascending limb are very thin — called the thin segment of the Loop of Henle.',
        examNote: 'Errata (Slide 9): Spell "descending" and "ascending" with "sc" (slide wrote "desending" / "asending").',
      },
      {
        id: 'pin-tal',
        label: 'Thick Ascending Limb',
        xPercent: 58,
        yPercent: 48,
        metric: 'Outer Medulla → Cortex',
        headline: 'Thick Segment of Ascending Limb',
        detail:
          'Wall thickens markedly in the outer medulla and ascends back into the renal cortex toward its own glomerulus of origin.',
      },
      {
        id: 'pin-md',
        label: 'Macula Densa',
        xPercent: 57,
        yPercent: 23,
        metric: 'End of TAL',
        headline: 'Macula Densa Plaque of Specialized Epithelial Cells',
        detail:
          'A dense plaque of specialized epithelial cells at the end of the thick ascending limb tucked right between the afferent and efferent arterioles to control nephron function.',
        examNote: 'Errata (Slide 13): Slide wrote "a plague of specialized cells" — correct word is PLAQUE!',
      },
      {
        id: 'pin-dct-cd',
        label: 'DCT & Collecting Duct',
        xPercent: 83,
        yPercent: 42,
        metric: '8–10 Tubules Join',
        headline: 'Distal Tubule → Connecting → Collecting Tubule & Duct',
        detail:
          'Beyond the macula densa lies the cortical distal tubule, connecting tubule, and cortical collecting tubule. 8–10 cortical collecting tubules coalesce into a collecting duct descending into the medulla as the medullary collecting duct.',
      },
    ],
    callouts: [
      {
        kind: 'correction',
        title: 'Spelling & Precision Fixes on Item 3.1 Slides 9, 10 & 13',
        body: [
          'Slide 9: "Mulpighian" → Malpighian corpuscle; "desending" → descending; "asending" → ascending.',
          'Slide 10: Title "Parts of a nephrons" → "Parts of a nephron".',
          'Slide 13: "plague of specialized epithelial cells" → PLAQUE of specialized epithelial cells.',
        ],
      },
      {
        kind: 'explanation',
        title: 'Two Layers of Bowman’s Capsule (Slide 15)',
        body: [
          'Visceral layer: Specialized podocytes hugging the glomerular capillaries to form part of the filtration barrier.',
          'Parietal layer: Outer simple squamous wall forming Bowman’s urinary space where ultrafiltrate first collects.',
        ],
      },
    ],
  },

  {
    id: 'slide-07-filtrate-cascade',
    chapterCode: '02',
    chapterLabel: 'Nephron Structure',
    formatLabel: 'Animated Signal Cascade',
    kind: 'cascade',
    title: 'Filtrate Journey: Glomerulus to Medullary Collecting Duct',
    subtitle:
      'Hit Auto-Play Flow to trace the exact 8-point sequential structure of a nephron from Item 3.1 Slides 12–14.',
    sourceNote: 'Item 3.1 · Slides 12–14',
    verbatimSlideIds: ['item31-s12', 'item31-s13', 'item31-s14'],
    figureKey: 'nephronSegments',
    cascades: [
      {
        id: 'filtrate-path',
        title: '8-Step Sequential Nephron Pathway',
        subtitle: 'Follow plasma ultrafiltrate from the 200 μm glomerular tuft down to the medullary collecting duct',
        steps: [
          {
            label: '1. Glomerulus (200 μm) & Bowman’s Capsule',
            detail: 'Blood enters via afferent arteriole into the 200 μm glomerular capillary tuft (drained by efferent arteriole); epithelial-covered capillaries sit encased in Bowman’s capsule.',
          },
          {
            label: '2. Proximal Convoluted Tubule (Cortex)',
            detail: 'Ultrafiltrate enters the proximal convoluted tubule located entirely in the renal cortex.',
          },
          {
            label: '3. Loop of Henle — Descending & Thin Ascending Limb',
            detail: 'Tubule dips into the renal medulla; the descending limb and lower end of the ascending limb have very thin walls (thin segment).',
          },
          {
            label: '4. Thick Segment of Ascending Limb',
            detail: 'Wall becomes much thicker as the ascending limb rises back toward the cortex (begins thickening in outer medulla).',
          },
          {
            label: '5. Macula Densa Plaque',
            detail: 'Short terminal segment of the thick ascending limb containing a plaque (not "plague"!) of specialized epithelial cells that regulate nephron function.',
            highlight: true,
          },
          {
            label: '6. Distal Tubule → Connecting → Collecting Duct',
            detail: 'Fluid flows into the cortical distal tubule → connecting tubule → cortical collecting tubule; 8–10 coalesce and run downward into the medulla as the medullary collecting duct → renal pelvis.',
          },
        ],
      },
    ],
    callouts: [
      {
        kind: 'correction',
        title: 'Clarifying Slides 13 & 14 Against Guyton Ch. 26',
        body: [
          'Slide 13 states the ascending limb thickens "after returning back to the cortex" — anatomically, the thick ascending limb begins in the OUTER MEDULLA and continues upward into the cortex.',
          'Slide 14 says "8–10 cortical collecting ducts join" — Guyton specifies 8–10 cortical collecting TUBULES join to form a single larger collecting DUCT that becomes the medullary collecting duct.',
        ],
      },
    ],
  },

  // =========================================================================
  // 03 · CORTICAL VS JUXTAMEDULLARY NEPHRONS
  // =========================================================================
  {
    id: 'slide-08-nephron-versus',
    chapterCode: '03',
    chapterLabel: 'Nephron Types',
    formatLabel: 'Split Versus / Tug-of-War Arena',
    kind: 'versus',
    title: 'Cortical vs. Juxtamedullary Nephrons',
    subtitle:
      'Toggle between both nephron types to watch the physiological balance beam tilt and compare all 7 Prof exam criteria side-by-side.',
    sourceNote: 'Item 3.1 · Slides 16–18 & 21 (Guyton Figure 26.5)',
    verbatimSlideIds: ['item31-s16', 'item31-s17', 'item31-s18', 'item31-s21'],
    versus: {
      left: {
        id: 'cortical',
        label: 'Cortical Nephron (85%)',
        badge: 'Outer Cortex · Majority Population',
        tone: 'teal',
        headline: 'Short Loop · Abundant Peritubular Network',
        points: [
          {
            title: 'Location & Proportion',
            detail: 'Glomeruli lie in the outer renal cortex; make up ~85% of total nephrons (Guyton cites 70–80%).',
          },
          {
            title: 'Loop of Henle & Capillaries',
            detail: 'Short loop of Henle penetrating only the outer medulla; surrounded by a LARGE peritubular capillary network.',
          },
          {
            title: 'Vasa Recta & Core Function',
            detail: 'Vasa recta ABSENT. Primary role: routine plasma filtration and bulk tubular reabsorption.',
          },
        ],
      },
      right: {
        id: 'juxtamedullary',
        label: 'Juxtamedullary Nephron (15%)',
        badge: 'Corticomedullary Junction · Concentrator',
        tone: 'indigo',
        headline: 'Long Deep Loop · Specialized Vasa Recta',
        points: [
          {
            title: 'Location & Proportion',
            detail: 'Glomeruli lie deep in the cortex near the medulla-cortex junction; make up ~15% of total nephrons (Guyton cites 20–30%).',
          },
          {
            title: 'Loop of Henle & Capillaries',
            detail: 'Very LONG loop of Henle plunging deep into the inner medulla; small typical peritubular network.',
          },
          {
            title: 'Vasa Recta & Core Function',
            detail: 'Vasa recta PRESENT (hairpin countercurrent exchangers). Essential for creating the medullary osmolar gradient to form concentrated urine.',
          },
        ],
      },
      trapCallout:
        'CRITICAL SLIDE 18 ERRATA: The lecture table says Cortical nephrons have "Thin segment only" in the ascending limb. In truth, cortical nephrons DO have a THICK ascending limb (ending at the macula densa) — it is their THIN ascending segment that is very short or absent!',
    },
    callouts: [
      {
        kind: 'correction',
        title: 'Critical Factual Error Caught on Item 3.1 Slide 18 Table',
        body: [
          'Row 5 of Slide 18 lists Cortical nephron ascending limb as "Thin segment only". That is physiologically inverted: EVERY nephron has a thick ascending limb (which forms the macula densa). Cortical nephrons have a very short/absent THIN ascending segment, whereas juxtamedullary nephrons have a long thin ascending segment PLUS a thick ascending segment.',
        ],
      },
      {
        kind: 'mnemonic',
        title: 'Ratio Nuance for Prof Viva',
        body: [
          'Write 85% Cortical / 15% Juxtamedullary as taught in your lecture table (matches Sembulingam & Ganong). If an external examiner quotes Guyton, calmly mention Guyton lists 70–80% vs. 20–30%.',
        ],
      },
    ],
  },

  {
    id: 'slide-09-nephron-types-lab',
    chapterCode: '03',
    chapterLabel: 'Nephron Types',
    formatLabel: 'Embedded Interactive Lab',
    kind: 'lab',
    title: 'Cortical vs. Juxtamedullary & Medullary Osmolar Gradient Lab',
    subtitle:
      'Switch nephron focus and hydration state to see how deep juxtamedullary loops + vasa recta build the 300 → 1200 mOsm/L corticomedullary gradient.',
    sourceNote: 'Item 3.1 · Slides 17–18, 21 & Item 3.2 · Slide 1',
    verbatimSlideIds: ['item31-s17', 'item31-s18', 'item31-s21'],
    labId: 'nephronTypes',
    callouts: [
      {
        kind: 'explanation',
        title: 'Why Medullary Blood Flow Must Stay ≤5% (Vasa Recta Protection)',
        body: [
          'If high-speed cortical blood flow rushed through the inner medulla, it would wash away the NaCl and urea gradient.',
          'Slow-flowing hairpin vasa recta (≤5% of RBF) supply oxygen to medullary tubules while exchanging solutes countercurrently so hyperosmolarity is preserved.',
        ],
      },
    ],
  },

  {
    id: 'slide-10-pitstop-2',
    chapterCode: '03',
    chapterLabel: 'Nephron Types',
    formatLabel: 'Quick-Check Pit Stop',
    kind: 'quickcheck',
    title: 'Checkpoint 2: Nephron Structure & Type Traps',
    subtitle: 'Test the two biggest exam traps from Item 3.1 Slides 9–18.',
    sourceNote: 'Self-Test · Item 3.1 Slides 9–18',
    verbatimSlideIds: [],
    callouts: [],
    quickChecks: [
      {
        id: 'qc-3',
        prompt: 'Which nephron type possesses long loops of Henle dipping into the inner medulla plus vasa recta to generate the medullary osmolar gradient?',
        options: ['Cortical nephrons (85%)', 'Juxtamedullary nephrons (15%)', 'Both equally'],
        correctIndex: 1,
        feedback: 'Exactly! Juxtamedullary nephrons (~15%) sit at the corticomedullary junction and pair deep loops of Henle with vasa recta.',
      },
      {
        id: 'qc-4',
        prompt: 'True or False: Cortical nephrons lack a thick ascending limb of the Loop of Henle.',
        options: ['True — thin segment only', 'False — they have a thick ascending limb (thin ascending is short/absent)', 'Only present after age 40'],
        correctIndex: 1,
        feedback: 'Correct! Watch out for the Slide 18 table slip — cortical nephrons definitely have a thick ascending limb ending at the macula densa.',
      },
    ],
  },

  // =========================================================================
  // 04 · RENAL CIRCULATION & PECULIARITIES
  // =========================================================================
  {
    id: 'slide-11-vascular-cascade',
    chapterCode: '04',
    chapterLabel: 'Renal Circulation',
    formatLabel: 'Animated Signal Cascade',
    kind: 'cascade',
    title: 'Complete Renal Vascular Tree: Abdominal Aorta to IVC',
    subtitle:
      'Auto-Play both the Arterial Inflow and Venous Return tracks to memorize every vessel in exact order.',
    sourceNote: 'Item 3.1 · Slides 19–20 & Item 3.2 · Slides 2–3',
    verbatimSlideIds: ['item31-s19', 'item31-s20', 'item32-s2', 'item32-s3'],
    figureKey: 'kidneyVasculature',
    cascades: [
      {
        id: 'arterial-inflow',
        title: 'Arterial Inflow → Dual Capillary Beds',
        subtitle: 'Abdominal Aorta down to the two serial capillary beds (Glomerular & Peritubular/Vasa Recta)',
        steps: [
          {
            label: 'Abdominal Aorta → Renal Artery → Segmental Artery',
            detail: 'Delivers 1100–1200 mL/min (20–22% of cardiac output) directly from the abdominal aorta into the medial hilum, dividing into segmental end-arteries.',
          },
          {
            label: 'Interlobar Artery → Arcuate Artery → Interlobular Artery',
            detail: 'Interlobar arteries ascend between medullary pyramids → arch along the corticomedullary border as arcuate arteries → radiate outward into cortex as interlobular (cortical radial) arteries.',
          },
          {
            label: 'Afferent Arteriole → Glomerular Capillary (60 mmHg)',
            detail: 'First capillary bed in series: high hydrostatic pressure (60 mmHg) forces rapid plasma ultrafiltration into Bowman’s capsule.',
            highlight: true,
          },
          {
            label: 'Efferent Arteriole → Peritubular Capillaries & Vasa Recta (13 mmHg)',
            detail: 'Second capillary bed in series: efferent arteriolar resistance drops pressure down to ~13 mmHg, enabling rapid tubular reabsorption and medullary countercurrent exchange.',
            highlight: true,
          },
        ],
      },
      {
        id: 'venous-return',
        title: 'Venous Return → Inferior Vena Cava',
        subtitle: 'Mirror-image venous drainage back to the systemic circulation (noting the Slide 19 omission!)',
        steps: [
          {
            label: 'Peritubular Venule → Interlobular Vein',
            detail: 'Reabsorbed water, electrolytes, glucose, and amino acids enter cortical peritubular venules and interlobular veins.',
          },
          {
            label: 'Arcuate Vein → Interlobar Vein',
            detail: 'Blood arches back along the corticomedullary border into arcuate veins and descends between pyramids in interlobar veins (omitted in Slide 19 text, shown in Slide 20 diagram!).',
            highlight: true,
          },
          {
            label: 'Segmental Vein → Renal Vein → Inferior Vena Cava',
            detail: 'Converges at the medial renal hilum into the renal vein and empties straight into the Inferior Vena Cava (IVC).',
          },
        ],
      },
    ],
    callouts: [
      {
        kind: 'correction',
        title: 'Two Critical Fixes on Item 3.1 Slide 19',
        body: [
          '1) Missing rate unit: Slide 19 writes "1100 -1200 ml in both kidneys" without "/min" — always write 1100–1200 mL/min.',
          '2) Missing vein: Slide 19 text jumps from "Arcuate Vein → Segmental Vein", omitting "Interlobar Vein" which IS correctly depicted in Slide 20’s diagram.',
        ],
      },
      {
        kind: 'mnemonic',
        title: 'Arterial Branching Order: "Real Surgeons Insist Always Inspecting"',
        body: [
          'R = Renal · S = Segmental · I = Interlobar · A = Arcuate · I = Interlobular → then Afferent → Glomerular → Efferent → Peritubular / Vasa Recta.',
        ],
      },
    ],
  },

  {
    id: 'slide-12-vascular-lab',
    chapterCode: '04',
    chapterLabel: 'Renal Circulation',
    formatLabel: 'Embedded Interactive Lab',
    kind: 'lab',
    title: 'Interactive Renal Vascular Tree Flow Tracer',
    subtitle:
      'Step through or auto-animate blood cells traveling from Abdominal Aorta through both capillary beds back to the IVC, seeing pressure drop at every vessel.',
    sourceNote: 'Item 3.1 · Slides 19–20 & Item 3.2 · Slides 2–3',
    verbatimSlideIds: ['item31-s19', 'item31-s20'],
    labId: 'vascularTree',
    callouts: [
      {
        kind: 'explanation',
        title: 'Why the Kidney Is a Portal-Like Dual Capillary System',
        body: [
          'Unlike systemic organs where arterioles feed a single capillary bed before emptying into venules, renal blood passes through TWO capillary beds connected in series by the efferent arteriole.',
          'Adjusting afferent vs. efferent resistance lets the kidney independently tune glomerular filtration (upstream) and peritubular reabsorption (downstream).',
        ],
      },
    ],
  },

  {
    id: 'slide-13-peculiarities',
    chapterCode: '04',
    chapterLabel: 'Renal Circulation',
    formatLabel: 'Smooth Curtain Reveals',
    kind: 'curtain',
    title: '5 Peculiarities of Renal Circulation (Guaranteed SAQ)',
    subtitle:
      'Tap each of the 5 exam points from Item 3.2 Slide 1 to reveal its physiological importance and slide errata.',
    sourceNote: 'Item 3.2 · Slide 1',
    verbatimSlideIds: ['item32-s1'],
    figureKey: 'corticalVsJuxtamedullary',
    curtains: [
      {
        id: 'pec-1',
        kicker: 'Peculiarity 01',
        heading: 'Very High Renal Blood Flow',
        metric: '1100–1200 mL/min',
        body: 'Both kidneys together receive 1100–1200 mL/min (~20–22% of cardiac output) despite accounting for only ~0.4% of total body weight. This huge flow supplies the plasma volume needed for continuous filtration (~180 L/day) rather than merely oxygenating renal tissue.',
      },
      {
        id: 'pec-2',
        kicker: 'Peculiarity 02',
        heading: 'Two Sets of Capillaries in Series',
        metric: '60 vs. 13 mmHg',
        body: 'Glomerular capillaries maintain high hydrostatic pressure (60 mmHg) for rapid plasma filtration; Peritubular capillaries maintain low hydrostatic pressure (13 mmHg) for rapid reabsorption of desirable substances from the tubular filtrate back into blood.',
        pearl: 'Errata Alert: Original slide wrote "13 mm of Mg" (should be mm of Hg) and "from the plasma" (should be from the tubular filtrate into plasma)!',
      },
      {
        id: 'pec-3',
        kicker: 'Peculiarity 03',
        heading: 'Uneven Distribution of Blood Flow',
        metric: 'Cortex ≥95% · Medulla ≤5%',
        body: 'At least 95% of total renal blood flow perfuses the renal cortex where glomeruli sit, while ≤5% slowly perfuses the medulla to supply O₂ without washing out the medullary osmotic gradient.',
      },
      {
        id: 'pec-4',
        kicker: 'Peculiarity 04',
        heading: 'Autoregulation of Renal Blood Flow',
        metric: 'MAP 80–160 mmHg',
        body: 'The kidney intrinsically stabilizes its own blood flow and glomerular capillary pressure despite wide fluctuations in systemic arterial pressure. Importance: To maintain a stable, normal GFR.',
      },
      {
        id: 'pec-5',
        kicker: 'Peculiarity 05',
        heading: 'Presence of Vasa Recta',
        metric: 'Concentrated Urine',
        body: 'Specialized hairpin medullary vessels descending alongside long loops of Henle in juxtamedullary nephrons. Importance: Helps create and maintain medullary hyperosmolarity to form concentrated urine.',
        pearl: 'Spelling check on original slide: "Presence" (not "Presense") and "to form" (not "to from").',
      },
    ],
    callouts: [
      {
        kind: 'correction',
        title: 'Four Errata on Item 3.2 Slide 1 (Must Fix Before Writing Exam!)',
        body: [
          '1) "13 mm of Mg" → 13 mm of Hg (mercury, NOT magnesium).',
          '2) "Reabsorption of desirable substance from the plasma" → from the TUBULAR FILTRATE back into capillary plasma.',
          '3) "Presense" → Presence.',
          '4) "to from concentrated urine" → to form concentrated urine.',
        ],
      },
      {
        kind: 'mnemonic',
        title: '5 Peculiarities Acronym: "H-T-U-A-V"',
        body: [
          'H = High blood flow (1100–1200 mL/min) · T = Two capillary sets (60 & 13 mmHg) · U = Uneven flow (≥95% cortex / ≤5% medulla) · A = Autoregulation (maintains GFR) · V = Vasa recta (medullary hyperosmolarity).',
        ],
      },
    ],
  },

  {
    id: 'slide-14-capillary-versus',
    chapterCode: '04',
    chapterLabel: 'Renal Circulation',
    formatLabel: 'Split Versus / Tug-of-War Arena',
    kind: 'versus',
    title: 'Dual Capillary Beds: Glomerular vs. Peritubular',
    subtitle:
      'Compare the two serial renal capillary beds separated by the high-resistance efferent arteriole.',
    sourceNote: 'Item 3.2 · Slide 1 & Slide 3',
    verbatimSlideIds: ['item32-s1', 'item32-s3'],
    versus: {
      left: {
        id: 'glomerular-cap',
        label: 'Glomerular Capillary (60 mmHg)',
        badge: 'High-Pressure Bed · Filtration',
        tone: 'rose',
        headline: '60 mmHg Hydrostatic Pressure → Filtration',
        points: [
          {
            title: 'Anatomical Position',
            detail: 'Lies inside Bowman’s capsule between two arterioles (fed by wide afferent arteriole, drained by narrower efferent arteriole).',
          },
          {
            title: 'Hydrostatic Pressure',
            detail: 'Unusually high (~60 mmHg) — nearly 3× higher than typical systemic capillaries.',
          },
          {
            title: 'Physiological Importance',
            detail: 'Drives bulk ultrafiltration of protein-free plasma across the glomerular membrane into Bowman’s space.',
          },
        ],
      },
      right: {
        id: 'peritubular-cap',
        label: 'Peritubular Capillary (13 mmHg)',
        badge: 'Low-Pressure Bed · Reabsorption',
        tone: 'teal',
        headline: '13 mmHg Hydrostatic Pressure → Reabsorption',
        points: [
          {
            title: 'Anatomical Position',
            detail: 'Begins downstream of the high-resistance efferent arteriole and wraps intimately around renal tubules.',
          },
          {
            title: 'Hydrostatic Pressure',
            detail: 'Very low (~13 mmHg), paired with elevated capillary colloid osmotic pressure (concentrated after filtration).',
          },
          {
            title: 'Physiological Importance',
            detail: 'Rapidly reabsorbs desirable substances (water, glucose, amino acids, electrolytes) FROM the tubular filtrate back into capillary blood.',
          },
        ],
      },
      trapCallout:
        'Exam Trap: Never write "13 mm of Mg" or "reabsorption from the plasma"! Write "13 mm of Hg" and "reabsorption of desirable substances from the tubular filtrate into the capillary blood/plasma."',
    },
    callouts: [
      {
        kind: 'explanation',
        title: 'Why the Pressure Drops From 60 mmHg to 13 mmHg',
        body: [
          'The narrower, muscular efferent arteriole acts like a precision pressure-reducing valve between the two capillary beds. It simultaneously backs up pressure to 60 mmHg in the glomerulus while dropping downstream peritubular pressure to 13 mmHg.',
        ],
      },
    ],
  },

  {
    id: 'slide-15-dual-capillary-lab',
    chapterCode: '04',
    chapterLabel: 'Renal Circulation',
    formatLabel: 'Embedded Interactive Lab',
    kind: 'lab',
    title: 'Dual-Capillary Pressure & Autoregulation Lab',
    subtitle:
      'Manipulate Mean Arterial Pressure, Afferent/Efferent arteriolar tone, and Autoregulation to watch 60 mmHg filtration, 13 mmHg reabsorption, RBF, and GFR respond in real time.',
    sourceNote: 'Item 3.2 · Slide 1',
    verbatimSlideIds: ['item32-s1'],
    labId: 'dualCapillary',
    callouts: [
      {
        kind: 'clinical',
        title: 'Try This Experiment Inside the Simulator',
        body: [
          '1) Keep Autoregulation ON and drag MAP from 85 to 150 mmHg — notice how Glomerular Pressure stays near 60 mmHg and GFR remains stable.',
          '2) Drop MAP to 75 mmHg, then constrict the Efferent Arteriole (+2) — watch Glomerular Pressure climb back toward 60 mmHg while Peritubular Pressure drops further (boosting reabsorption). That is exactly how Angiotensin II protects GFR!',
        ],
      },
    ],
  },

  {
    id: 'slide-16-pitstop-3',
    chapterCode: '04',
    chapterLabel: 'Renal Circulation',
    formatLabel: 'Quick-Check Pit Stop',
    kind: 'quickcheck',
    title: 'Checkpoint 3: Renal Circulation Peculiarities',
    subtitle: 'Verify the exact pressure numbers, blood flow share, and slide errata before entering the JGA chapter.',
    sourceNote: 'Self-Test · Item 3.1 Slides 19–20 & Item 3.2 Slide 1',
    verbatimSlideIds: [],
    callouts: [],
    quickChecks: [
      {
        id: 'qc-5',
        prompt: 'Which blood vessel sits directly between the Glomerular Capillary (60 mmHg) and Peritubular Capillary (13 mmHg)?',
        options: ['Afferent arteriole', 'Efferent arteriole', 'Arcuate vein'],
        correctIndex: 1,
        feedback: 'Correct! The efferent arteriole separates the high-pressure glomerular bed from the low-pressure peritubular bed.',
      },
      {
        id: 'qc-6',
        prompt: 'What percentage of total renal blood flow supplies the renal medulla?',
        options: ['≥ 95%', '~ 50%', '≤ 5%'],
        correctIndex: 2,
        feedback: 'Correct! Cortex receives ≥95% of renal blood flow, while medulla receives ≤5% so vasa recta do not wash out medullary hyperosmolarity.',
      },
    ],
  },

  // =========================================================================
  // 05 · JUXTAGLOMERULAR APPARATUS (JGA) & RAAS
  // =========================================================================
  {
    id: 'slide-17-jga-anatomy',
    chapterCode: '05',
    chapterLabel: 'JGA & RAAS',
    formatLabel: 'Anatomy Hotspot Explorer',
    kind: 'anatomy',
    title: 'Juxtaglomerular Apparatus (JGA): 3-Cell Architecture',
    subtitle:
      'Inspect the exact histological triad ("juxta" = near the glomerulus) that drives the Renin-Angiotensin-Aldosterone System.',
    sourceNote: 'Item 3.2 · Slides 4–6 (Guyton Figure 27.11)',
    verbatimSlideIds: ['item32-s4', 'item32-s5', 'item32-s6'],
    figureKey: 'jgaApparatus',
    hotspots: [
      {
        id: 'pin-jg-cells',
        label: 'JG (Granular) Cells',
        xPercent: 74,
        yPercent: 55,
        metric: 'Afferent Arteriole Media',
        headline: 'Juxtaglomerular (Granular) Cells — Renin Factory',
        detail:
          'Specialized myoepithelial (modified vascular smooth muscle) cells in the tunica media of the afferent arteriole packed with Golgi, ER, mitochondria, ribosomes, and secretory granules storing the enzyme Renin.',
      },
      {
        id: 'pin-macula-densa',
        label: 'Macula Densa',
        xPercent: 44,
        yPercent: 78,
        metric: 'TAL Chemoreceptors',
        headline: 'Macula Densa Cells — Luminal NaCl Sensor',
        detail:
          'Tall, tightly packed tubular epithelial cells in a short segment of the thick ascending limb passing between afferent and efferent arterioles. Act as chemoreceptors stimulated by decreased NaCl load.',
      },
      {
        id: 'pin-lacis',
        label: 'Lacis (Mesangial) Cells',
        xPercent: 46,
        yPercent: 55,
        metric: 'Interstitial Bridge',
        headline: 'Extraglomerular Mesangial / Lacis Cells — Signal Relay',
        detail:
          'Interstitial cells touching Macula Densa on one side and JG cells on the other. Structurally act as a supporting/plugging device; functionally modulate and relay low-NaCl signals to JG cells.',
      },
      {
        id: 'pin-efferent-jga',
        label: 'Efferent Arteriole',
        xPercent: 28,
        yPercent: 64,
        metric: 'Ang II Target',
        headline: 'Efferent Arteriole — Primary Target of Angiotensin II',
        detail:
          'Narrower exit arteriole leaving the glomerulus. Constricted by Angiotensin II to raise glomerular hydrostatic pressure and return falling GFR toward normal.',
      },
      {
        id: 'pin-glomerular-tuft',
        label: 'Glomerulus & Podocytes',
        xPercent: 47,
        yPercent: 19,
        metric: 'Intraglomerular Mesangium',
        headline: 'Glomerular Capillary Tuft & Intraglomerular Mesangial Cells',
        detail:
          'Note on Slide 6: Distinguish intraglomerular mesangial cells inside the capillary tuft (phagocytic & contractile) from extraglomerular mesangial (lacis) cells of the JGA.',
      },
    ],
    callouts: [
      {
        kind: 'explanation',
        title: 'Why the Thick Ascending Limb Loops Back to Its Own Glomerulus',
        body: [
          'This remarkable anatomical hairpin brings the distal end of the thick ascending limb (Macula Densa) into direct physical touch with the exact afferent and efferent arterioles supplying the SAME nephron — creating a self-contained feedback thermostat for GFR.',
        ],
      },
      {
        kind: 'mnemonic',
        title: '3 JGA Cell Types: "J-M-M" (JG, Macula, Mesangial/Lacis)',
        body: [
          'JG = Synthesizes & stores Renin (Effector) · Macula Densa = Senses low NaCl (Chemoreceptor) · Mesangial/Lacis = Plugs entrance & relays signal (Messenger).',
        ],
      },
    ],
  },

  {
    id: 'slide-18-jga-cells-curtain',
    chapterCode: '05',
    chapterLabel: 'JGA & RAAS',
    formatLabel: 'Smooth Curtain Reveals',
    kind: 'curtain',
    title: 'Deep Dive: JG Cells, Macula Densa & Lacis Cells',
    subtitle:
      'Tap each cell type to master its exact histology, location, organelles, and mechanism from Item 3.2 Slides 7–9.',
    sourceNote: 'Item 3.2 · Slides 7–9',
    verbatimSlideIds: ['item32-s7', 'item32-s8', 'item32-s9'],
    figureKey: 'jgaApparatus',
    curtains: [
      {
        id: 'jga-jg',
        kicker: 'Cell Type 01 · Item 3.2 Slide 7',
        heading: 'Juxtaglomerular (JG / Granular) Cells',
        metric: 'Renin Enzyme',
        body: 'Specialized myoepithelial (modified vascular smooth muscle) cells in the media of the afferent arteriole. Contain well-developed Golgi apparatus, endoplasmic reticulum, abundant mitochondria, ribosomes, and secretory granules storing Renin.',
        pearl: 'Errata (Slide 7): "Thet synthesize" → "They synthesize"; "...converted to angiotensin II, WHICH constricts the efferent arterioles...".',
      },
      {
        id: 'jga-md',
        kicker: 'Cell Type 02 · Item 3.2 Slide 8',
        heading: 'Macula Densa Cells',
        metric: 'Chemoreceptors',
        body: 'Specialized renal tubular epithelial cells of a short segment of the thick ascending limb passing between the afferent and efferent arterioles of its own glomerulus. Stimulated by decreased NaCl concentration to trigger increased renin release.',
        pearl: 'Mechanism Pearl: Macula densa senses luminal Na⁺ and Cl⁻ via apical NKCC2 cotransporters. Grammar fix: "short segment", "its glomerulus", "act as chemoreceptors".',
      },
      {
        id: 'jga-lacis',
        kicker: 'Cell Type 03 · Item 3.2 Slide 9',
        heading: 'Mesangial Cells (Lacis Cells)',
        metric: 'Support + Relay',
        body: 'Interstitial cells in contact with macula densa on one side and JG cells on the other. Structurally serve as supporting cells and a plugging device at the glomerular entrance; functionally modulate and relay decreased intraluminal Na⁺/Cl⁻ load signals to JG cells.',
        pearl: 'Grammar fix (Slide 9): "are IN contact with" (not "are the contact with"). Also called Polkissen (polar cushion) cells.',
      },
    ],
    callouts: [
      {
        kind: 'correction',
        title: 'Typo & Grammar Audit on Item 3.2 Slides 7–9',
        body: [
          'Slide 7: "Thet" → "They"; "endoplasmic ,reticulum ," → "endoplasmic reticulum"; missing "which" before "constricts the efferent arterioles".',
          'Slide 8: "a short segments" → "a short segment"; "it’s glomerulus" → "its glomerulus"; "act like as chemoreceptors" → "act as chemoreceptors".',
          'Slide 9: "are the contact with" → "are in contact with".',
        ],
      },
    ],
  },

  {
    id: 'slide-19-raas-cascade',
    chapterCode: '05',
    chapterLabel: 'JGA & RAAS',
    formatLabel: 'Animated Signal Cascade',
    kind: 'cascade',
    title: 'JGA Feedback Cascade: Restoring a Falling GFR',
    subtitle:
      'Press Auto-Play Flow to watch how a drop in luminal NaCl load activates the Macula Densa → Lacis → JG Renin → Angiotensin II loop.',
    sourceNote: 'Item 3.2 · Slides 7–9',
    verbatimSlideIds: ['item32-s7', 'item32-s8', 'item32-s9'],
    figureKey: 'jgaApparatus',
    cascades: [
      {
        id: 'jga-gfr-loop',
        title: 'Low NaCl / Low GFR → Renin–Angiotensin II Recovery',
        subtitle: 'Complete step-by-step tubuloglomerular feedback & RAAS axis from Item 3.2 Slides 7–9',
        steps: [
          {
            label: '1. Reduced GFR → Decreased Luminal Na⁺ & Cl⁻ Load',
            detail: 'Slower tubular fluid flow allows extra proximal NaCl reabsorption, reducing NaCl concentration reaching the end of the thick ascending limb.',
          },
          {
            label: '2. Macula Densa Chemoreceptor Activation',
            detail: 'Macula densa epithelial cells detect decreased intraluminal Na⁺/Cl⁻ load via NKCC2 transport.',
            highlight: true,
          },
          {
            label: '3. Extraglomerular Mesangial (Lacis) Relay',
            detail: 'Lacis cells sitting directly between Macula Densa and JG cells modulate and relay the stimulatory signal (while also promoting afferent arteriolar dilation).',
          },
          {
            label: '4. JG Cell Renin Release → Angiotensin I → Angiotensin II',
            detail: 'Secretory granules in JG cells release the enzyme Renin → increases Angiotensin I formation (from angiotensinogen) → ACE converts Angiotensin I into Angiotensin II.',
            highlight: true,
          },
          {
            label: '5. Efferent Arteriolar Constriction → GFR Returns Toward Normal',
            detail: 'Angiotensin II preferentially constricts efferent arterioles → raises glomerular capillary hydrostatic pressure toward 60 mmHg → restores GFR toward normal.',
            highlight: true,
          },
        ],
      },
    ],
    callouts: [
      {
        kind: 'explanation',
        title: 'Dual Mechanism of Macula Densa Feedback (Guyton Ch. 27)',
        body: [
          'When NaCl delivery falls at the macula densa, TWO synergistic effects restore GFR simultaneously: (1) Afferent arteriolar dilation lets more arterial pressure into the glomerulus, AND (2) JG cell Renin release forms Angiotensin II to constrict the efferent arteriole.',
        ],
      },
    ],
  },

  {
    id: 'slide-20-jga-lab',
    chapterCode: '05',
    chapterLabel: 'JGA & RAAS',
    formatLabel: 'Embedded Interactive Lab',
    kind: 'lab',
    title: 'JGA & RAAS Tubuloglomerular Feedback Simulator',
    subtitle:
      'Lower Macula Densa NaCl delivery or Arterial Pressure — and even toggle ACE/RAAS blockade — to see JG renin granules, efferent tone, and GFR recovery live.',
    sourceNote: 'Item 3.2 · Slides 4–9',
    verbatimSlideIds: ['item32-s4', 'item32-s7', 'item32-s8', 'item32-s9'],
    labId: 'jgaRaas',
    callouts: [
      {
        kind: 'clinical',
        title: 'ACE Inhibitors in Bilateral Renal Artery Stenosis',
        body: [
          'Toggle "RAAS Blocked (ACE Inhibitor)" in the lab while Arterial Pressure is low (75 mmHg). Without Angiotensin II constricting the efferent arteriole, glomerular hydrostatic pressure collapses and GFR plunges — explaining why ACE inhibitors are contraindicated in bilateral renal artery stenosis!',
        ],
      },
    ],
  },

  {
    id: 'slide-21-clinical-finale',
    chapterCode: '05',
    chapterLabel: 'JGA & RAAS',
    formatLabel: 'Clinical Correlation Stack',
    kind: 'stack',
    title: 'High-Yield Clinical Correlations & Prof Viva Finale',
    subtitle:
      'Test your clinical reasoning on four classic Prof exam scenarios directly connecting Items 3.1 & 3.2 to bedside medicine.',
    sourceNote: 'Synthesis · Items 3.1 & 3.2 Clinical Applications',
    verbatimSlideIds: ['item31-s7', 'item31-s8', 'item32-s1', 'item32-s7'],
    veilCards: [
      {
        id: 'clin-ckd-anemia',
        kicker: 'Clinical Case 01 · Item 3.1 Slide 7',
        prompt: 'Chronic Kidney Disease (CKD) — Why do patients develop severe anemia and hypocalcemic bone disease?',
        answerHeadline: 'Loss of Erythropoietin & Calcitriol (1,25-dihydroxycholecalciferol)',
        answerDetail:
          'Destruction of renal parenchyma impairs Erythropoietin secretion (halting bone-marrow erythropoiesis → normocytic anemia) and reduces 1,25-(OH)₂D₃ activation (impairing gut Ca²⁺ absorption → hypocalcemia & renal osteodystrophy).',
      },
      {
        id: 'clin-acei',
        kicker: 'Clinical Case 02 · Item 3.2 Slide 7',
        prompt: 'ACE Inhibitor in Renal Artery Stenosis — Why does GFR drop sharply when Angiotensin II is blocked?',
        answerHeadline: 'Loss of Compensatory Efferent Arteriolar Constriction',
        answerDetail:
          'In low renal perfusion, JG cells release Renin to form Angiotensin II, which constricts the efferent arteriole to keep glomerular hydrostatic pressure near 60 mmHg. Blocking Ang II dilates the efferent arteriole and collapses GFR.',
      },
      {
        id: 'clin-aging',
        kicker: 'Clinical Case 03 · Item 3.1 Slide 8',
        prompt: 'Healthy 80-Year-Old Patient — Why is serum creatinine often near normal despite 40% fewer nephrons?',
        answerHeadline: 'Adaptive Compensation in Surviving Nephrons (No Regeneration)',
        answerDetail:
          'Although the kidney cannot regenerate nephrons and loses ~10% per decade after age 40 (40% fewer by age 80), adaptive changes in the remaining nephrons maintain fluid/electrolyte balance — though renal reserve against nephrotoxic drugs (like NSAIDs) is markedly reduced.',
      },
      {
        id: 'clin-washout',
        kicker: 'Clinical Case 04 · Item 3.2 Slide 1',
        prompt: 'Medullary Hyperemia — What happens to urine concentrating ability if medullary blood flow rises well above 5%?',
        answerHeadline: 'Medullary Osmolar Washout → Inability to Form Concentrated Urine',
        answerDetail:
          'Normally, medulla receives ≤5% of RBF through sluggish hairpin vasa recta. Excessive medullary flow washes out the hyperosmolar interstitial gradient built by juxtamedullary loops of Henle, impairing urine concentration.',
      },
    ],
    callouts: [
      {
        kind: 'mnemonic',
        title: 'You Have Covered All 30 Source Slides!',
        body: [
          'Every word of Item 3.1 (Slides 1–21) and Item 3.2 (Slides 1–9) is preserved verbatim across this deck. Head to Quiz & Viva or the Printable Prof Survival Sheet for final exam lockdown.',
        ],
      },
    ],
  },
];

export interface ChapterJumpItem {
  chapterCode: string;
  chapterLabel: string;
  firstSlideIndex: number;
}

export const PRESENTATION_CHAPTERS: ChapterJumpItem[] = (() => {
  const seen = new Set<string>();
  const chapters: ChapterJumpItem[] = [];
  PRESENTATION_DECK.forEach((slide, idx) => {
    if (!seen.has(slide.chapterCode)) {
      seen.add(slide.chapterCode);
      chapters.push({
        chapterCode: slide.chapterCode,
        chapterLabel: slide.chapterLabel,
        firstSlideIndex: idx,
      });
    }
  });
  return chapters;
})();

export function getVerbatimSlidesForDeckSlide(slide: PresentationSlide): VerbatimSlide[] {
  return slide.verbatimSlideIds
    .map((id) => VERBATIM_SLIDES[id])
    .filter((v): v is VerbatimSlide => Boolean(v));
}

export function getCalloutsForDeckSlide(slide: PresentationSlide): SlideCallout[] {
  return slide.callouts;
}

export interface IndexedDeckSlide extends SearchableSlideRef {
  index: number;
  formatLabel: string;
}

export function buildSearchableDeckIndex(): IndexedDeckSlide[] {
  return PRESENTATION_DECK.map((slide, index) => {
    const verbatimText = getVerbatimSlidesForDeckSlide(slide)
      .map((v) => {
        const blockText = v.blocks
          .map((b) => {
            if (b.type === 'paragraph' || b.type === 'figureNote') return b.text;
            if (b.type === 'numbered') return b.items.join(' ');
            if (b.type === 'flowchart') return b.steps.join(' ');
            if (b.type === 'table') return [...b.headers, ...b.rows.flat()].join(' ');
            return b.items.map((i) => `${i.text} ${(i.subitems ?? []).join(' ')}`).join(' ');
          })
          .join(' ');
        return `${v.sourceLabel} ${v.title} ${blockText}`;
      })
      .join(' ');

    const calloutText = slide.callouts.map((c) => `${c.title} ${c.body.join(' ')}`).join(' ');
    const extraText = [
      slide.subtitle,
      slide.sourceNote,
      ...(slide.hotspots?.map((h) => `${h.label} ${h.headline} ${h.detail}`) ?? []),
      ...(slide.curtains?.map((c) => `${c.heading} ${c.body}`) ?? []),
      ...(slide.cascades?.flatMap((tr) => tr.steps.map((s) => `${s.label} ${s.detail}`)) ?? []),
    ].join(' ');

    return {
      id: slide.id,
      index,
      title: slide.title,
      chapterLabel: slide.chapterLabel,
      formatLabel: slide.formatLabel,
      searchText: `${verbatimText} ${calloutText} ${extraText}`.replace(/\[\[|\]\]/g, ''),
    };
  });
}
