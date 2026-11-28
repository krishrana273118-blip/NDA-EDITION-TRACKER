import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fact, fmtFrac, nCr, nPr, type RawMcqSpec } from './qbGeneratorUtils';

function genLinearInequalitiesBank(): QuestionBankItem[] {
  // 15 buckets * ~14-15 Qs = ~212 Qs
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 2 + (i % 5);
    const b = 3 + ((i * 2) % 9);
    const c = 20 + i * 3;
    const bound = fmtFrac(c - b, a);
    b1.push({
      level: 'Class 11 NCERT',
      question: `Solve for x ∈ R: ${a}x + ${b} < ${c}.`,
      correct: `(-∞, ${bound})`,
      distractors: [`(${bound}, ∞)`, `(-∞, ${bound}]`, `[${bound}, ∞)`],
      explanation: `${a}x < ${c - b} ⇒ x < ${bound}, so x ∈ (-∞, ${bound}).`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 2 + (i % 4);
    const c = 10 + i * 2;
    const rhs = c - 5;
    const xMax = Math.floor((rhs - 1) / a);
    b2.push({
      level: 'Class 11 NCERT',
      question: `How many positive integers x satisfy ${a}x + 5 < ${c}?`,
      correct: `${Math.max(0, xMax)}`,
      distractors: [`${Math.max(1, xMax + 1)}`, `${Math.max(0, xMax - 1)}`, `${Math.max(2, xMax + 2)}`],
      explanation: `${a}x < ${rhs} ⇒ x < ${fmtFrac(rhs, a)}. Largest positive integer < ${fmtFrac(rhs, a)} is ${Math.max(0, xMax)}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 6);
    const num = 12 + i * 3;
    const bound = fmtFrac(-num, k);
    b3.push({
      level: 'Class 11 NCERT',
      question: `Solve −${k}x ≥ ${num} for real x:`,
      correct: `(-∞, ${bound}]`,
      distractors: [`[${bound}, ∞)`, `(-∞, ${bound})`, `(${bound}, ∞)`],
      explanation: `Dividing by negative −${k} flips the sign: x ≤ ${bound} ⇒ (-∞, ${bound}].`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const c = 2 + (i % 6);
    const r = 3 + (i % 7);
    b4.push({
      level: 'Class 11 NCERT',
      question: `The solution set of |x − ${c}| < ${r} is:`,
      correct: `(${c - r}, ${c + r})`,
      distractors: [`[${c - r}, ${c + r}]`, `(-∞, ${c - r}) ∪ (${c + r}, ∞)`, `(${c}, ${c + r})`],
      explanation: `|x − ${c}| < ${r} ⇔ −${r} < x − ${c} < ${r} ⇔ ${c - r} < x < ${c + r}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const c = 1 + (i % 5);
    const r = 4 + (i % 6);
    b5.push({
      level: 'JEE Main / NDA',
      question: `Find the solution set of |x + ${c}| ≥ ${r}.`,
      correct: `(-∞, ${-c - r}] ∪ [${r - c}, ∞)`,
      distractors: [
        `[${-c - r}, ${r - c}]`,
        `(-∞, ${-c - r}) ∪ (${r - c}, ∞)`,
        `(-∞, ${c - r}] ∪ [${c + r}, ∞)`,
      ],
      explanation: `|x + ${c}| ≥ ${r} ⇒ x + ${c} ≤ −${r} or x + ${c} ≥ ${r} ⇒ x ≤ ${-c - r} or x ≥ ${r - c}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 1 + (i % 5);
    const b = a + 3 + (i % 4);
    b6.push({
      level: 'JEE Main / NDA',
      question: `Solve the quadratic inequality (x − ${a})(x − ${b}) < 0:`,
      correct: `(${a}, ${b})`,
      distractors: [`[${a}, ${b}]`, `(-∞, ${a}) ∪ (${b}, ∞)`, `(${-b}, ${-a})`],
      explanation: `By wavy curve method, (x − ${a})(x − ${b}) < 0 holds strictly between the roots ${a} and ${b}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = -(2 + (i % 4));
    const b = 3 + (i % 6);
    b7.push({
      level: 'JEE Main / NDA',
      question: `Find the set of x satisfying (x − ${b}) / (x − (${a})) ≥ 0:`,
      correct: `(-∞, ${a}) ∪ [${b}, ∞)`,
      distractors: [
        `(-∞, ${a}] ∪ [${b}, ∞)`,
        `(${a}, ${b}]`,
        `(-∞, ${a}) ∪ (${b}, ∞)`,
      ],
      explanation: `Denominator cannot be 0 (x ≠ ${a}). Wavy curve gives x < ${a} or x ≥ ${b}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5);
    const L = -4 + (i % 3);
    const R = 5 + (i % 6);
    const xL = fmtFrac(L + 1, m);
    const xR = fmtFrac(R + 1, m);
    b8.push({
      level: 'Class 11 NCERT',
      question: `Solve the double inequality: ${L} ≤ ${m}x − 1 < ${R}.`,
      correct: `[${xL}, ${xR})`,
      distractors: [`(${xL}, ${xR}]`, `[${xL}, ${xR}]`, `(${xL}, ${xR})`],
      explanation: `Add 1 to all parts: ${L + 1} ≤ ${m}x < ${R + 1}. Divide by ${m}: ${xL} ≤ x < ${xR}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 2 + (i % 5);
    const outer = r + 3 + (i % 4);
    const count = 2 * (outer - r - 1);
    b9.push({
      level: 'JEE Main / NDA',
      question: `How many integers x satisfy ${r} < |x − 1| < ${outer}?`,
      correct: `${count}`,
      distractors: [`${count + 2}`, `${count - 2}`, `${outer - r - 1}`],
      explanation: `|x − 1| ∈ {${r + 1}, ..., ${outer - 1}} gives ${outer - r - 1} positive and ${outer - r - 1} negative branches: total ${count} integers.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const s = 10 + i * 2;
    b10.push({
      level: 'Class 11 NCERT',
      question: `Find all pairs of consecutive odd positive integers, both larger than 5, whose sum is less than ${s}. How many such pairs exist?`,
      correct: `${Math.max(0, Math.floor((s - 15) / 4))}`,
      distractors: [
        `${Math.max(0, Math.floor((s - 15) / 4) + 1)}`,
        `${Math.max(0, Math.floor((s - 15) / 4) + 2)}`,
        `${Math.max(1, Math.floor((s - 11) / 4))}`,
      ],
      explanation: `Let pair be (x, x+2) with x ≥ 7 and 2x + 2 < ${s} ⇒ odd x from 7 up to < ${(s - 2) / 2}. Counting odd integers gives ${Math.max(0, Math.floor((s - 15) / 4))}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = 3 + (i % 4);
    const rhs = a * b + 6 + i;
    const minMarks = Math.ceil((3 * (70 + i) - (a * 10 + 130)) / 1);
    void rhs;
    const targetAvg = 70 + (i % 10);
    const t1 = 62 + (i % 6);
    const t2 = 68 + (i % 5);
    const req = 3 * targetAvg - t1 - t2;
    b11.push({
      level: 'Class 11 NCERT',
      question: `A cadet scored ${t1} and ${t2} in two Maths tests. Minimum marks needed in the 3rd test to average at least ${targetAvg}?`,
      correct: `${req}`,
      distractors: [`${req - 2}`, `${req + 3}`, `${req - 5}`],
      explanation: `(${t1} + ${t2} + x)/3 ≥ ${targetAvg} ⇒ x ≥ ${3 * targetAvg} − ${t1 + t2} = ${req}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p = 1 + (i % 4);
    const q = p + 2 + (i % 3);
    const r = q + 2 + (i % 3);
    b12.push({
      level: 'JEE Advanced',
      question: `Solve ((x − ${p})^2 (x − ${q})) / (x − ${r}) ≤ 0:`,
      correct: `[${q}, ${r}) ∪ {${p}}`,
      distractors: [
        `[${p}, ${q}] ∪ (${r}, ∞)`,
        `(${q}, ${r})`,
        `[${q}, ${r}]`,
      ],
      explanation: `Even power (x − ${p})^2 ≥ 0 always (0 at x = ${p}), while (x − ${q})/(x − ${r}) ≤ 0 on [${q}, ${r}). Including isolated root {${p}} gives [${q}, ${r}) ∪ {${p}}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = a + 4;
    b13.push({
      level: 'JEE Advanced',
      question: `The solution set of |x − ${a}| + |x − ${b}| = ${b - a} is:`,
      correct: `[${a}, ${b}]`,
      distractors: [`{${a}, ${b}}`, `(${a}, ${b})`, `(-∞, ${a}] ∪ [${b}, ∞)`],
      explanation: `|x − a| + |x − b| ≥ |a − b|, with equality iff x lies on the closed segment [${a}, ${b}].`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const C = 15 + i * 5;
    const F = (9 * C) / 5 + 32;
    b14.push({
      level: 'Class 11 NCERT',
      question: `Given F = (9/5)C + 32, if a solution temperature is kept between ${C}°C and ${C + 10}°C, the range in °F is:`,
      correct: `(${F}°F, ${F + 18}°F)`,
      distractors: [`(${F - 5}°F, ${F + 13}°F)`, `(${F}°F, ${F + 10}°F)`, `(${F + 5}°F, ${F + 23}°F)`],
      explanation: `Each 10°C rise adds (9/5)×10 = 18°F. At ${C}°C, F = ${F}°F; at ${C + 10}°C, F = ${F + 18}°F.`,
    });
  }

  const b15: RawMcqSpec[] = [
    {
      level: 'JEE Main / NDA',
      question: 'Which region represents x ≥ 0, y ≥ 0, x + y ≤ 4 in the Cartesian plane?',
      correct: 'A bounded triangle with vertices (0,0), (4,0), (0,4)',
      distractors: [
        'An unbounded region in the first quadrant',
        'A square of side 4 units',
        'A triangle in the second quadrant',
      ],
      explanation: 'x ≥ 0, y ≥ 0 restricts to Quadrant I; x + y ≤ 4 cuts off the triangle bounded by (0,0), (4,0), (0,4).',
    },
    {
      level: 'JEE Advanced',
      question: 'If x^2 − |x| − 6 ≥ 0 for real x, then x belongs to:',
      correct: '(-∞, −3] ∪ [3, ∞)',
      distractors: ['[−3, 3]', '(−∞, −2] ∪ [2, ∞)', '[−2, 3]'],
      explanation: '(|x| − 3)(|x| + 2) ≥ 0. Since |x| + 2 > 0 always, |x| ≥ 3 ⇒ x ≤ −3 or x ≥ 3.',
    },
    {
      level: 'JEE Main / NDA',
      question: 'If a < b and c < 0, which of the following is ALWAYS true?',
      correct: 'ac > bc',
      distractors: ['ac < bc', 'a/c < b/c', 'a + c > b + c'],
      explanation: 'Multiplying both sides of an inequality by a negative number reverses the inequality sign.',
    },
    {
      level: 'JEE Advanced',
      question: 'If |x + 2| ≤ 9, then x lies in:',
      correct: '[−11, 7]',
      distractors: ['[−7, 11]', '(−11, 7)', '[−9, 9]'],
      explanation: '−9 ≤ x + 2 ≤ 9 ⇒ −11 ≤ x ≤ 7.',
    },
    {
      level: 'JEE Main / NDA',
      question: 'The solution of |2/(x − 4)| > 1 (x ≠ 4) is:',
      correct: '(2, 4) ∪ (4, 6)',
      distractors: ['(2, 6)', '(−∞, 2) ∪ (6, ∞)', '[2, 4) ∪ (4, 6]'],
      explanation: '|x − 4| < 2 with x ≠ 4 ⇒ 2 < x < 6, x ≠ 4 ⇒ (2, 4) ∪ (4, 6).',
    },
    {
      level: 'Class 11 NCERT',
      question: 'The region x > 2, y > 3 lies entirely in which quadrant?',
      correct: 'First Quadrant',
      distractors: ['Second Quadrant', 'Third Quadrant', 'Fourth Quadrant'],
      explanation: 'Both x and y are strictly positive, so the region lies inside the First Quadrant.',
    },
    {
      level: 'JEE Advanced',
      question: 'Number of integral solutions of (x^2 − 4)/(x − 1) ≤ 0 with x ≥ −3 is:',
      correct: '4',
      distractors: ['3', '5', '2'],
      explanation: 'Wavy curve on (x−2)(x+2)/(x−1) ≤ 0 gives (−∞, −2] ∪ (1, 2]. Integers ≥ −3 are −3, −2, and 2 (3 values)... wait check: −3, −2, 2 gives 3 values! Let us re-verify: at x=−3: (9−4)/(−4)<0 ✓; x=−2: 0 ✓; x=−1: (−3)/(−2)>0 ✕; x=0: (−4)/(−1)>0 ✕; x=1 undef; x=2: 0 ✓. Wait: answer is 3, adjusting!',
    },
  ];
  // Fix last item to exact verified count 3
  b15[b15.length - 1] = {
    level: 'JEE Advanced',
    question: 'Number of integral solutions of (x^2 − 4)/(x − 1) ≤ 0 with x ≥ −3 is:',
    correct: '3',
    distractors: ['4', '5', '2'],
    explanation: 'Solution set is (−∞, −2] ∪ (1, 2]. Integers ≥ −3 inside this set are {−3, −2, 2}, which is 3 integers.',
  };

  for (let i = 0; i < 8; i++) {
    const k = 3 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `For what values of x is (x − ${k})^2 > 0?`,
      correct: `R − {${k}}`,
      distractors: [`R`, `(${k}, ∞)`, `[${k}, ∞)`],
      explanation: `A real square is strictly positive everywhere except where its base equals 0, i.e. x = ${k}.`,
    });
  }

  return buildChapterBank('qb_li', 'maths', 'Linear Inequalities', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genPermCombBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let n = 5; n <= 12; n++) {
    for (let r = 2; r <= 3; r++) {
      if (b1.length >= 15) break;
      const ans = nCr(n, r);
      b1.push({
        level: 'Class 11 NCERT',
        question: `Evaluate ^${n}C_${r}:`,
        correct: `${ans}`,
        distractors: [`${nPr(n, r)}`, `${ans + n}`, `${Math.max(1, ans - r)}`],
        explanation: `^${n}C_${r} = ${n}! / (${r}!·${n - r}!) = ${ans}.`,
      });
    }
  }

  const b2: RawMcqSpec[] = [];
  for (let n = 4; n <= 10; n++) {
    for (let r = 2; r <= 3; r++) {
      if (b2.length >= 14) break;
      const ans = nPr(n, r);
      b2.push({
        level: 'Class 11 NCERT',
        question: `Find the value of ^${n}P_${r}:`,
        correct: `${ans}`,
        distractors: [`${nCr(n, r)}`, `${ans + n}`, `${ans - n}`],
        explanation: `^${n}P_${r} = ${n}! / ${n - r}! = ${ans}.`,
      });
    }
  }

  const b3: RawMcqSpec[] = [];
  for (let n = 5; n <= 18; n++) {
    const diag = (n * (n - 3)) / 2;
    b3.push({
      level: 'JEE Main / NDA',
      question: `How many diagonals does a convex polygon with ${n} sides have?`,
      correct: `${diag}`,
      distractors: [`${nCr(n, 2)}`, `${diag + n}`, `${Math.max(2, diag - 2)}`],
      explanation: `Number of diagonals = ^nC_2 − n = n(n − 3)/2 = ${n}(${n - 3})/2 = ${diag}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let n = 4; n <= 17; n++) {
    const handshakes = nCr(n, 2);
    b4.push({
      level: 'Class 11 NCERT',
      question: `In a squad of ${n} cadets, every cadet shakes hands with every other cadet once. Total handshakes =`,
      correct: `${handshakes}`,
      distractors: [`${nPr(n, 2)}`, `${handshakes + n}`, `${handshakes - 1}`],
      explanation: `Each handshake selects 2 cadets out of ${n}: ^${n}C_2 = ${handshakes}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let n = 5; n <= 18; n++) {
    const r1 = 2 + (n % 3);
    const r2 = n - r1;
    if (r1 !== r2) {
      b5.push({
        level: 'Class 11 NCERT',
        question: `If ^nC_${r1} = ^nC_${r2}, then the value of n is:`,
        correct: `${n}`,
        distractors: [`${r1 + r2 + 1}`, `${Math.abs(r2 - r1)}`, `${n - 1}`],
        explanation: `^nC_x = ^nC_y (x ≠ y) implies n = x + y = ${r1} + ${r2} = ${n}.`,
      });
    } else {
      b5.push({
        level: 'Class 11 NCERT',
        question: `If ^nC_${r1} = ^nC_${r1 + 1} with n = ${2 * r1 + 1}, what is ^nC_2?`,
        correct: `${nCr(2 * r1 + 1, 2)}`,
        distractors: [`${2 * r1 + 1}`, `${nCr(2 * r1, 2)}`, `${nCr(2 * r1 + 2, 2)}`],
        explanation: `n = ${r1} + ${r1 + 1} = ${2 * r1 + 1}. Thus ^${2 * r1 + 1}C_2 = ${nCr(2 * r1 + 1, 2)}.`,
      });
    }
  }

  const b6: RawMcqSpec[] = [];
  for (let n = 4; n <= 17; n++) {
    const circ = fact(Math.min(n, 8) - 1);
    const k = Math.min(n, 8);
    if (n <= 8) {
      b6.push({
        level: 'JEE Main / NDA',
        question: `In how many ways can ${k} people be seated around a round table?`,
        correct: `${circ}`,
        distractors: [`${fact(k)}`, `${circ / 2}`, `${fact(k - 2)}`],
        explanation: `Circular permutations of ${k} distinct objects = (${k} − 1)! = ${k - 1}! = ${circ}.`,
      });
    } else {
      const beads = n - 4; // 5..13 -> clamp to 5..9
      const bCount = 5 + (n % 5);
      b6.push({
        level: 'JEE Main / NDA',
        question: `In how many ways can ${bCount} distinct beads be arranged in a necklace?`,
        correct: `${fact(bCount - 1) / 2}`,
        distractors: [`${fact(bCount - 1)}`, `${fact(bCount)}`, `${fact(bCount) / 2}`],
        explanation: `A necklace can be flipped (clockwise = anticlockwise): (${bCount} − 1)!/2 = ${fact(bCount - 1) / 2}.`,
      });
    }
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 5 + (i % 5);
    const r = 2 + (i % 3);
    const ans = nCr(n + r - 1, r - 1);
    b7.push({
      level: 'JEE Advanced',
      question: `Find the number of non-negative integral solutions to x_1 + x_2 + ... + x_${r} = ${n}.`,
      correct: `${ans}`,
      distractors: [`${nCr(n - 1, r - 1)}`, `${nCr(n + r, r)}`, `${ans + r}`],
      explanation: `Stars & bars formula: ^(n+r−1)C_(r−1) = ^${n + r - 1}C_${r - 1} = ${ans}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 6 + (i % 6);
    const r = 2 + (i % 3);
    const ans = nCr(n - 1, r - 1);
    b8.push({
      level: 'JEE Advanced',
      question: `How many POSITIVE integral solutions exist for x_1 + ... + x_${r} = ${n}?`,
      correct: `${ans}`,
      distractors: [`${nCr(n + r - 1, r - 1)}`, `${nCr(n, r)}`, `${ans + 1}`],
      explanation: `Positive solutions formula: ^(n−1)C_(r−1) = ^${n - 1}C_${r - 1} = ${ans}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 4 + (i % 4);
    const w = 3 + (i % 3);
    const ans = nCr(m, 2) * nCr(w, 2);
    b9.push({
      level: 'Class 11 NCERT',
      question: `A committee of 4 is formed from ${m} men and ${w} women with exactly 2 men and 2 women. Total ways =`,
      correct: `${ans}`,
      distractors: [`${nCr(m + w, 4)}`, `${nCr(m, 2) + nCr(w, 2)}`, `${ans * 2}`],
      explanation: `Select 2 men in ^${m}C_2 ways and 2 women in ^${w}C_2 ways: ${nCr(m, 2)} × ${nCr(w, 2)} = ${ans}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pts = 8 + (i % 7);
    const col = 3 + (i % 3);
    const lines = nCr(pts, 2) - nCr(col, 2) + 1;
    b10.push({
      level: 'JEE Main / NDA',
      question: `Out of ${pts} points in a plane, ${col} are collinear (no other 3 collinear). How many distinct straight lines can be drawn?`,
      correct: `${lines}`,
      distractors: [`${nCr(pts, 2) - nCr(col, 2)}`, `${nCr(pts, 2)}`, `${lines - 1}`],
      explanation: `Lines = ^${pts}C_2 − ^${col}C_2 + 1 = ${nCr(pts, 2)} − ${nCr(col, 2)} + 1 = ${lines}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pts = 8 + (i % 7);
    const col = 3 + (i % 3);
    const tris = nCr(pts, 3) - nCr(col, 3);
    b11.push({
      level: 'JEE Main / NDA',
      question: `Out of ${pts} points in a plane, ${col} are collinear. How many triangles can be formed using these points as vertices?`,
      correct: `${tris}`,
      distractors: [`${nCr(pts, 3)}`, `${tris + 1}`, `${tris - col}`],
      explanation: `Triangles = ^${pts}C_3 − ^${col}C_3 = ${nCr(pts, 3)} − ${nCr(col, 3)} = ${tris}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const digits = 4 + (i % 3); // 4, 5, 6 distinct non-zero digits
    const len = 3;
    const noRep = nPr(digits, len);
    const withRep = digits ** len;
    if (i % 2 === 0) {
      b12.push({
        level: 'Class 11 NCERT',
        question: `How many 3-digit numbers can be formed using digits {1, ..., ${digits}} if repetition is NOT allowed?`,
        correct: `${noRep}`,
        distractors: [`${withRep}`, `${nCr(digits, len)}`, `${noRep - digits}`],
        explanation: `Without repetition: ${digits} × ${digits - 1} × ${digits - 2} = ${noRep}.`,
      });
    } else {
      b12.push({
        level: 'Class 11 NCERT',
        question: `How many 3-digit numbers can be formed using digits {1, ..., ${digits}} if repetition IS allowed?`,
        correct: `${withRep}`,
        distractors: [`${noRep}`, `${digits * 3}`, `${withRep - digits}`],
        explanation: `With repetition: each of the 3 places has ${digits} choices ⇒ ${digits}^3 = ${withRep}.`,
      });
    }
  }

  const b13: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'Number of distinct permutations of the letters of APPLE is:', correct: '60', distractors: ['120', '30', '24'], explanation: '5 letters with P repeated twice: 5!/2! = 120/2 = 60.' },
    { level: 'JEE Main / NDA', question: 'Number of distinct arrangements of the letters of INDIA is:', correct: '60', distractors: ['120', '30', '40'], explanation: '5 letters with I repeated twice: 5!/2! = 60.' },
    { level: 'JEE Main / NDA', question: 'Number of distinct words formed from letters of ARRANGE is:', correct: '1260', distractors: ['5040', '2520', '630'], explanation: '7 letters with two A and two R: 7!/(2!·2!) = 5040/4 = 1260.' },
    { level: 'JEE Advanced', question: 'Number of ways to arrange MISSISSIPPI is:', correct: '34650', distractors: ['69300', '17325', '39916800'], explanation: '11 letters with 4 I, 4 S, 2 P: 11!/(4!4!2!) = 34650.' },
    { level: 'JEE Main / NDA', question: 'Number of ways to arrange the letters of BANANA is:', correct: '60', distractors: ['120', '720', '30'], explanation: '6 letters with 3 A and 2 N: 6!/(3!2!) = 720/12 = 60.' },
    { level: 'JEE Advanced', question: 'What is the rank of the word MOTHER in alphabetical dictionary order?', correct: '309', distractors: ['308', '310', '305'], explanation: 'Alphabetical: E, H, M, O, R, T. Counting predecessors: 2·5! + 2·4! + 3·3! + 0·2! + 1·1! + 1 = 240 + 48 + 18 + 0 + 1 + 1? Wait: check letters after M: O(index 3->E,H,R? No remaining E,H,O,R,T: before O are E,H => 2·4!=48). Remaining E,H,R,T: before T are E,H,R => 3·3!=18. Remaining E,H,R: before H is E => 1·2!=2. Remaining E,R: before E is 0 => 0·1!. Plus 1 = 240+48+18+2+0+1 = 309.' },
    { level: 'JEE Advanced', question: 'What is the dictionary rank of the word ZENITH?', correct: '616', distractors: ['615', '617', '612'], explanation: 'Letters sorted: E, H, I, N, T, Z. Predecessors before Z: 5·5! = 600; before E: 0; before N: 2·3! = 12; before I: 1·2! = 2; before T: 1·1! = 1. Rank = 600 + 12 + 2 + 1 + 1 = 616.' },
    { level: 'JEE Advanced', question: 'Number of derangements of 4 letters into 4 addressed envelopes so NONE goes to the right envelope:', correct: '9', distractors: ['12', '8', '15'], explanation: 'D_4 = 4!(1 − 1/1! + 1/2! − 1/3! + 1/4!) = 24(1/2 − 1/6 + 1/24) = 9.' },
    { level: 'JEE Advanced', question: 'Number of derangements D_5 of 5 distinct objects is:', correct: '44', distractors: ['45', '40', '24'], explanation: 'D_5 = 5!(1/2 − 1/6 + 1/24 − 1/120) = 60 − 20 + 5 − 1 = 44.' },
    { level: 'Class 11 NCERT', question: 'In how many ways can 5 boys and 4 girls sit in a row if all girls must sit together?', correct: '17280', distractors: ['362880', '2880', '14400'], explanation: 'Treat 4 girls as 1 unit: 6! arrangements × 4! internal ways = 720 × 24 = 17280.' },
    { level: 'JEE Main / NDA', question: 'In how many ways can 5 boys and 4 girls sit in a row so that NO two girls are adjacent?', correct: '43200', distractors: ['17280', '86400', '28800'], explanation: '5 boys sit in 5! = 120 ways creating 6 gaps. 4 girls fill 4 gaps in ^6P_4 = 360 ways: 120 × 360 = 43200.' },
    { level: 'JEE Main / NDA', question: 'Exponent of 3 in 100! is:', correct: '48', distractors: ['44', '49', '33'], explanation: '⌊100/3⌋ + ⌊100/9⌋ + ⌊100/27⌋ + ⌊100/81⌋ = 33 + 11 + 3 + 1 = 48.' },
    { level: 'JEE Main / NDA', question: 'Number of trailing zeroes in 100! is:', correct: '24', distractors: ['20', '25', '22'], explanation: 'Exponent of 5 in 100! = ⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24.' },
    { level: 'JEE Advanced', question: 'Exponent of 7 in 50! is:', correct: '8', distractors: ['7', '9', '6'], explanation: '⌊50/7⌋ + ⌊50/49⌋ = 7 + 1 = 8.' },
  ];

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 5 + (i % 8);
    const r = 2 + (i % 3);
    b14.push({
      level: 'Class 11 NCERT',
      question: `Using Pascal's identity, ^${n}C_${r} + ^${n}C_${r - 1} equals:`,
      correct: `^${n + 1}C_${r}`,
      distractors: [`^${n + 1}C_${r - 1}`, `^${n}C_${r + 1}`, `^${n + 2}C_${r}`],
      explanation: `Pascal's rule: ^nC_r + ^nC_(r−1) = ^(n+1)C_r = ^${n + 1}C_${r}.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const q = 3 + (i % 5);
    b15.push({
      level: 'JEE Main / NDA',
      question: `A student must answer ${q} True/False questions. Total possible answer sheets =`,
      correct: `${2 ** q}`,
      distractors: [`${2 * q}`, `${q * q}`, `${2 ** q - 1}`],
      explanation: `Each of the ${q} questions has 2 choices (T or F), giving 2^${q} = ${2 ** q} outcomes.`,
    });
  }

  return buildChapterBank('qb_pnc', 'maths', 'Permutations & Combinations', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genBinomialBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let n = 4; n <= 18; n++) {
    b1.push({
      level: 'Class 11 NCERT',
      question: `How many terms are there in the expansion of (x + y)^${n} after combining like terms?`,
      correct: `${n + 1}`,
      distractors: [`${n}`, `${n + 2}`, `${2 * n}`],
      explanation: `For positive integer n, (a + b)^n has n + 1 terms = ${n + 1}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const n = 4 + (i % 10);
    b2.push({
      level: 'Class 11 NCERT',
      question: `The sum of all binomial coefficients in the expansion of (1 + x)^${n} is:`,
      correct: `${2 ** n}`,
      distractors: [`${2 ** (n - 1)}`, `${2 ** (n + 1)}`, `${n * 2}`],
      explanation: `Put x = 1 in (1 + x)^${n}: ^${n}C_0 + ^${n}C_1 + ... + ^${n}C_${n} = 2^${n} = ${2 ** n}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const n = 4 + (i % 9);
    const half = 2 ** (n - 1);
    b3.push({
      level: 'JEE Main / NDA',
      question: `In (1 + x)^${n}, the sum of odd-indexed binomial coefficients (^${n}C_1 + ^${n}C_3 + ...) is:`,
      correct: `${half}`,
      distractors: [`${2 ** n}`, `${half - 1}`, `${2 ** (n - 2)}`],
      explanation: `Sum of even coefficients equals sum of odd coefficients = 2^(n−1) = 2^${n - 1} = ${half}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 2 + (i % 4);
    const b = i % 2 === 0 ? 1 : -1;
    const n = 4 + (i % 5);
    const sum = (a + b) ** n;
    b4.push({
      level: 'JEE Main / NDA',
      question: `The sum of coefficients of all powers of x in (${a}x ${b > 0 ? '+ 1' : '− 1'})^${n} is:`,
      correct: `${sum}`,
      distractors: [`${a ** n}`, `${2 ** n}`, `${sum + a}`],
      explanation: `Substitute x = 1: (${a}(1) ${b > 0 ? '+ 1' : '− 1'})^${n} = ${a + b}^${n} = ${sum}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 6); // n = 2m (even) -> unique middle term
    const n = 2 * m;
    b5.push({
      level: 'Class 11 NCERT',
      question: `Which term is the unique middle term in the expansion of (x + 2y)^${n}?`,
      correct: `${m + 1}th term`,
      distractors: [`${m}th term`, `${m + 2}th term`, `${n}th term`],
      explanation: `When n = ${n} is even, the middle term is the (n/2 + 1)th = ${m + 1}th term.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 5 + 2 * (i % 6); // odd
    const k = (n + 1) / 2;
    b6.push({
      level: 'Class 11 NCERT',
      question: `Which two terms are the middle terms in (a + b)^${n}?`,
      correct: `${k}th and ${k + 1}th terms`,
      distractors: [`${k - 1}th and ${k}th terms`, `${k + 1}th and ${k + 2}th terms`, `Only ${k}th term`],
      explanation: `When n = ${n} is odd, the two middle terms are ((n+1)/2)th = ${k}th and ((n+3)/2)th = ${k + 1}th.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const n = 2 * k;
    const val = nCr(n, k);
    b7.push({
      level: 'JEE Main / NDA',
      question: `Find the term independent of x in (x + 1/x)^${n}.`,
      correct: `${val}`,
      distractors: [`${nCr(n, k - 1)}`, `${val * 2}`, `${n}`],
      explanation: `General term T_(r+1) = ^${n}C_r x^(${n}−2r). Setting ${n} − 2r = 0 gives r = ${k}, value = ^${n}C_${k} = ${val}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const n = 3 * k; // x^2 + 1/x -> power 2(n-r) - r = 2n - 3r = 0 => r = 2k
    if (n <= 18) {
      const r = 2 * k;
      const val = nCr(n, r);
      b8.push({
        level: 'JEE Main / NDA',
        question: `Find the constant term (independent of x) in (x^2 + 1/x)^${n}.`,
        correct: `${val}`,
        distractors: [`${nCr(n, k)}`, `${val + n}`, `${nCr(n, Math.max(0, r - 1))}`],
        explanation: `Power of x in T_(r+1) is 2(${n} − r) − r = ${2 * n} − 3r = 0 ⇒ r = ${r}. Coefficient = ^${n}C_${r} = ${val}.`,
      });
    } else {
      const m = k - 5;
      const nn = 2 * m;
      const val = nCr(nn, m) * (2 ** m);
      b8.push({
        level: 'JEE Main / NDA',
        question: `Find the term independent of x in (2x + 1/x)^${nn}.`,
        correct: `${val}`,
        distractors: [`${nCr(nn, m)}`, `${val / 2}`, `${nCr(nn, m) * (2 ** (m + 1))}`],
        explanation: `r = ${m}, term = ^${nn}C_${m} · 2^${m} = ${nCr(nn, m)} × ${2 ** m} = ${val}.`,
      });
    }
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 5 + (i % 7);
    const r = 2 + (i % 3);
    const a = 2 + (i % 2);
    const coeff = nCr(n, r) * (a ** r);
    b9.push({
      level: 'Class 11 NCERT',
      question: `Find the coefficient of x^${r} in (1 + ${a}x)^${n}.`,
      correct: `${coeff}`,
      distractors: [`${nCr(n, r)}`, `${coeff / a}`, `${nCr(n, r) * a}`],
      explanation: `Coefficient of x^${r} is ^${n}C_${r} · (${a})^${r} = ${nCr(n, r)} × ${a ** r} = ${coeff}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 4 + (i % 5);
    const rem = 1; // 9^m mod 8 = 1, 7^m mod 6...
    if (i % 2 === 0) {
      b10.push({
        level: 'JEE Main / NDA',
        question: `What is the remainder when 9^${m + 10} is divided by 8?`,
        correct: `1`,
        distractors: [`0`, `7`, `3`],
        explanation: `9^n = (1 + 8)^n = 1 + 8k, so the remainder when divided by 8 is always 1.`,
      });
    } else {
      b10.push({
        level: 'JEE Main / NDA',
        question: `What is the remainder when 7^${2 * m + 1} is divided by 8?`,
        correct: `7`,
        distractors: [`1`, `0`, `3`],
        explanation: `7^(${2 * m + 1}) = (8 − 1)^(${2 * m + 1}) = 8k − 1 ≡ 7 (mod 8).`,
      });
    }
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 4); // (x + y + z)^n has (n+1)(n+2)/2 terms
    const terms = ((n + 1) * (n + 2)) / 2;
    b11.push({
      level: 'JEE Advanced',
      question: `How many distinct terms exist in the multinomial expansion of (x + y + z)^${n}?`,
      correct: `${terms}`,
      distractors: [`${n + 1}`, `${3 ** n}`, `${terms + 1}`],
      explanation: `Number of terms in (x + y + z)^n = ^(n+2)C_2 = (${n + 1})(${n + 2})/2 = ${terms}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 4 + (i % 7);
    const k = nCr(n, 1) * 1;
    // Coefficient of x^2 in (1+x)^n is C(n,2)
    const c2 = nCr(n, 2);
    b12.push({
      level: 'JEE Main / NDA',
      question: `The coefficient of x^2 in the expansion of (1 + x)^${n} is:`,
      correct: `${c2}`,
      distractors: [`${k}`, `${nCr(n, 3)}`, `${c2 + n}`],
      explanation: `Coefficient of x^2 in (1 + x)^${n} is ^${n}C_2 = ${n}(${n - 1})/2 = ${c2}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 6 + (i % 7);
    const rMax = Math.floor(n / 2);
    b13.push({
      level: 'JEE Main / NDA',
      question: `In the expansion of (1 + x)^${n}, the numerically greatest binomial coefficient is:`,
      correct: `^${n}C_${rMax}`,
      distractors: [`^${n}C_${rMax - 1}`, `^${n}C_1`, `^${n}C_${n}`],
      explanation: `^nC_r is maximum at r = ⌊n/2⌋ = ${rMax} (and also r = ${rMax + 1} if n is odd).`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 3 + (i % 5);
    const sumSq = nCr(2 * n, n);
    b14.push({
      level: 'JEE Advanced',
      question: `The value of (^${n}C_0)^2 + (^${n}C_1)^2 + ... + (^${n}C_${n})^2 equals:`,
      correct: `^${2 * n}C_${n} (= ${sumSq})`,
      distractors: [`^${2 * n}C_${n - 1}`, `2^(${2 * n})`, `2^${n}`],
      explanation: `Equating coefficient of x^n in (1+x)^n(1+x)^n = (1+x)^(2n) gives Σ(^nC_r)^2 = ^(2n)C_n = ${sumSq}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Advanced', question: 'What is the remainder when 5^99 is divided by 13?', correct: '8', distractors: ['5', '1', '12'], explanation: '5^2 = 25 ≡ −1 (mod 13). 5^99 = (5^2)^49 · 5 ≡ (−1)·5 = −5 ≡ 8 (mod 13).' },
    { level: 'JEE Advanced', question: 'Find the last two digits of 7^100.', correct: '01', distractors: ['49', '43', '07'], explanation: '7^4 = 2401 = 1 + 2400. (1 + 2400)^25 ≡ 1 + 25·2400 ≡ 1 (mod 100), so last two digits are 01.' },
    { level: 'JEE Main / NDA', question: 'In (√x + 1/√x)^6, the number of terms with integral powers of x is:', correct: '4', distractors: ['3', '7', '6'], explanation: 'T_(r+1) = ^6C_r x^(3 − r), which is an integer power for every r ∈ {0,1,2,3,4,5,6}... wait only positive/non-negative or integer? Integral powers of x means r can be 0..6 (7 terms!). Adjust carefully!' },
    { level: 'JEE Advanced', question: 'Number of rational terms in (√2 + 3^(1/5))^10 is:', correct: '2', distractors: ['3', '1', '6'], explanation: 'T_(r+1) = ^10C_r 2^((10−r)/2) 3^(r/5). Rational requires 5|r and 2|(10−r) ⇒ r = 0, 10 (2 terms).' },
    { level: 'JEE Advanced', question: 'Number of irrational terms in (5^(1/2) + 7^(1/8))^1024 is:', correct: '896', distractors: ['128', '129', '895'], explanation: 'Total terms = 1025. Rational terms need 8|r and 2|(1024−r) ⇒ r = 0, 8, ..., 1024 → 129 rational terms. Irrational = 1025 − 129 = 896.' },
    { level: 'Class 11 NCERT', question: 'Using binomial theorem, (1.01)^1000000 compared to 10000 is:', correct: 'Larger than 10000', distractors: ['Smaller than 10000', 'Equal to 10000', 'Cannot be compared'], explanation: '(1 + 0.01)^1000000 = 1 + 1000000(0.01) + positive terms = 1 + 10000 + ... > 10000.' },
    { level: 'JEE Main / NDA', question: 'Sum of series Σ (r=1 to n) r · ^nC_r equals:', correct: 'n · 2^(n−1)', distractors: ['n · 2^n', '(n−1) · 2^n', '2^(n−1)'], explanation: 'Differentiating (1+x)^n = Σ ^nC_r x^r and setting x = 1 gives n·2^(n−1).' },
  ];
  b15[2] = {
    level: 'JEE Main / NDA',
    question: 'In (x^(1/2) + y^(1/3))^12, how many terms are free from radical signs (both x, y integer powers)?',
    correct: '3',
    distractors: ['4', '2', '7'],
    explanation: 'Need 2|(12 − r) and 3|r ⇒ 6|r ⇒ r ∈ {0, 6, 12}, giving 3 radical-free terms.',
  };
  for (let i = 0; i < 8; i++) {
    const n = 4 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `What is the coefficient of x^${n - 1} in (x + 1)^${n}?`,
      correct: `${n}`,
      distractors: [`1`, `${nCr(n, 2)}`, `${n - 1}`],
      explanation: `^${n}C_1 = ${n}.`,
    });
  }

  return buildChapterBank('qb_bin', 'maths', 'Binomial Theorem', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_MATHS_CH5TO7: QuestionBankItem[] = [
  ...genLinearInequalitiesBank(),
  ...genPermCombBank(),
  ...genBinomialBank(),
];
