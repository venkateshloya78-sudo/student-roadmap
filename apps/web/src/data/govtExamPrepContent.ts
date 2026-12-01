import { ContentBlock } from '../types/course';

export type GovtExamCategory = 'ssc' | 'railway' | 'banking' | 'upsc' | 'telangana' | 'state';
export type PrepLanguage = 'english' | 'telugu' | 'hindi';

export interface VideoChapter {
  title: string;
  seconds: number;
}

export interface TopicVideo {
  youtubeId: string;
  title: string;
  channel: string;
  duration: string;
  chapters?: VideoChapter[];
  keyPoints: string[];
  alternativeYoutubeId?: string;
  alternativeTitle?: string;
}

export interface GovtTopicLesson {
  id: string;
  slug: string;
  examCategory: GovtExamCategory;
  examCategoryLabel: string;
  language: PrepLanguage;
  subject: string;
  topic: string;
  title: string;
  estimatedMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  video: TopicVideo;
  notes: ContentBlock[];
}

export interface GovtExamCategoryMeta {
  id: GovtExamCategory;
  name: string;
  shortLabel: string;
  description: string;
  targetExams: string[];
  icon: string;
  color: string;
  badgeBg: string;
}

export interface LanguageMeta {
  id: PrepLanguage;
  name: string;
  nativeLabel: string;
  flag: string;
  icon: string;
  description: string;
  badgeBg: string;
}

