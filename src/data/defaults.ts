import type {
  MonthData,
  NdaProfile,
  NumericPillarKey,
  PillarKey,
  StudyChapter,
  StudyData,
  StudySubjectId,
  Targets,
  TrackerState,
  WeightData,
} from '../types/tracker';

export const STORAGE_KEY = 'discipline_gains_16_v1';
export const THEME_KEY = 'discipline_gains_theme_v1';

export const WEEK_COLORS = [
  { bg: '#93a3c7', soft: 'var(--w1-soft)', cb: 'cb-w1' },
  { bg: '#c495aa', soft: 'var(--w2-soft)', cb: 'cb-w2' },
  { bg: '#92ada9', soft: 'var(--w3-soft)', cb: 'cb-w3' },
  { bg: '#c4b291', soft: 'var(--w4-soft)', cb: 'cb-w4' },
  { bg: '#a7a3c2', soft: 'var(--w5-soft)', cb: 'cb-w5' },
] as const;

export const PILLARS: {
  key: PillarKey;
  label: string;
  short: string;
  defaultGoal: number;
}[] = [
  { key: 'kcal', label: '🔥 Kcal Intake', short: 'Kcal', defaultGoal: 28 },
  { key: 'protein', label: '🥩 Protein', short: 'Protein', defaultGoal: 28 },
  { key: 'water', label: '💧 Hydration', short: 'Hydration', defaultGoal: 28 },
  { key: 'run', label: '🏃 Running', short: 'Running', defaultGoal: 22 },
  { key: 'workout', label: '💪 Workout', short: 'Workout', defaultGoal: 24 },
  { key: 'sleep', label: '😴 Sleep', short: 'Sleep', defaultGoal: 28 },
  { key: 'study', label: '📚 Study', short: 'Study', defaultGoal: 28 },
  { key: 'skill', label: '🧠 Skill / Read', short: 'Skill', defaultGoal: 25 },
  { key: 'screen', label: '📵 Screen Limit', short: 'Screen Limit', defaultGoal: 26 },
];

export const NUMERIC_KEYS: NumericPillarKey[] = [
  'kcal',
  'protein',
  'water',
  'run',
  'sleep',
  'study',
  'skill',
];

export const STUDY_SUBJECTS: {
  id: StudySubjectId;
  label: string;
  short: string;
  role: string;
  color: string;
  soft: string;
}[] = [
  {
    id: 'maths',
    label: 'Mathematics',
    short: 'Maths',
    role: 'Class 11 NCERT + NDA Paper I (300m)',
    color: '#93a3c7',
    soft: 'var(--w1-soft)',
  },
  {
    id: 'physics',
    label: 'Physics',
    short: 'Physics',
    role: 'Class 11 Mechanics/Thermo + NDA GAT',
    color: '#c495aa',
    soft: 'var(--w2-soft)',
  },
  {
    id: 'chemistry',
    label: 'Chemistry',
    short: 'Chem',
    role: 'Class 11 Physical/Organic + NDA GAT',
    color: '#92ada9',
    soft: 'var(--w3-soft)',
  },
  {
    id: 'english',
    label: 'English',
    short: 'English',
    role: 'Class 11 Core + NDA GAT (200m)',
    color: '#c4b291',
    soft: 'var(--w4-soft)',
  },
  {
    id: 'gat',
    label: 'GAT & GS',
    short: 'GAT/GS',
    role: 'History, Polity, Geo & Current Affairs',
    color: '#a7a3c2',
    soft: 'var(--w5-soft)',
  },
];

export const NDA_SPLIT: Record<
  number,
  {
    day: string;
    lift: string;
    runWalk: string;
    liftDefaultMin: number;
    liftMet: number;
    notes: string;
  }
