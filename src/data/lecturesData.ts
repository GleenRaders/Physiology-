import type { QuizQuestion } from '../utils/studyLogic';

export interface VerbatimBlockParagraph {
  type: 'paragraph';
  lead?: string;
  text: string;
}

export interface VerbatimBlockBullets {
  type: 'bullets';
  lead?: string;
  items: Array<{
    text: string;
    subitems?: string[];
  }>;
}

export interface VerbatimBlockNumbered {
  type: 'numbered';
  lead?: string;
  items: string[];
}

export interface VerbatimBlockFlowchart {
  type: 'flowchart';
  steps: string[];
}

export interface VerbatimBlockTable {
  type: 'table';
  headers: string[];
  rows: string[][];
}

export interface VerbatimBlockFigure {
  type: 'figureNote';
  text: string;
}

export type VerbatimBlock =
  | VerbatimBlockParagraph
  | VerbatimBlockBullets
  | VerbatimBlockNumbered
  | VerbatimBlockFlowchart
  | VerbatimBlockTable
  | VerbatimBlockFigure;

export interface VerbatimSlide {
  id: string;
  pdfCode: 'Item 3.1' | 'Item 3.2';
  slideNumber: number;
  sourceLabel: string;
  title: string;
  blocks: VerbatimBlock[];
}

export interface SlideCallout {
  kind: 'correction' | 'explanation' | 'mnemonic' | 'clinical';
  title: string;
  body: string[];
}

export interface ErrataItem {
  id: string;
  slideLocation: string;
  category: 'critical' | 'spelling' | 'unit-omission' | 'clinical';
  categoryLabel: string;
  originalText: string;
  correction: string;
}

export interface VivaCard {
  id: string;
  topic: string;
  examinerQuestion: string;
  modelAnswer: string;
}

export const MEDICAL_IMAGES = {
  renalSystemPlate: {
    src: '/src/assets/images/hero_renal_system_plate_1797969107482.jpg',
    alt: 'Anatomical plate showing paired human kidneys, ureters, urinary bladder, urethra, and coronal kidney section revealing cortex, medullary pyramids, calyces, pelvis, and hilum',
    caption:
      'General organization of the urinary system (left) and coronal cross-section of a human kidney showing outer fibrous capsule, cortex, medullary pyramids, calyces, renal pelvis, and medial hilum (right).',
  },
  kidneyVasculature: {
    src: '/src/assets/images/diagram_kidney_vasculature_1797969108643.jpg',
    alt: 'Coronal kidney anatomical plate illustrating renal artery, segmental, interlobar, arcuate, and interlobular arteries alongside parallel cobalt-blue renal veins',
    caption:
      'Macroscopic renal vascular tree: Renal → Segmental → Interlobar → Arcuate → Interlobular vessels supplying the cortex (≥95% flow) and medulla (≤5% flow).',
  },
  nephronSegments: {
    src: '/src/assets/images/diagram_nephron_segments_1797969149585.jpg',
    alt: 'Complete nephron diagram spanning Renal Cortex and Renal Medulla showing glomerulus, Bowman capsule, proximal tubule, Loop of Henle, macula densa, distal tubule, and collecting duct',
    caption:
      'Functional tubular segments of a nephron straddling the corticomedullary border, highlighting how the thick ascending limb returns to touch its own glomerulus at the macula densa.',
  },
  corticalVsJuxtamedullary: {
    src: '/src/assets/images/diagram_cortical_vs_juxtamedullary_1797969111459.jpg',
    alt: 'Side-by-side anatomical comparison of a cortical nephron with short loop and dense peritubular capillaries versus a juxtamedullary nephron with long loop and hairpin vasa recta across cortex, outer medulla, and inner medulla',
    caption:
      'Cortical nephron (85%, outer cortex, short loop, large peritubular capillary network) vs. Juxtamedullary nephron (15%, corticomedullary junction, long loop + vasa recta for medullary osmolar gradient).',
  },
  jgaApparatus: {
    src: '/src/assets/images/diagram_jga_apparatus_1797969116758.jpg',
    alt: 'High-magnification histological plate of the Juxtaglomerular Apparatus showing glomerular capillaries, wide afferent arteriole with purple granular JG cells, narrower efferent arteriole, extraglomerular mesangial lacis cells, and columnar macula densa ring',
    caption:
      'Juxtaglomerular Apparatus (JGA) histology: Granular JG cells in the afferent arteriole media, chemoreceptor Macula Densa plaque of the thick ascending limb, and intervening Extraglomerular Mesangial (Lacis) relay cells.',
  },
} as const;

export type MedicalImageKey = keyof typeof MEDICAL_IMAGES;

/**
 * 100% VERBATIM SLIDE REPOSITORY — EVERY SINGLE PAGE FROM BOTH UPLOADED PDFS
 * Item 3.1 (21 pages) + Item 3.2 (9 pages) = 30 Verbatim Slides
 */
