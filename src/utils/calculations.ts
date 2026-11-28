import { NDA_RANKS, NDA_SPLIT, PILLARS, STUDY_SUBJECTS } from '../data/defaults';
import type {
  DayEntry,
  MonthData,
  NdaProfile,
  PillarKey,
  StudyData,
  StudySubjectId,
  TrackerState,
} from '../types/tracker';

export function getDaysInMonth(y: number, m: number): number {
  return new Date(y, m + 1, 0).getDate();
}

export function getWeekdayLetter(y: number, m: number, d: number): string {
  return ['S', 'M', 'T', 'W', 'T', 'F', 'S'][new Date(y, m, d).getDay()];
}

export function getWeekGroups(daysInMonth: number) {
  const groups: { weekIndex: number; label: string; start: number; end: number }[] = [];
  for (let w = 0; w < 5; w++) {
    const start = w * 7 + 1;
    if (start > daysInMonth) break;
    groups.push({
      weekIndex: w,
      label: `week ${w + 1}`,
      start,
      end: Math.min((w + 1) * 7, daysInMonth),
    });
  }
  return groups;
}

export function getSafeDayObj(data: MonthData, day: number): DayEntry {
  return (
    data.days[day] || {
      kcal: null,
      protein: null,
      water: null,
      run: null,
      workout: false,
      sleep: null,
      study: null,
      skill: null,
      screen: false,
      checks: {},
    }
  );
}

export function getLongestStreak(data: MonthData, key: PillarKey, days: number): number {
  let maxS = 0;
  let cur = 0;
  for (let d = 1; d <= days; d++) {
    if (data.days[d]?.checks?.[key]) {
      cur++;
      if (cur > maxS) maxS = cur;
    } else {
      cur = 0;
    }
  }
  return maxS;
}

export function formatSec(sec: number | null | undefined): string {
  if (!sec || isNaN(sec)) return '—';
  return `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`;
}

export function parseTimeToSec(str: string): number | null {
  if (!str) return null;
  const clean = String(str).trim();
  if (clean.includes(':')) {
    const p = clean.split(':').map(Number);
    if (p.length === 2 && !isNaN(p[0]) && !isNaN(p[1]) && p[1] < 60) {
      return p[0] * 60 + p[1];
    }
    return null;
  }
  const n = parseFloat(clean);
  return !isNaN(n) && n > 0 ? Math.round(n * 60) : null;
}

export function describeRunSession(sessionNum: number) {
  if (sessionNum <= 15) {
    const dist = Math.min(5.0, +(1.0 + (sessionNum - 1) * 0.3).toFixed(1));
    return {
      phase: 1 as const,
      sessionNum,
      distKm: dist,
      type: sessionNum === 15 ? '5 km Milestone' : 'Build-Up (+300m)',
      slotLabel: sessionNum % 2 === 1 ? 'Run 1 (Sat)' : 'Run 2 (Sun)',
    };
  }
  const p2Index = sessionNum - 16;
  const p2Week = Math.floor(p2Index / 2) + 1;
  if (p2Index % 2 === 0) {
    return {
      phase: 2 as const,
      sessionNum,
      distKm: 1.6,
      type: '1.6 km Max Speed',
      slotLabel: `Wk ${p2Week} Sat (Speed)`,
    };
  }
  const dist = +(5.0 + p2Week * 0.4).toFixed(1);
  return {
    phase: 2 as const,
    sessionNum,
    distKm: dist,
    type: `Long Slow (${dist} km)`,
    slotLabel: `Wk ${p2Week} Sun (+400m/wk)`,
  };
}

