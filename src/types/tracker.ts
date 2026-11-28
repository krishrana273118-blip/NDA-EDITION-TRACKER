export type PillarKey =
  | 'kcal'
  | 'protein'
  | 'water'
  | 'run'
  | 'workout'
  | 'sleep'
  | 'study'
  | 'skill'
  | 'screen';

export type NumericPillarKey =
  | 'kcal'
  | 'protein'
  | 'water'
  | 'run'
  | 'sleep'
  | 'study'
  | 'skill';

export interface DayEntry {
  kcal: number | null;
  protein: number | null;
  water: number | null;
  run: number | null;
  workout: boolean;
  sleep: number | null;
  study: number | null;
  skill: number | null;
  screen: boolean;
  checks: Partial<Record<PillarKey, boolean>>;
}

export interface Targets {
  kcal: number;
  protein: number;
  water: number;
  run: number;
  sleep: number;
  study: number;
  skill: number;
}

export type PillarGoals = Record<PillarKey, number>;

export interface WeightData {
  start: number;
  target: number;
  weeklyGoal: number;
  weeks: (number | null)[];
}

export interface ActionItem {
  id: string;
  text: string;
  done: boolean;
}

export interface ImprovementData {
  wins: string;
  focus: string;
  actions: ActionItem[];
}

export interface MonthData {
  targets: Targets;
  pillarGoals: PillarGoals;
  days: Record<number, DayEntry>;
  weight: WeightData;
  improvement: ImprovementData;
}

export interface RunningProfile {
  sessionsCompleted: number;
  best1600Sec: number | null;
  latest1600Sec: number | null;
}

export interface BodyCompProfile {
  syncSelectedDay: boolean;
  sex: 'male' | 'female';
  age: number;
  height: number;
  weight: number;
  bf: number | '';
  exp: 'beginner' | 'intermediate' | 'advanced';
  sleepHrs: number;
  studyHrs: number;
  standHrs: number;
  steps: number;
  liftMins: number;
  liftMet: number;
  walkKm: number;
  runKm: number;
  runEffort: 'slow' | 'fast';
  ptMins: number;
  kcal: number;
  protein: number;
}

export interface NdaProfile {
  running: RunningProfile;
  bodyComp: BodyCompProfile;
}

export type StudySubjectId = 'maths' | 'physics' | 'chemistry' | 'english' | 'gat';

export type ChapterStatus = 'not_started' | 'ncert' | 'pyq' | 'mastered';

export interface StudyChapter {
  id: string;
  subject: StudySubjectId;
  title: string;
  status: ChapterStatus;
  confidence: 1 | 2 | 3 | 4 | 5;
  backlog: boolean;
  revisedCount: number;
}

export interface MockTestEntry {
  id: string;
  title: string;
  subject: StudySubjectId | 'full_nda';
  scored: number;
  total: number;
  date: string;
  examMode?: string;
  correct?: number;
  wrong?: number;
  skipped?: number;
}

export interface MistakeEntry {
  id: string;
  question: string;
  topic: string;
  subject: StudySubjectId | 'full_nda';
  yourAnswer: string;
  correctAnswer: string;
  explanation: string;
  tag: 'concept' | 'silly' | 'formula';
  date: string;
  resolved: boolean;
}

export interface StudyTask {
  id: string;
  text: string;
  subject: StudySubjectId;
  done: boolean;
}

export type QuestionLevel = 'Class 11 NCERT' | 'JEE Main / NDA' | 'JEE Advanced';

export interface QuestionBankItem {
  id: string;
  subject: StudySubjectId;
  chapter: string;
  level: QuestionLevel;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface RevisionFormulaItem {
  name: string;
  equation: string;
  note?: string;
}

export interface RevisionConceptBlock {
  heading: string;
  points: string[];
}

export interface RevisionSolvedExample {
  level: string;
  problem: string;
  solution: string;
}

export interface ChapterRevisionNote {
  id: string;
  subject: StudySubjectId;
  chapterNo: string;
  title: string;
  weightage: string;
  coreIdea: string;
  conceptBlocks: RevisionConceptBlock[];
  formulaSheet: RevisionFormulaItem[];
  conceptsAndTricks: string[];
  commonTraps: string[];
  solvedExamples: RevisionSolvedExample[];
}

export interface RevisionProgressItem {
  revisedCount: number;
  lastRevisedDate: string | null;
  bookmarked: boolean;
}

export interface StudyData {
  syncToDailyLogger: boolean;
  subjectTargetsHrs: Record<StudySubjectId, number>;
  dailySubjectMins: Record<string, Partial<Record<StudySubjectId, number>>>;
  dailyQuestions: Record<string, number>;
  chapters: StudyChapter[];
  tests: MockTestEntry[];
  mistakes: MistakeEntry[];
  tasks: StudyTask[];
  pomodoroCompleted: number;
  bankSolvedIds: string[];
  bankCorrectIds: string[];
  revisionProgress: Record<string, RevisionProgressItem>;
}

export interface TrackerState {
  months: Record<string, MonthData>;
  ndaProfile: NdaProfile;
  study: StudyData;
}

export interface CoachMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GeneratedMockQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