export const VERBATIM_SLIDES: Record<string, VerbatimSlide> = {
  // =========================================================================
  // PDF 1: Item-3.1_Kideny-Function-Nephron-Type-Structure (Slides 1 - 21)
  // =========================================================================
  'item31-s1': {
    id: 'item31-s1',
    pdfCode: 'Item 3.1',
    slideNumber: 1,
    sourceLabel: 'Item 3.1 · Slide 1 (Title Slide)',
    title: 'Renal Physiology',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dr Farjana Kabir',
      },
      {
        type: 'paragraph',
        text: 'Assistant professor · Physiology Department · Rajshahi Medical college',
      },
    ],
  },
  'item31-s2': {
    id: 'item31-s2',
    pdfCode: 'Item 3.1',
    slideNumber: 2,
    sourceLabel: 'Item 3.1 · Slide 2',
    title: 'Renal system includes:',
    blocks: [
      {
        type: 'numbered',
        lead: '• Renal system includes:',
        items: [
          '[[A pair of kidney.]]',
          '[[Ureters.]]',
          '[[Urinary bladder.]]',
          '[[Urethra.]]',
        ],
      },
      {
        type: 'bullets',
        items: [
          {
            text: 'Kidney is a vital organ . It is not only an [[excretory organ]] but also a [[regulatory organ]].',
          },
          {
            text: 'The kidney perform their most important functions by [[filtering the plasma]] & removing substances from the filtrate at variable rates , depending on the needs of the body.',
          },
        ],
      },
    ],
  },
  'item31-s3': {
    id: 'item31-s3',
    pdfCode: 'Item 3.1',
    slideNumber: 3,
    sourceLabel: 'Item 3.1 · Slide 3',
    title: 'Continue...',
    blocks: [
      {
        type: 'bullets',
        items: [
          { text: 'The kidney, the bladder, and the ureters make up the urinary system.' },
          {
            text: 'The two kidney lie on the [[posterior wall of the abdomen]] outside the [[peritoneal cavity]].',
          },
          { text: 'Weight of each kidney [[150 grams]].' },
          {
            text: 'The medial side of each kidney contains an indented region called [[hilum]] through which pass the [[renal artery and vein , lymphatics, nerve]].',
          },
          { text: 'Kidney is surrounded by a tough, [[fibrous capsule]] .' },
        ],
      },
    ],
  },
  'item31-s4': {
    id: 'item31-s4',
    pdfCode: 'Item 3.1',
    slideNumber: 4,
    sourceLabel: 'Item 3.1 · Slide 4 (Diagram)',
    title: 'Coronal Kidney & Arterial Branching Diagram',
    blocks: [
      {
        type: 'figureNote',
        text: 'Labeled structures on original slide diagram — Left side: Segmental artery, Renal vein, Renal artery, Ureter. Right side: Interlobular artery, Afferent arteriole, Glomerulus, Efferent arteriole, Arcuate artery, Interlobar artery, Medullary pyramid, Renal cortex.',
      },
    ],
  },
  'item31-s5': {
    id: 'item31-s5',
    pdfCode: 'Item 3.1',
    slideNumber: 5,
    sourceLabel: 'Item 3.1 · Slide 5 (Guyton Figure 26.2)',
    title: 'Figure 26.2 General organization of the kidneys and the urinary system.',
    blocks: [
      {
        type: 'figureNote',
        text: 'Body outline labels: Kidney, Ureter, Bladder, Urethra. Coronal kidney section labels: Nephron (enlarged), Minor calyx, Major calyx, Papilla, Renal cortex, Renal pelvis, Renal medulla, Renal pyramid, Capsule of kidney, Ureter.',
      },
    ],
  },
  'item31-s6': {
    id: 'item31-s6',
    pdfCode: 'Item 3.1',
    slideNumber: 6,
    sourceLabel: 'Item 3.1 · Slide 6',
    title: 'Functions of kidney',
    blocks: [
      {
        type: 'paragraph',
        text: '• The kidneys serve many Important homeostatic functions , including the following:',
      },
      {
        type: 'bullets',
        items: [
          { text: '[[Formation & excretion of urine.]]' },
          { text: '[[Excretion of metabolic waste products & foreign chemical .]]' },
          { text: '[[Regulation of water & electrolyte balances .]]' },
          { text: '[[Regulation of body fluid osmolarity & electrolyte concentration .]]' },
          { text: '[[Regulation of arterial pressure .]]' },
          { text: '[[Regulation of acid-base balance.]]' },
          { text: '[[Regulation of erythrocyte production.]]' },
          { text: '[[Secretion ,metabolism & excretion of hormone.]]' },
          { text: '[[Gluconeogenesis.]]' },
        ],
      },
    ],
  },
  'item31-s7': {
    id: 'item31-s7',
    pdfCode: 'Item 3.1',
    slideNumber: 7,
    sourceLabel: 'Item 3.1 · Slide 7',
    title: 'Endocrine & Hormonal Functions of Kidneys',
    blocks: [
      {
        type: 'bullets',
        items: [
          {
            text: 'Kidneys stimulate the production of erythrocytes by secreting [[erythropoietin]] .Erythropoietin is the important stimulating factor for [[erythropoiesis]] .',
          },
          {
            text: 'Hormones secreted by kidneys :',
            subitems: [
              'I. [[Erythropoietin]] .',
              'II. [[Renin]] .',
              'III. [[1,25 –dihydroxycholecalciferol (calcitriol )]] .',
              'IV. [[Prostaglandins]] .',
            ],
          },
        ],
      },
    ],
  },
  'item31-s8': {
    id: 'item31-s8',
    pdfCode: 'Item 3.1',
    slideNumber: 8,
    sourceLabel: 'Item 3.1 · Slide 8',
    title: 'The Nephron',
    blocks: [
      {
        type: 'paragraph',
        text: 'Each human kidney contains about [[800,000 to 1,000,000 nephrons]] , each of which is capable of forming urine . The kidney [[cannot regenerate new nephron]]. Therefore, with the renal injury, disease or normal aging, the number of nephrons gradually decreases. After [[age 40 years]] , the number of functioning nephrons usually decreases about [[10 % every 10 years]]; thus, the age [[80 years]], many people have [[40% fewer]] functioning nephrons than they did at age 40 years . This loss is not life threatening because [[adaptive changes]] in the remaining nephrons allow them to excrete the proper amounts of water, electrolytes and waste products.',
      },
    ],
  },
  'item31-s9': {
    id: 'item31-s9',
    pdfCode: 'Item 3.1',
    slideNumber: 9,
    sourceLabel: 'Item 3.1 · Slide 9',
    title: 'Functional & Structural Parts of a Nephron',
    blocks: [
      {
        type: 'paragraph',
        text: '• The nephron is the [[functional and structural unit]] of kidney. Each nephron has two parts:',
      },
      {
        type: 'bullets',
        lead: '1. Renal corpuscle/Mulpighian corpuscle :',
        items: [{ text: 'a. [[Glomerulus]]' }, { text: 'b. [[Bowman’s capsule]]' }],
      },
      {
        type: 'bullets',
        lead: '2. Renal Tubule:',
        items: [
          { text: 'a. [[Proximal tubule]]' },
          { text: 'b. [[Loop of Henle]] ( desending limb and asending limb)' },
          { text: 'c. [[Distal tubule]]' },
          { text: 'd. [[Connecting tubule]]' },
          { text: 'e. [[Collecting tubule]] ( Cortical and Medullary)' },
          { text: 'f. [[Collecting duct]]' },
        ],
      },
    ],
  },
  'item31-s10': {
    id: 'item31-s10',
    pdfCode: 'Item 3.1',
    slideNumber: 10,
    sourceLabel: 'Item 3.1 · Slide 10 (Hierarchy Flowchart)',
    title: 'Parts of a nephrons',
    blocks: [
      {
        type: 'flowchart',
        steps: [
          '[[Nephron]]',
          'Renal corpuscle (Glomerulus · Bowman capsule)  |  Tubular portion',
          'Tubular portion → [[Proximal convoluted tubule]] · [[Loop of Henle]] · [[Distal convoluted tubule]]',
          'Loop of Henle → Descending limb (Thick descending segment · Thin descending segment) → [[Hairpin bend]] → Ascending limb (Thin ascending segment · Thick ascending segment)',
        ],
      },
    ],
  },
  'item31-s11': {
    id: 'item31-s11',
    pdfCode: 'Item 3.1',
    slideNumber: 11,
    sourceLabel: 'Item 3.1 · Slide 11 (Guyton Figure 26.4)',
    title: 'Figure 26.4 Basic tubular segments of the nephron. The relative lengths of the different tubular segments are not drawn to scale.',
    blocks: [
      {
        type: 'figureNote',
        text: 'CORTEX labels: Proximal tubule, Distal tubule, Macula densa, Connecting tubule, Bowman’s capsule, Cortical collecting tubule. MEDULLA labels: Loop of Henle (Thick segment of ascending limb, Thin segment of ascending limb, Descending limb), Medullary collecting tubule, Collecting duct.',
      },
    ],
  },
  'item31-s12': {
    id: 'item31-s12',
    pdfCode: 'Item 3.1',
    slideNumber: 12,
    sourceLabel: 'Item 3.1 · Slide 12',
    title: 'Structure of Nephron',
    blocks: [
      {
        type: 'numbered',
        lead: 'Each nephron contains:',
        items: [
          '1.) a tuft of glomerular capillaries called [[glomerulus (200 μm)]], through which large amounts of fluid are filtered from the blood . The capillaries are supplied by [[afferent arteriole]] and drained by the [[efferent arteriole]]',
          '2.) Glomerular capillaries are covered by epithelial cells, total glomerulus is encased in [[Bowman’s capsule]].',
          '3.) [[Proximal convoluted tubule]] which lies in the [[cortex]] of the kidney.',
          '4.) [[loop of Henle]] which dips into [[renal medulla]].',
        ],
      },
      {
        type: 'figureNote',
        text: 'Right-hand schematic labels: Proximal tubule, Bowman’s capsule, Glomerulus, Distal tubule, Cortex, Medulla, Loop of Henle, Collecting duct, To renal pelvis.',
      },
    ],
  },
  'item31-s13': {
    id: 'item31-s13',
    pdfCode: 'Item 3.1',
    slideNumber: 13,
    sourceLabel: 'Item 3.1 · Slide 13',
    title: 'Continue...',
    blocks: [
      {
        type: 'paragraph',
        lead: '5.)',
        text: 'Each loop consist of descending and an ascending limb. The wall of the descending limb and lower end of ascending limb are very thin and called [[thin segment of the loop of Henle]]. After the ascending limb of loop of Henle returns back to the cortex its wall become much thicker and it is referred to as the [[thick segment of the ascending limb]].',
      },
      {
        type: 'paragraph',
        lead: '6.)',
        text: 'At the end of the thick ascending limb is a short segment has in its wall a plague of specialized epithelial cells, known as [[macula densa]] , plays an important role in controlling nephron function.',
      },
    ],
  },
  'item31-s14': {
    id: 'item31-s14',
    pdfCode: 'Item 3.1',
    slideNumber: 14,
    sourceLabel: 'Item 3.1 · Slide 14',
    title: 'Continue..',
    blocks: [
      {
        type: 'paragraph',
        lead: '7.)',
        text: 'Beyond the macula densa fluid enters into [[distal tubule]], which lies in the [[renal cortex]].',
      },
      {
        type: 'paragraph',
        lead: '8.)',
        text: 'The distal tubule followed by the [[connecting tubule]] and the [[cortical collecting tubule]], which lead to the cortical collecting duct. The initial [[8-10 cortical collecting ducts]] join and runs downward into the medulla & becomes the [[medullary collecting duct]].',
      },
    ],
  },
  'item31-s15': {
    id: 'item31-s15',
    pdfCode: 'Item 3.1',
    slideNumber: 15,
    sourceLabel: 'Item 3.1 · Slide 15 (Diagram)',
    title: 'Renal corpuscle:',
    blocks: [
      {
        type: 'figureNote',
        text: 'Diagram labels: Afferent arteriole (wider entry vessel), Efferent arteriole (narrower exit vessel), Glomerulus (capillary tuft), Visceral layer (inner epithelial lining covering capillaries), Parietal layer (outer wall of Bowman’s capsule).',
      },
    ],
  },
  'item31-s16': {
    id: 'item31-s16',
    pdfCode: 'Item 3.1',
    slideNumber: 16,
    sourceLabel: 'Item 3.1 · Slide 16',
    title: 'Classification of nephrons',
    blocks: [
      {
        type: 'paragraph',
        text: 'Based on the situation of [[renal corpuscle (Glomerulus)]],the nephrons are classified into two types :',
      },
      {
        type: 'numbered',
        items: [
          '[[Cortical nephrons]] : the nephrons that have glomeruli located in the [[outer cortex]] are called cortical nephrons.',
          '[[Juxtamedullary nephrons]] : the nephrons that have glomeruli located in [[deep to the cortex near the medulla]] are called juxtamedullary nephrons.',
        ],
      },
    ],
  },
  'item31-s17': {
    id: 'item31-s17',
    pdfCode: 'Item 3.1',
    slideNumber: 17,
    sourceLabel: 'Item 3.1 · Slide 17 (Diagram)',
    title: 'Types of Nephron :',
    blocks: [
      {
        type: 'figureNote',
        text: 'Schematic labels — Left: Cortical nephron, Collecting duct, Duct of Bellini. Right: Juxtamedullary nephron, Cortex, Outer medulla, Inner medulla, Renal sinus.',
      },
    ],
  },
  'item31-s18': {
    id: 'item31-s18',
    pdfCode: 'Item 3.1',
    slideNumber: 18,
    sourceLabel: 'Item 3.1 · Slide 18 (Comparison Table)',
    title: 'Difference between Cortical & juxtamedullary nephron',
    blocks: [
      {
        type: 'table',
        headers: ['', 'Cortical nephron', 'Juxtamedullary nephron'],
        rows: [
          ['Location', '[[Cortex]]', '[[Medulla-cortex junction]]'],
          ['Proportion of total nephron', '[[85%]]', '[[15%]]'],
          [
            'Function',
            '[[Filtration &reabsorption]]',
            '[[Filtration, reabsorption and creation of medullary osmolar gradient.]]',
          ],
          ['Length of loop of Henle', '[[Short]]', '[[Long]]'],
          ['Ascending limb of loop', 'Thin segment only', 'Thin and thick segments'],
          ['Vasa recta', '[[Absent]]', '[[Present]]'],
          ['Peritubular capillary network', '[[Large]]', '[[Small]]'],
        ],
      },
    ],
  },
  'item31-s19': {
    id: 'item31-s19',
    pdfCode: 'Item 3.1',
    slideNumber: 19,
    sourceLabel: 'Item 3.1 · Slide 19',
    title: 'Renal circulation',
    blocks: [
      {
        type: 'bullets',
        items: [
          {
            text: 'Blood supply of kidney is [[1100 -1200 ml]] in both kidneys .Its is about [[20 to 22% of cardiac output]] .',
          },
          {
            text: 'Renal blood flow :',
          },
        ],
      },
      {
        type: 'flowchart',
        steps: [
          '[[Renal Artery]] → [[Segmental Artery]] → [[Interlobar Artery]] → [[Arcuate Artery]] → [[Interlobular Artery]]',
          '[[Afferent Arteriole]] → [[Glomerular Capillary]] → [[Efferent Arteriole]]',
          '[[Peritubular capillary and Vasa Recta]]',
          '[[Interlobular vein]] → [[Arcuate Vein]] → [[Segmental Vein]] → [[Renal Vein]]',
        ],
      },
    ],
  },
  'item31-s20': {
    id: 'item31-s20',
    pdfCode: 'Item 3.1',
    slideNumber: 20,
    sourceLabel: 'Item 3.1 · Slide 20 (Diagram)',
    title: 'Renal Circulation',
    blocks: [
      {
        type: 'flowchart',
        steps: [
          'Arterial Column: [[Abdominal aorta]] → Renal artery → Segmental artery → Interlobar artery → Arcuate artery → Interlobular artery → Afferent arteriole → Glomerular capillary → Efferent arteriole',
          'Microcirculation Bridge: [[Vasa recta and peritubular capillaries]]',
          'Venous Column: Peritubular venule → Interlobular vein → Arcuate vein → [[Interlobar vein]] → Segmental vein → Renal vein → [[Inferior vena cava]]',
        ],
      },
    ],
  },
  'item31-s21': {
    id: 'item31-s21',
    pdfCode: 'Item 3.1',
    slideNumber: 21,
    sourceLabel: 'Item 3.1 · Slide 21 (Guyton Figure 26.5)',
    title: 'Figure 26.5 Schematic of relationships between blood vessels and tubular structures and differences between cortical and juxtamedullary nephrons.',
    blocks: [
      {
        type: 'figureNote',
        text: 'Zones: CORTEX · MEDULLA (Outer zone, Inner zone). Labels: Efferent arteriole, Afferent arteriole, Cortical nephron, Juxtamedullary nephron, Interlobular artery/vein, Arcuate artery/vein, Interlobar artery/vein, Thick loop of Henle, Vasa recta, Thin loop of Henle, Collecting duct, Duct of Bellini.',
      },
    ],
  },

  // =========================================================================
  // PDF 2: Item-3.2_Pecularitis_of_renal_circulation-JG_apparatus (Slides 1 - 9)
  // =========================================================================
  'item32-s1': {
    id: 'item32-s1',
    pdfCode: 'Item 3.2',
    slideNumber: 1,
    sourceLabel: 'Item 3.2 · Slide 1',
    title: 'Peculiarities of Renal circulation',
    blocks: [
      {
        type: 'numbered',
        items: [
          'High blood flow → [[1100-1200 ml/min]] (both kidney)',
          'Two sets of Capillary present. • [[Glomerular Capillary]](Hydrostatic pressure [[60 mm of Hg]]) — Importance : [[Filtration of plasma]]  • [[Peritubular Capillary]]( Hydrostatic pressure [[13 mm of Mg]]) — Importance: Reabsorption of desirable substance from the plasma.',
          'Uneven distribution of blood flow ( [[Cortex ≥ 95%]], [[medulla ≤ 5%]])',
          '[[Autoregulation]] of renal blood flow by kidney itself. Importance : To maintain normal [[GFR]].',
          'Presense of [[vasa recta]] . Importance: It helps to create & maintain [[medullary hyperosmolarity]] & play an important role to from [[concentrated urine]] .',
        ],
      },
    ],
  },
  'item32-s2': {
    id: 'item32-s2',
    pdfCode: 'Item 3.2',
    slideNumber: 2,
    sourceLabel: 'Item 3.2 · Slide 2 (Guyton Figure 26.3 Top)',
    title: 'Major Renal Vessels — Coronal Kidney Section',
    blocks: [
      {
        type: 'figureNote',
        text: 'Diagram labels: Interlobar arteries and veins, Renal artery, Renal vein, Segmental arteries, Arcuate arteries and veins, Interlobular arteries and veins.',
      },
    ],
  },
  'item32-s3': {
    id: 'item32-s3',
    pdfCode: 'Item 3.2',
    slideNumber: 3,
    sourceLabel: 'Item 3.2 · Slide 3 (Guyton Figure 26.3 Bottom)',
    title: 'Figure 26.3 Section of the human kidney showing the major vessels that supply the blood flow to the kidney and a schematic of the microcirculation of each nephron.',
    blocks: [
      {
        type: 'figureNote',
        text: 'Microcirculation schematic labels: Glomerulus, Bowman’s capsule, Proximal tubule, Efferent arteriole, Juxta-glomerular apparatus, Afferent arteriole, Arcuate artery, Arcuate vein, Distal tubule, Peritubular capillaries, Cortical collecting tubule, Loop of Henle, Collecting duct.',
      },
    ],
  },
  'item32-s4': {
    id: 'item32-s4',
    pdfCode: 'Item 3.2',
    slideNumber: 4,
    sourceLabel: 'Item 3.2 · Slide 4',
    title: 'Juxtaglomerular apparatus',
    blocks: [
      {
        type: 'paragraph',
        text: 'Juxtaglomerular apparatus as the name indicates ([[juxta-near]]) refers to collection of specialized cells located very near to the glomerulus. It forms the major component of [[renin-angiotensin-aldosterone system]].',
      },
      {
        type: 'numbered',
        lead: 'The Juxtaglomerular apparatus comprises three types of cell :',
        items: [
          '[[Juxtaglomerular cells]];',
          '[[Macula densa cells]] and',
          '[[Mesangial cells]].',
        ],
      },
    ],
  },
  'item32-s5': {
    id: 'item32-s5',
    pdfCode: 'Item 3.2',
    slideNumber: 5,
    sourceLabel: 'Item 3.2 · Slide 5 (Guyton Figure 27.11)',
    title: 'Figure 27.11 Structure of the juxtaglomerular apparatus, demonstrating its possible feedback role in the control of nephron function.',
    blocks: [
      {
        type: 'figureNote',
        text: 'Diagram labels: Tubule epithelial cell, Glomerular epithelium, Mesangial cell, Podocyte, Juxtaglomerular cells, Afferent arteriole, Internal elastic lamina, Efferent arteriole, Smooth muscle fiber, Macula densa, Distal tubule, Basement membrane.',
      },
    ],
  },
  'item32-s6': {
    id: 'item32-s6',
    pdfCode: 'Item 3.2',
    slideNumber: 6,
    sourceLabel: 'Item 3.2 · Slide 6 (Diagram)',
    title: 'Juxtaglomerular Apparatus Schematic',
    blocks: [
      {
        type: 'figureNote',
        text: 'Diagram labels: Macula densa, Thick ascending segment, Afferent arteriole, Efferent arteriole, Juxtaglomerular cells, Extraglomerular mesangial cells, Capillaries, Glomerular mesangial cells.',
      },
    ],
  },
  'item32-s7': {
    id: 'item32-s7',
    pdfCode: 'Item 3.2',
    slideNumber: 7,
    sourceLabel: 'Item 3.2 · Slide 7',
    title: 'Juxtaglomerular cells',
    blocks: [
      {
        type: 'paragraph',
        text: 'Juxtaglomerular (JG) cells (also called [[granular cells]]) are specialized [[myoepithelial (modified vascular smooth muscle)]] cells located in the [[media of the afferent arteriole]] in the region of juxtaglomerular apparatus',
      },
      {
        type: 'bullets',
        items: [
          {
            text: 'Juxtaglomerular (JG) cells have well-developed [[Golgi apparatus]] and endoplasmic ,reticulum , abundant [[mitochondria]] and [[ribosomes]].',
          },
          {
            text: 'Thet synthesize store and release an enzyme called [[renin]]. Renin is stored in the [[secretory granules]] of JG cells.',
          },
          {
            text: 'Renin released from these cells then functions as an enzyme to increase the formation of [[angiotensin I]] ,which is converted to [[angiotensin II]] constricts the [[efferent arterioles]] ,thereby increasing [[glomerular hydrostatic pressure]] &helping to return [[GFR]] toward normal.',
          },
        ],
      },
    ],
  },
  'item32-s8': {
    id: 'item32-s8',
    pdfCode: 'Item 3.2',
    slideNumber: 8,
    sourceLabel: 'Item 3.2 · Slide 8',
    title: 'Macula densa cells',
    blocks: [
      {
        type: 'paragraph',
        text: 'Macula densa cells refer to the specialized [[renal tubular epithelial cells]] of a short segments of the [[thick ascending limb of loop of Henle]] which passes between the afferent and efferent arterioles supplying it’s glomerulus of origin.',
      },
      {
        type: 'bullets',
        items: [
          {
            text: 'These cells are in direct contact with the [[mesangial cells]] and in close contact with the [[juxtaglomerular cells]].',
          },
          {
            text: 'They act like as [[chemoreceptors]] and are stimulated by [[decreased NaCl concentration]] and causing [[increased renin release]].',
          },
        ],
      },
    ],
  },
  'item32-s9': {
    id: 'item32-s9',
    pdfCode: 'Item 3.2',
    slideNumber: 9,
    sourceLabel: 'Item 3.2 · Slide 9',
    title: 'Mesangial cells or lacis cells',
    blocks: [
      {
        type: 'paragraph',
        text: 'Mesangial cells or [[lacis cells]] are the [[interstitial cells]] of the juxtaglomerular apparatus.',
      },
      {
        type: 'bullets',
        items: [
          {
            text: 'Mesangial cells or lacis cells are the contact with both [[macula densa cells]](on one side) and [[juxtaglomerular cells]](on the other side).',
          },
          {
            text: 'Structurally , these cells act as [[supporting cells]] and [[plugging device]] at the glomerular entrance.',
          },
          {
            text: 'Functionally , these cells possibly [[relay the signals]] from macula densa to juxtaglomerular (JG) cells after modulating the signals. In this way , a [[decreased intraluminal Na+ load , Cl- load or both]] in the region of macula densa stimulates the juxtaglomerular cells to secrete [[renin]].',
          },
        ],
      },
    ],
  },
};