export function computeNdaStats(state: TrackerState, data: MonthData, days: number) {
  const prof = state.ndaProfile;
  let totalXp = (Number(prof.running.sessionsCompleted) || 0) * 60;

  Object.values(state.months).forEach((m) => {
    if (!m?.days) return;
    Object.values(m.days).forEach((day) => {
      const done = PILLARS.filter((p) => day?.checks?.[p.key]).length;
      totalXp += done * 15 + (done >= 7 ? 35 : 0) + (done === PILLARS.length ? 30 : 0);
    });
    if (m.improvement?.actions) {
      totalXp += m.improvement.actions.filter((a) => a.done).length * 25;
    }
    if (m.weight?.weeks) {
      const logged = m.weight.weeks.filter((v): v is number => v !== null && !isNaN(v));
      if (logged.length) {
        const g = Number(logged[logged.length - 1]) - Number(m.weight.start || 0);
        if (g > 0) totalXp += Math.floor(g / 0.5) * 50;
      }
    }
  });

  // Bonus XP from Class 11 Study mastery, Pomodoros, Question Bank & Revision Notes
  totalXp += (state.study?.pomodoroCompleted || 0) * 15;
  totalXp += (state.study?.chapters || []).filter((c) => c.status === 'mastered').length * 40;
  totalXp += (state.study?.bankSolvedIds?.length || 0) * 5;
  const totalRevs = Object.values(state.study?.revisionProgress || {}).reduce(
    (sum, item) => sum + (item?.revisedCount || 0),
    0
  );
  totalXp += totalRevs * 20;

  let fuelDays = 0;
  let studyHrs = 0;
  let screenDays = 0;
  let workoutDays = 0;
  let maxStreak = 0;

  PILLARS.forEach((p) => {
    maxStreak = Math.max(maxStreak, getLongestStreak(data, p.key, days));
  });

  for (let d = 1; d <= days; d++) {
    const day = data.days[d];
    if (!day) continue;
    if (day.checks?.kcal && day.checks?.protein) fuelDays++;
    if (day.study && day.study > 0) studyHrs += Number(day.study);
    if (day.skill && day.skill > 0) studyHrs += Number(day.skill) / 60;
    if (day.checks?.screen) screenDays++;
    if (day.checks?.workout) workoutDays++;
  }

  const wLogged = (data.weight.weeks || []).filter((v): v is number => v !== null && !isNaN(v));
  const monthWeightGain = wLogged.length
    ? Number(wLogged[wLogged.length - 1]) - Number(data.weight.start || 0)
    : 0;

  let rankIdx = 0;
  for (let i = 0; i < NDA_RANKS.length; i++) {
    if (totalXp >= NDA_RANKS[i].minXp) rankIdx = i;
  }
  const curRank = NDA_RANKS[rankIdx];
  const nextRank = NDA_RANKS[rankIdx + 1] || null;
  const xpPct = nextRank
    ? Math.min(100, Math.max(0, ((totalXp - curRank.minXp) / (nextRank.minXp - curRank.minXp)) * 100))
    : 100;

  const perks = [
    { icon: '🔥', title: 'Khadakwasla Fuel', desc: 'Kcal + Protein 10+ days', unlocked: fuelDays >= 10, prog: `${fuelDays}/10d` },
    { icon: '⚡', title: '5-Day Iron Streak', desc: '5+ day streak on any pillar', unlocked: maxStreak >= 5, prog: `${maxStreak}/5d` },
    { icon: '🏃', title: '5K Endurance Club', desc: '15 runs (reach 5 km)', unlocked: (prof.running.sessionsCompleted || 0) >= 15, prog: `${prof.running.sessionsCompleted || 0}/15` },
    { icon: '⏱️', title: 'Sub-7 Min 1.6K', desc: '1.6 km under 7:00 mins', unlocked: !!(prof.running.best1600Sec && prof.running.best1600Sec <= 420), prog: formatSec(prof.running.best1600Sec) },
    { icon: '📚', title: 'UPSC Scholar', desc: '40+ Study & Skill hrs', unlocked: studyHrs >= 40, prog: `${studyHrs.toFixed(1)}/40h` },
    { icon: '📵', title: 'Monk Discipline', desc: '14+ Screen Limit days', unlocked: screenDays >= 14, prog: `${screenDays}/14d` },
    { icon: '💪', title: 'Zero Excuse Lifter', desc: '18+ workouts logged', unlocked: workoutDays >= 18, prog: `${workoutDays}/18d` },
    { icon: '⚖️', title: 'Clean Bulk Medal', desc: 'Gain +0.5 kg+ this month', unlocked: monthWeightGain >= 0.5, prog: `${monthWeightGain >= 0 ? '+' : ''}${monthWeightGain.toFixed(1)}kg` },
  ];

  return { totalXp, curRank, nextRank, xpPct, perks, monthWeightGain };
}

export function getLatestTrackerWeight(data: MonthData): number {
  for (let i = 4; i >= 0; i--) {
    const v = data.weight?.weeks?.[i];
    if (v !== null && v !== undefined && !isNaN(v)) return Number(v);
  }
  return Number(data.weight?.start) || 56.5;
}