export const PREP_LANGUAGES: LanguageMeta[] = [
  {
    id: 'english',
    name: 'English',
    nativeLabel: 'English',
    flag: '🇬🇧',
    icon: '🌐',
    description: 'Bilingual and English-medium concept lectures with formula derivations and problem walkthroughs.',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  },
  {
    id: 'telugu',
    name: 'Telugu',
    nativeLabel: 'తెలుగు',
    flag: '🇮🇳',
    icon: '🌾',
    description: 'తెలుగు మాధ్యమంలో ప్రభుత్వ ఉద్యోగాల పూర్తి ప్రిపరేషన్, షార్ట్‌కట్ ట్రిక్స్ మరియు స్టడీ నోట్స్.',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  {
    id: 'hindi',
    name: 'Hindi',
    nativeLabel: 'हिन्दी',
    flag: '🇮🇳',
    icon: '🏛️',
    description: 'हिन्दी माध्यम में प्रतियोगी परीक्षाओं की सभी विषयों की विस्तृत कक्षाएं और नोट्स।',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
];

export const GOVT_EXAM_CATEGORIES: GovtExamCategoryMeta[] = [
  {
    id: 'ssc',
    name: 'Staff Selection Commission (SSC)',
    shortLabel: 'SSC Exams',
    description: 'Preparation for SSC CGL, CHSL, GD Constable, CPO, and MTS examinations.',
    targetExams: ['SSC CGL', 'SSC CHSL', 'SSC GD Constable', 'SSC CPO', 'SSC MTS'],
    icon: '🏛️',
    color: 'text-indigo-600',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  },
  {
    id: 'railway',
    name: 'Railway Recruitment Boards (RRB)',
    shortLabel: 'Railway Exams',
    description: 'Targeted preparation for RRB NTPC (Graduate & Undergrad), Group D, ALP, and Junior Engineer.',
    targetExams: ['RRB NTPC', 'RRB Group D', 'RRB ALP & Technician', 'RRB JE'],
    icon: '🚆',
    color: 'text-amber-600',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  {
    id: 'banking',
    name: 'Banking & Financial Sector',
    shortLabel: 'Banking Exams',
    description: 'Curriculum for SBI PO, IBPS PO, SBI Clerk, IBPS Clerk, RRB Office Assistant, and RBI Grade B.',
    targetExams: ['SBI PO', 'IBPS PO', 'SBI Clerk', 'IBPS Clerk', 'RBI Grade B'],
    icon: '🏦',
    color: 'text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  {
    id: 'upsc',
    name: 'Union Public Service Commission (UPSC)',
    shortLabel: 'UPSC Exams',
    description: 'In-depth conceptual study for Civil Services Examination (CSE GS & CSAT), CDS, and NDA.',
    targetExams: ['UPSC CSE Prelims', 'UPSC CSAT', 'UPSC CDS', 'UPSC NDA', 'UPSC CAPF'],
    icon: '🇮🇳',
    color: 'text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  },
  {
    id: 'telangana',
    name: 'Telangana State Govt (TGPSC & TSLPRB)',
    shortLabel: 'Telangana Exams',
    description: 'Specialized syllabus for TGPSC Group-1, Group-2, Group-3, and Telangana Police SI & Constable.',
    targetExams: ['TGPSC Group-1', 'TGPSC Group-2', 'TGPSC Group-3', 'TSLPRB Police SI', 'TS Police Constable', 'TS TRANSCO AE'],
    icon: '🌾',
    color: 'text-teal-600',
    badgeBg: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
  },
  {
    id: 'state',
    name: 'Other State Government Examinations',
    shortLabel: 'State PSC Exams',
    description: 'Core General Studies, Aptitude, and State administrative preparation for state public services.',
    targetExams: ['State PSC Group A & B', 'State Police SI', 'Revenue Inspectors', 'Forest Services', 'Village Secretariat'],
    icon: '🚩',
    color: 'text-purple-600',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800',
  },
];

export const GOVT_TOPIC_LESSONS: GovtTopicLesson[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // 1. SSC EXAMINATIONS
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'ssc-quant-percentages',
    slug: 'percentages-profit-loss-shortcuts',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, GD)',
    language: 'hindi',
    subject: 'Quantitative Aptitude',
    topic: 'Percentages, Profit & Loss',
    title: 'Percentages & Profit-Loss Fast Shortcut Formulas',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'aOF9EL_5slI',
      title: 'Complete Percentage & Profit-Loss Masterclass for SSC CGL & CHSL',
      channel: 'Maths WIZARD Aditya Ranjan',
      duration: '1 hr 35 mins',
      alternativeYoutubeId: 'AnM38M049o0',
      alternativeTitle: 'Percentage Part-01 Complete Maths by Aditya Ranjan Sir',
      chapters: [
        { title: 'Fraction to Percentage Equivalents Table', seconds: 0 },
        { title: 'Successive Percentage Formula Application', seconds: 480 },
        { title: 'Marked Price & Discount Concepts', seconds: 1200 },
        { title: 'Faulty Balance & Dishonest Dealer Problems', seconds: 1800 },
      ],
      keyPoints: [
        'Memorize reciprocal fractions 1/2 through 1/20 to solve percentage calculations mentally.',
        'Use Net Effect formula: a + b + (ab/100) for successive discounts and percentage changes.',
        'Cost Price is always 100% baseline when calculating profit or loss percentage.',
        'Marked Price (MP) minus Discount equals Selling Price (SP).',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Fundamentals of Percentages & Standard Fraction Equivalents',
      },
      {
        type: 'text',
        content: 'A percentage represents a fraction with denominator 100. In competitive exams like SSC CGL and CHSL, calculating percentages through standard fraction tables saves critical time. Instead of multiplying by (X / 100), convert standard percentages into simplified fractional multipliers.',
      },
      {
        type: 'list',
        title: 'Essential Reciprocal Fraction Equivalents (Must Memorize)',
        content: [
          '1/2 = 50%  |  1/3 = 33.33%  |  1/4 = 25%  |  1/5 = 20%',
          '1/6 = 16.66%  |  1/7 = 14.28%  |  1/8 = 12.5%  |  1/9 = 11.11%',
          '1/10 = 10%  |  1/11 = 9.09%  |  1/12 = 8.33%  |  1/14 = 7.14%',
          '1/15 = 6.66%  |  1/16 = 6.25%  |  1/20 = 5%  |  1/25 = 4%',
        ],
      },
      {
        type: 'tip',
        title: 'Pro Shortcut: Successive Percentage Change Formula',
        content: 'When a quantity changes successively by +a% and +b%, the net percentage change is: Net % = a + b + (a * b / 100)%. For a decrease, substitute the respective percentage with a negative sign.',
      },
      {
        type: 'heading',
        content: '2. Profit, Loss, Marked Price & Discount Relationships',
      },
      {
        type: 'text',
        content: 'Profit or loss is always calculated with respect to Cost Price (CP) unless explicitly stated otherwise. The formula is:\n• Profit % = (Profit / CP) * 100 = ((SP - CP) / CP) * 100\n• Loss % = (Loss / CP) * 100 = ((CP - SP) / CP) * 100\n• Discount % is always calculated on Marked Price (MP): Discount % = ((MP - SP) / MP) * 100.',
      },
      {
        type: 'warning',
        title: 'Common Mistake to Avoid in SSC CGL',
        content: 'Do NOT compute discount on Cost Price! Discount is strictly given on Marked Price (MP). Profit is strictly realized on Cost Price (CP). Thus: CP * (100 + P%) = MP * (100 - D%).',
      },
      {
        type: 'example',
        title: 'Solved SSC Exam Problem: Dishonest Dealer',
        content: 'Problem: A shopkeeper claims to sell goods at Cost Price, but uses a false weight of 900 grams instead of 1 kilogram (1000 grams). Find his actual profit percentage.\n\nSolution Shortcut:\nProfit % = (Error / (True Value - Error)) * 100\nError = 1000g - 900g = 100g\nProfit % = (100 / 900) * 100 = 100 / 9 = 11.11% profit.',
      },
      {
        type: 'practice',
        title: 'Practice Question 1 (SSC CGL Tier-1 Pattern)',
        content: 'Q: A trader marks his goods 40% above the Cost Price and allows a discount of 25% on the Marked Price. What is his net gain or loss percentage?\n\nAnswer: +5% Gain.\nExplanation:\nLet CP = 100. Then MP = 140. Discount = 25% of 140 = 35.\nSelling Price SP = 140 - 35 = 105.\nNet Gain = 105 - 100 = 5%. Alternatively using successive: +40 - 25 - (40 * 25 / 100) = 15 - 10 = +5%.',
      },
    ],
  },
  {
    id: 'ssc-reasoning-syllogisms',
    slug: 'syllogisms-venn-diagram-rules',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, GD)',
    language: 'hindi',
    subject: 'Reasoning & Mental Ability',
    topic: 'Syllogisms & Logical Deductions',
    title: 'Syllogisms 100% Accuracy Rules & Venn Diagrams',
    estimatedMinutes: 25,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'rakKZFIe9EM',
      title: 'Syllogisms in One Shot | Complete Concept & Reasoning Tricks',
      channel: 'Reasoning By Piyush Varshney',
      duration: '1 hr 12 mins',
      alternativeYoutubeId: 'fI2DaV39pzk',
      alternativeTitle: 'Only a Few vs Only Few Syllogism by Piyush Sir',
      chapters: [
        { title: 'Standard Statements (All, Some, No, Some Not)', seconds: 0 },
        { title: 'Venn Diagram Representation Method', seconds: 360 },
        { title: 'The "Only A Few" and "Few" Rules Explained', seconds: 900 },
        { title: 'Possibility Conclusions Verification Rules', seconds: 1400 },
      ],
      keyPoints: [
        'A conclusion is TRUE only if it holds across every valid Venn diagram scenario.',
        '"Some A are B" does NOT necessarily imply "Some A are not B".',
        '"Only a few A are B" means: Some A are B AND Some A are NOT B.',
        'If a statement is definite negative (No A is B), no positive possibility can exist between them.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. The Four Fundamental Categorical Propositions',
      },
      {
        type: 'text',
        content: 'Syllogisms test logical deductive ability. Every categorical premise belongs to one of four classical proposition types:\n• Universal Positive (A): "All S are P" (S is completely contained inside P).\n• Universal Negative (E): "No S are P" (S and P disjoint sets, zero overlap).\n• Particular Positive (I): "Some S are P" (At least one S is P, intersection non-empty).\n• Particular Negative (O): "Some S are not P" (At least one S lies outside P).',
      },
      {
        type: 'tip',
        title: 'The Golden Golden Rule of Possibility',
        content: 'If there is no direct negative relation specified or implied between two elements, then ANY POSITIVE POSSIBILITY between them is always TRUE.',
      },
      {
        type: 'warning',
        title: 'Modern Pattern Trap: "Only a few" vs "Few"',
        content: '• "Few A are B" simply means "Some A are B".\n• "Only a few A are B" is a dual condition: It means "Some A are B" + "Some A are NOT B". Therefore, "All A can be B is a possibility" is always FALSE!',
      },
      {
        type: 'example',
        title: 'Solved SSC Question: Possibility Analysis',
        content: 'Statements:\n1. All Books are Pens.\n2. Some Pens are Erasers.\n3. No Eraser is a Ruler.\n\nConclusions:\nI. Some Books are Erasers (False - no direct overlap guaranteed).\nII. All Books being Erasers is a possibility (True - no restriction between Book and Eraser).\nIII. No Ruler is an Eraser (True - direct reciprocal of Statement 3).',
      },
    ],
  },
  {
    id: 'ssc-gs-polity-articles',
    slug: 'indian-constitution-fundamental-rights',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, GD)',
    language: 'hindi',
    subject: 'General Awareness & GK',
    topic: 'Indian Polity & Constitution',
    title: 'Indian Constitution: Preamble, Articles & Fundamental Rights',
    estimatedMinutes: 35,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'yzLh11PW8j8',
      title: 'संविधान के सभी महत्वपूर्ण संशोधन एक ही Class में | Indian Polity by Khan Sir',
      channel: 'Khan Global Studies',
      duration: '48 mins',
      alternativeYoutubeId: 'tnCwZsVP68U',
      alternativeTitle: 'Historical Background & Indian Polity by StudyIQ IAS',
      chapters: [
        { title: 'Preamble Key Words & 42nd Amendment', seconds: 0 },
        { title: 'Part III: Fundamental Rights (Articles 12-35)', seconds: 480 },
        { title: 'Article 32: Constitutional Remedies & 5 Writs', seconds: 1200 },
        { title: 'Repealed Right to Property & 44th Amendment', seconds: 1900 },
      ],
      keyPoints: [
        'Part III of Indian Constitution (Articles 12 to 35) is termed the Magna Carta of India.',
        'Originally 7 Fundamental Rights existed; Right to Property (Art 31) was removed by 44th Amendment Act 1978 and made legal right under Art 300A.',
        'Article 32 was declared the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar.',
        'Fundamental Rights are justiciable in nature, enforceable through Supreme Court (Art 32) and High Courts (Art 226).',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Part III: Fundamental Rights (Articles 12 to 35)',
      },
      {
        type: 'text',
        content: 'The Constitution of India guarantees 6 broad categories of Fundamental Rights to its citizens and persons:\n1. Right to Equality (Articles 14 to 18)\n2. Right to Freedom (Articles 19 to 22)\n3. Right against Exploitation (Articles 23 & 24)\n4. Right to Freedom of Religion (Articles 25 to 28)\n5. Cultural and Educational Rights (Articles 29 & 30)\n6. Right to Constitutional Remedies (Article 32).',
      },
      {
        type: 'list',
        title: 'Key High-Frequency Articles in SSC Exams',
        content: [
          'Article 14: Equality before law & equal protection of laws.',
          'Article 15: Prohibition of discrimination on grounds of religion, race, caste, sex, or place of birth.',
          'Article 17: Abolition of Untouchability (Absolute Right, no exceptions).',
          'Article 19: Protection of 6 democratic freedoms (Speech, Assembly, Association, Movement, Residence, Profession).',
          'Article 21: Protection of Life and Personal Liberty (Includes Right to Privacy).',
          'Article 21A: Right to Free and Compulsory Education (Added by 86th Amendment Act 2002).',
          'Article 24: Prohibition of employment of children below 14 years in hazardous industries.',
        ],
      },
      {
        type: 'tip',
        title: 'The 5 Prerogative Writs under Article 32 & 226',
        content: '• Habeas Corpus ("To have the body") — against unlawful detention.\n• Mandamus ("We command") — commands public authority to perform legal duty.\n• Prohibition ("To forbid") — preventive writ issued by higher court to lower court.\n• Certiorari ("To be certified") — quashes orders of lower court exceeding jurisdiction.\n• Quo-Warranto ("By what authority") — prevents illegal usurpation of a public office.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 2. RAILWAY EXAMINATIONS (RRB NTPC, GROUP D, ALP)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'rrb-speed-time-distance',
    slug: 'trains-speed-time-distance-formulae',
    examCategory: 'railway',
    examCategoryLabel: 'Railway Examinations (RRB NTPC & Group D)',
    language: 'hindi',
    subject: 'Quantitative Aptitude',
    topic: 'Speed, Time & Distance (Trains & Platforms)',
    title: 'Problems on Trains, Platforms & Relative Speed',
    estimatedMinutes: 28,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'g9_2qdMGGpA',
      title: 'Railway Exams Maths Time Speed & Distance One Shot Revision by Sahil Sir',
      channel: 'Quick Tricks By Sahil Sir',
      duration: '1 hr 20 mins',
      alternativeYoutubeId: 'lvpv3d22GWk',
      alternativeTitle: 'RRB NTPC Maths Time, Speed & Distance Theory + Questions',
      chapters: [
        { title: 'Km/h to m/s Conversion (The 5/18 Rule)', seconds: 0 },
        { title: 'Train Crossing a Pole vs Platform (Length Rules)', seconds: 360 },
        { title: 'Relative Speed: Opposite vs Same Direction', seconds: 900 },
        { title: 'Two Trains Crossing Each Other Formula', seconds: 1500 },
      ],
      keyPoints: [
        'Speed = Distance / Time. Multiply km/h by (5 / 18) to get m/s; multiply m/s by (18 / 5) to get km/h.',
        'When crossing a pole, person, or tree, Distance = Length of Train.',
        'When crossing a platform, bridge, or tunnel, Distance = Length of Train + Length of Platform.',
        'Relative Speed: If moving in OPPOSITE directions, add speeds (S1 + S2). If moving in SAME direction, subtract speeds (|S1 - S2|).',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Basic Principles & Unit Conversions',
      },
      {
        type: 'text',
        content: 'Problems on trains are a high-weightage topic in Railway exams (RRB NTPC, ALP, Group D). The most frequent conversion needed is between kilometers per hour (km/h) and meters per second (m/s):\n• 1 km/h = 1000m / 3600s = 5 / 18 m/s.\n• Speed (m/s) = Speed (km/h) * (5 / 18).\n• Speed (km/h) = Speed (m/s) * (18 / 5).',
      },
      {
        type: 'tip',
        title: 'Length Calculation Rules for Trains',
        content: 'Case A: Train of length L crosses stationary point object (man/pole/signal):\nTime = L / Speed of Train.\n\nCase B: Train of length L crosses extended object of length P (platform/bridge/tunnel):\nTime = (L + P) / Speed of Train.',
      },
      {
        type: 'example',
        title: 'Solved RRB NTPC Problem: Platform Crossing',
        content: 'Problem: A 180-meter long train running at 72 km/h crosses a platform in 20 seconds. Find the length of the platform.\n\nSolution:\n1. Speed = 72 * (5 / 18) = 20 m/s.\n2. Total Distance = Speed * Time = 20 m/s * 20 s = 400 meters.\n3. Total Distance = Train Length + Platform Length.\n400 = 180 + P => Platform Length P = 400 - 180 = 220 meters.',
      },
    ],
  },
  {
    id: 'rrb-general-science-physics',
    slug: 'general-science-physics-laws-motion',
    examCategory: 'railway',
    examCategoryLabel: 'Railway Examinations (RRB NTPC & Group D)',
    language: 'hindi',
    subject: 'General Science',
    topic: 'Physics: Mechanics & Newton\'s Laws',
    title: 'Newton\'s Laws of Motion, Work, Energy & Power',
    estimatedMinutes: 25,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'XLWtVArK2L8',
      title: 'Motion गति | Railway Group D & NTPC Science By Neeraj Sir',
      channel: 'wifistudy 2.0 by Unacademy',
      duration: '45 mins',
      alternativeYoutubeId: 'xaYYZY3-vfs',
      alternativeTitle: 'Sound & Wave Physics by Neeraj Sir | Wifistudy',
      chapters: [
        { title: 'Newton\'s 3 Laws of Motion & Real Examples', seconds: 0 },
        { title: 'Inertia & Momentum Formula (p = mv)', seconds: 420 },
        { title: 'Work Done Formula & Cos(theta) Cases', seconds: 900 },
        { title: 'Kinetic Energy vs Potential Energy Formulas', seconds: 1350 },
      ],
      keyPoints: [
        'Newton\'s 1st Law defines Inertia. Newton\'s 2nd Law gives formula for Force: F = m * a.',
        'Newton\'s 3rd Law states every action has an equal and opposite reaction acting on two different bodies.',
        'SI unit of Work and Energy is Joule (J). 1 Joule = 1 Newton * 1 meter.',
        'Kinetic Energy = (1/2) * m * v^2. Potential Energy = m * g * h.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Newton\'s Laws of Motion & Momentum',
      },
      {
        type: 'text',
        content: 'General Science accounts for 25 to 30 marks in RRB Group D and ALP. Mechanics forms the cornerstone of questions:\n• First Law (Law of Inertia): An object remains at rest or in uniform motion along a straight line unless acted upon by an external unbalanced force.\n• Second Law: The rate of change of momentum is directly proportional to applied force: F = dp/dt = m * a.\n• Third Law: To every action, there is an equal and opposite reaction.',
      },
      {
        type: 'tip',
        title: 'Formula Sheet: Work, Energy & Power',
        content: '• Work W = F * d * cos(θ). If force is perpendicular to displacement (θ = 90°), Work = 0 (e.g. porter carrying luggage on flat road).\n• Kinetic Energy KE = 1/2 * m * v².\n• Power P = Work / Time = Energy / Time. SI unit of Power is Watt (W). 1 Horsepower (HP) = 746 Watts.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 3. BANKING EXAMINATIONS (SBI PO, IBPS PO, CLERK)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'bank-data-interpretation',
    slug: 'data-interpretation-pie-charts-tables',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (SBI & IBPS PO/Clerk)',
    language: 'hindi',
    subject: 'Quantitative Aptitude',
    topic: 'Data Interpretation (DI)',
    title: 'High-Level Data Interpretation: Pie Charts, Tables & Caselets',
    estimatedMinutes: 35,
    difficulty: 'Advanced',
    video: {
      youtubeId: 'ngSQx9fsExA',
      title: 'SBI PO & IBPS PO DI Complete Revision One Shot by Arun Sir',
      channel: 'ExamTune - Banking Exam',
      duration: '1 hr 10 mins',
      alternativeYoutubeId: 'Q2iwPEtdqIo',
      alternativeTitle: 'PO Level Data Interpretation Mains Level DI by Arun Sir',
      chapters: [
        { title: 'Degree to Percentage Conversion in Pie Charts', seconds: 0 },
        { title: 'Tabular DI Quick Calculation Strategies', seconds: 600 },
        { title: 'Ratio & Percentage based DI Approximations', seconds: 1400 },
        { title: 'Missing DI & Caselet Solved Walkthrough', seconds: 2100 },
      ],
      keyPoints: [
        '360 degrees in a pie chart equals 100%. 1% = 3.6 degrees, and 10% = 36 degrees.',
        'Never calculate absolute values prematurely; cancel common factors across ratios first.',
        'Use digit-sum and approximation methods to eliminate unrealistic options quickly.',
        'Read table footnotes and conditions carefully before computing answers.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Core Techniques for Speed in Data Interpretation',
      },
      {
        type: 'text',
        content: 'Data Interpretation accounts for 50+ marks in Banking Mains examinations. The key to solving DI quickly is ratio representation and minimizing scratchpad arithmetic.',
      },
      {
        type: 'tip',
        title: 'Pie Chart Degree-to-Percentage Shortcut',
        content: 'To convert degrees to value: Value = (Given Angle / 360) * Total.\nTo convert degrees directly to percentage: % = Given Angle / 3.6.\nExample: 54 degrees = 54 / 3.6 = 15%. 72 degrees = 72 / 3.6 = 20%.',
      },
      {
        type: 'example',
        title: 'Banking Caselet Calculation Tip',
        content: 'When given: "Ratio of Males to Females in Dept A is 7:5 and Total Employees is 720":\n12 parts = 720 => 1 part = 60.\nMales = 7 * 60 = 420; Females = 5 * 60 = 300. Always find 1 unit value first.',
      },
    ],
  },
  {
    id: 'bank-seating-arrangement-puzzles',
    slug: 'circular-parallel-seating-arrangements',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (SBI & IBPS PO/Clerk)',
    language: 'hindi',
    subject: 'Reasoning & Mental Ability',
    topic: 'Puzzles & Seating Arrangements',
    title: 'Circular & Linear Seating Arrangements (Inward/Outward)',
    estimatedMinutes: 30,
    difficulty: 'Advanced',
    video: {
      youtubeId: 'crnlLk_o2u4',
      title: 'Thread Method Puzzle & Seating Arrangement for Bank Exams by Ankush Lamba',
      channel: 'BANKING CHRONICLE',
      duration: '58 mins',
      alternativeYoutubeId: 'rakKZFIe9EM',
      alternativeTitle: 'Reasoning Seating Puzzles Masterclass',
      chapters: [
        { title: 'Basic Inward Facing Circular Arrangement', seconds: 0 },
        { title: 'Left vs Right for Outward Facing People', seconds: 420 },
        { title: 'Dual Possibility Case Elimination Strategy', seconds: 1100 },
        { title: 'Parallel Row Linear Seating Arrangement', seconds: 1750 },
      ],
      keyPoints: [
        'Facing Center: Left is clockwise, Right is anticlockwise.',
        'Facing Outside: Left is anticlockwise, Right is clockwise.',
        'Always start with a definite piece of information, not conditional possibilities.',
        'Draw two parallel candidate diagrams simultaneously to test possibilities.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Fundamentals of Circular Seating Arrangements',
      },
      {
        type: 'text',
        content: 'Puzzles and seating arrangements constitute over 60% of the Reasoning Ability section in SBI PO and IBPS PO Prelims and Mains.',
      },
      {
        type: 'tip',
        title: 'Clockwise / Anticlockwise Orientation Rule',
        content: '• Inward Facing: Right = Counter-Clockwise (Anti-Clockwise); Left = Clockwise.\n• Outward Facing: Right = Clockwise; Left = Counter-Clockwise.',
      },
    ],
  },
  {
    id: 'bank-banking-awareness',
    slug: 'monetary-policy-rbi-functions-rates',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (SBI & IBPS PO/Clerk)',
    language: 'hindi',
    subject: 'General Awareness & Banking',
    topic: 'Banking Awareness & RBI Functions',
    title: 'RBI Monetary Policy: Repo Rate, Reverse Repo, CRR & SLR',
    estimatedMinutes: 25,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'xPxZGJfmSIE',
      title: 'RBI Monetary Policy & Repo Rate Decision Full Analysis | Banking Awareness',
      channel: 'Adda247 Banking Exams',
      duration: '38 mins',
      alternativeYoutubeId: 'tnCwZsVP68U',
      alternativeTitle: 'Indian Banking & Financial Architecture',
      chapters: [
        { title: 'Overview of RBI Establishment & Preamble', seconds: 0 },
        { title: 'Direct Instruments: CRR and SLR Explained', seconds: 360 },
        { title: 'Indirect Instruments: Repo Rate & Reverse Repo', seconds: 900 },
        { title: 'Marginal Standing Facility (MSF) & Bank Rate', seconds: 1400 },
      ],
      keyPoints: [
        'RBI was established on April 1, 1935 under the Reserve Bank of India Act, 1934.',
        'Cash Reserve Ratio (CRR) is the fraction of Net Demand and Time Liabilities (NDTL) banks maintain with RBI in cash.',
        'Statutory Liquidity Ratio (SLR) is maintained by commercial banks with themselves in liquid assets (Gold, Cash, Govt Securities).',
        'Repo Rate is the interest rate at which RBI lends short-term money to commercial banks against government collateral.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Monetary Policy Instruments of Reserve Bank of India',
      },
      {
        type: 'text',
        content: 'Monetary Policy is formulated by the 6-member Monetary Policy Committee (MPC) headed by the Governor of RBI. Its primary objective is to maintain price stability while keeping in mind the objective of growth.',
      },
      {
        type: 'list',
        title: 'Key Policy Rates & Definitions',
        content: [
          'Repo Rate: Rate at which commercial banks borrow short-term funds from RBI against government securities.',
          'Reverse Repo Rate: Rate at which RBI absorbs liquidity from commercial banks.',
          'CRR (Cash Reserve Ratio): Mandatory percentage of deposits banks must park with RBI in cash. No interest is paid by RBI on CRR.',
          'SLR (Statutory Liquidity Ratio): Percentage of deposits banks must hold in approved securities, gold, or cash.',
          'Bank Rate: Rate charged by RBI for long-term lending to banks without any collateral.',
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 4. UPSC EXAMINATIONS (CSE PRELIMS, CSAT, CDS)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'upsc-gs-modern-history',
    slug: 'modern-indian-history-freedom-struggle',
    examCategory: 'upsc',
    examCategoryLabel: 'UPSC Examinations (CSE Prelims & Mains, CDS)',
    language: 'hindi',
    subject: 'General Studies: History',
    topic: 'Modern History & Freedom Struggle',
    title: 'Indian National Movement: 1857 Revolt to 1947 Independence',
    estimatedMinutes: 40,
    difficulty: 'Advanced',
    video: {
      youtubeId: 'qUTQW56rLW8',
      title: 'Complete Modern Indian History in One Video UPSC CSE by Chandan Sir',
      channel: 'StudyIQ UPSC CSE',
      duration: '3 hrs 15 mins',
      alternativeYoutubeId: '9lWQJH2mQ1k',
      alternativeTitle: 'Spectrum Modern Indian History Series by Pratik Nayak',
      chapters: [
        { title: 'Causes & Consequences of 1857 Revolt', seconds: 0 },
        { title: 'Formation of INC & Moderate vs Extremist Era', seconds: 600 },
        { title: 'Gandhian Era: Non-Cooperation, Civil Disobedience', seconds: 1500 },
        { title: 'Quit India Movement 1942 & Cabinet Mission', seconds: 2400 },
      ],
      keyPoints: [
        '1857 Revolt led to the end of East India Company rule and transfer of power to the British Crown via Government of India Act 1858.',
        'Indian National Congress was founded in December 1885 by A.O. Hume; W.C. Bonnerjee was first President.',
        'Partition of Bengal in 1905 by Lord Curzon sparked the Swadeshi and Boycott Movement.',
        'Gandhi launched 3 mass movements: Non-Cooperation (1920), Civil Disobedience (1930), and Quit India (1942).',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Chronology of the Indian Freedom Struggle (1885 - 1947)',
      },
      {
        type: 'text',
        content: 'Modern Indian History accounts for 6 to 10 questions in UPSC CSE Prelims every year. Understanding the cause-effect relationships and chronological sequence of enactments is paramount.',
      },
      {
        type: 'list',
        title: 'Crucial Milestones Timeline',
        content: [
          '1885: Formation of INC at Gokuldas Tejpal Sanskrit College, Bombay.',
          '1905: Partition of Bengal by Curzon; Swadeshi Movement launched.',
          '1906: Formation of All India Muslim League at Dhaka.',
          '1907: Surat Split between Moderates (Gokhale) and Extremists (Tilak).',
          '1916: Lucknow Pact (Reunion of Moderates & Extremists + INC-Muslim League joint front).',
          '1919: Rowlatt Act & Jallianwala Bagh Massacre (13 April 1919).',
          '1920-22: Non-Cooperation Movement launched; suspended after Chauri Chaura incident.',
          '1930: Dandi March (12 March to 6 April 1930) launching Civil Disobedience.',
          '1931: Gandhi-Irwin Pact signed; Bhagat Singh, Sukhdev & Rajguru martyred.',
          '1942: Cripps Mission failure followed by Quit India Resolution at Gowalia Tank, Bombay.',
          '1946: Cabinet Mission plan accepted for Constituent Assembly.',
        ],
      },
    ],
  },
  {
    id: 'upsc-csat-reading-comprehension',
    slug: 'csat-reading-comprehension-critical-reasoning',
    examCategory: 'upsc',
    examCategoryLabel: 'UPSC Examinations (CSE Prelims & Mains, CDS)',
    language: 'hindi',
    subject: 'CSAT (Paper-II)',
    topic: 'Reading Comprehension & Critical Reasoning',
    title: 'CSAT Reading Comprehension: Assumptions, Inferences & Crux',
    estimatedMinutes: 30,
    difficulty: 'Advanced',
    video: {
      youtubeId: 'gqqKUx3_kfE',
      title: 'Reading Comprehension for UPSC CSAT Prelims by Siddharth Singh',
      channel: 'Let\'s Crack UPSC CSE',
      duration: '52 mins',
      alternativeYoutubeId: 'aOF9EL_5slI',
      alternativeTitle: 'CSAT Quantitative & Analytical Reasoning Techniques',
      chapters: [
        { title: 'Deconstructing Passage Intent & Core Theme', seconds: 0 },
        { title: 'Difference between Inference, Assumption & Implication', seconds: 480 },
        { title: 'Identifying Extreme Words (Only, All, Never, Always)', seconds: 1100 },
        { title: 'Solved UPSC CSAT Previous Year Passages Walkthrough', seconds: 1650 },
      ],
      keyPoints: [
        'An assumption is an unstated premise upon which the author\'s argument stands.',
        'An inference is a logical extension deduced strictly from facts stated in the passage.',
        'Beware of extreme answer choices using terms like "solely", "never", "all", or "irrevocably".',
        'Do not bring external knowledge into reading comprehension; evaluate strictly within author\'s context.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Mastering UPSC CSAT Reading Comprehension Questions',
      },
      {
        type: 'text',
        content: 'In UPSC Prelims Paper-II (CSAT), candidates must score at least 33% (66 marks out of 200). Reading Comprehension passages constitute approximately 27 questions out of 80.',
      },
      {
        type: 'tip',
        title: 'Option Elimination Strategy in CSAT',
        content: '1. Check for extreme words: Statements claiming absolute causality ("causes entirely", "only solution") are almost always wrong in UPSC.\n2. Avoid statements that extrapolate beyond the passage scope.\n3. The "Crux" or "Central Message" must capture the author\'s primary objective, not a minor secondary example.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 5. TELANGANA GOVERNMENT EXAMINATIONS (TGPSC & TSLPRB)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'tg-movement-formation',
    slug: 'telangana-movement-statehood-formation',
    examCategory: 'telangana',
    examCategoryLabel: 'Telangana State Govt (TGPSC & TSLPRB)',
    language: 'hindi',
    subject: 'Telangana Special: Movement & History',
    topic: 'Telangana Movement & Statehood Formation',
    title: 'Telangana Movement: 1948 to 2014 State Formation Milestones',
    estimatedMinutes: 35,
    difficulty: 'Advanced',
    video: {
      youtubeId: 'I4TbnxBqXbE',
      title: 'TSPSC Group 2 & 3 Telangana History, Culture & Movement by Nageshwar Sir',
      channel: 'Adda247 Telugu',
      duration: '1 hr 25 mins',
      alternativeYoutubeId: 'rmnhris_h28',
      alternativeTitle: 'T-SAT Paper 6 Telangana Movement Quest for Telangana Identity',
      chapters: [
        { title: 'Hyderabad State Integration & Operation Polo (1948)', seconds: 0 },
        { title: '1952 Mulki Agitation & Gentlemen\'s Agreement (1956)', seconds: 480 },
        { title: '1969 Jai Telangana Agitation & Six Point Formula', seconds: 1200 },
        { title: 'TRS Formation (2001) to 2014 AP Reorganisation Act', seconds: 1950 },
      ],
      keyPoints: [
        'Hyderabad State integrated into the Indian Union following Operation Polo on September 17, 1948.',
        '1952 Mulki agitation raised the rallying cry "Non-Mulki Go Back, Idli-Sambar Go Back".',
        'Gentlemen\'s Agreement signed on 20 February 1956 paved the way for Andhra Pradesh formation with safeguards.',
        'Andhra Pradesh Reorganisation Act passed in Parliament in February 2014; Telangana became 29th state on 2 June 2014.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Historical Phases of the Telangana Movement',
      },
      {
        type: 'text',
        content: 'The Telangana Movement is a core compulsory component for all TGPSC examinations (Group 1 Paper VI, Group 2 Paper IV, Police SI, and DSC).',
      },
      {
        type: 'list',
        title: 'Crucial Chronology & Agreements',
        content: [
          '17 Sept 1948: Surrender of Nizam VII Mir Osman Ali Khan after Operation Polo.',
          '1952: Mulki rules agitation in Warangal and Hyderabad.',
          '1953: Justice Fazal Ali Commission (States Reorganisation Commission - SRC) recommends retention of Hyderabad State as separate state.',
          '20 Feb 1956: Gentlemen\'s Agreement signed at Hyderabad House, New Delhi.',
          '1 Nov 1956: Formation of unified Andhra Pradesh with Neelam Sanjiva Reddy as Chief Minister.',
          '1969: Mass Jai Telangana agitation led by Marri Channa Reddy and student unions.',
          '21 Sept 1973: Six-Point Formula announced by Central Government.',
          '27 April 2001: Telangana Rashtra Samithi (TRS) formed by K. Chandrashekar Rao.',
          '29 Nov 2009: Fast-unto-death launched by KCR leading to Central Govt statement on 9 Dec 2009.',
          '2 June 2014: Official Appointed Day: Telangana established as the 29th State of India.',
        ],
      },
      {
        type: 'tip',
        title: 'High-Probability TGPSC Question Focus',
        content: 'Special committees to memorize:\n• Kumar Lalit Committee (1969) — assessed revenue surpluses of Telangana.\n• Justice Vashishtha Bhargava Committee (1969) — quantified diverted Telangana funds.\n• Justice B.N. Srikrishna Committee (2010) — 6-option report on status of Andhra Pradesh.',
      },
    ],
  },
  {
    id: 'tg-geography-schemes',
    slug: 'telangana-geography-irrigation-schemes',
    examCategory: 'telangana',
    examCategoryLabel: 'Telangana State Govt (TGPSC & TSLPRB)',
    language: 'hindi',
    subject: 'Telangana Special: Geography & Schemes',
    topic: 'Telangana Geography, Rivers & Welfare Schemes',
    title: 'Telangana Geography: River Basins, Projects & Govt Schemes',
    estimatedMinutes: 28,
    difficulty: 'Intermediate',
    video: {
      youtubeId: '0raWTAXoz2c',
      title: 'Complete Geography of Telangana | Rivers, Soils, Climate & Welfare Schemes',
      channel: 'Merit Minds TGPSC',
      duration: '1 hr 18 mins',
      alternativeYoutubeId: 'FUJpO7yRO7I',
      alternativeTitle: 'Telangana River System & Projects by Smart Journey to Success',
      chapters: [
        { title: 'Physiography & Boundaries of Telangana State', seconds: 0 },
        { title: 'Godavari Basin & Krishna Basin Flow in Telangana', seconds: 400 },
        { title: 'Kaleshwaram Lift Irrigation Project Components', seconds: 950 },
        { title: 'Major State Welfare Schemes (Rythu Bandhu, Dalit Bandhu)', seconds: 1450 },
      ],
      keyPoints: [
        'Telangana is a landlocked state situated on the Deccan Plateau, bounded by Maharashtra, Chhattisgarh, Karnataka, and Andhra Pradesh.',
        'Godavari enters Telangana at Kandakurthi in Nizamabad district.',
        'Krishna enters Telangana at Tangidi in Mahabubnagar / Jogulamba Gadwal district.',
        'State Symbols: Bird = Palapitta (Indian Roller); Animal = Jinka (Spotted Deer); Tree = Jammi Chettu; Flower = Tangedu.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. River Systems of Telangana (Godavari & Krishna)',
      },
      {
        type: 'text',
        content: 'Telangana is blessed with two major peninsular rivers: the Godavari (accounting for ~79% of Telangana\'s catchment utilization) and the Krishna.',
      },
      {
        type: 'list',
        title: 'Key Irrigation Projects',
        content: [
          'Kaleshwaram Multi-Stage Lift Irrigation Project on Godavari.',
          'Nagarjuna Sagar Project on Krishna (Nalgonda - Guntur border).',
          'Srisailam Dam on Krishna river.',
          'Jurala (Priyadarshini) Project on Krishna in Gadwal.',
          'Sri Rama Sagar Project (SRSP / Pochampad) on Godavari in Nizamabad.',
          'Singur Project on Manjeera river in Sangareddy district.',
        ],
      },
      {
        type: 'tip',
        title: 'Official State Symbols of Telangana',
        content: '• State Bird: Palapitta (Indian Roller / Coracias benghalensis)\n• State Animal: Jinka (Spotted Deer / Axis axis)\n• State Tree: Jammi Chettu (Prosopis cineraria)\n• State Flower: Tangedu (Cassia auriculata)\n• State Fruit: Mango\n• State Song: "Jaya Jaya He Telangana Janani Jayaketanam" (Dr. Ande Sri).',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 6. OTHER STATE GOVERNMENT EXAMINATIONS
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'state-general-studies-geography',
    slug: 'indian-geography-drainage-climate',
    examCategory: 'state',
    examCategoryLabel: 'Other State Government Examinations',
    language: 'hindi',
    subject: 'General Studies: Geography',
    topic: 'Indian Geography: Drainage & Monsoons',
    title: 'Indian Physical Geography: Himalayan vs Peninsular Rivers & Monsoons',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'wv93APLpUQA',
      title: 'Complete Indian River Systems Geography Marathon by Praveen Mishra',
      channel: 'StudyIQ IAS English',
      duration: '2 hrs 10 mins',
      alternativeYoutubeId: 'LEq3ldjL0ic',
      alternativeTitle: 'Learn All Rivers of India 3D Animation Drainage & Catchment',
      chapters: [
        { title: 'Himalayan Rivers: Indus, Ganga, Brahmaputra', seconds: 0 },
        { title: 'Peninsular Rivers: West Flowing vs East Flowing', seconds: 480 },
        { title: 'Mechanism of Southwest Monsoon & Jet Streams', seconds: 1200 },
        { title: 'Retreating Monsoon & Cyclones in Bay of Bengal', seconds: 1800 },
      ],
      keyPoints: [
        'Himalayan rivers are perennial (fed by both snowmelt and rain), while Peninsular rivers are seasonal and rain-fed.',
        'Major West-flowing peninsular rivers forming estuaries (not deltas): Narmada, Tapi, Sabarmati, Mahi.',
        'Major East-flowing peninsular rivers forming deltas: Mahanadi, Godavari, Krishna, Cauvery.',
        'Southwest Monsoon strikes Kerala coast around June 1 driven by ITCZ shift and Somali Jet.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Comparison between Himalayan & Peninsular Drainage Systems',
      },
      {
        type: 'text',
        content: 'Questions on Indian drainage systems and seasonal monsoons are universal across all State Public Service Commissions.',
      },
      {
        type: 'list',
        title: 'High-Yield Facts for State PSCs',
        content: [
          'Indus Origin: Bokhar Chu glacier near Lake Mansarovar (Tibet). Tributaries: Jhelum, Chenab, Ravi, Beas, Satluj.',
          'Ganga Origin: Bhagirathi emerges from Gangotri Glacier (Gaumukh) and meets Alaknanda at Devprayag to become Ganga.',
          'Brahmaputra Origin: Chemayungdung glacier near Mansarovar (known as Tsangpo in Tibet, Dihang in Arunachal).',
          'Narmada River: Originates at Amarkantak plateau (MP), flows through rift valley between Vindhyas and Satpuras into Arabian Sea.',
          'Jog Falls (Gersoppa) is situated on Sharavathi River in Karnataka.',
        ],
      },
    ],
  },
  {
    id: 'state-general-english-grammar',
    slug: 'general-english-spotting-errors-rules',
    examCategory: 'state',
    examCategoryLabel: 'Other State Government Examinations',
    language: 'hindi',
    subject: 'General English',
    topic: 'Spotting Errors & Subject-Verb Agreement',
    title: 'Top 25 Golden Rules of Subject-Verb Agreement for Govt Exams',
    estimatedMinutes: 25,
    difficulty: 'Beginner',
    video: {
      youtubeId: '-d-8cBkE77k',
      title: 'Subject-Verb Agreement Full Topic Marathon Class English Grammar',
      channel: 'NIMISHA BANSAL',
      duration: '1 hr 15 mins',
      alternativeYoutubeId: 'vnSd-J2g2zc',
      alternativeTitle: '120 Rules of Grammar for State Govt & SSC Exams',
      chapters: [
        { title: 'Subject-Verb Agreement Core Concept', seconds: 0 },
        { title: 'Rules with "Neither...nor", "Either...or"', seconds: 360 },
        { title: 'Expressions with "As well as", "Together with"', seconds: 900 },
        { title: 'Collective Nouns and Plural in Form Nouns', seconds: 1400 },
      ],
      keyPoints: [
        'Two singular subjects joined by "and" take a plural verb (e.g. Gold and silver are precious metals).',
        'When subjects are joined by "either...or" / "neither...nor", the verb agrees with the CLOSER subject.',
        'When subjects are joined by "as well as", "along with", "with", "together with", the verb agrees with the FIRST subject.',
        'Nouns plural in form but singular in meaning (Mathematics, Physics, News, Politics) take a SINGULAR verb.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Golden Rules of Subject-Verb Agreement',
      },
      {
        type: 'text',
        content: 'Subject-Verb Agreement is the most frequently tested grammar topic in SSC, Banking, and State PSC examinations.',
      },
      {
        type: 'example',
        title: 'Rule 1: Proximity with Neither/Nor & Either/Or',
        content: 'Rule: When two subjects are connected by "or", "nor", "either...or", "neither...nor", the verb must agree with the subject closest to it.\n\nIncorrect: Neither the teacher nor the students was present.\nCorrect: Neither the teacher nor the students were present (closer subject "students" is plural).',
      },
      {
        type: 'example',
        title: 'Rule 2: Parenthetical Expressions ("Along with", "As well as")',
        content: 'Rule: When a subject is modified by phrases like "as well as", "along with", "together with", "in addition to", the verb agrees strictly with the primary subject.\n\nIncorrect: The captain, along with his team members, are celebrating.\nCorrect: The captain, along with his team members, is celebrating (primary subject "captain" is singular).',
      },
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  // ENGLISH STUDY SESSIONS (SSC, RAILWAY, BANKING, UPSC, DEFENCE, TEACHING)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'ssc-eng-quant-percentages',
    slug: 'percentages-profit-loss-english',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, MTS, GD)',
    language: 'english',
    subject: 'Quantitative Aptitude',
    topic: 'Percentages, Profit & Loss',
    title: 'Percentages & Profit-Loss Calculations (English)',
    estimatedMinutes: 32,
    difficulty: 'Intermediate',
    video: {
      youtubeId: '13he8ppgKWk',
      title: 'Profit and Loss || Percentages || Quantitative Aptitude || TalentSprint',
      channel: 'TalentSprint Aptitude Prep',
      duration: '45 mins',
      alternativeYoutubeId: 'AAYFzNq6y3g',
      alternativeTitle: 'Complete Profit & Loss in One Shot | SSC Maths',
      chapters: [
        { title: 'Percentage Base Values & Fraction Multipliers', seconds: 0 },
        { title: 'Successive Percentage Formula & Discount Matrix', seconds: 420 },
        { title: 'Cost Price vs Selling Price vs Marked Price (MP)', seconds: 960 },
        { title: 'Solved SSC CGL Previous Year Aptitude Questions', seconds: 1500 },
      ],
      keyPoints: [
        'Memorize core reciprocal fractions (1/2 to 1/20) for rapid mental calculation in SSC CGL.',
        'Net successive percentage formula: Net % = a + b + (ab / 100).',
        'Cost Price (CP) is the 100% baseline for profit/loss; Marked Price (MP) is baseline for discount.',
        'Selling Price = Cost Price * (1 + Profit%) = Marked Price * (1 - Discount%).',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Fundamentals of Percentages & Standard Fraction Equivalents',
      },
      {
        type: 'text',
        content: 'In competitive examinations like SSC CGL, CHSL, and MTS, calculating percentages through standard fraction tables saves critical time. Instead of multiplying by (X / 100), convert standard percentages into simplified fractional multipliers.',
      },
      {
        type: 'list',
        title: 'Essential Reciprocal Fraction Equivalents (Must Memorize)',
        content: [
          '1/2 = 50%  |  1/3 = 33.33%  |  1/4 = 25%  |  1/5 = 20%',
          '1/6 = 16.66%  |  1/7 = 14.28%  |  1/8 = 12.5%  |  1/9 = 11.11%',
          '1/10 = 10%  |  1/11 = 9.09%  |  1/12 = 8.33%  |  1/14 = 7.14%',
          '1/15 = 6.66%  |  1/16 = 6.25%  |  1/20 = 5%  |  1/25 = 4%',
        ],
      },
      {
        type: 'tip',
        title: 'Shortcut: Net Successive Percentage Change',
        content: 'When a quantity changes successively by +a% and +b%, the overall change is: Net % = a + b + (a * b / 100)%. For a decrease or discount, substitute the respective percentage with a negative sign.',
      },
      {
        type: 'example',
        title: 'Solved SSC Exam Problem: Marked Price & Discount',
        content: 'Problem: A trader marks goods 40% above Cost Price and allows a discount of 25% on the Marked Price. What is the net profit percentage?\n\nSolution:\nLet CP = 100. Then MP = 140. Discount = 25% of 140 = 35.\nSelling Price SP = 140 - 35 = 105.\nNet Profit = 105 - 100 = 5% profit.',
      },
    ],
  },
  {
    id: 'ssc-eng-reasoning-syllogisms',
    slug: 'syllogisms-deductive-logic-english',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, MTS, GD)',
    language: 'english',
    subject: 'Reasoning & Mental Ability',
    topic: 'Syllogisms & Deductive Logic',
    title: 'Syllogism Rules & Venn Diagram Deductions (English)',
    estimatedMinutes: 28,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'iegVanCZo8Y',
      title: 'Syllogism | Basic Model 1 | Example 1 | Reasoning Ability | TalentSprint',
      channel: 'TalentSprint Aptitude Prep',
      duration: '38 mins',
      alternativeYoutubeId: 'rakKZFIe9EM',
      alternativeTitle: 'Syllogisms in One Shot Complete Concept',
      chapters: [
        { title: 'The 4 Proposition Statements (All, Some, No, Some Not)', seconds: 0 },
        { title: 'Minimal Overlapping Venn Diagram Construction', seconds: 360 },
        { title: 'Direct Conclusions vs Possibility Rules', seconds: 840 },
        { title: 'Either-Or Complementary Pairs in Syllogisms', seconds: 1320 },
      ],
      keyPoints: [
        'A definite conclusion must hold true across every possible valid Venn diagram representation.',
        '"Some A are B" does NOT necessarily imply "Some A are not B".',
        'Complementary pair (Either I or II follows) conditions: Same subject and predicate, one positive + one negative conclusion, both individually false.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Standard Syllogism Propositions & Rules',
      },
      {
        type: 'text',
        content: 'Syllogism is one of the highest-scoring sections in SSC CGL and CHSL. Use the minimal overlapping Venn diagram approach to eliminate subjectivity.',
      },
      {
        type: 'list',
        title: 'Fundamental Proposition Classifications',
        content: [
          'Universal Positive (A): "All A are B" (Set A is completely enclosed in B)',
          'Universal Negative (E): "No A is B" (Set A and Set B have zero intersection)',
          'Particular Positive (I): "Some A are B" (Set A and Set B share at least one element)',
          'Particular Negative (O): "Some A are not B" (At least one part of Set A lies outside B)',
        ],
      },
    ],
  },
  {
    id: 'ssc-eng-grammar-rules',
    slug: 'english-grammar-error-detection',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, MTS, GD)',
    language: 'english',
    subject: 'English Language',
    topic: 'Grammar Rules & Error Detection',
    title: 'All Important English Grammar Rules & Error Spotting (English)',
    estimatedMinutes: 35,
    difficulty: 'Beginner',
    video: {
      youtubeId: '48RilQ5aIVI',
      title: 'Error Detection | All Important Grammar Rules | English by Nimisha Bansal',
      channel: 'Nimisha Bansal',
      duration: '1 hr 15 mins',
      alternativeYoutubeId: 'S3LM19TY9wk',
      alternativeTitle: 'Error Detection & Grammar Concepts in One Class',
      chapters: [
        { title: 'Subject-Verb Agreement Golden Rules', seconds: 0 },
        { title: 'Noun-Pronoun Agreement & Relative Pronouns', seconds: 600 },
        { title: 'Tenses, Conditionals & Parallelism', seconds: 1400 },
        { title: 'Preposition Rules & Common Error Traps in SSC', seconds: 2200 },
      ],
      keyPoints: [
        'When two subjects are joined by "as well as", "with", "along with", verb agrees with the FIRST subject.',
        'When two subjects are joined by "either...or", "neither...nor", verb agrees with the NEAREST subject.',
        '"Neither of", "Either of", "Each of", "One of" take a plural noun but a SINGULAR verb.',
        'Conditional Type 3: If + had + V3, would have + V3.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. High-Frequency Subject-Verb Agreement Rules in SSC',
      },
      {
        type: 'text',
        content: 'Error spotting accounts for 5 to 10 marks in Tier-1 SSC exams. Master the following core rules to avoid typical question pitfalls.',
      },
      {
        type: 'list',
        title: 'Core Grammar Rules',
        content: [
          'Rule 1: "Neither of", "Either of", "Each of", "One of" take plural noun + singular verb. (Example: One of my friends is visiting today.)',
          'Rule 2: Subjects joined by "as well as", "together with", "accompanied by" follow the first subject. (Example: The captain along with his team members was awarded.)',
          'Rule 3: Collective nouns take singular verbs when acting as a unit, but plural verbs when members act individually. (Example: The jury has given its verdict.)',
        ],
      },
    ],
  },
  {
    id: 'ssc-eng-computer-awareness',
    slug: 'computer-fundamentals-architecture-english',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, MTS, GD)',
    language: 'english',
    subject: 'Computer Awareness',
    topic: 'Computer Fundamentals & Architecture',
    title: 'Computer Awareness for SSC CGL, CHSL & Bank Exams (English)',
    estimatedMinutes: 25,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'u15BLBXkymA',
      title: 'Computer for Bank, SSC & Insurance Exams | Adda247',
      channel: 'Adda247',
      duration: '52 mins',
      alternativeYoutubeId: '6fBWo9XKApY',
      alternativeTitle: 'Free Computer Full Course for SSC & Railway Exams',
      chapters: [
        { title: 'Generations of Computers & Memory Hierarchy', seconds: 0 },
        { title: 'CPU Architecture, Registers & ALU Operations', seconds: 480 },
        { title: 'Computer Networks, OSI Model & Protocols (HTTP, FTP, TCP/IP)', seconds: 1200 },
        { title: 'Cyber Security, Malware Types & MS Office Shortcuts', seconds: 1900 },
      ],
      keyPoints: [
        'Memory speed hierarchy: CPU Registers > Cache Memory (L1, L2, L3) > RAM > SSD > HDD.',
        'OSI Model 7 Layers (Top to Bottom): Application, Presentation, Session, Transport, Network, Data Link, Physical.',
        'ROM is non-volatile; RAM is volatile memory that loses data upon power loss.',
        'IPv4 addresses are 32-bit (4 octets); IPv6 addresses are 128-bit hexadecimal.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Computer Architecture & Operating Systems Basics',
      },
      {
        type: 'text',
        content: 'Computer Knowledge is a mandatory qualifying section in SSC CGL Tier-2 (15 minutes, 60 marks) and Banking Mains exams.',
      },
      {
        type: 'list',
        title: 'Key Memory & Network Facts',
        content: [
          '1 Byte = 8 Bits | 1 Nibble = 4 Bits | 1 KB = 1024 Bytes | 1 MB = 1024 KB',
          'Primary Memory: RAM (SRAM, DRAM) and ROM (PROM, EPROM, EEPROM).',
          'Common Ports: HTTP (Port 80), HTTPS (Port 443), FTP (Port 20/21), DNS (Port 53), SMTP (Port 25).',
        ],
      },
    ],
  },
  {
    id: 'rrb-eng-time-distance',
    slug: 'time-speed-distance-trains-english',
    examCategory: 'railway',
    examCategoryLabel: 'Railway Examinations (RRB NTPC, Group D, ALP)',
    language: 'english',
    subject: 'Quantitative Aptitude',
    topic: 'Speed, Time & Distance',
    title: 'Time, Speed & Train Crossing Calculations (English)',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'bwbaM6FTaiA',
      title: 'Time and Distance || Quantitative Aptitude || TalentSprint',
      channel: 'TalentSprint Aptitude Prep',
      duration: '42 mins',
      alternativeYoutubeId: 'n021nsy_6Ns',
      alternativeTitle: 'Time and Distance | Train Crossing a Pole | TalentSprint',
      chapters: [
        { title: 'Speed Unit Conversions (km/h to m/s multiplying by 5/18)', seconds: 0 },
        { title: 'Relative Speed Formula in Same vs Opposite Directions', seconds: 360 },
        { title: 'Train Crossing Point Object vs Platform/Tunnel Equations', seconds: 840 },
        { title: 'Average Speed Formula: 2xy / (x + y) for Equal Distances', seconds: 1400 },
      ],
      keyPoints: [
        'Multiply speed in km/h by 5/18 to convert to m/s; multiply m/s by 18/5 to get km/h.',
        'When crossing a stationary point object (pole, person), Distance = Length of Train.',
        'When crossing a platform or bridge, Distance = Length of Train + Length of Platform.',
        'Relative Speed: When moving in opposite directions, add speeds (S1 + S2); when same direction, subtract speeds (|S1 - S2|).',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Standard Formulas for Railway Exams',
      },
      {
        type: 'text',
        content: 'Speed, Time, and Distance accounts for 3-4 questions in RRB NTPC and Group D exams. Remember that all units must be consistent (meters and seconds, or kilometers and hours).',
      },
      {
        type: 'tip',
        title: 'Harmonic Mean for Average Speed',
        content: 'When an object travels equal distances at speeds x and y, the Average Speed is given by: Average Speed = 2xy / (x + y).',
      },
    ],
  },
  {
    id: 'rrb-eng-general-science',
    slug: 'physics-mechanics-motion-english',
    examCategory: 'railway',
    examCategoryLabel: 'Railway Examinations (RRB NTPC, Group D, ALP)',
    language: 'english',
    subject: 'General Science',
    topic: 'Physics Mechanics & Laws of Motion',
    title: 'Physics Mechanics & Motion Concepts (English)',
    estimatedMinutes: 30,
    difficulty: 'Beginner',
    video: {
      youtubeId: '6fBWo9XKApY',
      title: 'Free Computer & Science Full Course for SSC & Railway Exams',
      channel: 'Adda247 / Testbook',
      duration: '50 mins',
      alternativeYoutubeId: 'XLWtVArK2L8',
      alternativeTitle: 'Complete General Science Physics by Neeraj Sir',
      chapters: [
        { title: 'SI Units, Dimensions & Scalar vs Vector Quantities', seconds: 0 },
        { title: "Newton's Three Laws of Motion & Momentum Conservation", seconds: 540 },
        { title: 'Work, Energy & Power Equations (Kinetic vs Potential)', seconds: 1100 },
        { title: 'Universal Law of Gravitation & Free Fall Acceleration (g)', seconds: 1600 },
      ],
      keyPoints: [
        "Newton's First Law gives the definition of inertia and force; Newton's Second Law provides measurement of force (F = ma).",
        'Work done W = F * d * cos(θ); if force and displacement are perpendicular (θ = 90°), work done is ZERO.',
        'Value of acceleration due to gravity g = 9.8 m/s² on Earth; maximum at poles and minimum at equator.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Fundamentals of Physics for Railway Exams',
      },
      {
        type: 'text',
        content: 'General Science carries significant weightage (25-30 marks) in RRB Group D and ALP. Focus on SI units, laws of motion, and practical applications.',
      },
    ],
  },
  {
    id: 'bank-eng-seating-arrangement',
    slug: 'circular-seating-arrangement-english',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (IBPS PO, SBI PO, Clerk)',
    language: 'english',
    subject: 'Reasoning & Mental Ability',
    topic: 'Seating Arrangement & Circular Puzzles',
    title: 'Circular Seating Arrangement Tricks & Models (English)',
    estimatedMinutes: 35,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'U96HiN2wigE',
      title: 'Circular Arrangement | Model 1: Simple Arrangement | TalentSprint',
      channel: 'TalentSprint Aptitude Prep',
      duration: '40 mins',
      alternativeYoutubeId: 'crnlLk_o2u4',
      alternativeTitle: 'Complete Seating Arrangement & Puzzles Banking Wallah',
      chapters: [
        { title: 'Inward vs Outward Facing Left-Right Direction Orientations', seconds: 0 },
        { title: 'Fixed Position Placement vs Conditional Clues', seconds: 480 },
        { title: 'Two-Case Scenario Tree Elimination Strategy', seconds: 1080 },
        { title: 'Solved SBI PO Prelims 8-Person Circular Arrangement', seconds: 1600 },
      ],
      keyPoints: [
        'When facing the center: Clockwise movement is to the LEFT, Counter-clockwise movement is to the RIGHT.',
        'When facing outward: Clockwise movement is to the RIGHT, Counter-clockwise movement is to the LEFT.',
        'Always draw 2 parallel case diagrams simultaneously when handling ambiguous statements ("either A or B").',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Circular Arrangement Direction Mechanics',
      },
      {
        type: 'text',
        content: 'Seating arrangements and floor/box puzzles constitute 15 to 20 marks in IBPS PO and SBI Clerk Prelims and Mains exams.',
      },
    ],
  },
  {
    id: 'bank-eng-data-interpretation',
    slug: 'data-interpretation-charts-english',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (IBPS PO, SBI PO, Clerk)',
    language: 'english',
    subject: 'Quantitative Aptitude',
    topic: 'Data Interpretation & Charts',
    title: 'Data Interpretation: Tables, Bar Charts & Pie Charts (English)',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'PSFRQahbLcg',
      title: 'Data Interpretation & Quantitative Aptitude in One Shot',
      channel: 'TalentSprint Aptitude Prep',
      duration: '48 mins',
      alternativeYoutubeId: 'ngSQx9fsExA',
      alternativeTitle: 'Complete Data Interpretation Masterclass Adda247',
      chapters: [
        { title: 'Percentage Change & Ratio Calculation in DI Tables', seconds: 0 },
        { title: 'Pie Chart Degree to Percentage Conversion (360° = 100%)', seconds: 450 },
        { title: 'Line Graph & Cumulative Missing Data Analysis', seconds: 1050 },
        { title: 'Solved SBI PO Mains Caselet DI Walkthrough', seconds: 1550 },
      ],
      keyPoints: [
        'In pie charts: 1% corresponds to 3.6 degrees (360° / 100). 1 degree = 5/18 percent.',
        'Avoid calculating exact absolute numbers unless required; calculate ratios and percentage fractions directly.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Rapid DI Calculation Techniques',
      },
      {
        type: 'text',
        content: 'Data Interpretation forms the cornerstone of Banking Quantitative Aptitude. Master approximation, fraction conversions, and digital sums to speed up solving.',
      },
    ],
  },
  {
    id: 'bank-eng-computer-aptitude',
    slug: 'computer-aptitude-banking-english',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (IBPS PO, SBI PO, Clerk)',
    language: 'english',
    subject: 'Computer Awareness',
    topic: 'Networking & MS Office Fundamentals',
    title: 'Computer Knowledge & Aptitude for Bank PO/Clerk (English)',
    estimatedMinutes: 25,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'R1J5c4Fkpss',
      title: 'Complete Computer Awareness Marathon for Competitive Exams',
      channel: 'Adda247',
      duration: '45 mins',
      alternativeYoutubeId: 'SnDl03UmFJc',
      alternativeTitle: 'Computer Practice Session for SSC CGL and IBPS RRB PO/Clerk',
      chapters: [
        { title: 'Network Topologies (Star, Mesh, Ring, Bus)', seconds: 0 },
        { title: 'Database Management Systems (DBMS, SQL, Primary Key)', seconds: 480 },
        { title: 'Internet Protocols, Firewalls & Cryptography', seconds: 1080 },
        { title: 'MS Excel Formulas, Functions & Shortcut Keys', seconds: 1560 },
      ],
      keyPoints: [
        'Mesh topology provides the highest redundancy and fault tolerance at higher cabling cost.',
        'In relational databases: A primary key must be unique and CANNOT accept null values.',
        "Common Excel shortcuts: F4 (repeat action / absolute reference $), Ctrl + ; (insert today's date).",
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Core Networking & Software Principles',
      },
      {
        type: 'text',
        content: 'Computer Aptitude questions in IBPS RRB Scale-1 and Office Assistant Mains test practical database concepts, network structures, and software commands.',
      },
    ],
  },
  {
    id: 'upsc-eng-polity-constitution',
    slug: 'indian-constitution-masterclass-english',
    examCategory: 'upsc',
    examCategoryLabel: 'Union Public Service Commission (UPSC & State PSC)',
    language: 'english',
    subject: 'General Knowledge and Current Affairs',
    topic: 'Indian Constitution & Fundamental Rights',
    title: 'Indian Constitution & Salient Features Masterclass (English)',
    estimatedMinutes: 40,
    difficulty: 'Advanced',
    video: {
      youtubeId: 'PbTZQjlR2KY',
      title: 'Indian Constitution One Shot (English) | Drishti IAS',
      channel: 'Drishti IAS English',
      duration: '1 hr 10 mins',
      alternativeYoutubeId: 'Va0cgJf4rpI',
      alternativeTitle: 'Complete Indian Polity in One Shot by Dr. Sidharth Arora',
      chapters: [
        { title: 'Philosophical Underpinnings & Preamble Key Phrases', seconds: 0 },
        { title: 'Basic Structure Doctrine (Kesavananda Bharati 1973)', seconds: 600 },
        { title: 'Fundamental Rights vs Directive Principles Harmonization', seconds: 1300 },
        { title: 'Emergency Provisions (Articles 352, 356, 360) & Judicial Review', seconds: 2100 },
      ],
      keyPoints: [
        'Basic Structure Doctrine was formulated in Kesavananda Bharati Case (1973), constraining parliamentary amending power under Article 368.',
        'Minerva Mills Case (1980) held that the Indian Constitution is founded on the bedrock of the balance between Fundamental Rights and DPSP.',
        'Article 20 and Article 21 CANNOT be suspended even during a National Emergency under Article 352 (44th Amendment Act 1978).',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Constitutional Synthesis for UPSC CSE & State PSC',
      },
      {
        type: 'text',
        content: 'Indian Polity is a high-yield area in UPSC Prelims (12-18 questions each year). Analytical clarity regarding constitutional provisions, landmark supreme court judgments, and institutional mechanisms is essential.',
      },
    ],
  },
  {
    id: 'upsc-eng-modern-history',
    slug: 'modern-indian-history-1757-1947-english',
    examCategory: 'upsc',
    examCategoryLabel: 'Union Public Service Commission (UPSC & State PSC)',
    language: 'english',
    subject: 'General Knowledge and Current Affairs',
    topic: 'Modern Indian History & Freedom Struggle',
    title: 'Modern Indian History from 1757 to 1947 (English)',
    estimatedMinutes: 45,
    difficulty: 'Advanced',
    video: {
      youtubeId: 'CGfw60pds2M',
      title: 'Complete Modern Indian History One-Shot Marathon (English)',
      channel: 'Unacademy IAS English',
      duration: '1 hr 25 mins',
      alternativeYoutubeId: 'qUTQW56rLW8',
      alternativeTitle: 'Complete Modern Indian History Drishti IAS',
      chapters: [
        { title: 'Battle of Plassey (1757) to 1857 Revolt Transformation', seconds: 0 },
        { title: 'Socio-Religious Reform Movements (Raja Ram Mohan Roy, Phule)', seconds: 700 },
        { title: 'Moderate, Extremist & Revolutionary Phases of Indian National Congress', seconds: 1600 },
        { title: 'Gandhian Mass Movements: NCM (1920), CDM (1930) & Quit India (1942)', seconds: 2600 },
      ],
      keyPoints: [
        'Charter Act of 1813 ended East India Company monopoly except in tea and trade with China.',
        'Government of India Act 1858 transferred sovereignty directly to the British Crown under Secretary of State for India.',
        'Government of India Act 1919 introduced Dyarchy in Provinces; Government of India Act 1935 established Provincial Autonomy and proposed an All-India Federation.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Chronology of National Freedom Struggle',
      },
      {
        type: 'text',
        content: 'Modern History represents a critical pillar in General Studies Paper-1. Understanding socio-economic motivations, constitutional acts, and mass mobilization patterns provides the base for mains analytical essays and prelims questions.',
      },
    ],
  },
  {
    id: 'state-eng-teaching-pedagogy',
    slug: 'english-pedagogy-teaching-exams',
    examCategory: 'state',
    examCategoryLabel: 'Teaching & State PSC Examinations',
    language: 'english',
    subject: 'English Language',
    topic: 'English Pedagogy & Grammar Rules',
    title: 'English Pedagogy & Error Spotting for Teaching Exams (English)',
    estimatedMinutes: 30,
    difficulty: 'Beginner',
    video: {
      youtubeId: '5vzvjhntLmw',
      title: 'Error Detection Marathon for Bank, SSC & Defence Exams | Nimisha Bansal',
      channel: 'Nimisha Bansal',
      duration: '45 mins',
      alternativeYoutubeId: '48RilQ5aIVI',
      alternativeTitle: 'All Important Grammar Rules Nimisha Bansal',
      chapters: [
        { title: 'Principles of Second Language Teaching & Learning', seconds: 0 },
        { title: 'Four Core Skills (LSRW: Listening, Speaking, Reading, Writing)', seconds: 480 },
        { title: 'Remedial Teaching, Diagnostic Evaluation & Error Correction', seconds: 1080 },
        { title: 'Solved Previous Year Pedagogy Questions', seconds: 1500 },
      ],
      keyPoints: [
        'Natural order of language acquisition: Listening -> Speaking -> Reading -> Writing (LSRW).',
        'Formative Assessment evaluates ongoing student understanding; Summative Assessment measures overall achievement at end of term.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. Principles of English Language Teaching',
      },
      {
        type: 'text',
        content: 'Pedagogy questions in CTET, TS TET, and DSC require understanding teaching methodologies, language acquisition principles, and formative diagnostic techniques.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // TELUGU STUDY SESSIONS (తెలుగు మాధ్యమంలో ప్రభుత్వ ఉద్యోగాల పాఠాలు)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'ssc-tel-quant-profit-loss',
    slug: 'percentages-profit-loss-telugu',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, MTS, GD)',
    language: 'telugu',
    subject: 'Quantitative Aptitude',
    topic: 'Percentages, Profit & Loss',
    title: 'శాతాలు మరియు లాభనష్టాలు షార్ట్‌కట్స్ (Percentages & Profit Loss in Telugu)',
    estimatedMinutes: 35,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'VMJ5Fj5zOZ8',
      title: 'Quantitative Aptitude for Banking & SSC Exam Telugu | Adda247 Telugu',
      channel: 'Adda247 Telugu',
      duration: '50 mins',
      alternativeYoutubeId: 'QimnoBM_Cmg',
      alternativeTitle: 'Aptitude & Reasoning Strategy in Telugu Adda247',
      chapters: [
        { title: 'శాతాలు ప్రాథమిక కాన్సెప్ట్స్ & ఫ్రాక్షన్ టేబుల్ (Fractions Table)', seconds: 0 },
        { title: 'లాభ నష్టాల ముఖ్యమైన ఫార్ములాలు (CP, SP, MP Concepts)', seconds: 540 },
        { title: 'డిస్కౌంట్ మరియు సక్సెసివ్ పర్సంటేజ్ ట్రిక్స్ (Successive %)', seconds: 1200 },
        { title: 'గత పరీక్షల్లో అడిగిన క్వశ్చన్స్ సాల్వింగ్ (PYQ Solutions)', seconds: 1800 },
      ],
      keyPoints: [
        'భిన్నాలు (Fractions) నుండి శాతాల (Percentages) మార్పిడి గుర్తుంచుకోవడం ద్వారా సమయం ఆదా అవుతుంది.',
        'లాభం లేదా నష్టం ఎల్లప్పుడూ కొన్నవెల (Cost Price) పైనే లెక్కించబడుతుంది.',
        'డిస్కౌంట్ (రాయితీ) ఎల్లప్పుడూ ప్రకటించిన వెల (Marked Price) పైనే ఇవ్వబడుతుంది.',
        'సక్సెసివ్ పర్సంటేజ్ ఫార్ములా: a + b + (ab / 100)%.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. శాతాలు మరియు లాభ నష్టాల ప్రాథమిక అంశాలు (Percentages & Profit/Loss)',
      },
      {
        type: 'text',
        content: 'SSC CGL, CHSL, GD మరియు రైల్వే పరీక్షల్లో క్వాంటిటేటివ్ ఆప్టిట్యూడ్‌లో శాతాలు అత్యంత కీలకమైన విభాగం. ప్రాథమిక భిన్నాలను గుర్తుంచుకోవడం ద్వారా పరీక్షల్లో వేగంగా లెక్కలు చేయవచ్చు.',
      },
      {
        type: 'list',
        title: 'ముఖ్యమైన భిన్నాల శాతాల విలువలు (Fractions to Percentages)',
        content: [
          '1/2 = 50%  |  1/3 = 33.33%  |  1/4 = 25%  |  1/5 = 20%',
          '1/6 = 16.66%  |  1/7 = 14.28%  |  1/8 = 12.5%  |  1/9 = 11.11%',
          '1/10 = 10%  |  1/12 = 8.33%  |  1/15 = 6.66%  |  1/20 = 5%',
        ],
      },
      {
        type: 'tip',
        title: 'గోల్డెన్ షార్ట్‌కట్: సక్సెసివ్ పర్సంటేజ్ మార్పు',
        content: 'ఒక వస్తువు వెల లేదా పరిమాణం వరుసగా +a% మరియు +b% మారినప్పుడు మొత్తం మార్పు = [a + b + (ab / 100)]%. తగ్గింపు లేదా నష్టం ఉంటే మైనస్ (-) గుర్తు వాడాలి.',
      },
      {
        type: 'example',
        title: 'సాధించిన ఉదాహరణ (Solved Example in Telugu)',
        content: 'ప్రశ్న: ఒక వ్యాపారి తన వస్తువు కొన్నవెలపై 30% పెంచి మార్కెట్ వెల నిర్ణయించి, దానిపై 10% డిస్కౌంట్ ఇచ్చాడు. అతని లాభ శాతం ఎంత?\n\nపరిష్కారం: CP = 100 అనుకుందాం. MP = 130.\nడిస్కౌంట్ = 130 లో 10% = 13.\nఅమ్మినవెల SP = 130 - 13 = 117.\nలాభం = 117 - 100 = 17% లాభం.',
      },
    ],
  },
  {
    id: 'ssc-tel-reasoning-syllogism',
    slug: 'syllogisms-reasoning-telugu',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, MTS, GD)',
    language: 'telugu',
    subject: 'Reasoning & Mental Ability',
    topic: 'Syllogisms & Logical Reasoning',
    title: 'సిలాజిజం రీజనింగ్ కాన్సెప్ట్స్ & ట్రిక్స్ (Syllogisms in Telugu)',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    video: {
      youtubeId: '5AQzz4eaLtw',
      title: 'Syllogism Reasoning Previous Year Questions in Telugu | Adda247 Telugu',
      channel: 'Adda247 Telugu',
      duration: '42 mins',
      alternativeYoutubeId: 'Qf4cK-ZEWkU',
      alternativeTitle: 'Reasoning Puzzles & Syllogism in Telugu',
      chapters: [
        { title: 'సిలాజిజం ప్రకటనలు మరియు వెన్ చిత్రాల పద్ధతి (Venn Diagrams)', seconds: 0 },
        { title: 'Some, All, No, Some Not నియమాలు', seconds: 480 },
        { title: 'Only a few నియమం మరియు షార్ట్‌కట్ ట్రిక్స్', seconds: 1100 },
        { title: 'సంభావ్యత (Possibility) ముగింపుల విశ్లేషణ', seconds: 1560 },
      ],
      keyPoints: [
        'ప్రకటనల ప్రకారం అన్ని వెన్ చిత్రాలలో నిజమైన ముగింపు మాత్రమే సరైనది అవుతుంది.',
        '"Some A are B" ఉన్నప్పుడు "Some A are not B" అని స్వయంగా తీసుకోకూడదు.',
        '"Only a few" వచ్చినప్పుడు "Some" మరియు "Some Not" రెండూ అమలవుతాయి.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. సిలాజిజం ప్రాథమిక సూత్రాలు (Syllogism Principles in Telugu)',
      },
      {
        type: 'text',
        content: 'రీజనింగ్ విభాగంలో సిలాజిజం నుండి SSC మరియు బ్యాంకింగ్ పరీక్షల్లో 3 నుండి 5 ప్రశ్నలు తప్పక వస్తాయి. వెన్ డయాగ్రమ్ పద్ధతి ద్వారా 100% కచ్చితత్వంతో సమాధానాలు గుర్తించవచ్చు.',
      },
    ],
  },
  {
    id: 'ssc-tel-general-english',
    slug: 'general-english-spotting-errors-telugu',
    examCategory: 'ssc',
    examCategoryLabel: 'SSC Examinations (CGL, CHSL, MTS, GD)',
    language: 'telugu',
    subject: 'English Language',
    topic: 'Error Spotting & Grammar in Telugu',
    title: 'జనరల్ ఇంగ్లీష్ - ఎర్రర్ స్పాటింగ్ & రూల్స్ (Spotting Errors in Telugu)',
    estimatedMinutes: 28,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'DaSZlYZeGf0',
      title: 'General English - Spotting Errors | All Competitive Exams | T-SAT',
      channel: 'T-SAT Network',
      duration: '35 mins',
      alternativeYoutubeId: 'y4lydvxMhjA',
      alternativeTitle: 'General English - Idioms and Phrases T-SAT',
      chapters: [
        { title: 'సబ్జెక్ట్-వెర్బ్ అగ్రిమెంట్ తెలుగు వివరణ (Subject-Verb Agreement)', seconds: 0 },
        { title: 'ప్రిపోజిషన్లు మరియు టెన్సెస్ రూల్స్ (Prepositions & Tenses)', seconds: 480 },
        { title: 'పోటీ పరీక్షల్లో తరచుగా అడిగే ఎర్రర్ స్పాటింగ్ మోడల్స్', seconds: 1080 },
      ],
      keyPoints: [
        'సబ్జెక్ట్ ఏకవచనం అయితే వెర్బ్ కూడా ఏకవచనంలోనే ఉండాలి (Singular Subject = Singular Verb).',
        'తెలుగు మాధ్యమ విద్యార్థులు కష్టంగా భావించే ప్రిపోజిషన్స్ రూల్స్ సులభంగా అర్థం చేసుకోవచ్చు.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. ఎర్రర్ స్పాటింగ్ ముఖ్యమైన నియమాలు (Error Spotting Rules)',
      },
      {
        type: 'text',
        content: 'కాంపిటేటివ్ పరీక్షల్లో జనరల్ ఇంగ్లీష్ స్కోరింగ్ సబ్జెక్ట్. బేసిక్ గ్రామర్ రూల్స్ మరియు పార్ట్స్ ఆఫ్ స్పీచ్ పై పట్టు సాధిస్తే సులభంగా ఎక్కువ మార్కులు సాధించవచ్చు.',
      },
    ],
  },
  {
    id: 'rrb-tel-time-pipes',
    slug: 'arithmetic-pipes-cisterns-telugu',
    examCategory: 'railway',
    examCategoryLabel: 'Railway Examinations (RRB NTPC, Group D, ALP)',
    language: 'telugu',
    subject: 'Quantitative Aptitude',
    topic: 'Speed, Time, Distance & Arithmetic',
    title: 'టైమ్ అండ్ డిస్టెన్స్ - పైప్స్ & సిస్టర్న్స్ షార్ట్‌కట్స్ (Arithmetic in Telugu)',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'uhuh1EGnhJQ',
      title: 'Quantitative Aptitude - Pipes and Cistern | T-SAT',
      channel: 'T-SAT Network',
      duration: '40 mins',
      alternativeYoutubeId: 'XAxt0F_uTSE',
      alternativeTitle: 'Mental Ability Arithmetic Reasoning Part-1 T-SAT',
      chapters: [
        { title: 'టైమ్ మరియు వర్క్ ప్రాథమిక సూత్రాలు (LCM Method)', seconds: 0 },
        { title: 'ఇన్‌లెట్ మరియు ఔట్‌లెట్ పైపుల ఎఫీషియెన్సీ లెక్కలు', seconds: 450 },
        { title: 'రైల్వే పరీక్షల్లో అడిగే కాలం-దూరం లెక్కలు (Time & Distance)', seconds: 1050 },
      ],
      keyPoints: [
        'పైపులు మరియు ట్యాంకుల సమస్యలను LCM మెథడ్ (ల.సా.గు పద్ధతి) ద్వారా అతి వేగంగా పరిష్కరించవచ్చు.',
        'నింపే పైప్ సామర్థ్యం ధనాత్మకం (+) కాగా, ఖాళీ చేసే పైప్ సామర్థ్యం రుణాత్మకం (-) గా తీసుకోవాలి.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. పైపులు మరియు ట్యాంకుల సూత్రాలు (Pipes & Cisterns Formulas)',
      },
      {
        type: 'text',
        content: 'రైల్వే RRB NTPC మరియు గ్రూప్-డి పరీక్షలలో అర్థమెటిక్ భాగంలో LCM పద్ధతిని ఉపయోగించి కాలం-పని, పైపులు-ట్యాంకులు లెక్కలను క్షణాల్లో పరిష్కరించవచ్చు.',
      },
    ],
  },
  {
    id: 'rrb-tel-general-science',
    slug: 'general-science-physics-telugu',
    examCategory: 'railway',
    examCategoryLabel: 'Railway Examinations (RRB NTPC, Group D, ALP)',
    language: 'telugu',
    subject: 'General Science',
    topic: 'General Science & Physics Concepts',
    title: 'రైల్వే RRB NTPC జనరల్ సైన్స్ & ఫిజిక్స్ (General Science in Telugu)',
    estimatedMinutes: 32,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'FpdD2GceubE',
      title: 'RRB NTPC & Group D General Science in Telugu | Adda247 Telugu',
      channel: 'Adda247 Telugu',
      duration: '45 mins',
      alternativeYoutubeId: 'XLWtVArK2L8',
      alternativeTitle: 'General Science Physics Concepts in Telugu',
      chapters: [
        { title: 'ప్రమాణాలు మరియు కొలతలు (SI Units & Measurements)', seconds: 0 },
        { title: 'చలన నియమాలు మరియు గురుత్వాకర్షణ (Laws of Motion & Gravity)', seconds: 540 },
        { title: 'పని, శక్తి మరియు సామర్థ్యం (Work, Energy & Power)', seconds: 1140 },
      ],
      keyPoints: [
        'బలానికి SI ప్రమాణం న్యూటన్ (N); పని మరియు శక్తికి SI ప్రమాణం జౌల్ (J).',
        'భూమి ఉపరితలంపై గురుత్వ త్వరణం g = 9.8 m/s².',
        'రైల్వే పరీక్షల్లో సైన్స్ ప్రశ్నలు ప్రధానంగా నిత్యజీవిత అనువర్తనాలపైనే వస్తాయి.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. భౌతిక శాస్త్ర ముఖ్యమైన అంశాలు (Physics Fundamentals)',
      },
      {
        type: 'text',
        content: 'రైల్వే ఉద్యోగాల పరీక్షలలో జనరల్ సైన్స్ అత్యంత ముఖ్యమైన విభాగం. SI ప్రమాణాలు, న్యూటన్ గమన నియమాలు మరియు శక్తి పరివర్తనాలపై ప్రశ్నలు ఎక్కువగా వస్తాయి.',
      },
    ],
  },
  {
    id: 'bank-tel-puzzles',
    slug: 'banking-puzzles-seating-telugu',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (IBPS PO, SBI PO, Clerk)',
    language: 'telugu',
    subject: 'Reasoning & Mental Ability',
    topic: 'Seating Arrangement & Box Puzzles',
    title: 'బ్యాంకింగ్ పజిల్స్ & సీటింగ్ అరేంజ్‌మెంట్ (Box Based Puzzles in Telugu)',
    estimatedMinutes: 35,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'Qf4cK-ZEWkU',
      title: 'Box Based Puzzles Reasoning in Telugu | Banking Foundation Class | Adda247',
      channel: 'Adda247 Telugu',
      duration: '45 mins',
      alternativeYoutubeId: 'SImlf7fEN3E',
      alternativeTitle: 'IBPS SBI Clerk Bank Reasoning by Thirupathi Sir in Telugu',
      chapters: [
        { title: 'బాక్స్ పజిల్స్ ప్రాథమిక విధానం మరియు నిబంధనలు (Box Puzzle Rules)', seconds: 0 },
        { title: 'పాజిబిలిటీ కేసెస్ రాయడం మరియు క్యాన్సల్ చేసే టెక్నిక్', seconds: 500 },
        { title: 'IBPS మరియు SBI క్లర్క్ మోడల్ పజిల్ సాల్వింగ్', seconds: 1200 },
      ],
      keyPoints: [
        'బ్యాంక్ ప్రిలిమ్స్ పరీక్షలో పజిల్స్ మరియు సీటింగ్ అరేంజ్‌మెంట్ నుండి 20 మార్కులు వస్తాయి.',
        'పజిల్ సాధించేటప్పుడు ఒకేసారి కనీసం రెండు అవకాశాలు (Two Possibilities) తీసుకోవడం సులభమైన మార్గం.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. బాక్స్ మరియు ఫ్లోర్ పజిల్స్ షార్ట్‌కట్ టెక్నిక్స్',
      },
      {
        type: 'text',
        content: 'బ్యాంకింగ్ రీజనింగ్ విభాగంలో పజిల్స్ సాధన చాలా ముఖ్యం. స్పష్టమైన టేబుల్ లేదా నిలువు గీతలతో క్రమపద్ధతిలో పాయింట్లను నోట్ చేసుకుంటూ వెళ్లాలి.',
      },
    ],
  },
  {
    id: 'bank-tel-arithmetic',
    slug: 'banking-arithmetic-strategy-telugu',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (IBPS PO, SBI PO, Clerk)',
    language: 'telugu',
    subject: 'Quantitative Aptitude',
    topic: 'IBPS RRB Clerk & PO Aptitude Preparation',
    title: 'బ్యాంక్ ఎగ్జామ్స్ అర్థమెటిక్ & రీజనింగ్ స్ట్రాటజీ (Banking Aptitude in Telugu)',
    estimatedMinutes: 30,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'QimnoBM_Cmg',
      title: 'IBPS RRB Clerk, PO Exam 80/80 Marks Strategy in Aptitude & Reasoning in Telugu',
      channel: 'Adda247 Telugu',
      duration: '38 mins',
      alternativeYoutubeId: 'VMJ5Fj5zOZ8',
      alternativeTitle: 'Quantitative Aptitude for Banking Exam Telugu',
      chapters: [
        { title: 'పరీక్ష సరళి మరియు టైమ్ మేనేజ్‌మెంట్ ప్లాన్ (Time Management)', seconds: 0 },
        { title: 'సింప్లిఫికేషన్స్ మరియు క్వాడ్రాటిక్ ఈక్వేషన్స్ ట్రిక్స్ (Simplifications)', seconds: 480 },
        { title: 'డేటా ఇంటర్‌ప్రిటేషన్ (DI) వేగంగా చేసే విధానం', seconds: 1100 },
      ],
      keyPoints: [
        'IBPS RRB ప్రిలిమ్స్‌లో ఇంగ్లీష్ ఉండదు, కేవలం 40 మార్కుల క్వాంట్ + 40 మార్కుల రీజనింగ్ మాత్రమే ఉంటాయి.',
        'సింప్లిఫికేషన్స్, నంబర్ సిరీస్, మరియు క్వాడ్రాటిక్ సమీకరణాలపై ప్రతిరోజూ 30 నిమిషాలు ప్రాక్టీస్ చేయాలి.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. బ్యాంక్ ప్రిలిమ్స్ 80/80 స్కోరింగ్ స్ట్రాటజీ',
      },
      {
        type: 'text',
        content: 'బ్యాంక్ పరీక్షల్లో వేగం (Speed) మరియు ఖచ్చితత్వం (Accuracy) విజయాన్ని నిర్ణయిస్తాయి. టేబుల్స్ (1 నుండి 20), వర్గాలు (1 నుండి 50), మరియు ఘనాలు (1 నుండి 30) తప్పక గుర్తుంచుకోవాలి.',
      },
    ],
  },
  {
    id: 'bank-tel-reasoning-oneshot',
    slug: 'ibps-po-reasoning-oneshot-telugu',
    examCategory: 'banking',
    examCategoryLabel: 'Banking Examinations (IBPS PO, SBI PO, Clerk)',
    language: 'telugu',
    subject: 'Reasoning & Mental Ability',
    topic: 'IBPS PO Reasoning One Shot',
    title: 'IBPS PO రీజనింగ్ కంప్లీట్ వన్ షాట్ (Reasoning One Shot in Telugu)',
    estimatedMinutes: 38,
    difficulty: 'Advanced',
    video: {
      youtubeId: '_UyptCOqlt4',
      title: 'IBPS PO Reasoning One Shot | Back to Basics Reasoning in Telugu | Adda247',
      channel: 'Adda247 Telugu',
      duration: '1 hr 5 mins',
      alternativeYoutubeId: 'SImlf7fEN3E',
      alternativeTitle: 'Bank Reasoning by Thirupathi Sir in Telugu',
      chapters: [
        { title: 'ఇనీక్వాలిటీస్ (Inequalities) షార్ట్‌కట్ రూల్స్', seconds: 0 },
        { title: 'కోడింగ్ డీకోడింగ్ (Chinese Coding) ట్రిక్స్', seconds: 540 },
        { title: 'బ్లడ్ రిలేషన్స్ మరియు డైరెక్షన్స్ సమస్యలు', seconds: 1200 },
        { title: 'హై-లెవల్ మెయిన్స్ పజిల్స్ ప్రిపరేషన్', seconds: 2000 },
      ],
      keyPoints: [
        'ఇనీక్వాలిటీస్ (Inequalities) లో గేట్ మెథడ్ ఉపయోగించి 5 ప్రశ్నలను 1 నిమిషంలో సాధించవచ్చు.',
        'కోడింగ్-డీకోడింగ్ లో కామన్ వర్డ్స్ పద్ధతి ద్వారా సమయం ఆదా అవుతుంది.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. రీజనింగ్ బేసిక్స్ మరియు షార్ట్‌కట్స్ (Reasoning Foundations)',
      },
      {
        type: 'text',
        content: 'బ్యాంక్ PO మెయిన్స్ రీజనింగ్‌లో క్రిటికల్ రీజనింగ్ మరియు న్యూ పాటర్న్ కోడింగ్ ప్రశ్నలు కీలకం.',
      },
    ],
  },
  {
    id: 'tg-tel-samsthanas',
    slug: 'telangana-history-samsthanas-telugu',
    examCategory: 'telangana',
    examCategoryLabel: 'Telangana State Govt (TGPSC & TSLPRB)',
    language: 'telugu',
    subject: 'Telangana Movement & State Formation',
    topic: 'Telangana Samsthanas & History',
    title: 'తెలంగాణ చరిత్ర - సంస్థానాలు (Telangana History Samsthanas in Telugu)',
    estimatedMinutes: 35,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'Fa20r_NTcsc',
      title: 'Telangana History - Samsthanas (Part-2) | TGPSC Group 1 Mains | T-SAT',
      channel: 'T-SAT Network',
      duration: '42 mins',
      alternativeYoutubeId: 'I4TbnxBqXbE',
      alternativeTitle: 'Telangana Movement & State Formation Shine India',
      chapters: [
        { title: 'గద్వాల సంస్థానం చరిత్ర మరియు సాహిత్యం (Gadwal Samsthanam)', seconds: 0 },
        { title: 'వనపర్తి మరియు అమరచింత సంస్థానాల పరిపాలన (Wanaparthy)', seconds: 480 },
        { title: 'దోమకొండ, పాల్వంచ సంస్థానాలు మరియు కళల పోషణ', seconds: 1100 },
        { title: 'TGPSC గ్రూప్-1 మరియు గ్రూప్-2 ఎగ్జామ్స్ ముఖ్యమైన పాయింట్లు', seconds: 1600 },
      ],
      keyPoints: [
        'తెలంగాణలో సంస్థానాలు నిజాం కాలంలో సాహిత్య, సాంస్కృతిక కేంద్రాలుగా వర్ధిల్లాయి.',
        'గద్వాల సంస్థానాన్ని "విద్వద్గద్వాల" అని పిలుస్తారు.',
        'వనపర్తి సంస్థానాధీశులు విద్యాభివృద్ధికి మరియు చెరువుల నిర్మాణానికి విశేష కృషి చేశారు.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. తెలంగాణ సంస్థానాల చరిత్ర మరియు సాంస్కృతిక విశేషాలు',
      },
      {
        type: 'text',
        content: 'TGPSC గ్రూప్-1, గ్రూప్-2, గ్రూప్-3 మరియు పోలీస్ SI పరీక్షల్లో తెలంగాణ చరిత్ర, సంస్థానాలు మరియు ఉద్యమ చరిత్ర నుండి సింహభాగం ప్రశ్నలు వస్తాయి.',
      },
    ],
  },
  {
    id: 'tg-tel-mental-ability',
    slug: 'tgpsc-mental-ability-reasoning-telugu',
    examCategory: 'telangana',
    examCategoryLabel: 'Telangana State Govt (TGPSC & TSLPRB)',
    language: 'telugu',
    subject: 'Reasoning & Mental Ability',
    topic: 'Mental Ability & Arithmetic Reasoning Part-1',
    title: 'మెంటల్ ఎబిలిటీ - అర్థమెటిక్ రీజనింగ్ (Mental Ability Part-1 in Telugu)',
    estimatedMinutes: 32,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'XAxt0F_uTSE',
      title: 'Mental Ability - Arithmetic Reasoning (Part-1) || TGPSC Group 2 || T-SAT',
      channel: 'T-SAT Network',
      duration: '40 mins',
      alternativeYoutubeId: 'B2GMhLRL1Rc',
      alternativeTitle: 'Mental Ability Arithmetic Reasoning Part-2 T-SAT',
      chapters: [
        { title: 'నంబర్ సిరీస్ మరియు ఆల్ఫాబెటిక్ సిరీస్ లాజిక్స్', seconds: 0 },
        { title: 'వయస్సులు (Ages) మరియు నిష్పత్తుల ప్రశ్నల పరిష్కారం', seconds: 480 },
        { title: 'TGPSC పరీక్షలలో లాజికల్ రీజనింగ్ ప్రశ్నలు', seconds: 1100 },
      ],
      keyPoints: [
        'TGPSC గ్రూప్ పరీక్షల్లో పేపర్-1 జనరల్ స్టడీస్ లో 25 మార్కులు మెంటల్ ఎబిలిటీ కి కేటాయించబడతాయి.',
        'ఫార్ములాలు బట్టీ పట్టకుండా లాజిక్ అర్థం చేసుకుంటే తక్కువ సమయంలో సమాధానం పెట్టవచ్చు.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. TGPSC గ్రూప్స్ మెంటల్ ఎబిలిటీ సిలబస్',
      },
      {
        type: 'text',
        content: 'గ్రూప్-1 ప్రిలిమ్స్ మరియు గ్రూప్-2 పరీక్షల్లో మెంటల్ ఎబిలిటీ మెరిట్ లిస్ట్‌లో నిలవడానికి అత్యంత కీలకం.',
      },
    ],
  },
  {
    id: 'tg-tel-police-inequality',
    slug: 'ts-police-arithmetic-coded-inequality-telugu',
    examCategory: 'telangana',
    examCategoryLabel: 'Telangana State Govt (TGPSC & TSLPRB)',
    language: 'telugu',
    subject: 'Reasoning & Mental Ability',
    topic: 'TS Police Arithmetic Coded Inequality',
    title: 'పోలీస్ SI & కానిస్టేబుల్ అర్థమెటిక్ - కోడెడ్ ఇన్-ఈక్వాలిటీ (Coded Inequality in Telugu)',
    estimatedMinutes: 28,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'gsEG5cPJhP0',
      title: 'TSPSC Police Arithmetic - Coded Inequality P1 | T-SAT',
      channel: 'T-SAT Network',
      duration: '35 mins',
      alternativeYoutubeId: 'XAxt0F_uTSE',
      alternativeTitle: 'Mental Ability Arithmetic Reasoning T-SAT',
      chapters: [
        { title: 'కోడెడ్ ఇన్-ఈక్వాలిటీ మ్యాజిక్ బాక్స్ టెక్నిక్ (Magic Box)', seconds: 0 },
        { title: 'సింబల్స్ డీకోడింగ్ మరియు ఫాస్ట్ సాల్వింగ్ ట్రిక్స్', seconds: 420 },
        { title: 'TSLPRB SI & కానిస్టేబుల్ ప్రీవియస్ క్వశ్చన్స్', seconds: 1050 },
      ],
      keyPoints: [
        'మ్యాజిక్ బాక్స్ విధానం ద్వారా ఎలాంటి రఫ్ వర్క్ లేకుండా కేవలం సింబల్స్ చూసి ఆన్సర్ చేయవచ్చు.',
        'పోలీస్ రిక్రూట్‌మెంట్‌లో రీజనింగ్ పేపర్‌లో కోడెడ్ ఇనీక్వాలిటీస్ 5 మార్కుల వరకు వస్తాయి.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. TSLPRB పోలీస్ రిక్రూట్‌మెంట్ రీజనింగ్ ట్రిక్స్',
      },
      {
        type: 'text',
        content: 'తెలంగాణ పోలీస్ సబ్-ఇన్‌స్పెక్టర్ (SI) మరియు కానిస్టేబుల్ మెయిన్స్ పరీక్షలో అర్థమెటిక్ & రీజనింగ్ పేపర్ 100 మార్కులకు ఉంటుంది.',
      },
    ],
  },
  {
    id: 'tg-tel-polity-duties',
    slug: 'indian-polity-fundamental-duties-telugu',
    examCategory: 'telangana',
    examCategoryLabel: 'Telangana State Govt (TGPSC & TSLPRB)',
    language: 'telugu',
    subject: 'General Knowledge and Current Affairs',
    topic: 'Indian Polity & Fundamental Duties',
    title: 'ఇండియన్ పాలిటీ - ప్రాథమిక విధులు & రాజ్యాంగం (Indian Polity in Telugu)',
    estimatedMinutes: 32,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'HcC2WQ3Pmsc',
      title: 'Indian Polity - Fundamental Duties | TSPSC Group 1 Mains | T-SAT',
      channel: 'T-SAT Network',
      duration: '38 mins',
      alternativeYoutubeId: 'PFDpmPP509E',
      alternativeTitle: 'Indian Polity & Constitution Introduction T-SAT',
      chapters: [
        { title: 'స్వరణ్ సింగ్ కమిటీ సిఫారసులు మరియు 42వ సవరణ (1976)', seconds: 0 },
        { title: 'ఆర్టికల్ 51A లోని 11 ప్రాథమిక విధులు సమగ్ర విశ్లేషణ', seconds: 500 },
        { title: '86వ రాజ్యాంగ సవరణ 2002 (11వ విధి చేరిక)', seconds: 1150 },
      ],
      keyPoints: [
        'ప్రాథమిక విధులు రాజ్యాంగంలో మొదట లేవు; 1976 లో 42వ సవరణ ద్వారా భాగం IV-A లో చేర్చారు.',
        'ప్రాథమిక విధులను రష్యా (USSR) రాజ్యాంగం నుండి గ్రహించారు.',
        'ప్రస్తుతం ఆర్టికల్ 51A లో 11 ప్రాథమిక విధులు ఉన్నాయి.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. ఆర్టికల్ 51A ప్రాథమిక విధుల వివరణ',
      },
      {
        type: 'text',
        content: 'ఇండియన్ పాలిటీలో ప్రాథమిక హక్కులు మరియు ప్రాథమిక విధులపై ప్రతి TGPSC పరీక్షలో కనీసం 3-4 ప్రశ్నలు అడుగుతారు.',
      },
    ],
  },
  {
    id: 'tg-tel-modern-history',
    slug: 'modern-indian-history-quit-india-telugu',
    examCategory: 'telangana',
    examCategoryLabel: 'Telangana State Govt (TGPSC & TSLPRB)',
    language: 'telugu',
    subject: 'General Knowledge and Current Affairs',
    topic: 'Modern Indian History: Quit India Movement',
    title: 'ఆధునిక భారతదేశ చరిత్ర - క్విట్ ఇండియా ఉద్యమం (Quit India Movement in Telugu)',
    estimatedMinutes: 30,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'sKkPf3Xb4v4',
      title: 'Indian History (Modern): Quit India Movement క్విట్ ఇండియా ఉద్యమం | T-SAT',
      channel: 'T-SAT Network',
      duration: '36 mins',
      alternativeYoutubeId: 'T_3U7D0lMkw',
      alternativeTitle: 'Indian Polity Introduction T-SAT',
      chapters: [
        { title: 'క్రిప్స్ మిషన్ వైఫల్యం మరియు క్విట్ ఇండియా తీర్మానం (1942)', seconds: 0 },
        { title: 'గాంధీజీ "డూ ఆర్ డై" (Do or Die) పిలుపు మరియు ఉద్యమ విస్తరణ', seconds: 480 },
        { title: 'తెలంగాణ మరియు హైదరాబాద్ సంస్థానంలో క్విట్ ఇండియా ప్రభావం', seconds: 1100 },
      ],
      keyPoints: [
        '1942 ఆగస్టు 8న బొంబాయిలోని గోవాలియా ట్యాంక్ మైదానంలో క్విట్ ఇండియా తీర్మానం ఆమోదించబడింది.',
        'ఈ ఉద్యమాన్ని "ఆగస్టు విప్లవం" అని కూడా పిలుస్తారు.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. 1942 క్విట్ ఇండియా ఉద్యమం - చారిత్రక ప్రాధాన్యత',
      },
      {
        type: 'text',
        content: 'స్వాతంత్ర్యోద్యమ చరిత్రలో క్విట్ ఇండియా చివరి ప్రధాన ప్రజా ఉద్యమం. హైదరాబాద్ సంస్థానంలో స్వామి రామానంద తీర్థ ఆధ్వర్యంలో ఉద్యమం సాగింది.',
      },
    ],
  },
  {
    id: 'state-tel-dsc-vyakarana',
    slug: 'dsc-tet-telugu-vyakarana',
    examCategory: 'state',
    examCategoryLabel: 'Teaching & State PSC Examinations',
    language: 'telugu',
    subject: 'Telugu Language',
    topic: 'Telugu Grammar & Vyakarana',
    title: 'DSC & TET తెలుగు వ్యాకరణం - విభక్తి & కారకం (Telugu Vyakarana in Telugu)',
    estimatedMinutes: 35,
    difficulty: 'Beginner',
    video: {
      youtubeId: 'TpoOOK00C68',
      title: 'DSC | EMRS | తెలుగు వ్యాకరణం | విభక్తి-కారకం By Sri Sri Sir | Adda247',
      channel: 'Adda247 Telugu',
      duration: '45 mins',
      alternativeYoutubeId: '2syzht64_ak',
      alternativeTitle: 'TS-TET Paper-1 Telugu Prashnala Vishleshana Adda247',
      chapters: [
        { title: 'విభక్తులు మరియు ప్రత్యయాల పరిచయం (డు, ము, వు, లు)', seconds: 0 },
        { title: 'ప్రథమా నుండి సప్తమీ విభక్తుల వరకు సూత్రాలు మరియు ఉదాహరణలు', seconds: 500 },
        { title: 'కారకములు మరియు వాక్య ప్రయోగాలు (Kaarakamulu)', seconds: 1150 },
        { title: 'DSC మరియు TS TET గత పరీక్షల ప్రశ్నల వివరణ', seconds: 1650 },
      ],
      keyPoints: [
        'ప్రథమా విభక్తి ప్రత్యయాలు: డు, ము, వు, లు.',
        'ద్వితీయా విభక్తి ప్రత్యయాలు: నిన్, నున్, లన్, గూర్చి, గురించి.',
        'తృతీయా విభక్తి ప్రత్యయాలు: చేతన్, చేన్, తోడన్, తోన్.',
        'చతుర్థీ విభక్తి ప్రత్యయాలు: కొఱకున్ (కొరకు), కై.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. తెలుగు వ్యాకరణం: విభక్తులు మరియు ప్రత్యయాలు (Vibhaktulu)',
      },
      {
        type: 'text',
        content: 'తెలంగాణ TS DSC మరియు TET పరీక్షలలో తెలుగు కంటెంట్ & మెథడాలజీ నుండి 30 మార్కులు కేటాయించబడతాయి. విభక్తులు, సంధులు, సమాసాలపై తప్పక ప్రశ్నలు వస్తాయి.',
      },
      {
        type: 'list',
        title: 'విభక్తుల పట్టిక (Vibhaktulu Table)',
        content: [
          'ప్రథమా విభక్తి: డు, ము, వు, లు',
          'ద్వితీయా విభక్తి: నిన్, నున్, లన్, గూర్చి, గురించి',
          'తృతీయా విభక్తి: చేతన్, చేన్, తోడన్, తోన్',
          'చతుర్థీ విభక్తి: కొరకు, కై',
          'పంచమీ విభక్తి: వలనన్, కంటెన్, పట్టి',
          'షష్ఠీ విభక్తి: కిన్, కున్, యొక్క, లోన్, లోపలన్',
          'సప్తమీ విభక్తి: అందున్, నన్',
          'సంబోధనా ప్రథమా: ఓ, ఓరీ, ఓయీ, ఓసీ',
        ],
      },
    ],
  },
  {
    id: 'state-tel-tet-pedagogy',
    slug: 'ts-tet-dsc-social-pedagogy-telugu',
    examCategory: 'state',
    examCategoryLabel: 'Teaching & State PSC Examinations',
    language: 'telugu',
    subject: 'Teaching & Pedagogy',
    topic: 'TET Paper-2 Social Pedagogy',
    title: 'TG TET & DSC సాంఘిక శాస్త్రం - సోషల్ పెడగాగి (Social Pedagogy in Telugu)',
    estimatedMinutes: 32,
    difficulty: 'Intermediate',
    video: {
      youtubeId: 'vo2cXwE3PNw',
      title: 'TET Paper 2 Social Studies Pedagogy సాంఘిక శాస్త్రం పేపర్-2 | T-SAT',
      channel: 'T-SAT Network',
      duration: '42 mins',
      alternativeYoutubeId: 'LL7MhFU_2Vg',
      alternativeTitle: 'TG TET Paper-II Social Pedagogy T-SAT',
      chapters: [
        { title: 'సాంఘిక శాస్త్ర బోధనా ఉద్దేశాలు మరియు లక్ష్యాలు (Aims & Objectives)', seconds: 0 },
        { title: 'బోధనా పద్ధతులు: ప్రాజెక్ట్ పద్ధతి, సమస్య పరిష్కార పద్ధతి', seconds: 520 },
        { title: 'నిరంతర సమగ్ర మూల్యాంకనం (CCE: Formative & Summative)', seconds: 1180 },
        { title: 'TET మరియు DSC ముఖ్యమైన పెడగాగి బిట్స్ సాధన', seconds: 1650 },
      ],
      keyPoints: [
        'సాంఘిక శాస్త్ర బోధన ద్వారా విద్యార్థుల్లో ప్రజాస్వామ్య విలువలు మరియు సామాజిక స్పృహ పెంపొందుతాయి.',
        'CCE లో నిర్మాణాత్మక మూల్యాంకనం (Formative) 20 మార్కులు, సంగ్రహణాత్మక మూల్యాంకనం (Summative) 80 మార్కులకు ఉంటుంది.',
      ],
    },
    notes: [
      {
        type: 'heading',
        content: '1. సాంఘిక శాస్త్ర బోధనా పద్ధతులు (Social Pedagogy Methodology)',
      },
      {
        type: 'text',
        content: 'TS TET పేపర్-2 మరియు స్కూల్ అసిస్టెంట్ DSC పరీక్షలలో పెడగాగి భాగం అత్యంత కీలకం. బ్లూమ్స్ వర్గీకరణ (జ్ఞాన, భావావేశ, మానసిక చలనాత్మక రంగాలు) మరియు మూల్యాంకన విధానాలపై స్పష్టత ఉండాలి.',
      },
    ],
  },

];

