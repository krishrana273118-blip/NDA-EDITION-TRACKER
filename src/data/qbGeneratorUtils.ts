import type { QuestionBankItem, QuestionLevel, StudySubjectId } from '../types/tracker';

export function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function fmtFrac(num: number, den: number): string {
  if (den === 0) return 'undefined';
  if (num === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? '−' : '';
  const n = Math.abs(num);
  const d = Math.abs(den);
  const g = gcd(n, d);
  const sn = n / g;
  const sd = d / g;
  return sd === 1 ? `${sign}${sn}` : `${sign}${sn}/${sd}`;
}

export function nCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  let k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return Math.round(res);
}

export function nPr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  let res = 1;
  for (let i = 0; i < r; i++) res *= n - i;
  return res;
}

export function fact(n: number): number {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

/**
 * Ensures 4 strictly unique option strings and deterministically shuffles their positions.
 */
export function buildUniqueOptions(
  id: string,
  correct: string,
  candidates: string[]
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const unique: string[] = [correct];
  const seen = new Set<string>([correct.trim()]);

  for (const c of candidates) {
    const trimmed = c.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      unique.push(c);
      if (unique.length === 4) break;
    }
  }

  // Deterministic fallback if candidates collided
  let bump = 1;
  while (unique.length < 4) {
    const numMatch = correct.match(/^-?\d+(\.\d+)?/);
    let fallback: string;
    if (numMatch) {
      const val = Number(numMatch[0]);
      const rest = correct.slice(numMatch[0].length);
      const step = Number.isInteger(val) ? bump : Number((bump * 0.5).toFixed(1));
      fallback = `${bump % 2 === 0 ? val + step : val - step}${rest}`;
    } else {
      fallback = `${correct} (variant ${bump})`;
    }
    if (!seen.has(fallback.trim())) {
      seen.add(fallback.trim());
      unique.push(fallback);
    }
    bump += 1;
  }

  // Deterministic Fisher-Yates shuffle based on id
  let s = hashSeed(id);
  const tagged = unique.map((opt, idx) => ({ opt, isCorrect: idx === 0 }));
  for (let i = 3; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = tagged[i];
    tagged[i] = tagged[j];
    tagged[j] = tmp;
  }

  const correctIndex = tagged.findIndex((t) => t.isCorrect) as 0 | 1 | 2 | 3;
  return {
    options: [tagged[0].opt, tagged[1].opt, tagged[2].opt, tagged[3].opt],
    correctIndex,
  };
}

export interface RawMcqSpec {
  level: QuestionLevel;
  question: string;
  correct: string;
  distractors: string[];
  explanation: string;
}

export function makeQuestion(
  id: string,
  subject: StudySubjectId,
  chapter: string,
  spec: RawMcqSpec
): QuestionBankItem {
  const { options, correctIndex } = buildUniqueOptions(id, spec.correct, spec.distractors);
  return {
    id,
    subject,
    chapter,
    level: spec.level,
    question: spec.question,
    options,
    correctIndex,
    explanation: spec.explanation,
  };
}

/**
 * Interleaves questions across archetype buckets so every page of a chapter mixes topics & difficulty.
 */
export function buildChapterBank(
  prefix: string,
  subject: StudySubjectId,
  chapter: string,
  buckets: RawMcqSpec[][]
): QuestionBankItem[] {
  const interleaved: RawMcqSpec[] = [];
  const maxLen = Math.max(...buckets.map((b) => b.length), 0);
  for (let i = 0; i < maxLen; i++) {
    for (let b = 0; b < buckets.length; b++) {
      if (i < buckets[b].length) {
        interleaved.push(buckets[b][i]);
      }
    }
  }
  return interleaved.map((spec, idx) =>
    makeQuestion(`${prefix}_${String(idx + 1).padStart(3, '0')}`, subject, chapter, spec)
  );
}