/**
 * COMPLETE MEDICAL ERRATA LOG — EVERY SPELLING, UNIT, OMISSION & PHYSIOLOGICAL ERROR DETECTED
 */
export const ERRATA_ITEMS: ErrataItem[] = [
  {
    id: 'err-1',
    slideLocation: 'Item 3.2 · Slide 1',
    category: 'critical',
    categoryLabel: 'Critical Physiological Slip',
    originalText:
      'Peritubular Capillary( Hydrostatic pressure 13 mm of Mg) — Importance: Reabsorption of desirable substance from the plasma.',
    correction:
      'Two major errors on one line! (1) Unit typo: "13 mm of Mg" must be "13 mm of Hg" (millimeters of mercury, not magnesium). (2) Physiological slip: Peritubular capillaries reabsorb desirable substances FROM THE TUBULAR FILTRATE (renal tubule lumen) BACK INTO THE PLASMA/BLOOD — not "from the plasma".',
  },
  {
    id: 'err-2',
    slideLocation: 'Item 3.1 · Slide 18',
    category: 'critical',
    categoryLabel: 'Critical Factual Error',
    originalText:
      'Ascending limb of loop: Cortical nephron = "Thin segment only" | Juxtamedullary nephron = "Thin and thick segments"',
    correction:
      'Reversed physiological fact! Cortical nephrons DO have a thick ascending limb (which terminates at the macula densa). In cortical nephrons, it is the THIN ascending segment that is very short or absent — never the thick ascending limb. Both cortical and juxtamedullary nephrons possess a thick ascending limb.',
  },
  {
    id: 'err-3',
    slideLocation: 'Item 3.1 · Slide 19',
    category: 'unit-omission',
    categoryLabel: 'Missing Unit & Vessel',
    originalText:
      'Blood supply of kidney is 1100 -1200 ml in both kidneys .Its is about 20 to 22% of cardiac output ... Arcuate Vein → Segmental Vein → Renal Vein',
    correction:
      '(1) Missing rate unit: "1100 -1200 ml" omits "/min" (correctly written as 1100–1200 ml/min on Item 3.2 Slide 1). (2) Typo: "Its is" → "It is". (3) Omitted vessel in venous return: "Interlobar vein" is skipped between Arcuate Vein and Segmental Vein (compare with Item 3.1 Slide 20 diagram, which correctly includes Interlobar vein).',
  },
  {
    id: 'err-4',
    slideLocation: 'Item 3.1 · Slide 13',
    category: 'spelling',
    categoryLabel: 'Critical Word Typo',
    originalText:
      '6.) At the end of the thick ascending limb is a short segment has in its wall a plague of specialized epithelial cells, known as macula densa...',
    correction:
      'Spelling slip: "plague" (a pestilence/disease) should be "plaque" (a dense flat patch of specialized columnar epithelial cells). Also note physiologically in Point 5 that the thick ascending limb begins in the OUTER MEDULLA, not only after returning back to the cortex.',
  },
  {
    id: 'err-5',
    slideLocation: 'Item 3.1 · Slide 9',
    category: 'spelling',
    categoryLabel: 'Spelling Errors (3×)',
    originalText:
      '1. Renal corpuscle/Mulpighian corpuscle ... b. Loop of Henle ( desending limb and asending limb)',
    correction:
      'Correct spellings: "Malpighian corpuscle" (named after Marcello Malpighi, not "Mulpighian"), "descending limb" (not "desending"), and "ascending limb" (not "asending"). Also embryologically, collecting ducts arise from the ureteric bud rather than the nephrogenic blastema, though grouped functionally here.',
  },
  {
    id: 'err-6',
    slideLocation: 'Item 3.2 · Slide 1',
    category: 'spelling',
    categoryLabel: 'Spelling Errors (2×)',
    originalText:
      '5. Presense of vasa recta . Importance: It helps to create & maintain medullary hyperosmolarity & play an important role to from concentrated urine .',
    correction:
      'Correct spellings: "Presence of vasa recta" (not "Presense") and "to form concentrated urine" (not "to from"). Also plural grammar in Point 1: "both kidneys".',
  },
  {
    id: 'err-7',
    slideLocation: 'Item 3.1 · Slide 3',
    category: 'unit-omission',
    categoryLabel: 'Anatomical Omissions',
    originalText:
      'The kidney, the bladder, and the ureters make up the urinary system. ... hilum through which pass the renal artery and vein , lymphatics, nerve.',
    correction:
      'Two omissions compared to Slide 2 & standard anatomy: (1) The urinary system also includes the URETHRA (correctly listed on Slide 2). (2) The URETER (renal pelvis) also exits through the medial renal hilum alongside the renal artery, vein, lymphatics, and nerves.',
  },
  {
    id: 'err-8',
    slideLocation: 'Item 3.1 · Slide 7',
    category: 'clinical',
    categoryLabel: 'Physiological Nuance',
    originalText: 'Hormones secreted by kidneys : I. Erythropoietin . II. Renin . III. 1,25 –dihydroxycholecalciferol (calcitriol ) . IV. Prostaglandins .',
    correction:
      'High-yield viva distinction: Renin is strictly a proteolytic ENZYME (not a classical hormone — confirmed on Item 3.2 Slide 7!), and prostaglandins act primarily as local paracrine/autocrine factors (autacoids). In viva exams, still name all 4 when asked for "renal endocrine secretions", then add that Renin is an enzyme to impress the examiner.',
  },
  {
    id: 'err-9',
    slideLocation: 'Item 3.2 · Slide 7',
    category: 'spelling',
    categoryLabel: 'Typo & Missing Clause',
    originalText:
      'Thet synthesize store and release an enzyme called renin ... converted to angiotensin II constricts the efferent arterioles',
    correction:
      '(1) Spelling typo: "Thet" → "They". (2) Punctuation: "endoplasmic ,reticulum ," → "endoplasmic reticulum". (3) Missing relative pronoun: "...converted to angiotensin II, WHICH constricts the efferent arterioles...". (4) Mechanistic note: Renin cleaves angiotensinogen → Ang I; ACE converts Ang I → Ang II.',
  },
  {
    id: 'err-10',
    slideLocation: 'Item 3.2 · Slide 8',
    category: 'spelling',
    categoryLabel: 'Grammar & Mechanism',
    originalText:
      '...short segments of the thick ascending limb ... supplying it’s glomerulus ... They act like as chemoreceptors and are stimulated by decreased NaCl concentration and causing increased renin release.',
    correction:
      'Grammar fixes: "short segment" (singular), "its glomerulus" (possessive, not "it’s"), and "act as chemoreceptors ... causing increased renin release" (remove redundant "like" and "and"). Mechanism note: Macula densa senses luminal NaCl via apical NKCC2 cotransporters.',
  },
  {
    id: 'err-11',
    slideLocation: 'Item 3.2 · Slide 9',
    category: 'spelling',
    categoryLabel: 'Grammar & Clarification',
    originalText:
      'Mesangial cells or lacis cells are the contact with both macula densa cells(on one side) and juxtaglomerular cells(on the other side).',
    correction:
      'Grammar fix: "are IN contact with..." (not "are the contact with"). Histological precision: Distinguish EXTRAGLOMERULAR mesangial (lacis) cells (part of JGA, relay signals) from INTRAGLOMERULAR mesangial cells (inside capillary tuft, phagocytic & contractile; shown separately on Item 3.2 Slide 6).',
  },
  {
    id: 'err-12',
    slideLocation: 'Item 3.1 · Slide 18',
    category: 'clinical',
    categoryLabel: 'Textbook Ratio Nuance',
    originalText: 'Proportion of total nephron: Cortical nephron = 85% | Juxtamedullary nephron = 15%',
    correction:
      'Exam-safe clarification: 85% vs. 15% is widely taught in Sembulingam, Ganong, and MBBS lecture notes (memorize this for your written/viva). Note that Guyton & Hall Ch. 26 cites 70–80% cortical and 20–30% juxtamedullary — knowing both prevents surprise in external viva.',
  },
  {
    id: 'err-13',
    slideLocation: 'Item 3.1 · Slide 14',
    category: 'clinical',
    categoryLabel: 'Collecting Duct Terminology',
    originalText:
      'The initial 8-10 cortical collecting ducts join and runs downward into the medulla & becomes the medullary collecting duct.',
    correction:
      'Clarification per Guyton Ch. 26: 8–10 cortical collecting TUBULES (not ducts) join together to form a single larger collecting DUCT that descends into the medulla as the medullary collecting duct. Grammar: "join and run downward ... become".',
  },
  {
    id: 'err-14',
    slideLocation: 'Item 3.1 · Slides 8 & 10',
    category: 'spelling',
    categoryLabel: 'Grammar & Plurality',
    originalText:
      'Slide 8: "cannot regenerate new nephron ... thus, the age 80 years" | Slide 10: "Parts of a nephrons"',
    correction:
      'Grammar fixes: "cannot regenerate new nephrons", "thus, at age 80 years", and "Parts of a nephron". Note also the PDF filenames contain typos ("Kideny", "Pecularitis") — spell them "Kidney" and "Peculiarities" on exam scripts.',
  },
];