> = {
  1: {
    day: 'Monday',
    lift: 'Legs + Shoulders + Abs',
    runWalk: '2 km walk',
    liftDefaultMin: 65,
    liftMet: 5.5,
    notes: "Heavy leg session at the start of the week; 5 full days of leg rest before Saturday's run.",
  },
  2: {
    day: 'Tuesday',
    lift: 'Chest + Biceps',
    runWalk: '2 km walk',
    liftDefaultMin: 60,
    liftMet: 5.5,
    notes: 'Upper body push/pull combo; legs recovering.',
  },
  3: {
    day: 'Wednesday',
    lift: 'Back + Triceps + Abs',
    runWalk: '2 km walk',
    liftDefaultMin: 60,
    liftMet: 5.5,
    notes: 'Hits back and triceps while completely fresh.',
  },
  4: {
    day: 'Thursday',
    lift: 'Full Gym Rest',
    runWalk: '2 km walk',
    liftDefaultMin: 0,
    liftMet: 0,
    notes: 'Mid-week recovery break to help your body grow and gain weight.',
  },
  5: {
    day: 'Friday',
    lift: 'Chest + Biceps + Shoulders',
    runWalk: '2 km walk',
    liftDefaultMin: 60,
    liftMet: 5.5,
    notes: 'Second hit for chest, biceps, and shoulders (72 hrs rest since Monday/Tuesday).',
  },
  6: {
    day: 'Saturday',
    lift: 'Back + Triceps + Abs',
    runWalk: 'Run 1 (Fast 1.6 km pace)',
    liftDefaultMin: 60,
    liftMet: 5.5,
    notes: 'Second hit for back and triceps; legs have had 5 days of rest for a strong speed run.',
  },
  0: {
    day: 'Sunday',
    lift: 'Full Gym Rest',
    runWalk: 'Run 2 (Slow distance run)',
    liftDefaultMin: 0,
    liftMet: 0,
    notes: "No lifting; keep this longer run at an easy, conversational pace before Monday's legs.",
  },
};

export const NDA_RANKS = [
  { minXp: 0, icon: '🪖', title: 'Cadet Aspirant', sub: 'Reporting at NDA Gate', perk: 'Daily Discipline Matrix Unlocked' },
  { minXp: 500, icon: '⭐', title: '1st Term Cadet (Charlie)', sub: 'Basic Drill & Fuel', perk: 'Progressive 1km→5km Run Engine' },
  { minXp: 1250, icon: '🌟', title: '2nd Term Cadet (Bravo)', sub: 'Endurance Builder', perk: 'TDEE & Tissue Gain Mastery' },
  { minXp: 2500, icon: '🦅', title: '4th Term Cadet (Alpha)', sub: 'Cross-Country Tested', perk: 'Zero-Excuse Lifter Status' },
  { minXp: 4000, icon: '🎖️', title: 'Cadet Sergeant', sub: 'Squad Leader', perk: 'Officer-Like Discipline Honour' },
  { minXp: 6000, icon: '🛡️', title: 'Squadron Cadet Captain', sub: 'SCC Standard', perk: 'Elite Khadakwasla Standard' },
  { minXp: 8500, icon: '⚔️', title: 'Academy Cadet Captain', sub: 'ACC Command', perk: 'Pre-Commission Benchmark' },
  { minXp: 12000, icon: '🏆', title: 'Sword of Honour', sub: 'All-Round Best Cadet', perk: 'NDA Hall of Fame Distinction' },
];

export function defaultNdaProfile(): NdaProfile {
  return {
    running: { sessionsCompleted: 0, best1600Sec: null, latest1600Sec: null },
    bodyComp: {
      syncSelectedDay: true,
      sex: 'male',
      age: 17,
      height: 173,
      weight: 56.5,
      bf: '',
      exp: 'beginner',
      sleepHrs: 8.0,
      studyHrs: 4.0,
      standHrs: 4.5,
      steps: 4000,
      liftMins: 60,
      liftMet: 5.5,
      walkKm: 2.0,
      runKm: 0,
      runEffort: 'slow',
      ptMins: 0,
      kcal: 2650,
      protein: 115,
    },
  };
}

