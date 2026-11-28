import React, { useEffect, useState } from 'react';
import { STUDY_SUBJECTS } from '../data/defaults';
import type {
  ChapterStatus,
  MonthData,
  StudyChapter,
  StudyData,
  StudySubjectId,
} from '../types/tracker';
import { computeStudyAnalytics } from '../utils/calculations';
import { DonutChart } from './DonutChart';

interface StudySectionProps {
  study: StudyData;
  monthData: MonthData;
  monthKeyStr: string;
  selectedDay: number;
  daysInMonth: number;
  onToggleSyncDaily: (sync: boolean) => void;
  onAddSubjectMinutes: (subject: StudySubjectId, deltaMins: number) => void;
  onUpdateSubjectTarget: (subject: StudySubjectId, targetHrs: number) => void;
  onUpdateDailyQuestions: (questions: number) => void;
  onUpdateChapter: (id: string, patch: Partial<StudyChapter>) => void;
  onAddChapter: (subject: StudySubjectId, title: string, backlog: boolean) => void;
  onDeleteChapter: (id: string) => void;
  onAddTest: (title: string, subject: StudySubjectId | 'full_nda', scored: number, total: number) => void;
  onDeleteTest: (id: string) => void;
  onAddTask: (subject: StudySubjectId, text: string) => void;
  onToggleTask: (id: string, done: boolean) => void;
  onDeleteTask: (id: string) => void;
  onCompletePomodoro: (subject: StudySubjectId, mins: number) => void;
}

const STATUS_LABELS: Record<ChapterStatus, string> = {
  not_started: 'Not Started',
  ncert: 'NCERT Done',
  pyq: 'PYQs Done',
  mastered: 'Mastered',
};