/**
 * 15 HIGH-YIELD EXAM MCQS STRICTLY GROUNDED IN ITEMS 3.1 & 3.2
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'rq-1',
    question: 'What is the approximate total blood flow to both human kidneys per minute and its share of cardiac output?',
    options: [
      '550–600 mL/min (~10% of cardiac output)',
      '1100–1200 mL/min (~20–22% of cardiac output)',
      '2000–2200 mL/min (~35% of cardiac output)',
      '750–800 mL/min (~15% of cardiac output)',
    ],
    correctIndex: 1,
    explanation:
      'Both kidneys together receive 1100–1200 mL/min of blood, representing approximately 20–22% of total cardiac output (Item 3.1 Slide 19 & Item 3.2 Slide 1).',
    source: 'Item 3.1 · Slide 19 & Item 3.2 · Slide 1',
  },
  {
    id: 'rq-2',
    question: 'What are the normal hydrostatic pressures in the glomerular capillaries and peritubular capillaries, respectively?',
    options: [
      '13 mmHg in glomerular capillaries; 60 mmHg in peritubular capillaries',
      '60 mmHg in glomerular capillaries; 13 mmHg in peritubular capillaries',
      '35 mmHg in glomerular capillaries; 25 mmHg in peritubular capillaries',
      '80 mmHg in glomerular capillaries; 40 mmHg in peritubular capillaries',
    ],
    correctIndex: 1,
    explanation:
      'Glomerular capillaries operate at a high hydrostatic pressure of ~60 mmHg to drive plasma filtration, whereas peritubular capillaries operate at a low hydrostatic pressure of ~13 mmHg (not "mm of Mg"!) to favor tubular reabsorption.',
    source: 'Item 3.2 · Slide 1',
  },
  {
    id: 'rq-3',
    question: 'Which statement accurately describes the uneven distribution of renal blood flow between cortex and medulla?',
    options: [
      'Cortex receives ≤5% and medulla receives ≥95%',
      'Cortex and medulla each receive ~50%',
      'Cortex receives ≥95% and medulla receives ≤5%',
      'Cortex receives 70% and medulla receives 30%',
    ],
    correctIndex: 2,
    explanation:
      'Renal blood flow is strikingly uneven: ≥95% goes to the renal cortex (supporting high filtration), while ≤5% supplies the renal medulla via sluggish vasa recta to preserve medullary hyperosmolarity.',
    source: 'Item 3.2 · Slide 1',
  },
  {
    id: 'rq-4',
    question: 'How many nephrons are present in EACH human kidney, and how does functioning nephron count change after age 40?',
    options: [
      '200,000–300,000 per kidney; regenerates continuously until age 70',
      '800,000–1,000,000 per kidney; decreases ~10% every 10 years after age 40',
      '2,000,000 per kidney; decreases ~25% every 10 years after age 40',
      '800,000–1,000,000 per kidney; remains unchanged throughout adult life',
    ],
    correctIndex: 1,
    explanation:
      'Each kidney contains ~800,000 to 1,000,000 nephrons and cannot regenerate new nephrons. After age 40, functioning nephrons decline ~10% per decade, resulting in ~40% fewer functioning nephrons by age 80.',
    source: 'Item 3.1 · Slide 8',
  },
  {
    id: 'rq-5',
    question: 'Why is the 40% loss of functioning nephrons between age 40 and age 80 NOT immediately life-threatening?',
    options: [
      'The bone marrow generates replacement nephrons',
      'Adaptive changes in the remaining nephrons allow adequate excretion of water, electrolytes, and wastes',
      'Medullary pyramids double in number after age 60',
      'The liver takes over urine formation',
    ],
    correctIndex: 1,
    explanation:
      'Adaptive changes (compensatory hypertrophy and increased single-nephron workload) in surviving nephrons maintain normal excretion of water, electrolytes, and metabolic wastes.',
    source: 'Item 3.1 · Slide 8',
  },
  {
    id: 'rq-6',
    question: 'Which two structures together form the Renal Corpuscle (Malpighian corpuscle)?',
    options: [
      'Proximal convoluted tubule and Loop of Henle',
      'Glomerulus and Bowman’s capsule',
      'Macula densa and Juxtaglomerular cells',
      'Afferent arteriole and Vasa recta',
    ],
    correctIndex: 1,
    explanation:
      'Each nephron has two primary divisions: (1) the Renal/Malpighian corpuscle (Glomerulus [~200 μm] + Bowman’s capsule) and (2) the Renal tubule.',
    source: 'Item 3.1 · Slides 9, 10 & 12',
  },
  {
    id: 'rq-7',
    question: 'What is the approximate weight of each adult human kidney and its anatomical position?',
    options: [
      '50 grams; intraperitoneal on the anterior abdominal wall',
      '150 grams; retroperitoneal on the posterior abdominal wall outside the peritoneal cavity',
      '350 grams; inside the peritoneal cavity',
      '100 grams; inside the pelvic cavity',
    ],
    correctIndex: 1,
    explanation:
      'Each kidney weighs approximately 150 grams, is encased in a tough fibrous capsule, and lies on the posterior abdominal wall outside the peritoneal cavity (retroperitoneal).',
    source: 'Item 3.1 · Slide 3',
  },
  {
    id: 'rq-8',
    question: 'Which endocrine/hormonal factor secreted by the kidney is the primary stimulus for erythropoiesis (red blood cell production)?',
    options: ['Renin', 'Calcitriol (1,25-dihydroxycholecalciferol)', 'Erythropoietin', 'Prostaglandins'],
    correctIndex: 2,
    explanation:
      'Kidneys regulate erythrocyte production by secreting erythropoietin, the key stimulating factor for erythropoiesis in bone marrow.',
    source: 'Item 3.1 · Slide 7',
  },
  {
    id: 'rq-9',
    question: 'According to the lecture comparison table, what distinguishes Juxtamedullary nephrons from Cortical nephrons?',
    options: [
      '85% of total nephrons, short loop of Henle, absent vasa recta',
      '15% of total nephrons, located at corticomedullary junction, long loop of Henle, vasa recta present',
      'Located in outer cortex, large peritubular capillary network, no role in osmolar gradient',
      'Lack a glomerulus and Bowman’s capsule',
    ],
    correctIndex: 1,
    explanation:
      'Juxtamedullary nephrons (~15%) sit at the medulla-cortex junction with long loops of Henle dipping deep into the inner medulla plus vasa recta to create and maintain the medullary osmolar gradient.',
    source: 'Item 3.1 · Slides 16–18',
  },
  {
    id: 'rq-10',
    question: 'Which vessel sequence correctly follows blood from the Interlobar Artery to the Peritubular Capillaries?',
    options: [
      'Interlobar → Interlobular → Arcuate → Efferent → Glomerular → Afferent → Peritubular',
      'Interlobar → Arcuate → Interlobular → Afferent arteriole → Glomerular capillary → Efferent arteriole → Peritubular capillaries',
      'Interlobar → Segmental → Arcuate → Afferent arteriole → Peritubular capillaries',
      'Interlobar → Arcuate → Efferent arteriole → Glomerular capillary → Afferent arteriole',
    ],
    correctIndex: 1,
    explanation:
      'Remember the sequence: Renal → Segmental → Interlobar → Arcuate → Interlobular → Afferent arteriole → Glomerular capillary → Efferent arteriole → Peritubular capillaries / Vasa recta.',
    source: 'Item 3.1 · Slides 19–20',
  },
  {
    id: 'rq-11',
    question: 'What is the primary physiological role of the vasa recta in renal circulation?',
    options: [
      'Filtration of plasma at 60 mmHg in the outer cortex',
      'Helping create and maintain medullary hyperosmolarity to form concentrated urine',
      'Direct secretion of erythropoietin into the renal pelvis',
      'Draining blood directly from the abdominal aorta to the renal vein',
    ],
    correctIndex: 1,
    explanation:
      'The vasa recta are specialized straight hairpin vessels surrounding the long loops of Henle of juxtamedullary nephrons that preserve medullary hyperosmolarity needed to form concentrated urine.',
    source: 'Item 3.2 · Slide 1',
  },
  {
    id: 'rq-12',
    question: 'Which three cell types comprise the Juxtaglomerular Apparatus (JGA)?',
    options: [
      'Podocytes, endothelial cells, and principal cells',
      'Juxtaglomerular (granular) cells, Macula densa cells, and Extraglomerular mesangial (lacis) cells',
      'Proximal tubular cells, intercalated cells, and vasa recta pericytes',
      'Parietal epithelial cells, smooth muscle cells, and urothelial cells',
    ],
    correctIndex: 1,
    explanation:
      'The JGA located near the glomerulus consists of (1) Juxtaglomerular (granular) cells, (2) Macula densa cells, and (3) Extraglomerular mesangial (lacis) cells.',
    source: 'Item 3.2 · Slides 4–6',
  },
  {
    id: 'rq-13',
    question: 'Where are Juxtaglomerular (JG / granular) cells located, and what do they synthesize, store, and release?',
    options: [
      'In the distal collecting duct; secrete aldosterone',
      'In the media of the afferent arteriole; modified vascular smooth muscle cells that release the enzyme renin',
      'In Bowman’s parietal layer; secrete calcitriol',
      'In the renal vein; store angiotensinogen',
    ],
    correctIndex: 1,
    explanation:
      'JG (granular) cells are specialized myoepithelial (modified vascular smooth muscle) cells in the tunica media of the afferent arteriole with abundant Golgi, ER, mitochondria, and secretory granules containing the enzyme renin.',
    source: 'Item 3.2 · Slide 7',
  },
  {
    id: 'rq-14',
    question: 'How does Angiotensin II help restore GFR toward normal once Renin is released by JG cells?',
    options: [
      'By dilating the efferent arteriole and lowering glomerular pressure',
      'By constricting the efferent arterioles, thereby increasing glomerular hydrostatic pressure',
      'By halting blood flow in the renal artery',
      'By blocking reabsorption in the peritubular capillaries',
    ],
    correctIndex: 1,
    explanation:
      'Renin increases Angiotensin I formation → converted to Angiotensin II → preferentially constricts efferent arterioles → raises glomerular capillary hydrostatic pressure → helps return GFR toward normal.',
    source: 'Item 3.2 · Slide 7',
  },
  {
    id: 'rq-15',
    question: 'Which stimulus activates Macula Densa chemoreceptors, and how does the signal reach the JG cells?',
    options: [
      'Increased luminal glucose; relayed via podocytes',
      'Decreased intraluminal NaCl (Na⁺ / Cl⁻) concentration; relayed and modulated via mesangial (lacis) cells to stimulate renin release',
      'Increased arterial oxygen tension; relayed via the renal pelvis',
      'High potassium in the renal vein; direct action on vasa recta',
    ],
    correctIndex: 1,
    explanation:
      'Macula densa cells in the thick ascending limb act as chemoreceptors stimulated by decreased intraluminal NaCl load; intervening mesangial (lacis) cells modulate and relay this signal to JG cells to trigger renin secretion.',
    source: 'Item 3.2 · Slides 8–9',
  },
];

/**
 * 10 HIGH-YIELD ORAL EXAM (VIVA-VOCE) PRACTICE CARDS
 */
