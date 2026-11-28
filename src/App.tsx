import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AiCoachSection } from './components/AiCoachSection';
import { DailyCheckInLogger } from './components/DailyCheckInLogger';
import { MockTestSection } from './components/MockTestSection';
import { OverviewAndMatrix } from './components/OverviewAndMatrix';
import { RanksAndPerks } from './components/RanksAndPerks';
import { RevisionNotesSection } from './components/RevisionNotesSection';
import { RunningAndBodyComp } from './components/RunningAndBodyComp';
import { StudySection } from './components/StudySection';
import { WeightAndImprovement } from './components/WeightAndImprovement';
import {
  createEmptyMonth,
  ensureStateShape,
  formatMonthKey,
  loadInitialState,
  STORAGE_KEY,
  STUDY_SUBJECTS,
  THEME_KEY,
} from './data/defaults';
import type {
  BodyCompProfile,
  MonthData,
  NumericPillarKey,
  PillarKey,
  StudyChapter,
  StudySubjectId,
  TrackerState,
} from './types/tracker';
import {
  computeNdaStats,
  describeRunSession,
  getDaysInMonth,
  getSafeDayObj,
} from './utils/calculations';

export default function App() {
  const initialNow = useMemo(() => new Date(), []);
  const [year, setYear] = useState(initialNow.getFullYear());
  const [month, setMonth] = useState(initialNow.getMonth());
  const [selectedDay, setSelectedDay] = useState(() =>
    Math.min(
      initialNow.getDate(),
      getDaysInMonth(initialNow.getFullYear(), initialNow.getMonth())
    )
  );

  const mk = formatMonthKey(year, month);
  const daysInMonth = getDaysInMonth(year, month);

  const [state, setState] = useState<TrackerState>(() =>
    loadInitialState(formatMonthKey(initialNow.getFullYear(), initialNow.getMonth()))
  );

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [toast, setToast] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 1600);
  }, []);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.body.classList.toggle('dark', isDark);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  // Ensure current month exists cleanly
  const monthData: MonthData = useMemo(() => {
    if (state.months[mk]) return state.months[mk];
    const keys = Object.keys(state.months);
    const prev = keys.length ? state.months[keys[keys.length - 1]] : null;
    return createEmptyMonth(prev?.targets ?? null, prev?.weight ?? null);
  }, [state.months, mk]);

  useEffect(() => {
    if (!state.months[mk]) {
      setState((prev) => {
        if (prev.months[mk]) return prev;
        const keys = Object.keys(prev.months);
        const last = keys.length ? prev.months[keys[keys.length - 1]] : null;
        return {
          ...prev,
          months: {
            ...prev.months,
            [mk]: createEmptyMonth(last?.targets ?? null, last?.weight ?? null),
          },
        };
      });
    }
  }, [mk, state.months]);

  useEffect(() => {
    if (selectedDay > daysInMonth) {
      setSelectedDay(daysInMonth);
    }
  }, [daysInMonth, selectedDay]);

  const updateCurrentMonth = useCallback(
    (updater: (cur: MonthData) => MonthData) => {
      setState((prev) => {
        const cur = prev.months[mk] || createEmptyMonth();
        return {
          ...prev,
          months: {
            ...prev.months,
            [mk]: updater(cur),
          },
        };
      });
    },
    [mk]
  );

  // Daily Check-in handlers
  const handleUpdateNumericLog = useCallback(
    (key: NumericPillarKey, val: number | null) => {
      updateCurrentMonth((cur) => {
        const dObj = getSafeDayObj(cur, selectedDay);
        const target = Number(cur.targets[key]) || 0;
        const checked = val !== null && !isNaN(val) && target > 0 && val >= target;
        return {
          ...cur,
          days: {
            ...cur.days,
            [selectedDay]: {
              ...dObj,
              [key]: val,
              checks: { ...dObj.checks, [key]: checked },
            },
          },
        };
      });
    },
    [selectedDay, updateCurrentMonth]
  );

  const handleUpdateTarget = useCallback(
    (key: NumericPillarKey, val: number) => {
      updateCurrentMonth((cur) => {
        const dObj = getSafeDayObj(cur, selectedDay);
        const curVal = dObj[key];
        const checked =
          curVal !== null && val > 0 ? curVal >= val : !!dObj.checks[key];
        return {
          ...cur,
          targets: { ...cur.targets, [key]: val },
          days: {
            ...cur.days,
            [selectedDay]: {
              ...dObj,
              checks: { ...dObj.checks, [key]: checked },
            },
          },
        };
      });
    },
    [selectedDay, updateCurrentMonth]
  );

  const handleToggleBinary = useCallback(
    (key: 'workout' | 'screen') => {
      updateCurrentMonth((cur) => {
        const dObj = getSafeDayObj(cur, selectedDay);
        const nextVal = !dObj.checks[key];
        return {
          ...cur,
          days: {
            ...cur.days,
            [selectedDay]: {
              ...dObj,
              [key]: nextVal,
              checks: { ...dObj.checks, [key]: nextVal },
            },
          },
        };
      });
    },
    [selectedDay, updateCurrentMonth]
  );

  const handleToggleMatrixCell = useCallback(
    (pillar: PillarKey, day: number, checked: boolean) => {
      updateCurrentMonth((cur) => {
        const dObj = getSafeDayObj(cur, day);
        return {
          ...cur,
          days: {
            ...cur.days,
            [day]: {
              ...dObj,
              ...(pillar === 'workout' ? { workout: checked } : {}),
              ...(pillar === 'screen' ? { screen: checked } : {}),
              checks: { ...dObj.checks, [pillar]: checked },
            },
          },
        };
      });
    },
    [updateCurrentMonth]
  );

  const handleUpdatePillarGoal = useCallback(
    (pillar: PillarKey, goal: number) => {
      updateCurrentMonth((cur) => ({
        ...cur,
        pillarGoals: { ...cur.pillarGoals, [pillar]: goal },
      }));
      showToast('Goal updated!');
    },
    [updateCurrentMonth, showToast]
  );

  // Weight & Improvement handlers
  const handleUpdateWeightMeta = useCallback(
    (field: 'start' | 'target' | 'weeklyGoal', val: number) => {
      updateCurrentMonth((cur) => ({
        ...cur,
        weight: { ...cur.weight, [field]: val },
      }));
      showToast('Saved!');
    },
    [updateCurrentMonth, showToast]
  );

  const handleUpdateWeekWeight = useCallback(
    (weekIdx: number, val: number | null) => {
      updateCurrentMonth((cur) => {
        const weeks = [...cur.weight.weeks];
        weeks[weekIdx] = val;
        return { ...cur, weight: { ...cur.weight, weeks } };
      });
      showToast('Weight logged!');
    },
    [updateCurrentMonth, showToast]
  );

  const handleUpdateImprovementText = useCallback(
    (field: 'wins' | 'focus', val: string) => {
      updateCurrentMonth((cur) => ({
        ...cur,
        improvement: { ...cur.improvement, [field]: val },
      }));
    },
    [updateCurrentMonth]
  );

  const handleToggleAction = useCallback(
    (id: string, done: boolean) => {
      updateCurrentMonth((cur) => ({
        ...cur,
        improvement: {
          ...cur.improvement,
          actions: cur.improvement.actions.map((a) =>
            a.id === id ? { ...a, done } : a
          ),
        },
      }));
    },
    [updateCurrentMonth]
  );

  const handleEditActionText = useCallback(
    (id: string, text: string) => {
      updateCurrentMonth((cur) => ({
        ...cur,
        improvement: {
          ...cur.improvement,
          actions: cur.improvement.actions.map((a) =>
            a.id === id ? { ...a, text } : a
          ),
        },
      }));
    },
    [updateCurrentMonth]
  );

  const handleDeleteAction = useCallback(
    (id: string) => {
      updateCurrentMonth((cur) => ({
        ...cur,
        improvement: {
          ...cur.improvement,
          actions: cur.improvement.actions.filter((a) => a.id !== id),
        },
      }));
      showToast('Deleted!');
    },
    [updateCurrentMonth, showToast]
  );

  const handleAddAction = useCallback(
    (text: string) => {
      updateCurrentMonth((cur) => ({
        ...cur,
        improvement: {
          ...cur.improvement,
          actions: [
            ...cur.improvement.actions,
            { id: `a_${Date.now()}`, text, done: false },
          ],
        },
      }));
      showToast('Step added!');
    },
    [updateCurrentMonth, showToast]
  );

  // Study Section handlers
  const handleAddSubjectMinutes = useCallback(
    (subject: StudySubjectId, deltaMins: number) => {
      const dayKey = `${mk}-${selectedDay}`;
      setState((prev) => {
        const curDayMap = prev.study.dailySubjectMins[dayKey] || {};
        const nextMins = Math.max(0, (Number(curDayMap[subject]) || 0) + deltaMins);
        const nextDayMap = { ...curDayMap, [subject]: nextMins };
        const nextStudy = {
          ...prev.study,
          dailySubjectMins: {
            ...prev.study.dailySubjectMins,
            [dayKey]: nextDayMap,
          },
        };

        if (!prev.study.syncToDailyLogger) {
          return { ...prev, study: nextStudy };
        }

        const totalMins = STUDY_SUBJECTS.reduce(
          (sum, s) => sum + (Number(nextDayMap[s.id]) || 0),
          0
        );
        const hrs = +(totalMins / 60).toFixed(2);
        const curMonth = prev.months[mk] || createEmptyMonth();
        const dObj = getSafeDayObj(curMonth, selectedDay);
        const targetStudy = Number(curMonth.targets.study) || 0;
        const checked = targetStudy > 0 && hrs >= targetStudy;

        return {
          ...prev,
          study: nextStudy,
          months: {
            ...prev.months,
            [mk]: {
              ...curMonth,
              days: {
                ...curMonth.days,
                [selectedDay]: {
                  ...dObj,
                  study: hrs,
                  checks: { ...dObj.checks, study: checked },
                },
              },
            },
          },
        };
      });
    },
    [mk, selectedDay]
  );

  const handleCompletePomodoro = useCallback(
    (subject: StudySubjectId, mins: number) => {
      const dayKey = `${mk}-${selectedDay}`;
      setState((prev) => {
        const curDayMap = prev.study.dailySubjectMins[dayKey] || {};
        const nextMins = (Number(curDayMap[subject]) || 0) + mins;
        const nextDayMap = { ...curDayMap, [subject]: nextMins };
        const nextStudy = {
          ...prev.study,
          pomodoroCompleted: (prev.study.pomodoroCompleted || 0) + 1,
          dailySubjectMins: {
            ...prev.study.dailySubjectMins,
            [dayKey]: nextDayMap,
          },
        };

        if (!prev.study.syncToDailyLogger) {
          return { ...prev, study: nextStudy };
        }

        const totalMins = STUDY_SUBJECTS.reduce(
          (sum, s) => sum + (Number(nextDayMap[s.id]) || 0),
          0
        );
        const hrs = +(totalMins / 60).toFixed(2);
        const curMonth = prev.months[mk] || createEmptyMonth();
        const dObj = getSafeDayObj(curMonth, selectedDay);
        const targetStudy = Number(curMonth.targets.study) || 0;
        const checked = targetStudy > 0 && hrs >= targetStudy;

        return {
          ...prev,
          study: nextStudy,
          months: {
            ...prev.months,
            [mk]: {
              ...curMonth,
              days: {
                ...curMonth.days,
                [selectedDay]: {
                  ...dObj,
                  study: hrs,
                  checks: { ...dObj.checks, study: checked },
                },
              },
            },
          },
        };
      });
      showToast(`Logged ${mins}m focus block!`);
    },
    [mk, selectedDay, showToast]
  );

  // Running & Body Comp handlers
  const handleUpdateSessionsCompleted = useCallback(
    (sessions: number) => {
      setState((prev) => ({
        ...prev,
        ndaProfile: {
          ...prev.ndaProfile,
          running: { ...prev.ndaProfile.running, sessionsCompleted: sessions },
        },
      }));
      showToast('Run count updated!');
    },
    [showToast]
  );

  const handleLogRunSession = useCallback(
    (km: number, time1600Sec: number | null) => {
      setState((prev) => {
        const curRun = prev.ndaProfile.running;
        const nextSessions = (curRun.sessionsCompleted || 0) + 1;
        const nextInfo = describeRunSession(nextSessions);
        const best = time1600Sec
          ? !curRun.best1600Sec || time1600Sec < curRun.best1600Sec
            ? time1600Sec
            : curRun.best1600Sec
          : curRun.best1600Sec;
        const latest = time1600Sec || curRun.latest1600Sec;

        const curMonth = prev.months[mk] || createEmptyMonth();
        const dObj = getSafeDayObj(curMonth, selectedDay);
        const hitRun = km >= nextInfo.distKm || km >= (Number(curMonth.targets.run) || 0);

        return {
          ...prev,
          ndaProfile: {
            ...prev.ndaProfile,
            running: {
              sessionsCompleted: nextSessions,
              best1600Sec: best,
              latest1600Sec: latest,
            },
          },
          months: {
            ...prev.months,
            [mk]: {
              ...curMonth,
              days: {
                ...curMonth.days,
                [selectedDay]: {
                  ...dObj,
                  run: km,
                  checks: { ...dObj.checks, run: hitRun || !!dObj.checks.run },
                },
              },
            },
          },
        };
      });
      showToast('Run session logged!');
    },
    [mk, selectedDay, showToast]
  );

  const handleSyncRunTarget = useCallback(() => {
    const dow = new Date(year, month, selectedDay).getDay();
    if (dow === 6 || dow === 0) {
      const nextKm = describeRunSession(
        (state.ndaProfile.running.sessionsCompleted || 0) + 1
      ).distKm;
      handleUpdateTarget('run', nextKm);
      showToast(`Run target set to ${nextKm} km!`);
    } else {
      handleUpdateTarget('run', 2.0);
      showToast('Mon–Fri 2.0 km walk target applied!');
    }
  }, [year, month, selectedDay, state.ndaProfile.running.sessionsCompleted, handleUpdateTarget, showToast]);

  const handleUpdateBodyComp = useCallback((patch: Partial<BodyCompProfile>) => {
    setState((prev) => ({
      ...prev,
      ndaProfile: {
        ...prev.ndaProfile,
        bodyComp: { ...prev.ndaProfile.bodyComp, ...patch },
      },
    }));
  }, []);

  // Export / Import / Clear
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `discipline-tracker-${mk}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported!');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result)) as Partial<TrackerState>;
        if (parsed?.months) {
          setState(ensureStateShape(parsed, mk));
          showToast('Backup imported!');
        } else {
          showToast('Invalid backup file');
        }
      } catch {
        showToast('Could not read backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleClearMonth = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      window.setTimeout(() => setConfirmClear(false), 3500);
      return;
    }
    updateCurrentMonth((cur) => createEmptyMonth(cur.targets, cur.weight));
    setConfirmClear(false);
    showToast('Month cleared!');
  };

  const monthLabel = new Date(year, month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const ndaRankSummary = computeNdaStats(state, monthData, daysInMonth);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-soft)] bg-[var(--bg-card)]/95 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[16px] font-bold tracking-tight whitespace-nowrap">
              ✦ Discipline &amp; Gains Tracker
            </span>
            <span className="hidden sm:inline text-[12px] text-[var(--text-muted)] font-medium whitespace-nowrap tabular-nums">
              {ndaRankSummary.curRank.icon} {ndaRankSummary.curRank.title} · {ndaRankSummary.totalXp} XP
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)]">
              <button
                type="button"
                className="px-2.5 py-1 text-[12px] font-bold hover:bg-[var(--bg-hover)] cursor-pointer rounded-l-md"
                title="Previous Month"
                onClick={() => {
                  if (month === 0) {
                    setMonth(11);
                    setYear((y) => y - 1);
                  } else {
                    setMonth((m) => m - 1);
                  }
                  setSelectedDay(1);
                }}
              >
                ◀
              </button>
              <span className="px-3 py-1 text-[12.5px] font-bold whitespace-nowrap">
                {monthLabel}
              </span>
              <button
                type="button"
                className="px-2.5 py-1 text-[12px] font-bold hover:bg-[var(--bg-hover)] cursor-pointer rounded-r-md"
                title="Next Month"
                onClick={() => {
                  if (month === 11) {
                    setMonth(0);
                    setYear((y) => y + 1);
                  } else {
                    setMonth((m) => m + 1);
                  }
                  setSelectedDay(1);
                }}
              >
                ▶
              </button>
            </div>

            <button
              type="button"
              className="tracker-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
            <button type="button" className="tracker-btn" onClick={handleExport}>
              Export Backup
            </button>
            <button
              type="button"
              className="tracker-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              Import Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImport}
            />
            <button
              type="button"
              className={`tracker-btn ${
                confirmClear ? 'border-[var(--warn)] text-[var(--warn)]' : ''
              }`}
              onClick={handleClearMonth}
            >
              {confirmClear ? 'Tap Again to Clear' : 'Clear Month'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1440px] mx-auto px-4 py-4 space-y-4">
        <DailyCheckInLogger
          data={monthData}
          year={year}
          month={month}
          selectedDay={selectedDay}
          daysInMonth={daysInMonth}
          onSelectDay={setSelectedDay}
          onUpdateNumericLog={handleUpdateNumericLog}
          onUpdateTarget={handleUpdateTarget}
          onToggleBinary={handleToggleBinary}
        />

        <OverviewAndMatrix
          data={monthData}
          year={year}
          month={month}
          daysInMonth={daysInMonth}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          onToggleMatrixCell={handleToggleMatrixCell}
          onUpdatePillarGoal={handleUpdatePillarGoal}
        />

        <WeightAndImprovement
          data={monthData}
          daysInMonth={daysInMonth}
          onUpdateWeightMeta={handleUpdateWeightMeta}
          onUpdateWeekWeight={handleUpdateWeekWeight}
          onUpdateImprovementText={handleUpdateImprovementText}
          onToggleAction={handleToggleAction}
          onEditActionText={handleEditActionText}
          onDeleteAction={handleDeleteAction}
          onAddAction={handleAddAction}
        />

        {/* NEW: Class 11 Study & NDA Academic Command Center with Donut Charts */}
        <StudySection
          study={state.study}
          monthData={monthData}
          monthKeyStr={mk}
          selectedDay={selectedDay}
          daysInMonth={daysInMonth}
          onToggleSyncDaily={(sync) =>
            setState((prev) => ({
              ...prev,
              study: { ...prev.study, syncToDailyLogger: sync },
            }))
          }
          onAddSubjectMinutes={handleAddSubjectMinutes}
          onUpdateSubjectTarget={(subject, targetHrs) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                subjectTargetsHrs: { ...prev.study.subjectTargetsHrs, [subject]: targetHrs },
              },
            }))
          }
          onUpdateDailyQuestions={(questions) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                dailyQuestions: {
                  ...prev.study.dailyQuestions,
                  [`${mk}-${selectedDay}`]: questions,
                },
              },
            }))
          }
          onUpdateChapter={(id, patch: Partial<StudyChapter>) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                chapters: prev.study.chapters.map((c) =>
                  c.id === id ? { ...c, ...patch } : c
                ),
              },
            }))
          }
          onAddChapter={(subject, title, backlog) => {
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                chapters: [
                  ...prev.study.chapters,
                  {
                    id: `ch_${Date.now()}`,
                    subject,
                    title,
                    status: 'not_started',
                    confidence: 3,
                    backlog,
                    revisedCount: 0,
                  },
                ],
              },
            }));
            showToast('Chapter added!');
          }}
          onDeleteChapter={(id) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                chapters: prev.study.chapters.filter((c) => c.id !== id),
              },
            }))
          }
          onAddTest={(title, subject, scored, total) => {
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                tests: [
                  ...prev.study.tests,
                  {
                    id: `t_${Date.now()}`,
                    title,
                    subject,
                    scored,
                    total,
                    date: `${mk}-${String(selectedDay).padStart(2, '0')}`,
                  },
                ],
              },
            }));
            showToast('Test score logged!');
          }}
          onDeleteTest={(id) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                tests: prev.study.tests.filter((t) => t.id !== id),
              },
            }))
          }
          onAddTask={(subject, text) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                tasks: [
                  ...prev.study.tasks,
                  { id: `st_${Date.now()}`, subject, text, done: false },
                ],
              },
            }))
          }
          onToggleTask={(id, done) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                tasks: prev.study.tasks.map((t) =>
                  t.id === id ? { ...t, done } : t
                ),
              },
            }))
          }
          onDeleteTask={(id) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                tasks: prev.study.tasks.filter((t) => t.id !== id),
              },
            }))
          }
          onCompletePomodoro={handleCompletePomodoro}
        />

        <RevisionNotesSection
          revisionProgress={state.study.revisionProgress || {}}
          onMarkRevised={(noteId) => {
            const dateStr = `${mk}-${String(selectedDay).padStart(2, '0')}`;
            setState((prev) => {
              const cur = prev.study.revisionProgress?.[noteId] || {
                revisedCount: 0,
                lastRevisedDate: null,
                bookmarked: false,
              };
              return {
                ...prev,
                study: {
                  ...prev.study,
                  revisionProgress: {
                    ...(prev.study.revisionProgress || {}),
                    [noteId]: {
                      ...cur,
                      revisedCount: cur.revisedCount + 1,
                      lastRevisedDate: dateStr,
                    },
                  },
                },
              };
            });
            showToast('Revision logged! +20 XP');
          }}
          onToggleBookmark={(noteId) => {
            setState((prev) => {
              const cur = prev.study.revisionProgress?.[noteId] || {
                revisedCount: 0,
                lastRevisedDate: null,
                bookmarked: false,
              };
              return {
                ...prev,
                study: {
                  ...prev.study,
                  revisionProgress: {
                    ...(prev.study.revisionProgress || {}),
                    [noteId]: {
                      ...cur,
                      bookmarked: !cur.bookmarked,
                    },
                  },
                },
              };
            });
          }}
        />

        <MockTestSection
          chapters={state.study.chapters}
          mistakes={state.study.mistakes || []}
          tests={state.study.tests}
          bankSolvedIds={state.study.bankSolvedIds || []}
          bankCorrectIds={state.study.bankCorrectIds || []}
          onRecordBankAttempt={(questionId, isCorrect) => {
            const dayKey = `${mk}-${selectedDay}`;
            setState((prev) => {
              const solved = new Set(prev.study.bankSolvedIds || []);
              const isNew = !solved.has(questionId);
              solved.add(questionId);

              const correct = new Set(prev.study.bankCorrectIds || []);
              if (isCorrect) correct.add(questionId);
              else correct.delete(questionId);

              return {
                ...prev,
                study: {
                  ...prev.study,
                  bankSolvedIds: Array.from(solved),
                  bankCorrectIds: Array.from(correct),
                  dailyQuestions: {
                    ...prev.study.dailyQuestions,
                    [dayKey]:
                      (Number(prev.study.dailyQuestions[dayKey]) || 0) +
                      (isNew ? 1 : 0),
                  },
                },
              };
            });
          }}
          onRecordBulkBankAttempts={(attempts) => {
            setState((prev) => {
              const solved = new Set(prev.study.bankSolvedIds || []);
              const correct = new Set(prev.study.bankCorrectIds || []);
              attempts.forEach((a) => {
                solved.add(a.id);
                if (a.correct) correct.add(a.id);
                else correct.delete(a.id);
              });
              return {
                ...prev,
                study: {
                  ...prev.study,
                  bankSolvedIds: Array.from(solved),
                  bankCorrectIds: Array.from(correct),
                },
              };
            });
          }}
          onSaveTestResult={(result) => {
            const dayKey = `${mk}-${selectedDay}`;
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                tests: [
                  ...prev.study.tests,
                  {
                    id: `mock_${Date.now()}`,
                    title: result.title,
                    subject: result.subject,
                    scored: result.scored,
                    total: result.total,
                    date: `${mk}-${String(selectedDay).padStart(2, '0')}`,
                    examMode: result.examMode,
                    correct: result.correct,
                    wrong: result.wrong,
                    skipped: result.skipped,
                  },
                ],
                dailyQuestions: {
                  ...prev.study.dailyQuestions,
                  [dayKey]:
                    (Number(prev.study.dailyQuestions[dayKey]) || 0) +
                    result.questionsCount,
                },
              },
            }));
            showToast(`Mock saved! +${result.questionsCount} Qs logged`);
          }}
          onAddMistake={(mistake) => {
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                mistakes: [
                  {
                    ...mistake,
                    id: `err_${Date.now()}`,
                    date: `${mk}-${String(selectedDay).padStart(2, '0')}`,
                    resolved: false,
                  },
                  ...(prev.study.mistakes || []),
                ],
              },
            }));
            showToast('Saved to Mistake Notebook!');
          }}
          onToggleMistakeResolved={(id, resolved) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                mistakes: (prev.study.mistakes || []).map((m) =>
                  m.id === id ? { ...m, resolved } : m
                ),
              },
            }))
          }
          onDeleteMistake={(id) =>
            setState((prev) => ({
              ...prev,
              study: {
                ...prev.study,
                mistakes: (prev.study.mistakes || []).filter((m) => m.id !== id),
              },
            }))
          }
        />

        <RanksAndPerks state={state} monthData={monthData} daysInMonth={daysInMonth} />

        <RunningAndBodyComp
          profile={state.ndaProfile}
          monthData={monthData}
          year={year}
          month={month}
          selectedDay={selectedDay}
          daysInMonth={daysInMonth}
          onUpdateSessionsCompleted={handleUpdateSessionsCompleted}
          onLogRunSession={handleLogRunSession}
          onSyncRunTarget={handleSyncRunTarget}
          onUpdateBodyComp={handleUpdateBodyComp}
        />

        <AiCoachSection
          state={state}
          monthData={monthData}
          year={year}
          month={month}
          selectedDay={selectedDay}
        />
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 rounded-md bg-[var(--text-main)] text-[var(--bg-card)] px-3.5 py-2 text-[12px] font-semibold shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