export const INITIAL_CLASS11_CHAPTERS: StudyChapter[] = [
  { id: 'c_m1', subject: 'maths', title: 'Sets, Relations & Functions', status: 'mastered', confidence: 5, backlog: false, revisedCount: 2 },
  { id: 'c_m2', subject: 'maths', title: 'Trigonometric Functions & Identities', status: 'pyq', confidence: 4, backlog: false, revisedCount: 2 },
  { id: 'c_m3', subject: 'maths', title: 'Complex Numbers & Quadratic Equations', status: 'ncert', confidence: 4, backlog: false, revisedCount: 1 },
  { id: 'c_m4', subject: 'maths', title: 'Permutations, Combinations & Binomial', status: 'ncert', confidence: 3, backlog: true, revisedCount: 1 },
  { id: 'c_m5', subject: 'maths', title: 'Straight Lines & Conic Sections', status: 'not_started', confidence: 2, backlog: true, revisedCount: 0 },
  { id: 'c_m6', subject: 'maths', title: 'Limits, Derivatives & Probability', status: 'not_started', confidence: 2, backlog: false, revisedCount: 0 },

  { id: 'c_p1', subject: 'physics', title: 'Units, Dimensions & Kinematics (1D/2D)', status: 'mastered', confidence: 5, backlog: false, revisedCount: 2 },
  { id: 'c_p2', subject: 'physics', title: 'Laws of Motion & Friction', status: 'pyq', confidence: 4, backlog: false, revisedCount: 1 },
  { id: 'c_p3', subject: 'physics', title: 'Work, Energy, Power & Rotational Motion', status: 'ncert', confidence: 3, backlog: true, revisedCount: 1 },
  { id: 'c_p4', subject: 'physics', title: 'Gravitation & Mechanical Properties', status: 'not_started', confidence: 2, backlog: false, revisedCount: 0 },
  { id: 'c_p5', subject: 'physics', title: 'Thermodynamics, KTG & Waves', status: 'not_started', confidence: 2, backlog: false, revisedCount: 0 },

  { id: 'c_c1', subject: 'chemistry', title: 'Mole Concept & Atomic Structure', status: 'pyq', confidence: 4, backlog: false, revisedCount: 2 },
  { id: 'c_c2', subject: 'chemistry', title: 'Chemical Bonding & Periodicity', status: 'ncert', confidence: 4, backlog: false, revisedCount: 1 },
  { id: 'c_c3', subject: 'chemistry', title: 'Chemical Thermodynamics & Equilibrium', status: 'ncert', confidence: 3, backlog: true, revisedCount: 0 },
  { id: 'c_c4', subject: 'chemistry', title: 'Redox, GOC & Hydrocarbons', status: 'not_started', confidence: 2, backlog: false, revisedCount: 0 },

  { id: 'c_e1', subject: 'english', title: 'Grammar: Tenses, Modals & Spotting Errors', status: 'pyq', confidence: 4, backlog: false, revisedCount: 2 },
  { id: 'c_e2', subject: 'english', title: 'Vocabulary: Synonyms, Antonyms & Idioms', status: 'ncert', confidence: 3, backlog: false, revisedCount: 1 },
  { id: 'c_e3', subject: 'english', title: 'Reading Comprehension & Para-jumbles', status: 'ncert', confidence: 4, backlog: false, revisedCount: 1 },

  { id: 'c_g1', subject: 'gat', title: 'Modern Indian History & Freedom Struggle', status: 'ncert', confidence: 4, backlog: false, revisedCount: 1 },
  { id: 'c_g2', subject: 'gat', title: 'Indian Polity, Constitution & Defence', status: 'ncert', confidence: 3, backlog: false, revisedCount: 1 },
  { id: 'c_g3', subject: 'gat', title: 'Geography (Physiography, Rivers & Climate)', status: 'not_started', confidence: 2, backlog: false, revisedCount: 0 },
];