export const VIVA_FLASHCARDS: VivaCard[] = [
  {
    id: 'rv-1',
    topic: 'Renal Functions',
    examinerQuestion: 'Why is the kidney called both an excretory organ and a regulatory organ? Name 6 key homeostatic functions.',
    modelAnswer:
      'Beyond excreting urine, metabolic wastes, and foreign chemicals, the kidney actively regulates internal homeostasis: (1) water & electrolyte balance, (2) body fluid osmolarity, (3) arterial blood pressure, (4) acid-base balance, (5) erythrocyte production via erythropoietin, plus hormone secretion/metabolism and gluconeogenesis.',
  },
  {
    id: 'rv-2',
    topic: 'Renal Hormones',
    examinerQuestion: 'Name the four hormonal/endocrine secretions of the kidney. Which one is technically an enzyme?',
    modelAnswer:
      '(1) Erythropoietin (stimulates erythropoiesis), (2) Renin, (3) 1,25-dihydroxycholecalciferol (calcitriol / active vitamin D), and (4) Prostaglandins. Technically, Renin is a proteolytic enzyme (not a classical hormone), and prostaglandins act locally as autacoids.',
  },
  {
    id: 'rv-3',
    topic: 'Nephron Aging',
    examinerQuestion: 'How many nephrons are in each kidney, can they regenerate, and what happens between age 40 and age 80?',
    modelAnswer:
      'Each kidney has ~800,000 to 1,000,000 nephrons and cannot regenerate new nephrons. After age 40, functioning nephrons decline ~10% per decade — leaving ~40% fewer by age 80 — yet adaptive changes in surviving nephrons keep fluid, electrolyte, and waste excretion adequate.',
  },
  {
    id: 'rv-4',
    topic: 'Nephron Structure',
    examinerQuestion: 'Trace the path of filtrate from the glomerulus to the medullary collecting duct.',
    modelAnswer:
      'Glomerulus (200 μm capillary tuft) → Bowman’s capsule → Proximal convoluted tubule (cortex) → Loop of Henle (descending thin limb → hairpin bend → thin & thick ascending limb) → Macula densa (at end of thick ascending limb) → Distal tubule (cortex) → Connecting tubule → Cortical collecting tubule (8–10 join) → Medullary collecting duct.',
  },
  {
    id: 'rv-5',
    topic: 'Nephron Classification',
    examinerQuestion: 'Give five high-yield differences between Cortical and Juxtamedullary nephrons.',
    modelAnswer:
      '(1) Location: Outer cortex vs. corticomedullary junction; (2) Share: ~85% vs. ~15% (Guyton: 70–80% vs. 20–30%); (3) Loop of Henle: Short vs. Long dipping into inner medulla; (4) Vasa recta: Absent vs. Present; (5) Peritubular network & role: Large network for filtration/reabsorption vs. small network plus creation of medullary osmolar gradient for concentrated urine.',
  },
  {
    id: 'rv-6',
    topic: 'Renal Blood Flow Tree',
    examinerQuestion: 'Recite the complete renal vascular pathway from the Abdominal Aorta to the Inferior Vena Cava.',
    modelAnswer:
      'Abdominal aorta → Renal artery → Segmental artery → Interlobar artery → Arcuate artery → Interlobular artery → Afferent arteriole → Glomerular capillary → Efferent arteriole → Peritubular capillaries & Vasa recta → Peritubular venule → Interlobular vein → Arcuate vein → Interlobar vein → Segmental vein → Renal vein → Inferior vena cava.',
  },
  {
    id: 'rv-7',
    topic: 'Peculiarities of Renal Circulation',
    examinerQuestion: 'List the 5 peculiarities of renal circulation with their physiological importance.',
    modelAnswer:
      '(1) Very high blood flow (1100–1200 mL/min, 20–22% CO); (2) Two capillary beds in series: Glomerular (60 mmHg → filtration) and Peritubular (13 mmHg → reabsorption from filtrate); (3) Uneven flow distribution (Cortex ≥95%, Medulla ≤5%); (4) Intrinsic autoregulation to maintain normal GFR; (5) Vasa recta to create & preserve medullary hyperosmolarity for concentrated urine.',
  },
  {
    id: 'rv-8',
    topic: 'JGA Anatomy',
    examinerQuestion: 'What is the Juxtaglomerular Apparatus (JGA), where is it situated, and what are its 3 cell types?',
    modelAnswer:
      'JGA ("juxta" = near) is a specialized cluster of cells at the vascular pole of the glomerulus forming the key component of RAAS. Its 3 cell types are: (1) Juxtaglomerular (granular) cells in the afferent arteriole media, (2) Macula densa epithelial cells in the thick ascending limb, and (3) Extraglomerular mesangial (lacis) cells wedged between them.',
  },
  {
    id: 'rv-9',
    topic: 'Macula Densa & Lacis Relay',
    examinerQuestion: 'How do Macula Densa and Lacis (Mesangial) cells cooperate when GFR and tubular NaCl delivery fall?',
    modelAnswer:
      'Macula densa cells act as chemoreceptors sensing decreased intraluminal Na⁺/Cl⁻ load. Directly contacting the intervening lacis (extraglomerular mesangial) cells—which also act as a structural supporting/plugging device—they relay modulated signals to JG cells to secrete renin.',
  },
  {
    id: 'rv-10',
    topic: 'Renin–Angiotensin II Mechanism',
    examinerQuestion: 'How does Renin secretion from JG cells return a falling GFR back toward normal?',
    modelAnswer:
      'Renin stored in JG cell secretory granules acts as an enzyme to increase Angiotensin I formation, which is converted to Angiotensin II. Angiotensin II preferentially constricts the efferent arteriole, raising glomerular capillary hydrostatic pressure and restoring GFR toward normal.',
  },
];