export function calculateBodyCompAndTdee(
  profile: NdaProfile,
  data: MonthData,
  year: number,
  month: number,
  selectedDay: number
) {
  const bc = profile.bodyComp;
  const dObj = getSafeDayObj(data, selectedDay);
  const dow = new Date(year, month, selectedDay).getDay();
  const splitInfo = NDA_SPLIT[dow];

  const weight = Math.max(35, Number(bc.weight) || getLatestTrackerWeight(data));
  const height = Math.max(130, Number(bc.height) || 173);
  const age = Math.max(14, Number(bc.age) || 17);
  const sex = bc.sex === 'female' ? 'female' : 'male';
  const bf =
    bc.bf !== '' && bc.bf !== null && !isNaN(Number(bc.bf))
      ? Math.max(4, Math.min(45, Number(bc.bf)))
      : null;

  let sleepHrs = Number(bc.sleepHrs) || 0;
  let studyHrs = Number(bc.studyHrs) || 0;
  let runKm = Number(bc.runKm) || 0;
  let liftMins = Number(bc.liftMins) || 0;
  let liftMet = Number(bc.liftMet) || 0;
  let walkKm = Number(bc.walkKm) || 0;
  let kcal = Number(bc.kcal) || 0;
  let protein = Number(bc.protein) || 0;
  const runEffort = dow === 6 ? 'fast' : bc.runEffort || 'slow';

  if (bc.syncSelectedDay) {
    sleepHrs = dObj.sleep !== null ? Number(dObj.sleep) : Number(bc.sleepHrs) || 8.0;
    studyHrs = dObj.study !== null ? Number(dObj.study) : Number(bc.studyHrs) || 4.0;
    runKm = dObj.run !== null ? Number(dObj.run) : 0;
    if (dObj.checks?.workout) {
      liftMins = splitInfo.liftDefaultMin || 55;
      liftMet = splitInfo.liftMet || 5.0;
    } else {
      liftMins = 0;
      liftMet = 0;
    }
    walkKm = dow >= 1 && dow <= 5 ? 2.0 : 0;
    kcal = dObj.kcal && dObj.kcal > 0 ? Number(dObj.kcal) : Number(data.targets.kcal) || 2600;
    protein = dObj.protein && dObj.protein > 0 ? Number(dObj.protein) : Number(data.targets.protein) || 110;
  }

  const standHrs = Math.max(0, Number(bc.standHrs) || 0);
  const steps = Math.max(0, Number(bc.steps) || 0);
  const ptMins = Math.max(0, Number(bc.ptMins) || 0);

  const bmr =
    bf !== null
      ? 370 + 21.6 * (weight * (1 - bf / 100))
      : 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161);
  const formulaUsed = bf !== null ? `Katch-McArdle (${bf}% BF)` : 'Mifflin-St Jeor + Factorial MET';

  const bmrHr = bmr / 24;
  const runHrs = runKm > 0 ? runKm / (runEffort === 'fast' ? 12.5 : 9.0) : 0;
  const walkHrs = walkKm > 0 ? walkKm / 5.0 : 0;
  const liftHrs = liftMins / 60;
  const ptHrs = ptMins / 60;
  const trackedHrs = sleepHrs + studyHrs + standHrs + runHrs + walkHrs + liftHrs + ptHrs;
  const remLeisureHrs = Math.max(0, 24 - trackedHrs);

  const totalNeat = Math.max(
    0,
    sleepHrs * bmrHr * -0.05 +
      studyHrs * bmrHr * 0.35 +
      standHrs * bmrHr * 1.05 +
      remLeisureHrs * bmrHr * 0.25 +
      (steps / 1000) * 0.38 * weight
  );
  const totalEat =
    (liftMet > 1 ? (liftMet - 1) * weight * liftHrs : 0) +
    (runEffort === 'fast' ? 1.02 : 0.94) * weight * runKm +
    0.55 * weight * walkKm +
    5.5 * weight * ptHrs;
  const tef = protein * 4 * 0.25 + Math.max(0, kcal - protein * 4) * 0.075;
  const todayTdee = Math.round(bmr + totalNeat + totalEat + tef);

  const compSess = Number(profile.running.sessionsCompleted) || 0;
  const satKm = compSess >= 15 ? 1.6 : describeRunSession(compSess + 1).distKm;
  const sunKm =
    compSess >= 15
      ? +(5.0 + (Math.floor((compSess - 15) / 2) + 1) * 0.4).toFixed(1)
      : Math.min(5.0, +(satKm + 0.3).toFixed(1));
  const avgSplitEat =
    (5 * ((liftMet > 1 ? liftMet : 5.5) - 1) * weight +
      5 * 0.55 * weight * 2.0 +
      1.02 * weight * satKm +
      0.94 * weight * sunKm) /
    7;
  const weeklyAvgTdee = Math.round(bmr + totalNeat + avgSplitEat + 5.5 * weight * ptHrs + tef);

  const surplus = kcal - todayTdee;
  const proteinPerKg = protein / weight;
  const baseMo = { beginner: 0.95, intermediate: 0.5, advanced: 0.22 }[bc.exp] || 0.95;
  const proteinF =
    proteinPerKg >= 1.6
      ? 1.0
      : proteinPerKg >= 1.2
        ? 0.65 + ((proteinPerKg - 1.2) / 0.4) * 0.35
        : Math.max(0.25, (proteinPerKg / 1.2) * 0.65);
  const sleepF = sleepHrs >= 7.5 ? 1.0 : sleepHrs >= 6.5 ? 0.84 : 0.62;
  const stimF = bc.syncSelectedDay
    ? liftMins > 0 || splitInfo.liftDefaultMin > 0
      ? 1.0
      : 0.85
    : liftMins >= 25
      ? 1.0
      : 0.1;

  const maxWkMuscle =
    (baseMo / 4.33) *
    (sex === 'female' ? 0.58 : 1.0) *
    (age <= 22 ? 1.05 : age <= 30 ? 1.0 : 0.85) *
    proteinF *
    sleepF *
    stimF;

  let weeklyMuscleKg = 0;
  let weeklyFatKg = 0;
  if (surplus > 0) {
    const effWk = surplus * 7 * 0.9;
    const pRatio = Math.min(0.74, 0.35 + 0.25 * proteinF + 0.14 * sleepF) * (stimF >= 0.8 ? 1 : 0.15);
    weeklyMuscleKg = Math.min(maxWkMuscle, (effWk * pRatio) / 2800);
    if (bc.exp === 'beginner' && proteinPerKg >= 1.5 && stimF >= 0.8 && weeklyMuscleKg < maxWkMuscle * 0.35) {
      weeklyMuscleKg = Math.min(maxWkMuscle, weeklyMuscleKg + 0.03);
    }
    weeklyFatKg = (effWk - weeklyMuscleKg * 2800) / 7700;
  } else if (surplus === 0 && proteinPerKg >= 1.5 && stimF >= 0.8 && bc.exp !== 'advanced') {
    weeklyMuscleKg = maxWkMuscle * 0.28;
    weeklyFatKg = -(weeklyMuscleKg * 2800) / 7700;
  } else if (surplus < 0) {
    const wkDef = surplus * 7;
    if (proteinPerKg >= 1.6 && stimF >= 0.8) {
      weeklyMuscleKg = bc.exp === 'beginner' && surplus > -350 ? maxWkMuscle * 0.15 : 0;
      weeklyFatKg = (wkDef - weeklyMuscleKg * 2800) / 7700;
    } else {
      weeklyMuscleKg = (wkDef * 0.25) / 2800;
      weeklyFatKg = (wkDef * 0.75) / 7700;
    }
  }

  const baseGly = weight * (sex === 'male' ? 0.42 : 0.36) * 15 + 90;
  const hydF = (dObj.water ?? 0) >= 2.5 ? 1.0 : 0.75;
  const shiftPct =
    surplus > 50
      ? Math.min(0.2, (surplus / 500) * 0.18) * hydF
      : surplus < -150
        ? Math.max(-0.25, (surplus / 600) * 0.22)
        : 0;
  const acuteGlycogenScaleKg = (baseGly * shiftPct * 4) / 1000;
  const weeklyGlycogenScaleKg = (Math.max(0, weeklyMuscleKg) * 16 * 4) / 1000 + (surplus > 150 ? 0.03 : 0);

  return {
    weight,
    bmi: weight / Math.pow(height / 100, 2),
    formulaUsed,
    sleepHrs,
    studyHrs,
    liftMins,
    liftMet,
    walkKm,
    runKm,
    runEffort,
    kcal,
    protein,
    proteinPerKg,
    trackedHrs,
    remLeisureHrs,
    bmr,
    totalNeat,
    totalEat,
    tef,
    todayTdee,
    weeklyAvgTdee,
    surplus,
    weeklyMuscleKg,
    weeklyFatKg,
    acuteGlycogenScaleKg,
    weeklyGlycogenScaleKg,
    totalWeeklyScaleKg: weeklyMuscleKg + weeklyFatKg + weeklyGlycogenScaleKg,
    leanBulkTarget: todayTdee + 280,
    standardBulkTarget: todayTdee + 450,
    proteinF,
    sleepF,
  };
}