export const StudySection: React.FC<StudySectionProps> = ({
  study,
  monthData,
  monthKeyStr,
  selectedDay,
  daysInMonth,
  onToggleSyncDaily,
  onAddSubjectMinutes,
  onUpdateSubjectTarget,
  onUpdateDailyQuestions,
  onUpdateChapter,
  onAddChapter,
  onDeleteChapter,
  onAddTest,
  onDeleteTest,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onCompletePomodoro,
}) => {
  const analytics = computeStudyAnalytics(study, monthData, monthKeyStr, selectedDay, daysInMonth);

  // Filters & Form States
  const [chapterFilter, setChapterFilter] = useState<'all' | 'backlogs' | StudySubjectId>('all');
  const [newChapSubj, setNewChapSubj] = useState<StudySubjectId>('maths');
  const [newChapTitle, setNewChapTitle] = useState('');
  const [newChapBacklog, setNewChapBacklog] = useState(false);

  const [newTestTitle, setNewTestTitle] = useState('');
  const [newTestSubj, setNewTestSubj] = useState<StudySubjectId | 'full_nda'>('maths');
  const [newTestScored, setNewTestScored] = useState('');
  const [newTestTotal, setNewTestTotal] = useState('');

  const [newTaskSubj, setNewTaskSubj] = useState<StudySubjectId>('maths');
  const [newTaskText, setNewTaskText] = useState('');

  // Pomodoro Focus Timer State
  const [focusPresetMins, setFocusPresetMins] = useState<number>(25);
  const [focusSubject, setFocusSubject] = useState<StudySubjectId>('maths');
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          onCompletePomodoro(focusSubject, focusPresetMins);
          return focusPresetMins * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, focusSubject, focusPresetMins, onCompletePomodoro]);

  const selectPreset = (mins: number) => {
    setTimerRunning(false);
    setFocusPresetMins(mins);
    setSecondsLeft(mins * 60);
  };

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const timerProgressPct = Math.min(
    100,
    Math.max(0, ((focusPresetMins * 60 - secondsLeft) / Math.max(1, focusPresetMins * 60)) * 100)
  );

  const filteredChapters = study.chapters.filter((ch) => {
    if (chapterFilter === 'all') return true;
    if (chapterFilter === 'backlogs') return ch.backlog;
    return ch.subject === chapterFilter;
  });

  const handleAddChapter = () => {
    const trimmed = newChapTitle.trim();
    if (!trimmed) return;
    onAddChapter(newChapSubj, trimmed, newChapBacklog);
    setNewChapTitle('');
    setNewChapBacklog(false);
  };

  const handleAddTest = () => {
    const title = newTestTitle.trim();
    const scored = parseFloat(newTestScored);
    const total = parseFloat(newTestTotal);
    if (!title || isNaN(scored) || isNaN(total) || total <= 0) return;
    onAddTest(title, newTestSubj, Math.max(0, Math.min(scored, total)), total);
    setNewTestTitle('');
    setNewTestScored('');
    setNewTestTotal('');
  };

  const handleAddTask = () => {
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    onAddTask(newTaskSubj, trimmed);
    setNewTaskText('');
  };

  // Test Accuracy Trend SVG coordinates
  const recentTests = study.tests.slice(-8);
  const W = 360;
  const H = 86;
  const padX = 24;
  const padY = 14;
  const testCoords = recentTests.map((t, idx) => {
    const pct = t.total > 0 ? Math.round((t.scored / t.total) * 100) : 0;
    return {
      x:
        recentTests.length === 1
          ? W / 2
          : padX + (idx / Math.max(1, recentTests.length - 1)) * (W - padX * 2),
      y: H - padY - (pct / 100) * (H - padY * 2),
      pct,
      label: `T${idx + 1}`,
    };
  });
  const testPoly = testCoords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');

  return (
    <section className="tracker-card">
      <div className="tracker-card-header" style={{ backgroundColor: 'var(--w1-soft)' }}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[13.5px] font-bold">
            📚 Class 11 Study &amp; NDA Academic Command
          </span>
          <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
            Day {selectedDay}: {(analytics.todayMinsTotal / 60).toFixed(1)}h ·{' '}
            {analytics.todayQuestions} Qs · {analytics.backlogCount} Backlogs
          </span>
        </div>

        <label className="flex items-center gap-1.5 text-[11.5px] font-semibold cursor-pointer text-[var(--text-main)]">
          <input
            type="checkbox"
            className="cb-input cb-w1"
            checked={study.syncToDailyLogger}
            onChange={(e) => onToggleSyncDaily(e.target.checked)}
          />
          Sync Subject Hours to Daily Study Logger
        </label>
      </div>

      <div className="p-3.5 space-y-4">
        {/* Top Row: 4 Study Donut Charts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col items-center text-center gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Daily Study Target
            </span>
            <DonutChart pct={analytics.dailyGoalPct} color="#93a3c7" size={74} />
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
              {analytics.loggedDayStudyHrs.toFixed(1)} / {analytics.dailyStudyTargetHrs.toFixed(1)} hrs
            </span>
          </div>

          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col items-center text-center gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Class 11 Syllabus
            </span>
            <DonutChart pct={analytics.syllabusScorePct} color="#c495aa" size={74} />
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
              {analytics.pyqOrMastered}/{analytics.totalChapters} PYQ+ · {analytics.masteredCount} Mastered
            </span>
          </div>

          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col items-center text-center gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Mock &amp; Test Accuracy
            </span>
            <DonutChart pct={analytics.avgAccuracyPct} color="#92ada9" size={74} />
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
              {study.tests.length} tests · {analytics.monthQuestions} Qs/mo
            </span>
          </div>

          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col items-center text-center gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Backlog Clearance
            </span>
            <DonutChart pct={analytics.backlogClearPct} color="#c4b291" size={74} />
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
              {analytics.backlogCount === 0
                ? 'Zero backlogs ✓'
                : `${analytics.backlogCount} chapter${analytics.backlogCount > 1 ? 's' : ''} pending`}
            </span>
          </div>
        </div>

        {/* Middle Row: Subject Hours Breakdown + Pomodoro Focus Timer & Study Queue */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_1fr] gap-4 items-start">
          {/* Subject Breakdown Donuts & Quick Loggers */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-[12px] font-bold text-[var(--text-main)]">
                Subject Study Hours &amp; Monthly Target Donuts (Day {selectedDay})
              </h3>
              <div className="flex items-center gap-1.5 text-[11.5px]">
                <span className="text-[var(--text-muted)] font-semibold">Today&apos;s Qs Solved:</span>
                <button
                  type="button"
                  className="tracker-btn py-0.5 px-2 text-[11px]"
                  onClick={() => onUpdateDailyQuestions(Math.max(0, analytics.todayQuestions - 10))}
                >
                  -10
                </button>
                <input
                  type="number"
                  min={0}
                  step={5}
                  className="tracker-input w-14 py-0.5 px-1.5 text-center font-bold text-[12px]"
                  value={analytics.todayQuestions}
                  onChange={(e) =>
                    onUpdateDailyQuestions(Math.max(0, parseInt(e.target.value, 10) || 0))
                  }
                />
                <button
                  type="button"
                  className="tracker-btn py-0.5 px-2 text-[11px]"
                  onClick={() => onUpdateDailyQuestions(analytics.todayQuestions + 15)}
                >
                  +15
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {analytics.subjectStats.map((subj) => (
                <div
                  key={subj.id}
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <DonutChart pct={subj.hoursPct} color={subj.color} size={54} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-bold truncate">{subj.label}</div>
                      <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                        {subj.role}
                      </div>
                      <div className="text-[11px] font-semibold tabular-nums mt-0.5">
                        {subj.monthHrs}h /{' '}
                        <input
                          type="number"
                          min={1}
                          max={120}
                          className="tracker-input w-10 py-0 px-1 text-[10.5px] inline-block text-center"
                          value={subj.targetHrs}
                          onChange={(e) =>
                            onUpdateSubjectTarget(
                              subj.id,
                              Math.max(1, parseInt(e.target.value, 10) || 5)
                            )
                          }
                        />
                        h · {subj.chapterPct}% ch
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-1 pt-1 border-t border-[var(--border-soft)]">
                    <span className="text-[11px] font-semibold tabular-nums text-[var(--text-muted)]">
                      Today: {subj.todayMins}m
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        className="tracker-btn py-0.5 px-1.5 text-[10.5px]"
                        onClick={() => onAddSubjectMinutes(subj.id, -15)}
                        disabled={subj.todayMins <= 0}
                      >
                        -15
                      </button>
                      <button
                        type="button"
                        className="tracker-btn py-0.5 px-1.5 text-[10.5px]"
                        onClick={() => onAddSubjectMinutes(subj.id, 30)}
                      >
                        +30m
                      </button>
                      <button
                        type="button"
                        className="tracker-btn py-0.5 px-1.5 text-[10.5px]"
                        onClick={() => onAddSubjectMinutes(subj.id, 60)}
                      >
                        +1h
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Focus Timer + Study Task Queue */}
          <div className="space-y-3">
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold">⏱️ Class 11 Focus Timer</span>
                <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                  {study.pomodoroCompleted} blocks completed
                </span>
              </div>

              <div className="flex items-center gap-3">
                <DonutChart
                  pct={timerProgressPct}
                  color="#a7a3c2"
                  size={68}
                  centerText={formatClock(secondsLeft)}
                />
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[25, 50, 15].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => selectPreset(m)}
                        className={`tracker-btn py-0.5 px-2 text-[11px] ${
                          focusPresetMins === m ? 'tracker-btn-primary' : ''
                        }`}
                      >
                        {m}m
                      </button>
                    ))}
                    <select
                      className="tracker-input py-0.5 px-1.5 text-[11px] font-semibold"
                      value={focusSubject}
                      onChange={(e) => setFocusSubject(e.target.value as StudySubjectId)}
                    >
                      {STUDY_SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      className="tracker-btn tracker-btn-primary py-1 px-2.5 text-[11.5px]"
                      onClick={() => setTimerRunning((r) => !r)}
                    >
                      {timerRunning ? 'Pause' : 'Start Focus'}
                    </button>
                    <button
                      type="button"
                      className="tracker-btn py-1 px-2 text-[11.5px]"
                      onClick={() => selectPreset(focusPresetMins)}
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      className="tracker-btn py-1 px-2 text-[11.5px]"
                      onClick={() => {
                        setTimerRunning(false);
                        onCompletePomodoro(focusSubject, focusPresetMins);
                        setSecondsLeft(focusPresetMins * 60);
                      }}
                    >
                      ✓ Log {focusPresetMins}m
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Study Tasks Queue */}
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 space-y-2">
              <div className="text-[12px] font-bold">📝 Homework &amp; Revision Queue</div>
              <div className="space-y-1.5 max-h-[150px] overflow-y-auto pr-1">
                {study.tasks.length === 0 ? (
                  <p className="text-[11px] text-[var(--text-light)]">
                    No pending study tasks. Add an NCERT exercise or PYQ target below.
                  </p>
                ) : (
                  study.tasks.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center gap-2 rounded bg-[var(--bg-card)] border border-[var(--border-soft)] px-2 py-1 text-[11.5px]"
                    >
                      <input
                        type="checkbox"
                        className="cb-input cb-w5 shrink-0"
                        checked={t.done}
                        onChange={(e) => onToggleTask(t.id, e.target.checked)}
                      />
                      <span className="text-[10.5px] font-bold uppercase text-[var(--text-muted)] shrink-0">
                        {t.subject}
                      </span>
                      <span
                        className={`flex-1 truncate ${
                          t.done ? 'line-through text-[var(--text-light)]' : ''
                        }`}
                        title={t.text}
                      >
                        {t.text}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteTask(t.id)}
                        className="text-[var(--text-light)] hover:text-[var(--warn)] text-[14px] leading-none cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <select
                  className="tracker-input py-1 px-1.5 text-[11px] font-semibold"
                  value={newTaskSubj}
                  onChange={(e) => setNewTaskSubj(e.target.value as StudySubjectId)}
                >
                  {STUDY_SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.short}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  className="tracker-input flex-1 py-1 text-[11.5px]"
                  placeholder="Add study task / PYQ set..."
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                />
                <button
                  type="button"
                  className="tracker-btn tracker-btn-primary py-1 px-2.5 text-[11.5px]"
                  onClick={handleAddTask}
                >
                  + Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Class 11 Syllabus & Backlogs + Mock Test Scoreboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start pt-1">
          {/* Chapter & Backlog Matrix */}
          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[12px] font-bold">
                📖 Class 11 + NDA Chapter &amp; Backlog Tracker
              </span>
              <div className="flex items-center gap-1 flex-wrap">
                {(['all', 'backlogs', 'maths', 'physics', 'chemistry', 'english', 'gat'] as const).map(
                  (f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setChapterFilter(f)}
                      className={`px-2 py-0.5 rounded text-[10.5px] font-semibold cursor-pointer border transition-colors ${
                        chapterFilter === f
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                          : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-soft)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {f === 'all'
                        ? 'All'
                        : f === 'backlogs'
                          ? `Backlogs (${analytics.backlogCount})`
                          : STUDY_SUBJECTS.find((s) => s.id === f)?.short}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="overflow-x-auto max-h-[280px] overflow-y-auto border border-[var(--border-soft)] rounded bg-[var(--bg-card)]">
              <table className="w-full text-[11.5px] border-collapse">
                <thead className="sticky top-0 bg-[var(--bg-subtle)] z-10 border-b border-[var(--border-soft)] text-[var(--text-muted)]">
                  <tr>
                    <th className="text-left py-1.5 px-2 font-semibold">Chapter</th>
                    <th className="text-left py-1.5 px-1.5 font-semibold">Stage</th>
                    <th className="text-center py-1.5 px-1 font-semibold">Rev</th>
                    <th className="text-center py-1.5 px-1.5 font-semibold">Backlog</th>
                    <th className="w-6"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredChapters.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-4 text-[var(--text-light)]">
                        No chapters match this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredChapters.map((ch) => (
                      <tr
                        key={ch.id}
                        className="border-b last:border-b-0 border-[var(--border-soft)]/70 hover:bg-[var(--bg-hover)]/40"
                      >
                        <td className="py-1.5 px-2">
                          <div className="font-semibold leading-snug">{ch.title}</div>
                          <div className="text-[10px] text-[var(--text-muted)] uppercase">
                            {ch.subject} · Conf {ch.confidence}/5
                          </div>
                        </td>
                        <td className="py-1 px-1.5">
                          <select
                            className="tracker-input py-0.5 px-1 text-[11px] font-semibold"
                            value={ch.status}
                            onChange={(e) =>
                              onUpdateChapter(ch.id, {
                                status: e.target.value as ChapterStatus,
                                backlog: e.target.value === 'mastered' ? false : ch.backlog,
                              })
                            }
                          >
                            {Object.entries(STATUS_LABELS).map(([k, label]) => (
                              <option key={k} value={k}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-1 px-1 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateChapter(ch.id, { revisedCount: (ch.revisedCount || 0) + 1 })
                            }
                            title="Log revision"
                            className="tracker-btn py-0.5 px-1.5 text-[10.5px] tabular-nums"
                          >
                            {ch.revisedCount}× +
                          </button>
                        </td>
                        <td className="py-1 px-1.5 text-center">
                          <button
                            type="button"
                            onClick={() => onUpdateChapter(ch.id, { backlog: !ch.backlog })}
                            className={`text-[10.5px] font-bold px-1.5 py-0.5 rounded cursor-pointer border ${
                              ch.backlog
                                ? 'bg-[var(--warn-soft)] text-[var(--warn)] border-[var(--warn)]/30'
                                : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-soft)]'
                            }`}
                          >
                            {ch.backlog ? 'Backlog' : 'On Track'}
                          </button>
                        </td>
                        <td className="py-1 pr-1.5 text-center">
                          <button
                            type="button"
                            onClick={() => onDeleteChapter(ch.id)}
                            className="text-[var(--text-light)] hover:text-[var(--warn)] text-[14px] leading-none cursor-pointer"
                            title="Remove chapter"
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <select
                className="tracker-input py-1 px-1.5 text-[11px] font-semibold"
                value={newChapSubj}
                onChange={(e) => setNewChapSubj(e.target.value as StudySubjectId)}
              >
                {STUDY_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.short}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="tracker-input flex-1 min-w-[140px] py-1 text-[11.5px]"
                placeholder="Add Class 11 / NDA chapter..."
                value={newChapTitle}
                onChange={(e) => setNewChapTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddChapter()}
              />
              <label className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] cursor-pointer">
                <input
                  type="checkbox"
                  className="cb-input cb-w2"
                  checked={newChapBacklog}
                  onChange={(e) => setNewChapBacklog(e.target.checked)}
                />
                Backlog
              </label>
              <button
                type="button"
                className="tracker-btn tracker-btn-primary py-1 px-2.5 text-[11.5px]"
                onClick={handleAddChapter}
              >
                + Add
              </button>
            </div>
          </div>

          {/* Mock Tests & Accuracy Trend */}
          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold">🎯 Unit Tests &amp; NDA Mock Scoreboard</span>
              <span className="text-[11px] font-bold tabular-nums text-[var(--good)]">
                Avg {Math.round(analytics.avgAccuracyPct)}%
              </span>
            </div>

            {testCoords.length > 0 && (
              <div className="rounded border border-[var(--border-soft)] bg-[var(--bg-card)] p-2">
                <div className="text-[10.5px] font-semibold text-[var(--text-muted)] mb-1">
                  Test Accuracy Trend (%)
                </div>
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[86px] overflow-visible">
                  <line
                    x1={padX}
                    y1={H - padY - 0.75 * (H - padY * 2)}
                    x2={W - padX}
                    y2={H - padY - 0.75 * (H - padY * 2)}
                    stroke="#92ada9"
                    strokeDasharray="4 3"
                    strokeWidth="1.2"
                  />
                  {testCoords.length > 1 && (
                    <polyline fill="none" stroke="#5f827d" strokeWidth="2.2" points={testPoly} />
                  )}
                  {testCoords.map((c) => (
                    <g key={c.label}>
                      <circle cx={c.x} cy={c.y} r="3.6" fill="#5f827d" />
                      <text
                        x={c.x}
                        y={c.y - 7}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fill="var(--text-main)"
                      >
                        {c.pct}%
                      </text>
                      <text
                        x={c.x}
                        y={H - 1}
                        textAnchor="middle"
                        fontSize="9"
                        fill="var(--text-muted)"
                      >
                        {c.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            )}

            <div className="overflow-x-auto max-h-[168px] overflow-y-auto border border-[var(--border-soft)] rounded bg-[var(--bg-card)]">
              <table className="w-full text-[11.5px] border-collapse">
                <thead className="sticky top-0 bg-[var(--bg-subtle)] border-b border-[var(--border-soft)] text-[var(--text-muted)]">
                  <tr>
                    <th className="text-left py-1.5 px-2 font-semibold">Test / Mock</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Marks</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Score %</th>
                    <th className="w-6"></th>
                  </tr>
                </thead>
                <tbody>
                  {study.tests.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-4 text-[var(--text-light)]">
                        Log your first Class 11 Unit Test or NDA Mock below.
                      </td>
                    </tr>
                  ) : (
                    study.tests.map((t) => {
                      const pct = t.total > 0 ? Math.round((t.scored / t.total) * 100) : 0;
                      return (
                        <tr
                          key={t.id}
                          className="border-b last:border-b-0 border-[var(--border-soft)]/70"
                        >
                          <td className="py-1.5 px-2">
                            <div className="font-semibold">{t.title}</div>
                            <div className="text-[10px] text-[var(--text-muted)] uppercase">
                              {t.subject === 'full_nda' ? 'Full NDA' : t.subject} · {t.date}
                            </div>
                          </td>
                          <td className="py-1.5 px-2 text-right tabular-nums font-medium">
                            {t.scored}/{t.total}
                          </td>
                          <td
                            className={`py-1.5 px-2 text-right tabular-nums font-bold ${
                              pct >= 75
                                ? 'text-[var(--good)]'
                                : pct < 50
                                  ? 'text-[var(--warn)]'
                                  : 'text-[var(--text-main)]'
                            }`}
                          >
                            {pct}%
                          </td>
                          <td className="py-1 pr-1.5 text-center">
                            <button
                              type="button"
                              onClick={() => onDeleteTest(t.id)}
                              className="text-[var(--text-light)] hover:text-[var(--warn)] text-[14px] leading-none cursor-pointer"
                            >
                              ×
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_0.8fr_0.6fr_0.6fr_auto] gap-1.5">
              <input
                type="text"
                className="tracker-input py-1 text-[11.5px]"
                placeholder="Test name (e.g. Calculus Test)"
                value={newTestTitle}
                onChange={(e) => setNewTestTitle(e.target.value)}
              />
              <select
                className="tracker-input py-1 px-1.5 text-[11px] font-semibold"
                value={newTestSubj}
                onChange={(e) => setNewTestSubj(e.target.value as StudySubjectId | 'full_nda')}
              >
                {STUDY_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.short}
                  </option>
                ))}
                <option value="full_nda">Full NDA</option>
              </select>
              <input
                type="number"
                className="tracker-input py-1 text-[11.5px]"
                placeholder="Scored"
                min={0}
                value={newTestScored}
                onChange={(e) => setNewTestScored(e.target.value)}
              />
              <input
                type="number"
                className="tracker-input py-1 text-[11.5px]"
                placeholder="Total"
                min={1}
                value={newTestTotal}
                onChange={(e) => setNewTestTotal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTest()}
              />
              <button
                type="button"
                className="tracker-btn tracker-btn-primary py-1 px-2.5 text-[11.5px]"
                onClick={handleAddTest}
              >
                + Log
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