export function defaultStudyData(mk: string): StudyData {
  const dailySubjectMins: Record<string, Partial<Record<StudySubjectId, number>>> = {
    [`${mk}-1`]: { maths: 90, physics: 75, english: 30, gat: 45 },
    [`${mk}-2`]: { maths: 90, chemistry: 60, gat: 60 },
    [`${mk}-3`]: { maths: 120, physics: 90, english: 60 },
    [`${mk}-4`]: { maths: 90, physics: 60, chemistry: 60, gat: 30 },
    [`${mk}-5`]: { maths: 90, english: 60, gat: 60 },
    [`${mk}-6`]: { maths: 120, physics: 90, chemistry: 60, gat: 30 },
    [`${mk}-7`]: { maths: 60, physics: 60, english: 60 },
  };
  const dailyQuestions: Record<string, number> = {
    [`${mk}-1`]: 42,
    [`${mk}-2`]: 35,
    [`${mk}-3`]: 50,
    [`${mk}-4`]: 38,
    [`${mk}-5`]: 40,
    [`${mk}-6`]: 65,
    [`${mk}-7`]: 30,
  };

  return {
    syncToDailyLogger: true,
    subjectTargetsHrs: {
      maths: 10,
      physics: 7,
      chemistry: 5,
      english: 4,
      gat: 4,
    },
    dailySubjectMins,
    dailyQuestions,
    chapters: INITIAL_CLASS11_CHAPTERS.map((c) => ({ ...c })),
    tests: [
      { id: 't1', title: 'Class 11 Trigonometry Unit Test', subject: 'maths', scored: 38, total: 50, date: '2026-11-04' },
      { id: 't2', title: 'Kinematics & NLM Practice Set', subject: 'physics', scored: 34, total: 40, date: '2026-11-09' },
      { id: 't3', title: 'NDA Maths Paper-I Mini Mock', subject: 'maths', scored: 165, total: 300, date: '2026-11-14' },
      { id: 't4', title: 'NDA GAT English + Science Drill', subject: 'gat', scored: 148, total: 200, date: '2026-11-20' },
    ],
    tasks: [
      { id: 'st1', text: 'Solve 30 Trigonometry + Quadratic PYQs (NDA 2021-2025)', subject: 'maths', done: true },
      { id: 'st2', text: 'Clear Rotational Motion NCERT solved examples (Backlog)', subject: 'physics', done: false },
      { id: 'st3', text: 'Revise 25 Idioms & 20 Synonyms before sleep', subject: 'english', done: false },
    ],
    mistakes: [],
    pomodoroCompleted: 4,
    bankSolvedIds: [],
    bankCorrectIds: [],
    revisionProgress: {},
  };
}

export function createEmptyMonth(
  carryTargets: Targets | null = null,
  carryWeight: WeightData | null = null
): MonthData {
  return {
    targets: carryTargets
      ? { ...carryTargets }
      : { kcal: 2600, protein: 110, water: 3.0, run: 2.5, sleep: 8.0, study: 3.5, skill: 30 },
    pillarGoals: {
      kcal: 28,
      protein: 28,
      water: 28,
      run: 22,
      workout: 24,
      sleep: 28,
      study: 28,
      skill: 25,
      screen: 26,
    },
    days: {},
    weight: carryWeight
      ? {
          start: carryWeight.start,
          target: carryWeight.target,
          weeklyGoal: carryWeight.weeklyGoal,
          weeks: [null, null, null, null, null],
        }
      : { start: 56.0, target: 62.0, weeklyGoal: 0.5, weeks: [null, null, null, null, null] },
    improvement: {
      wins: '',
      focus: '',
      actions: [
        {
          id: 'a1',
          text: 'Drink a high-calorie protein shake (milk, banana, peanut butter, oats)',
          done: false,
        },
        {
          id: 'a2',
          text: 'Keep phone outside the bed 45 mins before sleep',
          done: false,
        },
        {
          id: 'a3',
          text: 'Finish hardest Class 11 Maths/Physics chapter before checking social media',
          done: false,
        },
      ],
    },
  };
}

