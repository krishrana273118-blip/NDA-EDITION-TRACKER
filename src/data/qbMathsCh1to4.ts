import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, nCr, nPr, type RawMcqSpec } from './qbGeneratorUtils';

function genSetsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let n = 1; n <= 14; n++) {
    const tot = 2 ** n;
    const mode = n % 3;
    if (mode === 0) {
      b1.push({
        level: 'Class 11 NCERT',
        question: `If set A has ${n} elements, how many total subsets does A have?`,
        correct: `${tot}`,
        distractors: [`${tot - 1}`, `${2 * n}`, `${n * n}`],
        explanation: `A finite set of n elements has 2^n subsets. Here 2^(${n}) = ${tot}.`,
      });
    } else if (mode === 1) {
      b1.push({
        level: 'Class 11 NCERT',
        question: `How many proper subsets exist for a set containing ${n} distinct elements?`,
        correct: `${tot - 1}`,
        distractors: [`${tot}`, `${tot - 2}`, `${n + 1}`],
        explanation: `Proper subsets exclude the set itself: 2^(${n}) − 1 = ${tot - 1}.`,
      });
    } else {
      b1.push({
        level: 'JEE Main / NDA',
        question: `Find the number of non-empty proper subsets of a set of cardinality ${n}.`,
        correct: `${Math.max(0, tot - 2)}`,
        distractors: [`${tot - 1}`, `${tot}`, `${Math.max(1, tot - 3)}`],
        explanation: `Exclude both φ and the full set: 2^(${n}) − 2 = ${Math.max(0, tot - 2)}.`,
      });
    }
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 16; i++) {
    const a = 18 + ((i * 3) % 25);
    const b = 15 + ((i * 5) % 22);
    const both = 4 + (i % 9);
    const union = a + b - both;
    if (i % 2 === 0) {
      b2.push({
        level: 'Class 11 NCERT',
        question: `In a survey, n(A) = ${a}, n(B) = ${b}, and n(A ∩ B) = ${both}. Find n(A ∪ B).`,
        correct: `${union}`,
        distractors: [`${a + b}`, `${a + b + both}`, `${union - both}`],
        explanation: `n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = ${a} + ${b} − ${both} = ${union}.`,
      });
    } else {
      b2.push({
        level: 'JEE Main / NDA',
        question: `Out of ${union + 6} cadets, ${a} play Football, ${b} play Hockey, and 6 play neither. How many play ONLY Football?`,
        correct: `${a - both}`,
        distractors: [`${both}`, `${b - both}`, `${a}`],
        explanation: `n(F ∪ H) = ${union + 6} − 6 = ${union}. n(F ∩ H) = ${a} + ${b} − ${union} = ${both}. Only Football = ${a} − ${both} = ${a - both}.`,
      });
    }
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 12 + i * 2;
    const b = 10 + ((i * 3) % 17);
    const inter = 3 + (i % 6);
    const sym = a + b - 2 * inter;
    b3.push({
      level: 'JEE Main / NDA',
      question: `If n(A) = ${a}, n(B) = ${b}, and n(A ∩ B) = ${inter}, find n(A Δ B).`,
      correct: `${sym}`,
      distractors: [`${a + b - inter}`, `${a + b}`, `${Math.abs(a - b)}`],
      explanation: `n(A Δ B) = n(A) + n(B) − 2·n(A ∩ B) = ${a} + ${b} − 2(${inter}) = ${sym}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const p1 = 62 + ((i * 2) % 30);
    const p2 = 55 + ((i * 3) % 35);
    const minOv = Math.max(0, p1 + p2 - 100);
    const maxOv = Math.min(p1, p2);
    if (i % 2 === 0) {
      b4.push({
        level: 'JEE Main / NDA',
        question: `In a town, ${p1}% read Paper X and ${p2}% read Paper Y. What is the MINIMUM percentage who read both?`,
        correct: `${minOv}%`,
        distractors: [`${maxOv}%`, `${Math.abs(p1 - p2)}%`, `${Math.min(100, minOv + 10)}%`],
        explanation: `Minimum overlap = max(0, ${p1} + ${p2} − 100) = ${minOv}%.`,
      });
    } else {
      b4.push({
        level: 'JEE Main / NDA',
        question: `If ${p1}% of cadets like Swimming and ${p2}% like Boxing, what is the MAXIMUM percentage liking both?`,
        correct: `${maxOv}%`,
        distractors: [`${minOv}%`, `${100 - maxOv}%`, `${Math.round((p1 + p2) / 2)}%`],
        explanation: `Maximum n(A ∩ B) ≤ min(n(A), n(B)) = ${maxOv}%.`,
      });
    }
  }

  const b5: RawMcqSpec[] = [];
  const mnPairs: [number, number][] = [
    [4, 2], [5, 2], [5, 3], [6, 3], [6, 4], [7, 4], [7, 3], [8, 4], [8, 5], [9, 5], [9, 6], [10, 6], [7, 5], [8, 6],
  ];
  mnPairs.forEach(([m, n], idx) => {
    const diff = 2 ** m - 2 ** n;
    b5.push({
      level: idx % 3 === 0 ? 'JEE Advanced' : 'JEE Main / NDA',
      question: `Two finite sets have m and n elements. Total subsets of the first is ${diff} more than the second. Find m + n.`,
      correct: `${m + n}`,
      distractors: [`${m + n + 1}`, `${m + n - 1}`, `${m * n}`],
      explanation: `2^m − 2^n = ${diff} = 2^(${n})(2^(${m - n}) − 1) ⇒ n = ${n}, m = ${m}, m + n = ${m + n}.`,
    });
  });

  const b6: RawMcqSpec[] = [];
  const divCases: [number, number, number][] = [
    [100, 2, 3], [120, 3, 5], [150, 2, 5], [200, 3, 4], [240, 4, 6],
    [300, 3, 7], [360, 4, 5], [400, 5, 6], [500, 4, 10], [600, 6, 9],
    [180, 2, 7], [210, 3, 10], [250, 5, 8], [320, 4, 7], [450, 6, 15],
  ];
  divCases.forEach(([N, d1, d2], idx) => {
    let a = d1, b = d2;
    while (b) { [a, b] = [b, a % b]; }
    const lcm = (d1 * d2) / a;
    const ans = Math.floor(N / d1) + Math.floor(N / d2) - Math.floor(N / lcm);
    b6.push({
      level: idx % 2 === 0 ? 'JEE Main / NDA' : 'JEE Advanced',
      question: `How many integers from 1 to ${N} are divisible by ${d1} or ${d2}?`,
      correct: `${ans}`,
      distractors: [`${Math.floor(N / d1) + Math.floor(N / d2)}`, `${ans - Math.floor(N / lcm)}`, `${N - ans}`],
      explanation: `LCM = ${lcm}. Count = ⌊${N}/${d1}⌋ + ⌊${N}/${d2}⌋ − ⌊${N}/${lcm}⌋ = ${ans}.`,
    });
  });

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 20 + i, b = 22 + i, c = 18 + i;
    const ab = 6 + (i % 4), bc = 5 + (i % 5), ca = 4 + (i % 3), abc = 2 + (i % 2);
    const total = a + b + c - ab - bc - ca + abc;
    const exactlyTwo = ab + bc + ca - 3 * abc;
    if (i % 2 === 0) {
      b7.push({
        level: 'Class 11 NCERT',
        question: `Given n(A)=${a}, n(B)=${b}, n(C)=${c}, n(A∩B)=${ab}, n(B∩C)=${bc}, n(C∩A)=${ca}, n(A∩B∩C)=${abc}, find n(A∪B∪C).`,
        correct: `${total}`,
        distractors: [`${total - abc}`, `${total - 2 * abc}`, `${a + b + c}`],
        explanation: `n(A∪B∪C) = (${a}+${b}+${c}) − (${ab}+${bc}+${ca}) + ${abc} = ${total}.`,
      });
    } else {
      b7.push({
        level: 'JEE Advanced',
        question: `In a 3-sport group: n(A∩B)=${ab}, n(B∩C)=${bc}, n(C∩A)=${ca}, n(A∩B∩C)=${abc}. How many play EXACTLY two sports?`,
        correct: `${exactlyTwo}`,
        distractors: [`${ab + bc + ca - 2 * abc}`, `${ab + bc + ca}`, `${exactlyTwo + abc}`],
        explanation: `Exactly two = Σn(A∩B) − 3·n(A∩B∩C) = ${exactlyTwo}.`,
      });
    }
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 1; i <= 14; i++) {
    const p = 2 + (i % 4), q = 2 + ((i + 1) % 3);
    if (i % 2 === 0) {
      b8.push({
        level: 'Class 11 NCERT',
        question: `If n(A) = ${p} and n(B) = ${q}, how many elements are in A × B × A?`,
        correct: `${p * q * p}`,
        distractors: [`${p + q + p}`, `${p * q}`, `${2 ** (p * q)}`],
        explanation: `n(A × B × A) = ${p} × ${q} × ${p} = ${p * q * p}.`,
      });
    } else {
      b8.push({
        level: 'JEE Main / NDA',
        question: `If set A has ${p} elements, what is the cardinality of P(P(A))?`,
        correct: `${2 ** (2 ** p)}`,
        distractors: [`${2 ** p}`, `${p * 2 ** p}`, `${2 ** (p + 1)}`],
        explanation: `|P(A)| = 2^${p} = ${2 ** p} ⇒ |P(P(A))| = 2^(${2 ** p}) = ${2 ** (2 ** p)}.`,
      });
    }
  }

  const b9: RawMcqSpec[] = [];
  for (let n = 2; n <= 9; n++) {
    b9.push({
      level: 'JEE Advanced',
      question: `For a set S with ${n} elements, how many ordered pairs (A, B) of subsets satisfy A ∩ B = φ?`,
      correct: `${3 ** n}`,
      distractors: [`${2 ** n}`, `${4 ** n}`, `${2 ** (2 * n) - 1}`],
      explanation: `Each element has 3 disjoint choices (A only, B only, neither): 3^(${n}) = ${3 ** n}.`,
    });
  }
  for (let n = 2; n <= 8; n++) {
    b9.push({
      level: 'JEE Advanced',
      question: `For a set S with ${n} elements, how many ordered pairs (A, B) of subsets satisfy A ⊆ B?`,
      correct: `${3 ** n}`,
      distractors: [`${2 ** n}`, `${3 ** n - 1}`, `${4 ** n}`],
      explanation: `Each element has 3 choices (both, B only, neither): 3^(${n}) = ${3 ** n}.`,
    });
  }

  const b10: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Which of the following is the empty set φ?', correct: '{x : x ∈ N and x² = 2}', distractors: ['{φ}', '{0}', '{x : x ∈ R and x² = 4}'], explanation: 'No natural number satisfies x² = 2.' },
    { level: 'Class 11 NCERT', question: 'If A = {1, {2, 3}, 4}, which statement is TRUE?', correct: '{2, 3} ∈ A', distractors: ['{2, 3} ⊆ A', '2 ∈ A', '{{2}} ⊆ A'], explanation: '{2, 3} is a single element of A.' },
    { level: 'Class 11 NCERT', question: 'By De Morgan’s Law, (A ∪ B)′ equals:', correct: 'A′ ∩ B′', distractors: ['A′ ∪ B′', 'A − B', '(A ∩ B)′'], explanation: 'Complement swaps Union to Intersection.' },
    { level: 'Class 11 NCERT', question: 'For any sets A, B: A ∩ (A ∪ B) equals:', correct: 'A', distractors: ['B', 'A ∪ B', 'φ'], explanation: 'Absorption Law.' },
    { level: 'Class 11 NCERT', question: 'A − (A − B) always equals:', correct: 'A ∩ B', distractors: ['A ∪ B', 'B − A', 'φ'], explanation: 'Elements in A not excluded from B.' },
    { level: 'Class 11 NCERT', question: 'Which interval equals {x ∈ R : −3 < x ≤ 5}?', correct: '(−3, 5]', distractors: ['[−3, 5)', '[−3, 5]', '(−3, 5)'], explanation: 'Open on −3, closed on 5.' },
    { level: 'JEE Main / NDA', question: 'If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find A Δ B.', correct: '{1, 2, 5, 6}', distractors: ['{3, 4}', '{1, 2}', '{1, 2, 3, 4, 5, 6}'], explanation: 'A Δ B = (A − B) ∪ (B − A).' },
    { level: 'JEE Main / NDA', question: 'Which condition is NOT equivalent to A ⊆ B?', correct: 'A ∪ B = A', distractors: ['A ∩ B = A', 'A − B = φ', 'B′ ⊆ A′'], explanation: 'When A ⊆ B, A ∪ B = B.' },
    { level: 'JEE Main / NDA', question: 'How many elements are in P(P(P(φ)))?', correct: '4', distractors: ['1', '2', '8'], explanation: '1 → 2 → 4.' },
    { level: 'JEE Main / NDA', question: 'If A = {x ∈ Z : x² < 10} and B = {x ∈ N : x ≤ 4}, find n(A − B).', correct: '4', distractors: ['3', '5', '7'], explanation: 'A − B = {−3, −2, −1, 0}.' },
    { level: 'JEE Advanced', question: 'If A = {4^n − 3n − 1 : n ∈ N} and B = {9(n − 1) : n ∈ N}, then:', correct: 'A ⊂ B', distractors: ['B ⊂ A', 'A = B', 'A ∩ B = φ'], explanation: '4^n − 3n − 1 is always a multiple of 9.' },
    { level: 'JEE Main / NDA', question: 'If A ∩ B = A ∩ C and A ∪ B = A ∪ C, then:', correct: 'B = C', distractors: ['A = B', 'A = φ', 'B ∩ C = φ'], explanation: 'Standard set cancellation law.' },
  ];

  const b11: RawMcqSpec[] = [];
  for (let u = 50; u <= 110; u += 5) {
    const a = Math.round(u * 0.45), b = Math.round(u * 0.35), ab = Math.round(u * 0.15);
    const neither = u - (a + b - ab);
    b11.push({
      level: 'Class 11 NCERT',
      question: `In a universal set U of ${u} items, n(A)=${a}, n(B)=${b}, n(A∩B)=${ab}. Find n(A′ ∩ B′).`,
      correct: `${neither}`,
      distractors: [`${u - ab}`, `${a + b - ab}`, `${neither + ab}`],
      explanation: `n(A′ ∩ B′) = ${u} − (${a} + ${b} − ${ab}) = ${neither}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    b12.push({
      level: 'Class 11 NCERT',
      question: `Find the cardinality of S = {x ∈ Z : ${k} ≤ x ≤ ${k + 5}}.`,
      correct: '6',
      distractors: ['5', '7', '4'],
      explanation: `Integers from ${k} to ${k + 5} inclusive = (${k + 5} − ${k}) + 1 = 6.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let k = 2; k <= 15; k++) {
    const unionCount = 2 * k + 3, interCount = k - 1, a = k + 4;
    const b = unionCount + interCount - a;
    b13.push({
      level: 'JEE Main / NDA',
      question: `If n(A ∪ B) = ${unionCount}, n(A ∩ B) = ${interCount}, and n(A) = ${a}, find n(B).`,
      correct: `${b}`,
      distractors: [`${unionCount - a}`, `${b + interCount}`, `${Math.abs(a - interCount)}`],
      explanation: `n(B) = ${unionCount} + ${interCount} − ${a} = ${b}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let x = 2; x <= 14; x++) {
    b14.push({
      level: 'Class 11 NCERT',
      question: `For intervals A = [${x}, ${x + 6}] and B = [${x + 3}, ${x + 10}], find A − B.`,
      correct: `[${x}, ${x + 3})`,
      distractors: [`[${x}, ${x + 3}]`, `(${x}, ${x + 3})`, `[${x + 3}, ${x + 6}]`],
      explanation: `Removing [${x + 3}, ${x + 10}] removes ${x + 3}, leaving [${x}, ${x + 3}).`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let n = 3; n <= 16; n++) {
    b15.push({
      level: 'JEE Main / NDA',
      question: `For A = {1, 2, ..., ${n}}, how many subsets contain 1 AND exclude ${n}?`,
      correct: `${2 ** (n - 2)}`,
      distractors: [`${2 ** (n - 1)}`, `${2 ** n}`, `${2 ** (n - 2) - 1}`],
      explanation: `Remaining ${n - 2} elements are free: 2^(${n - 2}) = ${2 ** (n - 2)}.`,
    });
  }

  return buildChapterBank('qb_m1_g', 'maths', 'Sets', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genRelationsFunctionsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let p = 2; p <= 5; p++) {
    for (let q = 2; q <= 5; q++) {
      if (b1.length >= 15) break;
      if ((p + q) % 2 === 0) {
        b1.push({
          level: 'Class 11 NCERT',
          question: `If n(A) = ${p} and n(B) = ${q}, how many total functions exist from A to B?`,
          correct: `${q ** p}`,
          distractors: [`${p ** q}`, `${2 ** (p * q)}`, `${p * q}`],
          explanation: `Total functions = ${q}^${p} = ${q ** p}.`,
        });
      } else {
        b1.push({
          level: 'JEE Main / NDA',
          question: `If n(A) = ${p} and n(B) = ${q}, how many ONE-ONE functions exist from A to B?`,
          correct: `${q >= p ? nPr(q, p) : 0}`,
          distractors: [`${q ** p}`, `${nCr(q, p)}`, `${p >= q ? nPr(p, q) : 1}`],
          explanation: `Injective count = ^${q}P_${p} = ${q >= p ? nPr(q, p) : 0}.`,
        });
      }
    }
  }

  const b2: RawMcqSpec[] = [];
  for (let n = 2; n <= 8; n++) {
    b2.push({
      level: 'JEE Main / NDA',
      question: `How many REFLEXIVE relations exist on a set of ${n} elements?`,
      correct: `2^(${n * n - n})`,
      distractors: [`2^(${n * n})`, `2^(${(n * (n + 1)) / 2})`, `2^(${n})`],
      explanation: `Fix ${n} diagonal pairs; remaining ${n * n - n} pairs are free.`,
    });
    b2.push({
      level: 'JEE Main / NDA',
      question: `How many SYMMETRIC relations exist on a set of ${n} elements?`,
      correct: `2^(${(n * (n + 1)) / 2})`,
      distractors: [`2^(${n * n - n})`, `2^(${(n * (n - 1)) / 2})`, `2^(${n * n})`],
      explanation: `Total symmetric pair choices = n(n+1)/2 = ${(n * (n + 1)) / 2}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let a = 2; a <= 8; a++) {
    for (let b = 1; b <= 2; b++) {
      b3.push({
        level: 'JEE Main / NDA',
        question: `Find the domain of f(x) = √(${a * a} − x²) / log₁₀(x + ${b + 1}).`,
        correct: `(−${b + 1}, −${b}) ∪ (−${b}, ${a}]`,
        distractors: [`[−${a}, ${a}]`, `(−${b + 1}, ${a}]`, `(−${b}, ${a}]`],
        explanation: `${a * a} − x² ≥ 0, x + ${b + 1} > 0, and x + ${b + 1} ≠ 1.`,
      });
    }
  }

  const b4: RawMcqSpec[] = [];
  const negVals = [-3.2, -1.7, -4.05, -0.3, -2.9, -5.6, -7.1, -6.4, -8.8, -0.01, -9.5, -11.2, -12.8, -1.0];
  negVals.forEach((v, idx) => {
    const gif = Math.floor(v);
    const frac = Number((v - gif).toFixed(2));
    if (idx % 2 === 0) {
      b4.push({
        level: 'Class 11 NCERT',
        question: `Evaluate the fractional part {${v}} = ${v} − [${v}].`,
        correct: `${frac}`,
        distractors: [`${Number((v - Math.trunc(v)).toFixed(2))}`, `${Number((1 - frac).toFixed(2))}`, `${gif}`],
        explanation: `[${v}] = ${gif}, so {${v}} = ${frac}.`,
      });
    } else {
      const x = Number((v + 0.1).toFixed(2));
      const isInt = Number.isInteger(x);
      b4.push({
        level: 'JEE Main / NDA',
        question: `Evaluate [${x}] + [${-x}] (greatest integer function).`,
        correct: `${isInt ? 0 : -1}`,
        distractors: [isInt ? '−1' : '0', '1', `${Math.trunc(x)}`],
        explanation: `[x] + [−x] = 0 if x ∈ Z and −1 if x ∉ Z.`,
      });
    }
  });

  const b5: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const a = (k % 3) + 1, h = k % 5, minVal = k + 2;
    const bCoeff = -2 * a * h, cCoeff = a * h * h + minVal;
    const bSign = bCoeff >= 0 ? `+ ${bCoeff}x` : `− ${Math.abs(bCoeff)}x`;
    b5.push({
      level: 'Class 11 NCERT',
      question: `Find the range of f(x) = ${a === 1 ? '' : a}x² ${bSign} + ${cCoeff} for x ∈ R.`,
      correct: `[${minVal}, ∞)`,
      distractors: [`(${minVal}, ∞)`, `[−${minVal}, ∞)`, `R`],
      explanation: `f(x) = ${a}(x − ${h})² + ${minVal} ≥ ${minVal}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let k = 2; k <= 15; k++) {
    b6.push({
      level: 'JEE Main / NDA',
      question: `Find the range of f(x) = (${k}x²) / (1 + x²) for real x.`,
      correct: `[0, ${k})`,
      distractors: [`[0, ${k}]`, `(0, ${k})`, `(0, ${k}]`],
      explanation: `f(x) = ${k} − ${k}/(1 + x²) ranges from 0 (inclusive) up to ${k} (never attained).`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let a = 1; a <= 4; a++) {
    for (let b = 1; b <= 4; b++) {
      if (b7.length >= 14) break;
      const prod = a * b;
      const val = Number.isInteger(Math.sqrt(prod)) ? `${2 * Math.sqrt(prod)}` : `2√${prod}`;
      b7.push({
        level: 'JEE Main / NDA',
        question: `Find the minimum value of f(x) = ${a === 1 ? '' : a}x + ${b}/x for x > 0.`,
        correct: val,
        distractors: [`${a + b}`, `√${prod}`, `${prod}`],
        explanation: `By AM ≥ GM, ${a}x + ${b}/x ≥ 2√(${prod}) = ${val}.`,
      });
    }
  }

  const b8: RawMcqSpec[] = [];
  for (let m = 1; m <= 14; m++) {
    const x0 = (m % 4) + 1;
    const gx = x0 * x0 + 1;
    b8.push({
      level: 'Class 11 NCERT',
      question: `If f(x) = 2x − ${m} and g(x) = x² + 1, find (f ∘ g)(${x0}).`,
      correct: `${2 * gx - m}`,
      distractors: [`${(2 * x0 - m) ** 2 + 1}`, `${2 * gx - m + 2}`, `${gx}`],
      explanation: `g(${x0}) = ${gx}, so f(${gx}) = ${2 * gx - m}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const base = (i % 3) + 2;
    const p1 = 2 + (i % 4);
    const p2 = 2 * (1 + (i % 3));
    const ans = p1 + p2 / 2;
    b9.push({
      level: 'JEE Main / NDA',
      question: `Evaluate log_${base}(${base ** p1}) + log_(${base * base})(${base ** p2}).`,
      correct: `${ans}`,
      distractors: [`${p1 + p2}`, `${ans + 1}`, `${ans - 1}`],
      explanation: `${p1} + ${p2}/2 = ${ans}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let a = 2; a <= 15; a++) {
    const fn = a % 2 === 0 ? 'sin' : 'tan';
    const baseT = fn === 'sin' ? '2π' : 'π';
    const num = fn === 'sin' ? 2 : 1;
    const frac = fmtFrac(num, a);
    const ans = frac.includes('/') ? frac.replace(/(\d+)\/(\d+)/, '$1π/$2') : frac === '1' ? 'π' : `${frac}π`;
    b10.push({
      level: 'JEE Main / NDA',
      question: `What is the fundamental period of f(x) = ${fn}(${a}x + 5)?`,
      correct: ans,
      distractors: [baseT, `${a}π`, `π/${a + 1}`],
      explanation: `Period = ${baseT} / ${a} = ${ans}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 1; i <= 14; i++) {
    const a = -i, b = i + 3;
    b11.push({
      level: 'JEE Main / NDA',
      question: `Find the minimum value of f(x) = |x − (${a})| + |x − ${b}| for x ∈ R.`,
      correct: `${b - a}`,
      distractors: [`${Math.abs(a + b)}`, '0', `${2 * (b - a)}`],
      explanation: `Minimum = |${b} − (${a})| = ${b - a}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    b12.push({
      level: 'Class 11 NCERT',
      question: `Find the domain of f(x) = 1 / √(${(k + 1) ** 2} − x²).`,
      correct: `(−${k + 1}, ${k + 1})`,
      distractors: [`[−${k + 1}, ${k + 1}]`, `R − [−${k + 1}, ${k + 1}]`, `(0, ${k + 1})`],
      explanation: `${(k + 1) ** 2} − x² > 0 ⇒ (−${k + 1}, ${k + 1}).`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const f1 = 2 + (k % 3), n = 3 + (k % 4);
    b13.push({
      level: 'JEE Advanced',
      question: `If f(x + y) = f(x)·f(y) ∀ x, y ∈ R and f(1) = ${f1}, find f(${n}).`,
      correct: `${f1 ** n}`,
      distractors: [`${f1 * n}`, `${n ** f1}`, `${f1 ** (n - 1)}`],
      explanation: `f(n) = [f(1)]^n = ${f1}^${n} = ${f1 ** n}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let n = 3; n <= 16; n++) {
    b14.push({
      level: 'JEE Advanced',
      question: `How many ONTO functions exist from a ${n}-element set A to B = {1, 2}?`,
      correct: `${2 ** n - 2}`,
      distractors: [`${2 ** n}`, `${2 ** n - 1}`, `${2 * n}`],
      explanation: `2^(${n}) − 2 = ${2 ** n - 2}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Which test checks whether a graph represents y = f(x)?', correct: 'Vertical Line Test', distractors: ['Horizontal Line Test', 'Ratio Test', 'Slope Test'], explanation: 'Every vertical line x = c cuts a function graph at most once.' },
    { level: 'Class 11 NCERT', question: 'Which function is BOTH even and odd?', correct: 'f(x) = 0', distractors: ['f(x) = x', 'f(x) = cos x', 'f(x) = |x|'], explanation: 'f(−x) = f(x) = −f(x) ⇒ f(x) = 0.' },
    { level: 'Class 11 NCERT', question: 'Range of signum function sgn(x) is:', correct: '{−1, 0, 1}', distractors: ['[−1, 1]', '{−1, 1}', 'R'], explanation: 'Takes only −1, 0, and +1.' },
    { level: 'JEE Main / NDA', question: 'Domain of f(x) = 1 / √(x − [x]) is:', correct: 'R − Z', distractors: ['R', 'Z', '(0, ∞)'], explanation: '{x} = 0 iff x ∈ Z.' },
    { level: 'JEE Main / NDA', question: 'Domain of f(x) = 1 / √(|x| − x) is:', correct: '(−∞, 0)', distractors: ['(0, ∞)', '[0, ∞)', 'R − {0}'], explanation: '|x| − x > 0 iff x < 0.' },
    { level: 'JEE Main / NDA', question: 'Are f(x) = ln(x²) and g(x) = 2 ln x identical?', correct: 'No, domains differ', distractors: ['Yes, always', 'Yes, for x ≠ 0', 'Only on (−∞, 0)'], explanation: 'R − {0} ≠ (0, ∞).' },
    { level: 'JEE Advanced', question: 'Fundamental period of f(x) = sin⁴x + cos⁴x is:', correct: 'π / 2', distractors: ['π', '2π', 'π / 4'], explanation: 'Simplifies to ¾ + ¼ cos 4x.' },
    { level: 'JEE Advanced', question: 'Domain of f(x) = log_x(x² − 1) is:', correct: '(1, ∞)', distractors: ['(−∞, −1) ∪ (1, ∞)', '(0, 1) ∪ (1, ∞)', 'R − {1}'], explanation: 'Requires x > 0, x ≠ 1, and x² − 1 > 0.' },
    { level: 'JEE Advanced', question: 'Range of f(x) = (x² − 9)/(x − 3) is:', correct: 'R − {6}', distractors: ['R', 'R − {3}', 'R − {0}'], explanation: 'Hole at x = 3 removes y = 6.' },
    { level: 'JEE Advanced', question: 'Number of solutions of {x} = x / 3 for x ∈ R is:', correct: '2', distractors: ['1', '3', '4'], explanation: 'Solutions at x = 0 and x = 1.5.' },
  ];

  return buildChapterBank('qb_m2_g', 'maths', 'Relations & Functions', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genTrigonometryBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 1; i <= 14; i++) {
    const r = 6 + i, deg = 15 * ((i % 5) + 1);
    b1.push({
      level: 'Class 11 NCERT',
      question: `Find the arc length subtended by ${deg}° in a circle of radius ${r} cm.`,
      correct: `${fmtFrac(deg * r, 180)}π cm`.replace(/^1π/, 'π'),
      distractors: [`${deg * r} cm`, `${fmtFrac(deg * r, 360)}π cm`, `${fmtFrac(deg * r, 90)}π cm`],
      explanation: `l = rθ = ${r} × (${deg}π/180) = (${fmtFrac(deg * r, 180)})π cm.`,
    });
  }

  const pyth: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41]];
  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const [p, b, h] = pyth[i % pyth.length];
    const q = (i % 3) + 2;
    const tanVal = q === 2 || q === 4 ? `−${p}/${b}` : `${p}/${b}`;
    const sinSign = q === 2 ? '' : '−';
    b2.push({
      level: 'Class 11 NCERT',
      question: `If sin θ = ${sinSign}${p}/${h} and θ is in Quadrant ${q === 2 ? 'II' : q === 3 ? 'III' : 'IV'}, find tan θ.`,
      correct: tanVal,
      distractors: [tanVal.startsWith('−') ? tanVal.slice(1) : `−${tanVal}`, `${b}/${h}`, `${b}/${p}`],
      explanation: `In Q-${q === 2 ? 'II' : q === 3 ? 'III' : 'IV'}, tan θ = ${tanVal}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const [a, b, r] = pyth[i % pyth.length];
    const c = (i % 7) + 2, isMax = i % 2 === 0;
    b3.push({
      level: 'JEE Main / NDA',
      question: `Find the ${isMax ? 'MAXIMUM' : 'MINIMUM'} value of ${a} sin x − ${b} cos x + ${c}.`,
      correct: `${isMax ? c + r : c - r}`,
      distractors: [`${isMax ? c - r : c + r}`, `${a + b + c}`, `${c + Math.abs(a - b)}`],
      explanation: `√(${a}² + ${b}²) = ${r} ⇒ ${c} ${isMax ? '+' : '−'} ${r}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const A = 10 + 5 * (k % 5), B = 35 - 5 * (k % 5);
    b4.push({
      level: 'JEE Main / NDA',
      question: `Evaluate (1 + tan ${A}°)(1 + tan ${B}°).`,
      correct: '2',
      distractors: ['1', '√2', '4'],
      explanation: `${A}° + ${B}° = 45° ⇒ product = 2.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const [p, b, h] = pyth[i % pyth.length];
    b5.push({
      level: 'Class 11 NCERT',
      question: `For acute θ with sin θ = ${p}/${h}, find sin 2θ.`,
      correct: fmtFrac(2 * p * b, h * h),
      distractors: [fmtFrac(2 * p, h), fmtFrac(b * b - p * p, h * h), fmtFrac(p * b, h * h)],
      explanation: `sin 2θ = 2(${p}/${h})(${b}/${h}) = ${fmtFrac(2 * p * b, h * h)}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let k = 2; k <= 15; k++) {
    b6.push({
      level: 'JEE Main / NDA',
      question: `If sec θ + tan θ = ${k}, find sec θ.`,
      correct: fmtFrac(k * k + 1, 2 * k),
      distractors: [fmtFrac(k * k - 1, 2 * k), fmtFrac(k, 2), fmtFrac(k * k + 1, k)],
      explanation: `sec θ − tan θ = 1/${k}. Adding gives 2 sec θ = ${k} + 1/${k}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let m = 2; m <= 15; m++) {
    b7.push({
      level: 'JEE Main / NDA',
      question: `If sin x + sin²x = 1, evaluate ${m}(cos²x + cos⁴x).`,
      correct: `${m}`,
      distractors: [`${2 * m}`, `${m / 2}`, '0'],
      explanation: `cos²x + cos⁴x = sin x + sin²x = 1 ⇒ ${m}.`,
    });
  }

  const tripleAngles = [10, 12, 15, 20, 24, 25, 35, 40, 5, 18, 22, 6, 8, 9];
  const b8: RawMcqSpec[] = tripleAngles.map((th) => ({
    level: 'JEE Main / NDA',
    question: `Simplify: 4 sin(${th}°) · sin(${60 - th}°) · sin(${60 + th}°).`,
    correct: `sin(${3 * th}°)`,
    distractors: [`cos(${3 * th}°)`, `4 sin(${3 * th}°)`, `(1/4) sin(${3 * th}°)`],
    explanation: `4 sin θ sin(60°−θ) sin(60°+θ) = sin 3θ.`,
  }));

  const b9: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const mode = k % 3;
    if (mode === 0) {
      b9.push({
        level: 'Class 11 NCERT',
        question: `Find the general solution of sin(${k}x) = 0.`,
        correct: `x = nπ / ${k}, n ∈ Z`,
        distractors: [`x = 2nπ / ${k}`, `x = (2n + 1)π / ${2 * k}`, `x = nπ`],
        explanation: `${k}x = nπ ⇒ x = nπ/${k}.`,
      });
    } else if (mode === 1) {
      b9.push({
        level: 'Class 11 NCERT',
        question: `Find the general solution of cos(${k}x) = 1/2.`,
        correct: `x = (2nπ ± π/3) / ${k}, n ∈ Z`,
        distractors: [`x = (nπ ± π/3) / ${k}`, `x = (2nπ ± π/6) / ${k}`, `x = nπ + (−1)^n π/${3 * k}`],
        explanation: `${k}x = 2nπ ± π/3.`,
      });
    } else {
      b9.push({
        level: 'JEE Main / NDA',
        question: `Find the general solution of tan²(${k}x) = 3.`,
        correct: `x = (nπ ± π/3) / ${k}, n ∈ Z`,
        distractors: [`x = (2nπ ± π/3) / ${k}`, `x = (nπ + π/3) / ${k}`, `x = (nπ ± π/6) / ${k}`],
        explanation: `tan²θ = tan²(π/3) ⇒ θ = nπ ± π/3.`,
      });
    }
  }

  const b10: RawMcqSpec[] = [];
  for (let n = 1; n <= 14; n++) {
    const m = n + 1;
    b10.push({
      level: 'JEE Advanced',
      question: `How many solutions does sin(${m}x) = 1/2 have in [0, 2π]?`,
      correct: `${2 * m}`,
      distractors: [`${m}`, `${2 * m - 1}`, `${m + 1}`],
      explanation: `2 solutions per cycle × ${m} cycles = ${2 * m}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let k = 2; k <= 15; k++) {
    const a = k, b = k + 5;
    b11.push({
      level: 'JEE Main / NDA',
      question: `Find the minimum value of ${a} tan²x + ${b} cot²x for x ∈ (0, π/2).`,
      correct: Number.isInteger(Math.sqrt(a * b)) ? `${2 * Math.sqrt(a * b)}` : `2√${a * b}`,
      distractors: [`${a + b}`, `${b - a}`, `√${a * b}`],
      explanation: `By AM ≥ GM: 2√(${a}·${b}) = 2√${a * b}.`,
    });
  }

  const degTable: Record<number, string> = {
    120: '√3/2', 135: '1/√2', 150: '1/2', 180: '0',
    210: '−1/2', 225: '−1/√2', 240: '−√3/2', 270: '−1',
    300: '−√3/2', 315: '−1/√2', 330: '−1/2', 360: '0',
    390: '1/2', 405: '1/√2',
  };
  const b12: RawMcqSpec[] = Object.entries(degTable).map(([deg, exact]) => ({
    level: 'Class 11 NCERT',
    question: `Find the exact value of sin(${deg}°).`,
    correct: exact,
    distractors: [exact.startsWith('−') ? exact.slice(1) : `−${exact === '0' ? '1' : exact}`, exact === '1/2' ? '√3/2' : '1/2', '−1/√2'],
    explanation: `Allied angle reduction gives sin(${deg}°) = ${exact}.`,
  }));

  const b13: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const a = 3 + (k % 5), b = 5 + (k % 4);
    b13.push({
      level: 'JEE Main / NDA',
      question: `In ΔABC, a = ${a}, b = ${b}, and ∠C = 60°. Find c².`,
      correct: `${a * a + b * b - a * b}`,
      distractors: [`${a * a + b * b}`, `${a * a + b * b + a * b}`, `${a * a + b * b - 2 * a * b}`],
      explanation: `c² = a² + b² − 2ab cos 60° = ${a * a + b * b - a * b}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let n = 1; n <= 14; n++) {
    b14.push({
      level: 'JEE Advanced',
      question: `If cos(x)·cos(2x)·cos(4x) = sin(8x)/(k sin x), find k + ${n * 2}.`,
      correct: `${8 + n * 2}`,
      distractors: [`${4 + n * 2}`, `${16 + n * 2}`, `${6 + n * 2}`],
      explanation: `k = 2³ = 8 ⇒ k + ${n * 2} = ${8 + n * 2}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Exact value of sin 18° is:', correct: '(√5 − 1) / 4', distractors: ['(√5 + 1) / 4', '(√3 − 1) / (2√2)', '(√5 − 1) / 2'], explanation: 'Standard exact value: (√5 − 1)/4.' },
    { level: 'Class 11 NCERT', question: 'Exact value of cos 36° is:', correct: '(√5 + 1) / 4', distractors: ['(√5 − 1) / 4', '(√3 + 1) / (2√2)', '1/√2'], explanation: 'Standard exact value: (√5 + 1)/4.' },
    { level: 'JEE Main / NDA', question: 'In ΔABC, tan A + tan B + tan C equals:', correct: 'tan A · tan B · tan C', distractors: ['0', '1', 'cot A cot B cot C'], explanation: 'A + B + C = π identity.' },
    { level: 'JEE Main / NDA', question: 'Evaluate tan 9° − tan 27° − tan 63° + tan 81°.', correct: '4', distractors: ['2', '0', '1'], explanation: 'Pairs via 2/sin 18° − 2/sin 54° = 4.' },
    { level: 'JEE Advanced', question: 'Exact value of cos(2π/7) + cos(4π/7) + cos(6π/7):', correct: '−1/2', distractors: ['1/2', '0', '−1/4'], explanation: 'AP cosine sum equals −1/2.' },
    { level: 'JEE Advanced', question: 'How many real solutions does sin x = x / 10 have?', correct: '7', distractors: ['5', '6', '9'], explanation: 'x ∈ [−10, 10] gives 3 positive, 3 negative, and 0.' },
    { level: 'JEE Main / NDA', question: 'Evaluate cos(π/5) · cos(2π/5).', correct: '1/4', distractors: ['1/2', '−1/4', '1/8'], explanation: 'Doubling identity yields 1/4.' },
    { level: 'JEE Main / NDA', question: 'If sin x + cos x = 1/5, find sin 2x.', correct: '−24/25', distractors: ['24/25', '7/25', '−7/25'], explanation: 'Squaring gives 1 + sin 2x = 1/25.' },
    { level: 'Class 11 NCERT', question: 'Radian measure of 240° is:', correct: '4π / 3', distractors: ['3π / 4', '5π / 3', '2π / 3'], explanation: '240 × π/180 = 4π/3.' },
    { level: 'JEE Main / NDA', question: 'Range of f(x) = 1 / (2 − sin 3x) is:', correct: '[1/3, 1]', distractors: ['[1/3, 1)', '[−1, 1]', '[1, 3]'], explanation: '2 − sin 3x ∈ [1, 3].' },
  ];

  return buildChapterBank('qb_m3_g', 'maths', 'Trigonometric Functions', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genComplexQuadraticBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const p = 17 + k * 7, r = p % 4;
    const ans = r === 0 ? '1' : r === 1 ? 'i' : r === 2 ? '−1' : '−i';
    b1.push({
      level: 'Class 11 NCERT',
      question: `Simplify i^(${p}) + i^(${p + 1}) + i^(${p + 2}) + i^(${p + 3}) + i^(${p}).`,
      correct: ans,
      distractors: ['0', '1', '−1', 'i', '−i'].filter((x) => x !== ans).slice(0, 3),
      explanation: `Four consecutive powers sum to 0, leaving i^(${p}) = ${ans}.`,
    });
  }

  const triples: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]];
  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const [a, b, r] = triples[i % triples.length];
    const [c, d, r2] = triples[(i + 1) % triples.length];
    b2.push({
      level: 'Class 11 NCERT',
      question: `Find |z| for z = (${a} + ${b}i) / (${c} − ${d}i).`,
      correct: fmtFrac(r, r2),
      distractors: [fmtFrac(r * r2, 1), fmtFrac(a + b, c + d), '1'],
      explanation: `|z₁/z₂| = ${r}/${r2} = ${fmtFrac(r, r2)}.`,
    });
  }

  const quadCases: [string, string, string][] = [
    ['1 + i√3', 'π / 3', 'QI'], ['−1 + i√3', '2π / 3', 'QII'], ['−1 − i√3', '−2π / 3', 'QIII'],
    ['1 − i√3', '−π / 3', 'QIV'], ['−1 + i', '3π / 4', 'QII'], ['−1 − i', '−3π / 4', 'QIII'],
    ['√3 + i', 'π / 6', 'QI'], ['−√3 + i', '5π / 6', 'QII'], ['−√3 − i', '−5π / 6', 'QIII'],
    ['√3 − i', '−π / 6', 'QIV'], ['−5', 'π', '−ve real'], ['−7i', '−π / 2', '−ve imag'],
    ['4i', 'π / 2', '+ve imag'], ['2 − 2i', '−π / 4', 'QIV'],
  ];
  const b3: RawMcqSpec[] = quadCases.map(([zStr, arg, q]) => ({
    level: 'JEE Main / NDA',
    question: `Find principal argument Arg(z) of z = ${zStr} in (−π, π].`,
    correct: arg,
    distractors: ['π / 4', '−π / 4', '2π / 3', 'π / 6', '−π / 2'].filter((x) => x !== arg).slice(0, 3),
    explanation: `z lies in ${q}, giving ${arg}.`,
  }));

  const b4: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const p = k * 3 + (k % 3), val = p % 3 === 0 ? 3 : 0;
    b4.push({
      level: 'JEE Main / NDA',
      question: `If ω is a complex cube root of unity, evaluate 1 + ω^(${p}) + ω^(${2 * p}).`,
      correct: `${val}`,
      distractors: [val === 3 ? '0' : '3', '1', '−1'],
      explanation: `${p} mod 3 = ${p % 3} ⇒ ${val}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const cy = k + 2, rad = (k % 3) + 1, isMax = k % 2 === 0;
    b5.push({
      level: 'JEE Main / NDA',
      question: `If |z − ${cy}i| = ${rad}, find the ${isMax ? 'maximum' : 'minimum'} value of |z|.`,
      correct: `${isMax ? cy + rad : Math.abs(cy - rad)}`,
      distractors: [`${isMax ? Math.abs(cy - rad) : cy + rad}`, `${cy}`, `${rad}`],
      explanation: `Extreme |z| values are |${cy} ± ${rad}|.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const s = 3 + (k % 5), p = 1 + (k % 4);
    b6.push({
      level: 'Class 11 NCERT',
      question: `If α, β are roots of x² − ${s}x + ${p} = 0, find α² + β².`,
      correct: `${s * s - 2 * p}`,
      distractors: [`${s * s}`, `${s * s + 2 * p}`, `${s * s - 3 * p}`],
      explanation: `α² + β² = ${s}² − 2(${p}) = ${s * s - 2 * p}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const a = (k % 3) + 1, r1 = k, r2 = k + (k % 4) + 1;
    const b = a * (r1 + r2), c = a * r1 * r2, diff = Math.abs(r1 - r2);
    b7.push({
      level: 'JEE Main / NDA',
      question: `Find |α − β| for the roots of ${a === 1 ? '' : a}x² − ${b}x + ${c} = 0.`,
      correct: `${diff}`,
      distractors: [`${diff + 1}`, `${r1 + r2}`, `${diff * a}`],
      explanation: `|α − β| = √D / |a| = ${diff}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const p = 3 + (k % 5), q = 1 + (k % 3);
    b8.push({
      level: 'JEE Advanced',
      question: `If α, β satisfy x² − ${p}x − ${q} = 0 and a_n = α^n − β^n, find (a₁₀ − ${q} a₈) / a₉.`,
      correct: `${p}`,
      distractors: [`${q}`, `${p + q}`, `${2 * p}`],
      explanation: `By Newton recurrence, a₁₀ = ${p} a₉ + ${q} a₈.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    const m = k + 1;
    b9.push({
      level: 'Class 11 NCERT',
      question: `For what positive k does x² − 2kx + ${m * m} = 0 have equal roots?`,
      correct: `${m}`,
      distractors: [`${2 * m}`, `${m * m}`, `${m / 2}`],
      explanation: `D = 4k² − 4(${m}²) = 0 ⇒ k = ${m}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let k = 1; k <= 14; k++) {
    b10.push({
      level: 'JEE Main / NDA',
      question: `Find c such that x² − ${2 * k}x + c > 0 for all x ∈ R.`,
      correct: `c > ${k * k}`,
      distractors: [`c ≥ ${k * k}`, `c < ${k * k}`, `c > ${2 * k}`],
      explanation: `a > 0 and D < 0 ⇒ c > ${k * k}.`,
    });
  }

  const loci: [string, string][] = [
    ['|z − (2 + 3i)| = 5', 'Circle center (2, 3), radius 5'],
    ['|z − 1| = |z + 1|', 'Imaginary axis (x = 0)'],
    ['|z − i| = |z + i|', 'Real axis (y = 0)'],
    ['|z − 2| + |z + 2| = 6', 'Ellipse with foci (±2, 0)'],
    ['|z − 3| + |z + 3| = 6', 'Segment joining (−3, 0) & (3, 0)'],
    ['||z − 5| − |z + 5|| = 6', 'Hyperbola with foci (±5, 0)'],
    ['Re(z²) = 0', 'Pair of lines y = ±x'],
    ['Im(z²) = 4', 'Rectangular hyperbola xy = 2'],
    ['|(z − 1)/(z + 1)| = 1', 'Imaginary axis (x = 0)'],
    ['z + z̄ = 6', 'Vertical line x = 3'],
    ['z − z̄ = 4i', 'Horizontal line y = 2'],
    ['|z|² + z + z̄ = 0', 'Circle centered at (−1, 0), r = 1'],
    ['Re(1/z) = 1/2', 'Circle centered at (1, 0), r = 1'],
    ['|z + 1| = 2|z − 1|', 'Circle of Apollonius'],
  ];
  const b11: RawMcqSpec[] = loci.map(([eq, ans]) => ({
    level: 'JEE Main / NDA',
    question: `Which locus in the Argand plane is given by ${eq}?`,
    correct: ans,
    distractors: ['Parabola', 'Single point only', 'Empty set'],
    explanation: `Substituting z = x + iy yields ${ans}.`,
  }));

  const b12: RawMcqSpec[] = [];
  for (let a = 1; a <= 7; a++) {
    for (let b = 1; b <= 2; b++) {
      const q = a * a + b * b;
      b12.push({
        level: 'Class 11 NCERT',
        question: `Find the real quadratic equation with one root ${a} + ${b === 1 ? '' : b}i.`,
        correct: `x² − ${2 * a}x + ${q} = 0`,
        distractors: [`x² + ${2 * a}x + ${q} = 0`, `x² − ${2 * a}x − ${q} = 0`, `x² − ${a}x + ${q} = 0`],
        explanation: `Sum = ${2 * a}, Product = ${q}.`,
      });
    }
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 1; i <= 14; i++) {
    const c = i + 4, thresh = 1 + c - i;
    b13.push({
      level: 'JEE Advanced',
      question: `For what values of m does 1 lie strictly between the roots of x² − (m + ${i})x + ${c} = 0?`,
      correct: `m > ${thresh}`,
      distractors: [`m < ${thresh}`, `m ≥ ${thresh}`, `0 < m < ${thresh}`],
      explanation: `f(1) < 0 ⇒ 1 − m − ${i} + ${c} < 0 ⇒ m > ${thresh}.`,
    });
  }

  const sqComps: [number, number, string][] = [
    [3, 4, '±(2 + i)'], [-3, 4, '±(1 + 2i)'], [5, 12, '±(3 + 2i)'], [-5, 12, '±(2 + 3i)'],
    [7, 24, '±(4 + 3i)'], [-7, 24, '±(3 + 4i)'], [8, 6, '±(3 + i)'], [-8, 6, '±(1 + 3i)'],
    [15, 8, '±(4 + i)'], [-15, 8, '±(1 + 4i)'], [0, 2, '±(1 + i)'], [0, -2, '±(1 − i)'],
    [21, 20, '±(5 + 2i)'], [-21, 20, '±(2 + 5i)'],
  ];
  const b14: RawMcqSpec[] = sqComps.map(([a, b, ans]) => {
    const bSign = b >= 0 ? `+ ${b}i` : `− ${Math.abs(b)}i`;
    return {
      level: 'Class 11 NCERT',
      question: `Find the square roots of ${a} ${bSign}.`,
      correct: ans,
      distractors: [ans.replace('+', '−'), `±(${Math.abs(a)} + i)`, `±(${Math.abs(b)} − i)`],
      explanation: `Squaring ${ans} gives ${a} ${bSign}.`,
    };
  });

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Evaluate √(−16) × √(−25).', correct: '−20', distractors: ['+20', '20i', '−20i'], explanation: '(4i)(5i) = −20.' },
    { level: 'JEE Main / NDA', question: 'Least positive integer n with ((1+i)/(1−i))^n = 1:', correct: '4', distractors: ['2', '8', '1'], explanation: 'i⁴ = 1.' },
    { level: 'JEE Main / NDA', question: 'If a + b + c = 0, one root of ax² + bx + c = 0 is:', correct: '1', distractors: ['−1', '0', 'c/a'], explanation: 'Check x = 1.' },
    { level: 'JEE Advanced', question: 'If z + 1/z = 2 cos(π/5), find z⁵ + 1/z⁵.', correct: '−2', distractors: ['2', '0', '1'], explanation: '2 cos π = −2.' },
    { level: 'JEE Advanced', question: 'Number of real roots of |x|² − 3|x| + 2 = 0:', correct: '4', distractors: ['2', '3', '1'], explanation: 'x = ±1, ±2.' },
    { level: 'JEE Main / NDA', question: 'Multiplicative inverse of 3 − 4i is:', correct: '(3 + 4i) / 25', distractors: ['(3 − 4i) / 25', '(3 + 4i) / 5', '(4 + 3i) / 25'], explanation: 'z̄ / |z|².' },
  ];

  return buildChapterBank('qb_m4_g', 'maths', 'Complex Numbers & Quadratics', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_MATHS_CH1TO4: QuestionBankItem[] = [
  ...genSetsBank(),
  ...genRelationsFunctionsBank(),
  ...genTrigonometryBank(),
  ...genComplexQuadraticBank(),
];