/**
 * Multilingual Filter helpers
 */
export function getTopicsByExam(category: GovtExamCategory, language?: PrepLanguage): GovtTopicLesson[] {
  let list = GOVT_TOPIC_LESSONS.filter((t) => t.examCategory === category);
  if (language) {
    list = list.filter((t) => t.language === language);
  }
  return list;
}

export function getTopicsByLanguage(language: PrepLanguage): GovtTopicLesson[] {
  return GOVT_TOPIC_LESSONS.filter((t) => t.language === language);
}

export function getAvailableSubjects(category?: GovtExamCategory, language?: PrepLanguage): string[] {
  let list = GOVT_TOPIC_LESSONS;
  if (category) {
    list = list.filter((t) => t.examCategory === category);
  }
  if (language) {
    list = list.filter((t) => t.language === language);
  }
  const set = new Set<string>();
  list.forEach((t) => set.add(t.subject));
  return Array.from(set);
}

export function searchTopics(
  query: string,
  examCategory?: GovtExamCategory,
  language?: PrepLanguage
): GovtTopicLesson[] {
  const norm = query.toLowerCase().trim();
  let pool = GOVT_TOPIC_LESSONS;
  if (examCategory) {
    pool = pool.filter((t) => t.examCategory === examCategory);
  }
  if (language) {
    pool = pool.filter((t) => t.language === language);
  }
  if (!norm) return pool;

  return pool.filter(
    (t) =>
      t.title.toLowerCase().includes(norm) ||
      t.subject.toLowerCase().includes(norm) ||
      t.topic.toLowerCase().includes(norm) ||
      t.examCategoryLabel.toLowerCase().includes(norm) ||
      t.video.channel.toLowerCase().includes(norm)
  );
}

export function getExamCategoryMeta(category: GovtExamCategory): GovtExamCategoryMeta | undefined {
  return GOVT_EXAM_CATEGORIES.find((c) => c.id === category);
}

export function getLanguageMeta(lang: PrepLanguage): LanguageMeta | undefined {
  return PREP_LANGUAGES.find((l) => l.id === lang);
}
