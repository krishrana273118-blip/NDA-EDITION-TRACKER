import React, { useEffect, useMemo, useState } from 'react';
import { STUDY_SUBJECTS } from '../data/defaults';
import { QUESTION_BANK } from '../data/questionBank';
import type {
  GeneratedMockQuestion,
  MistakeEntry,
  MockTestEntry,
  QuestionBankItem,
  QuestionLevel,
  StudyChapter,
  StudySubjectId,
} from '../types/tracker';
import { DonutChart } from './DonutChart';
import { renderReadableMath } from '../utils/mathText';

interface MockTestSectionProps {
  chapters: StudyChapter[];
  mistakes: MistakeEntry[];
  tests: MockTestEntry[];
  bankSolvedIds: string[];
  bankCorrectIds: string[];
  onRecordBankAttempt: (questionId: string, isCorrect: boolean) => void;
  onRecordBulkBankAttempts: (attempts: { id: string; correct: boolean }[]) => void;
  onSaveTestResult: (result: {
    title: string;
    subject: StudySubjectId | 'full_nda';
    scored: number;
    total: number;
    examMode: string;
    correct: number;
    wrong: number;
    skipped: number;
    questionsCount: number;
  }) => void;
  onAddMistake: (mistake: Omit<MistakeEntry, 'id' | 'date' | 'resolved'>) => void;
  onToggleMistakeResolved: (id: string, resolved: boolean) => void;
  onDeleteMistake: (id: string) => void;
}

type ExamModeKey = 'jee_main' | 'jee_adv' | 'nda_maths' | 'nda_gat' | 'class11';

const EXAM_MODES: Record<
  ExamModeKey,
  {
    label: string;
    pos: number;
    neg: number;
    minsPerQ: number;
    defaultDifficulty: string;
  }