export function computeStudyAnalytics(
  study: StudyData,
  monthData: MonthData,
  mk: string,
  selectedDay: number,
  daysInMonth: number
) {
  const dayKey = `${mk}-${selectedDay}`;
  const todaySubjectMins = study.dailySubjectMins[dayKey] || {};
  const todayMinsTotal = STUDY_SUBJECTS.reduce((acc, s) => acc + (Number(todaySubjectMins[s.id]) || 0), 0);
  const todayStudyHrsFromSubjects = +(todayMinsTotal / 60).toFixed(2);
  const dailyStudyTargetHrs = Math.max(0.5, Number(monthData.targets.study) || 3.5);
  const loggedDayStudyHrs = Number(monthData.days[selectedDay]?.study ?? todayStudyHrsFromSubjects) || 0;
  const dailyGoalPct = Math.min(100, (loggedDayStudyHrs / dailyStudyTargetHrs) * 100);

  // Monthly hours per subject
  const monthSubjectMins: Record<StudySubjectId, number> = {
    maths: 0,
    physics: 0,
    chemistry: 0,
    english: 0,
    gat: 0,
  };
  let monthQuestions = 0;

  for (let d = 1; d <= daysInMonth; d++) {
    const dk = `${mk}-${d}`;
    const dm = study.dailySubjectMins[dk];
    if (dm) {
      STUDY_SUBJECTS.forEach((s) => {
        monthSubjectMins[s.id] += Number(dm[s.id]) || 0;
      });
    }
    monthQuestions += Number(study.dailyQuestions[dk]) || 0;
  }

  const totalChapters = study.chapters.length;
  const masteredCount = study.chapters.filter((c) => c.status === 'mastered').length;
  const pyqOrMastered = study.chapters.filter((c) => c.status === 'pyq' || c.status === 'mastered').length;
  const ncertStarted = study.chapters.filter((c) => c.status !== 'not_started').length;
  const syllabusScorePct = totalChapters
    ? (study.chapters.reduce((sum, c) => {
        if (c.status === 'mastered') return sum + 1;
        if (c.status === 'pyq') return sum + 0.72;
        if (c.status === 'ncert') return sum + 0.4;
        return sum;
      }, 0) /
        totalChapters) *
      100
    : 0;

  const backlogCount = study.chapters.filter((c) => c.backlog).length;
  const clearedCount = Math.max(0, totalChapters - backlogCount);
  const backlogClearPct = totalChapters ? (clearedCount / totalChapters) * 100 : 100;

  const avgAccuracyPct = study.tests.length
    ? study.tests.reduce((acc, t) => acc + (t.total > 0 ? (t.scored / t.total) * 100 : 0), 0) / study.tests.length
    : 0;

  const todayQuestions = Number(study.dailyQuestions[dayKey]) || 0;

  const subjectStats = STUDY_SUBJECTS.map((subj) => {
    const subChapters = study.chapters.filter((c) => c.subject === subj.id);
    const subCompleted = subChapters.filter((c) => c.status === 'pyq' || c.status === 'mastered').length;
    const subHrs = +(monthSubjectMins[subj.id] / 60).toFixed(1);
    const targetHrs = Math.max(1, study.subjectTargetsHrs[subj.id] || 5);
    const hoursPct = Math.min(100, (subHrs / targetHrs) * 100);
    const chapterPct = subChapters.length ? Math.round((subCompleted / subChapters.length) * 100) : 0;
    const subBacklogs = subChapters.filter((c) => c.backlog).length;
    return {
      ...subj,
      todayMins: Number(todaySubjectMins[subj.id]) || 0,
      monthHrs: subHrs,
      targetHrs,
      hoursPct,
      chapterPct,
      totalChapters: subChapters.length,
      completedChapters: subCompleted,
      backlogs: subBacklogs,
    };
  });

  return {
    todayMinsTotal,
    todayStudyHrsFromSubjects,
    loggedDayStudyHrs,
    dailyStudyTargetHrs,
    dailyGoalPct,
    totalChapters,
    masteredCount,
    pyqOrMastered,
    ncertStarted,
    syllabusScorePct,
    backlogCount,
    backlogClearPct,
    avgAccuracyPct,
    todayQuestions,
    monthQuestions,
    subjectStats,
  };
}