export function buildStarterDemo(): MonthData {
  const m = createEmptyMonth();
  const sample = [
    { kcal: 2650, protein: 115, water: 3.0, run: 2.5, workout: true, sleep: 8.0, study: 4.0, skill: 30, screen: true },
    { kcal: 2720, protein: 120, water: 3.25, run: 3.0, workout: true, sleep: 8.0, study: 3.5, skill: 35, screen: true },
    { kcal: 2450, protein: 100, water: 2.5, run: 2.5, workout: false, sleep: 7.0, study: 4.5, skill: 30, screen: false },
    { kcal: 2800, protein: 122, water: 3.0, run: 2.5, workout: true, sleep: 8.0, study: 4.0, skill: 40, screen: true },
    { kcal: 2680, protein: 112, water: 3.0, run: 0, workout: true, sleep: 8.5, study: 3.5, skill: 30, screen: true },
    { kcal: 2750, protein: 118, water: 3.5, run: 4.0, workout: true, sleep: 8.0, study: 5.0, skill: 45, screen: true },
    { kcal: 2610, protein: 110, water: 3.0, run: 2.5, workout: false, sleep: 8.5, study: 3.0, skill: 20, screen: true },
  ];

  sample.forEach((s, idx) => {
    m.days[idx + 1] = {
      ...s,
      checks: {
        kcal: s.kcal >= m.targets.kcal,
        protein: s.protein >= m.targets.protein,
        water: s.water >= m.targets.water,
        run: s.run >= m.targets.run,
        workout: s.workout,
        sleep: s.sleep >= m.targets.sleep,
        study: s.study >= m.targets.study,
        skill: s.skill >= m.targets.skill,
        screen: s.screen,
      },
    };
  });
  m.weight.weeks = [56.5, 57.1, null, null, null];
  m.improvement.wins = 'Hit calorie & protein target 6/7 days in Week 1 and gained +0.5 kg.';
  m.improvement.focus = 'Keep Wednesday sleep at 8 hours and clear Rotational Motion backlog.';
  m.improvement.actions[0].done = true;
  return m;
}

export function formatMonthKey(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

export function ensureStateShape(raw: Partial<TrackerState> | null | undefined, mk: string): TrackerState {
  const defProfile = defaultNdaProfile();
  const defStudy = defaultStudyData(mk);

  const months =
    raw?.months && typeof raw.months === 'object' && Object.keys(raw.months).length > 0
      ? raw.months
      : { [mk]: buildStarterDemo() };

  const ndaProfile: NdaProfile = {
    running: { ...defProfile.running, ...(raw?.ndaProfile?.running || {}) },
    bodyComp: { ...defProfile.bodyComp, ...(raw?.ndaProfile?.bodyComp || {}) },
  };

  const study: StudyData = {
    syncToDailyLogger: raw?.study?.syncToDailyLogger ?? defStudy.syncToDailyLogger,
    subjectTargetsHrs: { ...defStudy.subjectTargetsHrs, ...(raw?.study?.subjectTargetsHrs || {}) },
    dailySubjectMins: raw?.study?.dailySubjectMins ?? defStudy.dailySubjectMins,
    dailyQuestions: raw?.study?.dailyQuestions ?? defStudy.dailyQuestions,
    chapters: Array.isArray(raw?.study?.chapters) && raw.study.chapters.length > 0 ? raw.study.chapters : defStudy.chapters,
    tests: Array.isArray(raw?.study?.tests) ? raw.study.tests : defStudy.tests,
    mistakes: Array.isArray(raw?.study?.mistakes) ? raw.study.mistakes : defStudy.mistakes,
    tasks: Array.isArray(raw?.study?.tasks) ? raw.study.tasks : defStudy.tasks,
    pomodoroCompleted: typeof raw?.study?.pomodoroCompleted === 'number' ? raw.study.pomodoroCompleted : defStudy.pomodoroCompleted,
    bankSolvedIds: Array.isArray(raw?.study?.bankSolvedIds) ? raw.study.bankSolvedIds : [],
    bankCorrectIds: Array.isArray(raw?.study?.bankCorrectIds) ? raw.study.bankCorrectIds : [],
    revisionProgress: raw?.study?.revisionProgress && typeof raw.study.revisionProgress === 'object' ? raw.study.revisionProgress : {},
  };

  return { months, ndaProfile, study };
}

export function loadInitialState(mk: string): TrackerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<TrackerState>;
      return ensureStateShape(parsed, mk);
    }
  } catch {
    // ignore corrupted local storage
  }
  return ensureStateShape(null, mk);
}