> = {
  jee_main: {
    label: 'JEE Main (+4 / -1)',
    pos: 4,
    neg: 1,
    minsPerQ: 2,
    defaultDifficulty: 'JEE Main',
  },
  jee_adv: {
    label: 'JEE Advanced (+4 / -1)',
    pos: 4,
    neg: 1,
    minsPerQ: 3,
    defaultDifficulty: 'JEE Advanced Multi-Concept',
  },
  nda_maths: {
    label: 'NDA Paper I Maths (+2.5 / -0.83)',
    pos: 2.5,
    neg: 0.83,
    minsPerQ: 1.5,
    defaultDifficulty: 'UPSC NDA Written',
  },
  nda_gat: {
    label: 'NDA Paper II GAT (+4 / -1.33)',
    pos: 4,
    neg: 1.33,
    minsPerQ: 1,
    defaultDifficulty: 'UPSC NDA GAT',
  },
  class11: {
    label: 'Class 11 NCERT Test (+1 / 0)',
    pos: 1,
    neg: 0,
    minsPerQ: 1.5,
    defaultDifficulty: 'Class 11 NCERT & Exemplar',
  },
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function toShuffledMockQuestion(item: QuestionBankItem): GeneratedMockQuestion & {
  sourceSubject: StudySubjectId;
  level: QuestionLevel;
} {
  const tagged = item.options.map((opt, idx) => ({
    opt,
    isCorrect: idx === item.correctIndex,
  }));
  const shuffled = shuffleArray(tagged);
  return {
    id: item.id,
    topic: `${item.chapter} (${item.level})`,
    question: item.question,
    options: shuffled.map((x) => x.opt),
    correctIndex: Math.max(
      0,
      shuffled.findIndex((x) => x.isCorrect)
    ),
    explanation: item.explanation,
    sourceSubject: item.subject,
    level: item.level,
  };
}

const BANK_PAGE_SIZE = 12;

export const MockTestSection: React.FC<MockTestSectionProps> = ({
  chapters,
  mistakes,
  tests,
  bankSolvedIds,
  bankCorrectIds,
  onRecordBankAttempt,
  onRecordBulkBankAttempts,
  onSaveTestResult,
  onAddMistake,
  onToggleMistakeResolved,
  onDeleteMistake,
}) => {
  const [activeTab, setActiveTab] = useState<'arena' | 'bank' | 'mistakes'>('arena');

  // Arena Setup state
  const [arenaSource, setArenaSource] = useState<'bank' | 'ai'>('bank');
  const [examMode, setExamMode] = useState<ExamModeKey>('jee_main');
  const [subject, setSubject] = useState<StudySubjectId | 'full_nda'>('maths');
  const [bankLevelFilterArena, setBankLevelFilterArena] = useState<'all' | QuestionLevel>('all');
  const [topic, setTopic] = useState('Trigonometric Functions & Quadratic Equations');
  const [count, setCount] = useState<number>(10);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  // Active test state
  const [activeRunSource, setActiveRunSource] = useState<'bank' | 'ai'>('bank');
  const [testTitle, setTestTitle] = useState('');
  const [questions, setQuestions] = useState<GeneratedMockQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [phase, setPhase] = useState<'setup' | 'running' | 'submitted'>('setup');
  const [savedMistakeIds, setSavedMistakeIds] = useState<Record<string, boolean>>({});
  const [mistakeFilter, setMistakeFilter] = useState<
    'all' | 'open' | 'concept' | 'silly' | 'formula'
  >('open');

  // Question Bank Browser state
  const [bankSubject, setBankSubject] = useState<'all' | StudySubjectId>('all');
  const [bankChapter, setBankChapter] = useState<string>('all');
  const [bankLevel, setBankLevel] = useState<'all' | QuestionLevel>('all');
  const [bankStatus, setBankStatus] = useState<'all' | 'unsolved' | 'solved'>('all');
  const [bankSearch, setBankSearch] = useState('');
  const [bankPage, setBankPage] = useState(1);
  const [bankMockCount, setBankMockCount] = useState(10);
  const [practiceChoices, setPracticeChoices] = useState<Record<string, number>>({});

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0 && questions.length > 0) {
      handleSubmitTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  const solvedSet = useMemo(() => new Set(bankSolvedIds), [bankSolvedIds]);
  const correctSet = useMemo(() => new Set(bankCorrectIds), [bankCorrectIds]);

  const bankSubjectCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    QUESTION_BANK.forEach((q) => {
      counts[q.subject] = (counts[q.subject] || 0) + 1;
    });
    return counts;
  }, []);

  const bankChaptersForSubject = useMemo(() => {
    const map = new Map<string, number>();
    QUESTION_BANK.forEach((q) => {
      if (bankSubject === 'all' || q.subject === bankSubject) {
        map.set(q.chapter, (map.get(q.chapter) || 0) + 1);
      }
    });
    return Array.from(map.entries()).map(([chapter, count]) => ({ chapter, count }));
  }, [bankSubject]);

  useEffect(() => {
    if (
      bankChapter !== 'all' &&
      !bankChaptersForSubject.some((item) => item.chapter === bankChapter)
    ) {
      setBankChapter('all');
    }
  }, [bankChaptersForSubject, bankChapter]);

  const filteredBank = useMemo(() => {
    const q = bankSearch.trim().toLowerCase();
    return QUESTION_BANK.filter((item) => {
      if (bankSubject !== 'all' && item.subject !== bankSubject) return false;
      if (bankChapter !== 'all' && item.chapter !== bankChapter) return false;
      if (bankLevel !== 'all' && item.level !== bankLevel) return false;
      const isSolved = solvedSet.has(item.id);
      if (bankStatus === 'unsolved' && isSolved) return false;
      if (bankStatus === 'solved' && !isSolved) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.chapter.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q)
      );
    });
  }, [bankSubject, bankChapter, bankLevel, bankStatus, bankSearch, solvedSet]);

  useEffect(() => {
    setBankPage(1);
  }, [bankSubject, bankChapter, bankLevel, bankStatus, bankSearch]);

  const totalBankPages = Math.max(1, Math.ceil(filteredBank.length / BANK_PAGE_SIZE));
  const pagedBank = useMemo(() => {
    const start = (bankPage - 1) * BANK_PAGE_SIZE;
    return filteredBank.slice(start, start + BANK_PAGE_SIZE);
  }, [filteredBank, bankPage]);

  const bankCoveragePct = QUESTION_BANK.length
    ? Math.round((bankSolvedIds.length / QUESTION_BANK.length) * 100)
    : 0;
  const bankAccuracyPct = bankSolvedIds.length
    ? Math.round((bankCorrectIds.length / bankSolvedIds.length) * 100)
    : 0;

  const bankLevelStats = useMemo(() => {
    let ncert = 0;
    let jeeMain = 0;
    let jeeAdv = 0;
    for (const q of QUESTION_BANK) {
      if (q.level === 'Class 11 NCERT') ncert += 1;
      else if (q.level === 'JEE Main / NDA') jeeMain += 1;
      else if (q.level === 'JEE Advanced') jeeAdv += 1;
    }
    return { ncert, jeeMain, jeeAdv };
  }, []);

  const backlogChips = chapters.filter((c) => c.backlog).slice(0, 4);

  const launchBankTimedMock = (
    pool: QuestionBankItem[],
    desiredCount: number,
    customTitle: string,
    targetSubject: StudySubjectId | 'full_nda'
  ) => {
    if (pool.length === 0) {
      setGenError('No questions match your selected Question Bank filters.');
      return;
    }
    const modeCfg = EXAM_MODES[examMode];
    // Prioritize unsolved questions first, then mix solved ones if needed
    const unsolved = shuffleArray(pool.filter((q) => !solvedSet.has(q.id)));
    const solved = shuffleArray(pool.filter((q) => solvedSet.has(q.id)));
    const picked = [...unsolved, ...solved]
      .slice(0, Math.min(desiredCount, pool.length))
      .map(toShuffledMockQuestion);

    setGenError(null);
    setActiveRunSource('bank');
    setSubject(targetSubject);
    setTestTitle(customTitle);
    setQuestions(picked);
    setAnswers({});
    setMarked({});
    setSavedMistakeIds({});
    setCurrentIdx(0);
    setSecondsLeft(Math.round(picked.length * modeCfg.minsPerQ * 60));
    setPhase('running');
    setActiveTab('arena');
  };

  const handleStartTest = async () => {
    if (generating) return;
    setGenError(null);
    const modeCfg = EXAM_MODES[examMode];
    const subjLabel =
      subject === 'full_nda'
        ? 'Mixed PCM, English & GAT'
        : STUDY_SUBJECTS.find((s) => s.id === subject)?.label || 'Mathematics';

    if (arenaSource === 'bank') {
      const pool = QUESTION_BANK.filter((q) => {
        if (subject !== 'full_nda' && q.subject !== subject) return false;
        if (bankLevelFilterArena !== 'all' && q.level !== bankLevelFilterArena) return false;
        return true;
      });
      const finalPool = pool.length > 0 ? pool : QUESTION_BANK;
      launchBankTimedMock(
        finalPool,
        count,
        `${modeCfg.label} · ${subjLabel} (Bank)`,
        subject
      );
      return;
    }

    setGenerating(true);
    try {
      const resp = await fetch('/api/mock-test/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examMode: modeCfg.label,
          subject: subjLabel,
          topic: topic.trim() || 'Class 11 Core Concepts',
          difficulty: modeCfg.defaultDifficulty,
          count,
        }),
      });

      const json = (await resp.json()) as {
        title?: string;
        questions?: GeneratedMockQuestion[];
        error?: string;
      };

      if (!resp.ok || !json.questions?.length) {
        throw new Error(json.error || 'Could not generate mock test.');
      }

      setActiveRunSource('ai');
      setTestTitle(json.title || `${modeCfg.label} · ${subjLabel}`);
      setQuestions(json.questions);
      setAnswers({});
      setMarked({});
      setSavedMistakeIds({});
      setCurrentIdx(0);
      setSecondsLeft(Math.round(json.questions.length * modeCfg.minsPerQ * 60));
      setPhase('running');
    } catch (err: unknown) {
      setGenError(err instanceof Error ? err.message : 'Failed to generate test.');
    } finally {
      setGenerating(false);
    }
  };

  const computeResults = () => {
    const cfg = EXAM_MODES[examMode];
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    questions.forEach((q, idx) => {
      const ans = answers[idx];
      if (ans === undefined) skipped++;
      else if (ans === q.correctIndex) correct++;
      else wrong++;
    });
    const rawScore = +(correct * cfg.pos - wrong * cfg.neg).toFixed(2);
    const maxScore = +(questions.length * cfg.pos).toFixed(2);
    const attempted = correct + wrong;
    const scorePct =
      maxScore > 0 ? Math.max(0, Math.round((rawScore / maxScore) * 100)) : 0;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const attemptPct =
      questions.length > 0 ? Math.round((attempted / questions.length) * 100) : 0;
    return {
      correct,
      wrong,
      skipped,
      rawScore,
      maxScore,
      scorePct,
      accuracyPct,
      attemptPct,
    };
  };

  const handleSubmitTest = () => {
    if (phase !== 'running') return;
    const res = computeResults();
    setPhase('submitted');

    if (activeRunSource === 'bank') {
      const bankIds = new Set(QUESTION_BANK.map((q) => q.id));
      const attempts: { id: string; correct: boolean }[] = [];
      questions.forEach((q, idx) => {
        const ans = answers[idx];
        if (ans !== undefined && bankIds.has(q.id)) {
          attempts.push({ id: q.id, correct: ans === q.correctIndex });
        }
      });
      if (attempts.length > 0) {
        onRecordBulkBankAttempts(attempts);
      }
    }

    onSaveTestResult({
      title: testTitle,
      subject,
      scored: Math.max(0, res.rawScore),
      total: res.maxScore,
      examMode: EXAM_MODES[examMode].label,
      correct: res.correct,
      wrong: res.wrong,
      skipped: res.skipped,
      questionsCount: questions.length,
    });
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const openMistakesCount = mistakes.filter((m) => !m.resolved).length;
  const filteredMistakes = mistakes.filter((m) => {
    if (mistakeFilter === 'open') return !m.resolved;
    if (mistakeFilter === 'all') return true;
    return m.tag === mistakeFilter;
  });

  const currentQ = questions[currentIdx];
  const results = phase === 'submitted' ? computeResults() : null;

  return (
    <section className="tracker-card">
      <div className="tracker-card-header" style={{ backgroundColor: 'var(--w5-soft)' }}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[13.5px] font-bold">
            📝 Question Bank ({QUESTION_BANK.length} Qs), Timed Mock Arena &amp; Mistake Notebook
          </span>
          <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
            {bankSolvedIds.length}/{QUESTION_BANK.length} bank solved · {tests.length} mocks
            completed · {openMistakesCount} open mistakes
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('arena')}
            className={`tracker-btn py-1 px-2.5 text-[11.5px] ${
              activeTab === 'arena' ? 'tracker-btn-primary' : ''
            }`}
          >
            Timed Mock Arena
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bank')}
            className={`tracker-btn py-1 px-2.5 text-[11.5px] ${
              activeTab === 'bank' ? 'tracker-btn-primary' : ''
            }`}
          >
            Question Bank ({QUESTION_BANK.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mistakes')}
            className={`tracker-btn py-1 px-2.5 text-[11.5px] ${
              activeTab === 'mistakes' ? 'tracker-btn-primary' : ''
            }`}
          >
            Mistake Notebook ({openMistakesCount})
          </button>
        </div>
      </div>

      <div className="p-3.5">
        {activeTab === 'arena' && (
          <>
            {phase === 'setup' && (
              <div className="space-y-3">
                {/* Source Switcher */}
                <div className="flex items-center justify-between gap-2 flex-wrap rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3 py-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11.5px] font-bold text-[var(--text-muted)]">
                      Test Source:
                    </span>
                    <button
                      type="button"
                      onClick={() => setArenaSource('bank')}
                      className={`tracker-btn py-1 px-2.5 text-[11.5px] ${
                        arenaSource === 'bank' ? 'tracker-btn-primary' : ''
                      }`}
                    >
                      ⚡ Instant Question Bank ({QUESTION_BANK.length} Curated Qs)
                    </button>
                    <button
                      type="button"
                      onClick={() => setArenaSource('ai')}
                      className={`tracker-btn py-1 px-2.5 text-[11.5px] ${
                        arenaSource === 'ai' ? 'tracker-btn-primary' : ''
                      }`}
                    >
                      ✦ AI Infinite Generator (Custom Topic)
                    </button>
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {arenaSource === 'bank'
                      ? 'Zero wait · Prioritizes unsolved Class 11, JEE & NDA questions'
                      : 'Generates fresh custom-topic questions via Gemini'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1.3fr_0.6fr_auto] gap-2.5 items-end">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                      Exam Pattern &amp; Marking
                    </label>
                    <select
                      className="tracker-input py-1.5 font-semibold"
                      value={examMode}
                      onChange={(e) => setExamMode(e.target.value as ExamModeKey)}
                    >
                      {Object.entries(EXAM_MODES).map(([k, cfg]) => (
                        <option key={k} value={k}>
                          {cfg.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                      Subject
                    </label>
                    <select
                      className="tracker-input py-1.5 font-semibold"
                      value={subject}
                      onChange={(e) =>
                        setSubject(e.target.value as StudySubjectId | 'full_nda')
                      }
                    >
                      {STUDY_SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                      <option value="full_nda">Mixed (PCM + Eng + GAT)</option>
                    </select>
                  </div>

                  {arenaSource === 'bank' ? (
                    <div className="flex flex-col gap-1">
                      <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                        Difficulty Tier (Question Bank)
                      </label>
                      <select
                        className="tracker-input py-1.5 font-semibold"
                        value={bankLevelFilterArena}
                        onChange={(e) =>
                          setBankLevelFilterArena(e.target.value as 'all' | QuestionLevel)
                        }
                      >
                        <option value="all">
                          All Levels (NCERT + JEE Main/NDA + Adv)
                        </option>
                        <option value="Class 11 NCERT">Class 11 NCERT</option>
                        <option value="JEE Main / NDA">JEE Main / NDA</option>
                        <option value="JEE Advanced">JEE Advanced</option>
                      </select>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1">
                      <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                        Topic / Chapters (Class 11 → JEE / NDA)
                      </label>
                      <input
                        type="text"
                        className="tracker-input py-1.5"
                        placeholder="e.g. Rotational Motion, Complex Numbers, GOC..."
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                      Questions
                    </label>
                    <select
                      className="tracker-input py-1.5 font-semibold"
                      value={count}
                      onChange={(e) => setCount(Number(e.target.value))}
                    >
                      <option value={5}>5 Qs</option>
                      <option value={10}>10 Qs</option>
                      <option value={15}>15 Qs</option>
                      {arenaSource === 'bank' && <option value={25}>25 Qs</option>}
                    </select>
                  </div>

                  <button
                    type="button"
                    disabled={generating}
                    onClick={handleStartTest}
                    className="tracker-btn tracker-btn-primary py-2 px-4"
                  >
                    {generating ? 'Generating Test...' : 'Start Timed Mock ▶'}
                  </button>
                </div>

                {arenaSource === 'ai' && backlogChips.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
                    <span className="text-[var(--text-muted)] font-semibold">
                      Test your backlogs:
                    </span>
                    {backlogChips.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          setSubject(ch.subject);
                          setTopic(ch.title);
                        }}
                        className="tracker-btn py-0.5 px-2 text-[11px]"
                      >
                        {ch.title}
                      </button>
                    ))}
                  </div>
                )}

                {genError && (
                  <div className="rounded-md border border-[var(--warn)]/40 bg-[var(--warn-soft)] text-[var(--warn)] px-3 py-2 text-[12px] font-medium">
                    {genError}
                  </div>
                )}
              </div>
            )}

            {phase === 'running' && currentQ && (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-3 flex-wrap rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3 py-2">
                  <div>
                    <div className="text-[13px] font-bold">{testTitle}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Question {currentIdx + 1} of {questions.length} · Topic: {currentQ.topic}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono text-[14px] font-bold tabular-nums px-2.5 py-1 rounded border ${
                        secondsLeft <= 60
                          ? 'border-[var(--warn)] text-[var(--warn)] bg-[var(--warn-soft)]'
                          : 'border-[var(--border-soft)] bg-[var(--bg-card)]'
                      }`}
                    >
                      ⏱ {formatTimer(secondsLeft)}
                    </span>
                    <button
                      type="button"
                      onClick={handleSubmitTest}
                      className="tracker-btn tracker-btn-primary py-1.5 px-3"
                    >
                      Submit Test
                    </button>
                  </div>
                </div>

                {/* Question Palette */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {questions.map((q, idx) => {
                    const isAnswered = answers[idx] !== undefined;
                    const isMarked = !!marked[idx];
                    const isCurrent = idx === currentIdx;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`w-8 h-8 rounded text-[11.5px] font-bold tabular-nums cursor-pointer border transition-colors ${
                          isCurrent
                            ? 'ring-2 ring-[var(--accent)] border-[var(--accent)]'
                            : 'border-[var(--border-soft)]'
                        } ${
                          isMarked
                            ? 'bg-[var(--w4-soft)] text-[var(--text-main)]'
                            : isAnswered
                              ? 'bg-[var(--good-soft)] text-[var(--good)]'
                              : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                {/* Question Body */}
                <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3.5 space-y-3">
                  <div className="text-[13.5px] font-semibold leading-relaxed">
                    Q{currentIdx + 1}. {renderReadableMath(currentQ.question, `arena-q-${currentQ.id}`)}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {currentQ.options.map((opt, optIdx) => {
                      const selected = answers[currentIdx] === optIdx;
                      const letter = ['A', 'B', 'C', 'D'][optIdx];
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }))
                          }
                          className={`text-left rounded-md border px-3 py-2.5 text-[12.5px] flex items-start gap-2.5 cursor-pointer transition-colors ${
                            selected
                              ? 'border-[var(--accent)] bg-[var(--w1-soft)] font-semibold'
                              : 'border-[var(--border-soft)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)]'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                              selected
                                ? 'bg-[var(--accent)] text-white'
                                : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="leading-snug">
                            {renderReadableMath(opt, `arena-opt-${currentQ.id}-${optIdx}`)}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setMarked((prev) => ({
                            ...prev,
                            [currentIdx]: !prev[currentIdx],
                          }))
                        }
                        className="tracker-btn text-[11.5px]"
                      >
                        {marked[currentIdx] ? '★ Marked for Review' : '☆ Mark for Review'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => {
                            const copy = { ...prev };
                            delete copy[currentIdx];
                            return copy;
                          })
                        }
                        className="tracker-btn text-[11.5px]"
                      >
                        Clear Choice
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={currentIdx === 0}
                        onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                        className="tracker-btn"
                      >
                        ◀ Prev
                      </button>
                      <button
                        type="button"
                        disabled={currentIdx === questions.length - 1}
                        onClick={() =>
                          setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                        }
                        className="tracker-btn tracker-btn-primary"
                      >
                        Next ▶
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {phase === 'submitted' && results && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <div className="text-[14px] font-bold">
                      {testTitle} — Result Summary
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
                      Marks: <strong>{results.rawScore}</strong> / {results.maxScore} ·
                      Correct: {results.correct} · Wrong: {results.wrong} · Skipped:{' '}
                      {results.skipped}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhase('setup')}
                    className="tracker-btn tracker-btn-primary"
                  >
                    + Take Another Mock
                  </button>
                </div>

                {/* 3 Result Donut Charts */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col items-center text-center gap-1">
                    <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                      Net Score %
                    </span>
                    <DonutChart pct={results.scorePct} color="#93a3c7" size={72} />
                    <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      {results.rawScore}/{results.maxScore}
                    </span>
                  </div>
                  <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col items-center text-center gap-1">
                    <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                      Accuracy %
                    </span>
                    <DonutChart pct={results.accuracyPct} color="#92ada9" size={72} />
                    <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      {results.correct}/{results.correct + results.wrong} attempted
                    </span>
                  </div>
                  <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col items-center text-center gap-1">
                    <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                      Attempt Rate
                    </span>
                    <DonutChart pct={results.attemptPct} color="#c495aa" size={72} />
                    <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      {questions.length - results.skipped}/{questions.length} Qs
                    </span>
                  </div>
                </div>

                {/* Detailed Question Solutions */}
                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {questions.map((q, idx) => {
                    const userAns = answers[idx];
                    const isCorrect = userAns === q.correctIndex;
                    const isSkipped = userAns === undefined;
                    const saved = !!savedMistakeIds[q.id];
                    return (
                      <div
                        key={q.id}
                        className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 space-y-1.5 text-[12px]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-semibold">
                            Q{idx + 1}. {renderReadableMath(q.question, `rev-q-${q.id}`)}
                          </div>
                          <span
                            className={`text-[11px] font-bold shrink-0 ${
                              isCorrect
                                ? 'text-[var(--good)]'
                                : isSkipped
                                  ? 'text-[var(--text-muted)]'
                                  : 'text-[var(--warn)]'
                            }`}
                          >
                            {isCorrect ? 'Correct ✓' : isSkipped ? 'Skipped' : 'Wrong ✕'}
                          </span>
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          Your answer:{' '}
                          <strong>
                            {isSkipped
                              ? 'Not Attempted'
                              : renderReadableMath(q.options[userAns], `rev-ua-${q.id}`)}
                          </strong>{' '}
                          · Correct Answer:{' '}
                          <strong className="text-[var(--good)]">
                            {renderReadableMath(q.options[q.correctIndex], `rev-ca-${q.id}`)}
                          </strong>
                        </div>
                        <div className="text-[11.5px] leading-relaxed bg-[var(--bg-card)] border border-[var(--border-soft)] rounded p-2">
                          <strong>Solution:</strong>{' '}
                          {renderReadableMath(q.explanation, `rev-exp-${q.id}`)}
                        </div>
                        {!isCorrect && (
                          <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                            <span className="text-[11px] text-[var(--text-muted)]">
                              Save to Mistake Notebook:
                            </span>
                            {saved ? (
                              <span className="text-[11px] font-bold text-[var(--good)]">
                                Saved ✓
                              </span>
                            ) : (
                              (['concept', 'silly', 'formula'] as const).map((tag) => (
                                <button
                                  key={tag}
                                  type="button"
                                  onClick={() => {
                                    onAddMistake({
                                      question: q.question,
                                      topic: q.topic,
                                      subject,
                                      yourAnswer: isSkipped
                                        ? 'Skipped'
                                        : q.options[userAns],
                                      correctAnswer: q.options[q.correctIndex],
                                      explanation: q.explanation,
                                      tag,
                                    });
                                    setSavedMistakeIds((prev) => ({
                                      ...prev,
                                      [q.id]: true,
                                    }));
                                  }}
                                  className="tracker-btn py-0.5 px-2 text-[10.5px]"
                                >
                                  +{' '}
                                  {tag === 'concept'
                                    ? 'Concept Gap'
                                    : tag === 'silly'
                                      ? 'Silly Error'
                                      : 'Formula'}
                                </button>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'bank' && (
          <div className="space-y-3.5">
            {/* Top 2 Donut Charts + Summary Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex items-center gap-3">
                <DonutChart pct={bankCoveragePct} color="#93a3c7" size={68} />
                <div>
                  <div className="text-[11.5px] font-bold">Bank Coverage</div>
                  <div className="text-[11px] text-[var(--text-muted)] tabular-nums">
                    {bankSolvedIds.length} / {QUESTION_BANK.length} solved
                  </div>
                  <div className="text-[10.5px] text-[var(--text-light)]">
                    +5 XP per unique Q solved
                  </div>
                </div>
              </div>

              <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex items-center gap-3">
                <DonutChart pct={bankAccuracyPct} color="#92ada9" size={68} />
                <div>
                  <div className="text-[11.5px] font-bold">Bank Accuracy</div>
                  <div className="text-[11px] text-[var(--text-muted)] tabular-nums">
                    {bankCorrectIds.length} / {bankSolvedIds.length} correct
                  </div>
                  <div className="text-[10.5px] text-[var(--text-light)]">
                    Across Practice &amp; Bank Mocks
                  </div>
                </div>
              </div>

              <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col justify-center gap-1 text-[11.5px]">
                <div className="font-bold">Vast Question Bank Tiers</div>
                <div className="text-[var(--text-muted)] tabular-nums">
                  Class 11 NCERT: <strong>{bankLevelStats.ncert}</strong> · JEE Main/NDA:{' '}
                  <strong>{bankLevelStats.jeeMain}</strong>
                </div>
                <div className="text-[var(--text-muted)] tabular-nums">
                  JEE Advanced: <strong>{bankLevelStats.jeeAdv}</strong> · Total:{' '}
                  <strong>{QUESTION_BANK.length} Qs</strong>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[0.9fr_1.2fr_0.9fr_0.8fr_1.2fr] gap-2">
              <select
                className="tracker-input py-1.5 text-[12px] font-semibold"
                value={bankSubject}
                onChange={(e) =>
                  setBankSubject(e.target.value as 'all' | StudySubjectId)
                }
              >
                <option value="all">All Subjects ({QUESTION_BANK.length})</option>
                {STUDY_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label} ({bankSubjectCounts[s.id] || 0})
                  </option>
                ))}
              </select>

              <select
                className="tracker-input py-1.5 text-[12px] font-semibold"
                value={bankChapter}
                onChange={(e) => setBankChapter(e.target.value)}
              >
                <option value="all">
                  All Chapters ({bankChaptersForSubject.length})
                </option>
                {bankChaptersForSubject.map((ch) => (
                  <option key={ch.chapter} value={ch.chapter}>
                    {ch.chapter} ({ch.count})
                  </option>
                ))}
              </select>

              <select
                className="tracker-input py-1.5 text-[12px] font-semibold"
                value={bankLevel}
                onChange={(e) =>
                  setBankLevel(e.target.value as 'all' | QuestionLevel)
                }
              >
                <option value="all">All Difficulty Levels</option>
                <option value="Class 11 NCERT">Class 11 NCERT</option>
                <option value="JEE Main / NDA">JEE Main / NDA</option>
                <option value="JEE Advanced">JEE Advanced</option>
              </select>

              <select
                className="tracker-input py-1.5 text-[12px] font-semibold"
                value={bankStatus}
                onChange={(e) =>
                  setBankStatus(e.target.value as 'all' | 'unsolved' | 'solved')
                }
              >
                <option value="all">All Status</option>
                <option value="unsolved">Unsolved Only</option>
                <option value="solved">Solved Only</option>
              </select>

              <input
                type="text"
                className="tracker-input py-1.5 text-[12px]"
                placeholder="Search keyword, formula, chapter..."
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
              />
            </div>

            {/* Instant Timed Mock Launcher from Filtered Bank */}
            <div className="flex items-center justify-between gap-2 flex-wrap rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3 py-2">
              <div className="text-[12px] font-semibold tabular-nums">
                Showing {filteredBank.length} matching questions (Page {bankPage} of{' '}
                {totalBankPages})
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <select
                  className="tracker-input py-1 text-[11.5px] font-semibold"
                  value={bankMockCount}
                  onChange={(e) => setBankMockCount(Number(e.target.value))}
                >
                  <option value={5}>5 Qs</option>
                  <option value={10}>10 Qs</option>
                  <option value={15}>15 Qs</option>
                  <option value={25}>25 Qs</option>
                </select>
                <button
                  type="button"
                  disabled={filteredBank.length === 0}
                  onClick={() =>
                    launchBankTimedMock(
                      filteredBank,
                      bankMockCount,
                      `Filtered Bank Mock · ${
                        bankSubject === 'all'
                          ? 'Mixed'
                          : STUDY_SUBJECTS.find((s) => s.id === bankSubject)?.short || ''
                      }${bankChapter !== 'all' ? ` (${bankChapter})` : ''}`,
                      bankSubject === 'all' ? 'full_nda' : bankSubject
                    )
                  }
                  className="tracker-btn tracker-btn-primary py-1 px-3 text-[11.5px]"
                >
                  Start Timed Mock from Filtered (
                  {Math.min(filteredBank.length, bankMockCount)} Qs) ▶
                </button>
              </div>
            </div>

            {/* Practice Question Cards */}
            {pagedBank.length === 0 ? (
              <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-6 text-center text-[12px] text-[var(--text-muted)]">
                No questions match the selected filters. Reset filters to view all{' '}
                {QUESTION_BANK.length} questions.
              </div>
            ) : (
              <div className="space-y-3">
                {pagedBank.map((item, idx) => {
                  const globalNumber = (bankPage - 1) * BANK_PAGE_SIZE + idx + 1;
                  const subjMeta = STUDY_SUBJECTS.find((s) => s.id === item.subject);
                  const chosen = practiceChoices[item.id];
                  const isAttemptedNow = chosen !== undefined;
                  const wasSolvedPreviously = solvedSet.has(item.id);
                  const wasCorrectPreviously = correctSet.has(item.id);
                  const isCorrectNow = isAttemptedNow && chosen === item.correctIndex;
                  const savedMistake = !!savedMistakeIds[item.id];

                  return (
                    <div
                      key={item.id}
                      className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--text-muted)] flex-wrap">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: subjMeta?.color || '#93a3c7' }}
                          />
                          <span>
                            {subjMeta?.short} · {item.chapter}
                          </span>
                          <span>·</span>
                          <span
                            className={
                              item.level === 'JEE Advanced'
                                ? 'text-[var(--warn)] font-bold'
                                : ''
                            }
                          >
                            {item.level}
                          </span>
                        </div>

                        <div className="text-[11px] font-bold">
                          {isAttemptedNow ? (
                            <span
                              className={
                                isCorrectNow
                                  ? 'text-[var(--good)]'
                                  : 'text-[var(--warn)]'
                              }
                            >
                              {isCorrectNow ? 'Correct ✓' : 'Wrong ✕'}
                            </span>
                          ) : wasSolvedPreviously ? (
                            <span
                              className={
                                wasCorrectPreviously
                                  ? 'text-[var(--good)]'
                                  : 'text-[var(--text-muted)]'
                              }
                            >
                              {wasCorrectPreviously ? 'Solved ✓' : 'Attempted'}
                            </span>
                          ) : (
                            <span className="text-[var(--text-light)]">Unsolved</span>
                          )}
                        </div>
                      </div>

                      <div className="text-[13px] font-semibold leading-relaxed">
                        Q{globalNumber}. {renderReadableMath(item.question, `bank-q-${item.id}`)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {item.options.map((opt, optIdx) => {
                          const letter = ['A', 'B', 'C', 'D'][optIdx];
                          const isSelected = chosen === optIdx;
                          const isRightOpt = optIdx === item.correctIndex;

                          let btnClass =
                            'border-[var(--border-soft)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)]';
                          if (isAttemptedNow) {
                            if (isRightOpt) {
                              btnClass =
                                'border-[var(--good)] bg-[var(--good-soft)] font-semibold';
                            } else if (isSelected && !isRightOpt) {
                              btnClass =
                                'border-[var(--warn)] bg-[var(--warn-soft)] font-semibold';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={isAttemptedNow}
                              onClick={() => {
                                setPracticeChoices((prev) => ({
                                  ...prev,
                                  [item.id]: optIdx,
                                }));
                                onRecordBankAttempt(
                                  item.id,
                                  optIdx === item.correctIndex
                                );
                              }}
                              className={`text-left rounded-md border px-3 py-2 text-[12px] flex items-start gap-2 cursor-pointer transition-colors ${btnClass}`}
                            >
                              <span className="font-bold text-[11px] text-[var(--text-muted)] shrink-0 mt-0.5">
                                {letter}.
                              </span>
                              <span className="leading-snug">
                                {renderReadableMath(opt, `bank-opt-${item.id}-${optIdx}`)}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {isAttemptedNow && (
                        <div className="space-y-2 pt-1">
                          <div className="text-[11.5px] leading-relaxed bg-[var(--bg-card)] border border-[var(--border-soft)] rounded p-2.5">
                            <strong className="text-[var(--good)]">
                              Explanation:
                            </strong>{' '}
                            {renderReadableMath(item.explanation, `bank-exp-${item.id}`)}
                          </div>
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {!isCorrectNow &&
                                (savedMistake ? (
                                  <span className="text-[11px] font-bold text-[var(--good)]">
                                    Saved to Mistake Notebook ✓
                                  </span>
                                ) : (
                                  <>
                                    <span className="text-[11px] text-[var(--text-muted)]">
                                      Save Mistake:
                                    </span>
                                    {(['concept', 'silly', 'formula'] as const).map(
                                      (tag) => (
                                        <button
                                          key={tag}
                                          type="button"
                                          onClick={() => {
                                            onAddMistake({
                                              question: item.question,
                                              topic: `${item.chapter} (${item.level})`,
                                              subject: item.subject,
                                              yourAnswer: item.options[chosen],
                                              correctAnswer:
                                                item.options[item.correctIndex],
                                              explanation: item.explanation,
                                              tag,
                                            });
                                            setSavedMistakeIds((prev) => ({
                                              ...prev,
                                              [item.id]: true,
                                            }));
                                          }}
                                          className="tracker-btn py-0.5 px-2 text-[10.5px]"
                                        >
                                          +{' '}
                                          {tag === 'concept'
                                            ? 'Concept Gap'
                                            : tag === 'silly'
                                              ? 'Silly Error'
                                              : 'Formula'}
                                        </button>
                                      )
                                    )}
                                  </>
                                ))}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setPracticeChoices((prev) => {
                                  const copy = { ...prev };
                                  delete copy[item.id];
                                  return copy;
                                })
                              }
                              className="tracker-btn py-0.5 px-2 text-[10.5px]"
                            >
                              Retry Question
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalBankPages > 1 && (
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  disabled={bankPage <= 1}
                  onClick={() => setBankPage((p) => Math.max(1, p - 1))}
                  className="tracker-btn py-1 px-3 text-[11.5px]"
                >
                  ◀ Prev Page
                </button>
                <span className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
                  Page {bankPage} of {totalBankPages}
                </span>
                <button
                  type="button"
                  disabled={bankPage >= totalBankPages}
                  onClick={() => setBankPage((p) => Math.min(totalBankPages, p + 1))}
                  className="tracker-btn tracker-btn-primary py-1 px-3 text-[11.5px]"
                >
                  Next Page ▶
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'mistakes' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                {(
                  [
                    ['open', `Open (${openMistakesCount})`],
                    ['all', `All (${mistakes.length})`],
                    ['concept', 'Concept Gap'],
                    ['silly', 'Silly Error'],
                    ['formula', 'Formula'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setMistakeFilter(k)}
                    className={`tracker-btn py-0.5 px-2.5 text-[11px] ${
                      mistakeFilter === k ? 'tracker-btn-primary' : ''
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {filteredMistakes.length === 0 ? (
              <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-6 text-center text-[12px] text-[var(--text-muted)]">
                No mistakes logged in this view yet. Practice in the Question Bank or take
                a timed mock test and save wrong or tricky questions here to revise before
                exams.
              </div>
            ) : (
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {filteredMistakes.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-md border p-3 space-y-1.5 text-[12px] ${
                      m.resolved
                        ? 'border-[var(--border-soft)] bg-[var(--bg-subtle)] opacity-70'
                        : 'border-[var(--border-soft)] bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold">
                          {renderReadableMath(m.question, `mk-q-${m.id}`)}
                        </div>
                        <div className="text-[10.5px] text-[var(--text-muted)]">
                          {m.topic} · Tag: {m.tag} · {m.date}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleMistakeResolved(m.id, !m.resolved)}
                          className="tracker-btn py-0.5 px-2 text-[10.5px]"
                        >
                          {m.resolved ? 'Reopen' : 'Mastered ✓'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteMistake(m.id)}
                          className="text-[var(--text-light)] hover:text-[var(--warn)] text-[14px] leading-none px-1 cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">
                      Your answer:{' '}
                      <strong>{renderReadableMath(m.yourAnswer, `mk-ya-${m.id}`)}</strong> · Correct:{' '}
                      <strong className="text-[var(--good)]">
                        {renderReadableMath(m.correctAnswer, `mk-ca-${m.id}`)}
                      </strong>
                    </div>
                    <div className="text-[11.5px] bg-[var(--bg-card)] border border-[var(--border-soft)] rounded p-2">
                      {renderReadableMath(m.explanation, `mk-ex-${m.id}`)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