export function buildLiveCoachSnapshot(
  state: TrackerState,
  monthData: MonthData,
  year: number,
  month: number,
  selectedDay: number
): string {
  const mk = `${year}-${String(month + 1).padStart(2, '0')}`;
  const days = getDaysInMonth(year, month);
  const st = computeNdaStats(state, monthData, days);
  const comp = calculateBodyCompAndTdee(state.ndaProfile, monthData, year, month, selectedDay);
  const studyStats = computeStudyAnalytics(state.study, monthData, mk, selectedDay, days);
  const dObj = getSafeDayObj(monthData, selectedDay);
  const splitToday = NDA_SPLIT[new Date(year, month, selectedDay).getDay()];
  const nextRun = describeRunSession((state.ndaProfile.running.sessionsCompleted || 0) + 1);

  const pStats = PILLARS.map((p) => {
    let c = 0;
    for (let d = 1; d <= days; d++) if (monthData.days[d]?.checks?.[p.key]) c++;
    return `${p.short}:${c}/${monthData.pillarGoals[p.key] || p.defaultGoal}`;
  }).join(', ');

  const subjSummary = studyStats.subjectStats
    .map((s) => `${s.short}:${s.monthHrs}h/${s.targetHrs}h (${s.chapterPct}% ch, ${s.backlogs} backlogs)`)
    .join('; ');

  const backlogsList = state.study.chapters
    .filter((c) => c.backlog)
    .map((c) => `${c.subject.toUpperCase()}:${c.title}`)
    .join(', ');

  const openMistakesList = (state.study.mistakes || []).filter((m) => !m.resolved);
  const openMistakes = openMistakesList.length;
  const recentMistakeTopics = Array.from(
    new Set(openMistakesList.slice(0, 5).map((m) => m.topic))
  ).join(', ');
  const bankSolved = state.study.bankSolvedIds?.length || 0;
  const bankCorrect = state.study.bankCorrectIds?.length || 0;
  const revisedModules = Object.values(state.study.revisionProgress || {}).filter(
    (r) => (r?.revisedCount || 0) > 0
  ).length;

  return [
    `Student Profile: Class 11 / JEE / NDA Aspirant`,
    `Date: Day ${selectedDay} (${splitToday.day}) | Rank: ${st.curRank.title} (${st.totalXp} XP)`,
    `Today Check-In: Kcal=${dObj.kcal ?? '-'}/${monthData.targets.kcal}, Prot=${dObj.protein ?? '-'}g, Water=${dObj.water ?? '-'}L, Run=${dObj.run ?? 0}km, Sleep=${dObj.sleep ?? '-'}h, Study=${dObj.study ?? '-'}h, Skill=${dObj.skill ?? '-'}m`,
    `Month Pillars: ${pStats}`,
    `Study Analytics: Syllabus=${Math.round(studyStats.syllabusScorePct)}%, Mastered=${studyStats.masteredCount}/${studyStats.totalChapters}, MockAvg=${Math.round(studyStats.avgAccuracyPct)}%, BankSolved=${bankSolved} (${bankCorrect} correct), RevisedNotes=${revisedModules}/44, OpenMistakes=${openMistakes}, TodayQs=${studyStats.todayQuestions}, MonthQs=${studyStats.monthQuestions}, Pomodoros=${state.study.pomodoroCompleted}`,
    `Subjects: ${subjSummary}`,
    `Active Backlogs: ${backlogsList || 'None'}`,
    ...(recentMistakeTopics ? [`Recent Open Mistakes: ${recentMistakeTopics}`] : []),
    `Physical/Bulk: Split=${splitToday.lift} & ${splitToday.runWalk} | RunSessions=${state.ndaProfile.running.sessionsCompleted}, NextRun=${nextRun.distKm}km, Best1.6k=${formatSec(state.ndaProfile.running.best1600Sec)} | TDEE=${comp.todayTdee}kcal (7d avg ${comp.weeklyAvgTdee}), Surplus=${Math.round(comp.surplus)}kcal, Muscle=${comp.weeklyMuscleKg.toFixed(2)}kg/wk`,
  ].join('\n');
}
