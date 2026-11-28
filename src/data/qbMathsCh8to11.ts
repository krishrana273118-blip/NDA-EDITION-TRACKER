import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, gcd, type RawMcqSpec } from './qbGeneratorUtils';

function genSequencesBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 3 + (i % 7);
    const d = 2 + (i % 5);
    const n = 10 + i;
    const tn = a + (n - 1) * d;
    b1.push({
      level: 'Class 11 NCERT',
      question: `Find the ${n}th term of the AP: ${a}, ${a + d}, ${a + 2 * d}, ...`,
      correct: `${tn}`,
      distractors: [`${tn + d}`, `${tn - d}`, `${a + n * d}`],
      explanation: `T_${n} = a + (n−1)d = ${a} + ${n - 1}(${d}) = ${tn}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 2 + (i % 6);
    const d = 3 + (i % 4);
    const n = 8 + (i % 10);
    const sn = (n * (2 * a + (n - 1) * d)) / 2;
    b2.push({
      level: 'Class 11 NCERT',
      question: `Find the sum of the first ${n} terms of the AP with first term a = ${a} and common difference d = ${d}.`,
      correct: `${sn}`,
      distractors: [`${sn + n}`, `${sn - d}`, `${sn + a}`],
      explanation: `S_${n} = (n/2)[2a + (n−1)d] = (${n}/2)[${2 * a} + ${(n - 1) * d}] = ${sn}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const k = 4 + i;
    const sum = k * k;
    b3.push({
      level: 'JEE Main / NDA',
      question: `What is the sum of the first ${k} positive odd integers (1 + 3 + 5 + ...)?`,
      correct: `${sum}`,
      distractors: [`${sum + k}`, `${sum - 1}`, `${k * (k + 1)}`],
      explanation: `Sum of first n odd natural numbers is n^2 = ${k}^2 = ${sum}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = i % 2 === 0 ? 2 : 3;
    const a = 2 + (i % 5);
    const n = r === 2 ? 6 + (i % 5) : 4 + (i % 4);
    const tn = a * (r ** (n - 1));
    b4.push({
      level: 'Class 11 NCERT',
      question: `Find the ${n}th term of the GP: ${a}, ${a * r}, ${a * r * r}, ...`,
      correct: `${tn}`,
      distractors: [`${tn * r}`, `${tn / r}`, `${a * (r ** n)}`],
      explanation: `T_${n} = a·r^(n−1) = ${a}·(${r})^${n - 1} = ${tn}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 3 + (i % 9);
    const num = i % 2 === 0 ? 1 : 2;
    const den = 3 + (i % 4); // r = num/den < 1
    const sInf = fmtFrac(a * den, den - num);
    b5.push({
      level: 'JEE Main / NDA',
      question: `Find the infinite GP sum: ${a} + ${a}·(${num}/${den}) + ${a}·(${num}/${den})^2 + ...`,
      correct: `${sInf}`,
      distractors: [`${fmtFrac(a * den, den + num)}`, `${a}`, `${fmtFrac(a * (den - num), den)}`],
      explanation: `S_∞ = a / (1 − r) = ${a} / (1 − ${num}/${den}) = ${sInf}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x = 4 + i * 2;
    const y = 9 + (i % 4) * 3;
    const gmVal = x * y;
    const am = fmtFrac(x + y, 2);
    const hm = fmtFrac(2 * x * y, x + y);
    if (i % 2 === 0) {
      b6.push({
        level: 'Class 11 NCERT',
        question: `Find the Geometric Mean (GM) of ${x} and ${y} (in √ form if non-square):`,
        correct: Number.isInteger(Math.sqrt(gmVal)) ? `${Math.sqrt(gmVal)}` : `√${gmVal}`,
        distractors: [`${am}`, `${hm}`, `${gmVal}`],
        explanation: `GM of positive numbers a, b is √(ab) = √(${x}·${y}) = √${gmVal}.`,
      });
    } else {
      b6.push({
        level: 'JEE Main / NDA',
        question: `Find the Harmonic Mean (HM) of ${x} and ${y}:`,
        correct: `${hm}`,
        distractors: [`${am}`, `√${gmVal}`, `${fmtFrac(x * y, x + y)}`],
        explanation: `HM = 2ab/(a + b) = 2(${x})(${y})/(${x + y}) = ${hm}.`,
      });
    }
  }

  const b7: RawMcqSpec[] = [];
  for (let n = 5; n <= 18; n++) {
    const s = (n * (n + 1) * (2 * n + 1)) / 6;
    b7.push({
      level: 'Class 11 NCERT',
      question: `Evaluate the sum 1^2 + 2^2 + 3^2 + ... + ${n}^2:`,
      correct: `${s}`,
      distractors: [`${((n * (n + 1)) / 2) ** 2}`, `${(n * (n + 1)) / 2}`, `${s + n}`],
      explanation: `Σk^2 = n(n+1)(2n+1)/6 = ${n}·${n + 1}·${2 * n + 1}/6 = ${s}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let n = 4; n <= 17; n++) {
    const s = ((n * (n + 1)) / 2) ** 2;
    b8.push({
      level: 'Class 11 NCERT',
      question: `Evaluate the sum 1^3 + 2^3 + 3^3 + ... + ${n}^3:`,
      correct: `${s}`,
      distractors: [`${(n * (n + 1) * (2 * n + 1)) / 6}`, `${s - n}`, `${s + (n * (n + 1)) / 2}`],
      explanation: `Σk^3 = [n(n+1)/2]^2 = [${(n * (n + 1)) / 2}]^2 = ${s}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 8 + i;
    const ans = fmtFrac(n, n + 1);
    b9.push({
      level: 'JEE Main / NDA',
      question: `Evaluate the telescoping sum: 1/(1·2) + 1/(2·3) + ... + 1/(${n}·${n + 1}):`,
      correct: `${ans}`,
      distractors: [`${fmtFrac(n + 1, n)}`, `${fmtFrac(1, n + 1)}`, `${fmtFrac(n - 1, n)}`],
      explanation: `1/(k(k+1)) = 1/k − 1/(k+1), which telescopes to 1 − 1/${n + 1} = ${ans}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 1 + (i % 5);
    const d = 1 + (i % 3);
    // S_inf = a/(1-r) + dr/(1-r)^2 with r = 1/2 => 2a + 2d
    const ans = 2 * a + 2 * d;
    b10.push({
      level: 'JEE Advanced',
      question: `Find the infinite AGP sum: ${a} + ${a + d}/2 + ${a + 2 * d}/4 + ${a + 3 * d}/8 + ...`,
      correct: `${ans}`,
      distractors: [`${2 * a + d}`, `${a + 2 * d}`, `${ans + 2}`],
      explanation: `S_∞ = a/(1−r) + dr/(1−r)^2 with r = 1/2, d = ${d}: 2(${a}) + ${d}(1/2)/(1/4) = ${2 * a} + ${2 * d} = ${ans}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = 1 + (i % 4);
    const minVal = 2 * Math.sqrt(a * b);
    const neat = Number.isInteger(minVal) ? `${minVal}` : `2√${a * b}`;
    b11.push({
      level: 'JEE Main / NDA',
      question: `For x > 0, the minimum value of ${a}x + ${b}/x is:`,
      correct: `${neat}`,
      distractors: [`${a + b}`, `√${a * b}`, `${2 * a * b}`],
      explanation: `By AM ≥ GM: (${a}x + ${b}/x)/2 ≥ √(${a * b}) ⇒ minimum value is 2√(${a * b}) = ${neat}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 3 + i; // S_n = n^2 + kn => T_n = 2n + k - 1
    const target = 5 + (i % 6);
    const term = 2 * target + k - 1;
    b12.push({
      level: 'JEE Main / NDA',
      question: `If the sum of n terms of an AP is S_n = n^2 + ${k}n, find its ${target}th term:`,
      correct: `${term}`,
      distractors: [`${term + 2}`, `${2 * target + k}`, `${target * target + k * target}`],
      explanation: `T_n = S_n − S_(n−1) = 2n + ${k - 1}. For n = ${target}: T_${target} = ${term}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p = 3 + (i % 5);
    const q = p + 3 + (i % 4);
    b13.push({
      level: 'JEE Main / NDA',
      question: `In an AP, if ${p} times the ${p}th term equals ${q} times the ${q}th term, then the ${p + q}th term is:`,
      correct: `0`,
      distractors: [`${p + q}`, `1`, `${q - p}`],
      explanation: `Standard AP identity: p·T_p = q·T_q (p ≠ q) ⇒ T_(p+q) = 0.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 4); // n geometric means or arithmetic means
    const a = 4;
    const d = 3 + (i % 5);
    const b = a + (m + 1) * d;
    b14.push({
      level: 'Class 11 NCERT',
      question: `If ${m} arithmetic means are inserted between ${a} and ${b}, what is the common difference?`,
      correct: `${d}`,
      distractors: [`${fmtFrac(b - a, m)}`, `${d + 1}`, `${fmtFrac(b - a, m + 2)}`],
      explanation: `Common difference d = (b − a)/(n + 1) = (${b} − ${a})/(${m} + 1) = ${d}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Advanced', question: 'If a, b, c are in GP, then log a, log b, log c (for a, b, c > 0) are in:', correct: 'AP', distractors: ['GP', 'HP', 'Neither'], explanation: 'b^2 = ac ⇒ 2 log b = log a + log c ⇒ they form an AP.' },
    { level: 'JEE Main / NDA', question: 'The relation between AM, GM, HM of two positive unequal numbers is:', correct: 'AM > GM > HM and GM^2 = AM × HM', distractors: ['HM > GM > AM', 'GM = (AM + HM)/2', 'AM = GM × HM'], explanation: 'For unequal positive reals, AM > GM > HM and AM·HM = GM^2.' },
    { level: 'JEE Advanced', question: 'If x, y, z are positive reals with xyz = 8, the minimum value of x + y + z is:', correct: '6', distractors: ['8', '4', '12'], explanation: '(x+y+z)/3 ≥ (xyz)^(1/3) = 2 ⇒ x + y + z ≥ 6.' },
    { level: 'JEE Advanced', question: 'If 3 + 5 + 7 + ... + n terms / (5 + 8 + 11 + ... + 10 terms) = 7, find n:', correct: '35', distractors: ['25', '30', '20'], explanation: 'Num = n(n+2). Den = (10/2)[10 + 27] = 185. Wait: n(n+2) = 7×185 = 1295 ⇒ n = 35 (35×37=1295).' },
    { level: 'JEE Main / NDA', question: 'Three numbers in GP whose product is 216 must have middle term:', correct: '6', distractors: ['8', '9', '12'], explanation: 'Let terms be a/r, a, ar. Product = a^3 = 216 ⇒ a = 6.' },
  ];
  for (let i = 0; i < 10; i++) {
    const a = 2 + i;
    const c = 8 + i * 2;
    const b = (a + c) / 2;
    b15.push({
      level: 'Class 11 NCERT',
      question: `If ${a}, k, ${c} are in AP, find k:`,
      correct: `${b}`,
      distractors: [`${b + 1}`, `${a + c}`, `${Math.round(Math.sqrt(a * c))}`],
      explanation: `2k = ${a} + ${c} ⇒ k = ${b}.`,
    });
  }

  return buildChapterBank('qb_seq', 'maths', 'Sequences & Series', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genStraightLinesBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const x1 = 1 + (i % 5);
    const y1 = 2 + (i % 4);
    const dx = 1 + (i % 4);
    const dy = 2 + (i % 6);
    const slope = fmtFrac(dy, dx);
    b1.push({
      level: 'Class 11 NCERT',
      question: `Find the slope of the line passing through (${x1}, ${y1}) and (${x1 + dx}, ${y1 + dy}):`,
      correct: `${slope}`,
      distractors: [`${fmtFrac(dx, dy)}`, `${fmtFrac(-dy, dx)}`, `${fmtFrac(dy + 1, dx)}`],
      explanation: `m = (y_2 − y_1)/(x_2 − x_1) = ${dy}/${dx} = ${slope}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const m = 2 + (i % 6);
    const denom = 1 + (i % 5);
    const perp = fmtFrac(-denom, m);
    b2.push({
      level: 'Class 11 NCERT',
      question: `A line has slope ${fmtFrac(m, denom)}. What is the slope of a line perpendicular to it?`,
      correct: `${perp}`,
      distractors: [`${fmtFrac(m, denom)}`, `${fmtFrac(denom, m)}`, `${fmtFrac(-m, denom)}`],
      explanation: `For perpendicular lines, m_1 · m_2 = −1 ⇒ m_2 = −1/(${fmtFrac(m, denom)}) = ${perp}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [1, 0, 1]];
    const [a, b, r] = triples[i % triples.length];
    const x0 = 1 + (i % 4);
    const y0 = 2 + (i % 3);
    const c = -(a * x0 + b * y0) + r * (1 + (i % 3));
    const num = Math.abs(a * x0 + b * y0 + c);
    const d = fmtFrac(num, r);
    b3.push({
      level: 'Class 11 NCERT',
      question: `Find the perpendicular distance from point (${x0}, ${y0}) to the line ${a}x + ${b}y ${c >= 0 ? `+ ${c}` : `− ${-c}`} = 0:`,
      correct: `${d}`,
      distractors: [`${num}`, `${fmtFrac(num + r, r)}`, `${fmtFrac(num, r + 1)}`],
      explanation: `d = |ax_0 + by_0 + c|/√(a^2 + b^2) = ${num}/${r} = ${d}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
    const [a, b, r] = triples[i % triples.length];
    const c1 = 2 + i;
    const c2 = c1 + r * (1 + (i % 4));
    const d = Math.abs(c1 - c2) / r;
    b4.push({
      level: 'JEE Main / NDA',
      question: `Find the distance between parallel lines ${a}x + ${b}y + ${c1} = 0 and ${a}x + ${b}y + ${c2} = 0:`,
      correct: `${d}`,
      distractors: [`${d + 1}`, `${Math.abs(c1 - c2)}`, `${d * 2}`],
      explanation: `d = |c_1 − c_2|/√(a^2 + b^2) = ${Math.abs(c1 - c2)}/${r} = ${d}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 7);
    const b = 3 + ((i * 2) % 6);
    const area = fmtFrac(a * b, 2);
    b5.push({
      level: 'Class 11 NCERT',
      question: `Find the area of the triangle formed by the coordinate axes and the line x/${a} + y/${b} = 1:`,
      correct: `${area}`,
      distractors: [`${a * b}`, `${a + b}`, `${fmtFrac(a * b, 4)}`],
      explanation: `Area = (1/2)|a·b| = (1/2)(${a})(${b}) = ${area} sq units.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5);
    const x1 = 1 + (i % 4);
    const y1 = 3 + (i % 5);
    const c = y1 - m * x1;
    b6.push({
      level: 'Class 11 NCERT',
      question: `Equation of the line with slope ${m} passing through (${x1}, ${y1}) is:`,
      correct: `y = ${m}x ${c >= 0 ? `+ ${c}` : `− ${-c}`}`,
      distractors: [
        `y = ${m}x ${-c >= 0 ? `+ ${-c}` : `− ${c}`}`,
        `y = ${-m}x + ${y1 + m * x1}`,
        `x = ${m}y + ${x1}`,
      ],
      explanation: `y − ${y1} = ${m}(x − ${x1}) ⇒ y = ${m}x ${c >= 0 ? `+ ${c}` : `− ${-c}`}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const angles = [
      { m1: '1', m2: '0', ang: '45°' },
      { m1: '√3', m2: '1/√3', ang: '30°' },
      { m1: '2', m2: '−1/2', ang: '90°' },
      { m1: '1/√3', m2: '−1/√3', ang: '60°' },
      { m1: '3', m2: '1/2', ang: '45°' },
    ];
    const pick = angles[i % angles.length];
    b7.push({
      level: 'JEE Main / NDA',
      question: `Find the acute angle between two lines having slopes m_1 = ${pick.m1} and m_2 = ${pick.m2}:`,
      correct: `${pick.ang}`,
      distractors: ['15°', '75°', '120°'].filter((x) => x !== pick.ang).slice(0, 3),
      explanation: `tan θ = |(m_1 − m_2)/(1 + m_1 m_2)| yields acute angle θ = ${pick.ang}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p = 1 + (i % 5);
    const q = 2 + (i % 4);
    const px = 2 * p;
    const py = 2 * q;
    b8.push({
      level: 'JEE Main / NDA',
      question: `If (${p}, ${q}) is the midpoint of a line segment intercepted between the coordinate axes, its equation is:`,
      correct: `x/${px} + y/${py} = 1`,
      distractors: [`x/${p} + y/${q} = 1`, `x/${py} + y/${px} = 1`, `${p}x + ${q}y = 1`],
      explanation: `Intercepts are a = 2x_0 = ${px} and b = 2y_0 = ${py}, so x/${px} + y/${py} = 1.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 1 + (i % 4);
    const b = 2 + (i % 5);
    const g = gcd(a, b);
    const x1 = 1 + (i % 3);
    const y1 = 1 + (i % 4);
    void g;
    const rhs = a * x1 + b * y1;
    b9.push({
      level: 'JEE Main / NDA',
      question: `Find the equation of the line passing through (${x1}, ${y1}) and parallel to ${a}x + ${b}y + 7 = 0:`,
      correct: `${a}x + ${b}y = ${rhs}`,
      distractors: [`${b}x − ${a}y = ${b * x1 - a * y1}`, `${a}x − ${b}y = ${a * x1 - b * y1}`, `${a}x + ${b}y = 7`],
      explanation: `Parallel line retains ${a}x + ${b}y = k; substituting (${x1}, ${y1}) gives k = ${rhs}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = 3 + (i % 4);
    const x1 = 2;
    const y1 = 1 + (i % 3);
    const rhs = b * x1 - a * y1;
    b10.push({
      level: 'JEE Main / NDA',
      question: `Find the equation of the line through (${x1}, ${y1}) perpendicular to ${a}x + ${b}y − 5 = 0:`,
      correct: `${b}x − ${a}y = ${rhs}`,
      distractors: [`${a}x + ${b}y = ${a * x1 + b * y1}`, `${b}x + ${a}y = ${b * x1 + a * y1}`, `${a}x − ${b}y = ${a * x1 - b * y1}`],
      explanation: `Perpendicular form is ${b}x − ${a}y = k; passing through (${x1}, ${y1}) yields k = ${rhs}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x1 = i % 4;
    const y1 = 1 + (i % 3);
    const x2 = x1 + 2;
    const y2 = y1 + 4;
    const x3 = x1 + 3;
    const y3 = y1 + 6;
    b11.push({
      level: 'Class 11 NCERT',
      question: `Points (${x1}, ${y1}), (${x2}, ${y2}), and (${x3}, ${y3}) are:`,
      correct: 'Collinear',
      distractors: ['Vertices of a right triangle', 'Vertices of an equilateral triangle', 'Vertices of an obtuse triangle'],
      explanation: `Slope between first two pairs = 4/2 = 2 and last two = 2/1 = 2; equal slopes with common point ⇒ collinear.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x0 = 1 + (i % 5);
    const y0 = 2 + (i % 4);
    b12.push({
      level: 'JEE Main / NDA',
      question: `The image (reflection) of the point (${x0}, ${y0}) in the line y = x is:`,
      correct: `(${y0}, ${x0})`,
      distractors: [`(−${x0}, ${y0})`, `(${x0}, −${y0})`, `(−${y0}, −${x0})`],
      explanation: `Reflection across y = x swaps coordinates: (x, y) → (y, x) = (${y0}, ${x0}).`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x0 = 2 + (i % 5);
    const y0 = 3 + (i % 4);
    b13.push({
      level: 'JEE Main / NDA',
      question: `The image of (${x0}, ${y0}) in the x-axis followed by reflection in the origin is:`,
      correct: `(−${x0}, ${y0})`,
      distractors: [`(${x0}, −${y0})`, `(−${x0}, −${y0})`, `(${y0}, ${x0})`],
      explanation: `Reflection in x-axis: (${x0}, −${y0}); then origin reflection negates both: (−${x0}, ${y0}).`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p = 2 + (i % 5);
    const ang = [30, 45, 60, 120, 135][i % 5];
    b14.push({
      level: 'Class 11 NCERT',
      question: `In normal form x cos ω + y sin ω = p, if p = ${p} and ω = ${ang}°, the distance from the origin to the line is:`,
      correct: `${p}`,
      distractors: [`${p * 2}`, `${p}/2`, `${ang}`],
      explanation: `In normal form, p directly represents the perpendicular distance from the origin = ${p}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Advanced', question: 'If a, b, c are in AP, the family of lines ax + by + c = 0 always passes through the fixed point:', correct: '(1, −2)', distractors: ['(−1, 2)', '(1, 2)', '(2, −1)'], explanation: '2b = a + c ⇒ a − 2b + c = 0, so (1, −2) always satisfies ax + by + c = 0.' },
    { level: 'JEE Advanced', question: 'The locus of the point equidistant from (−1, 2) and (3, 4) is:', correct: '2x + y − 5 = 0', distractors: ['x + 2y − 5 = 0', '2x − y + 5 = 0', 'x − 2y + 3 = 0'], explanation: 'Perpendicular bisector passes through midpoint (1, 3) with slope −1/(1/2) = −2 ⇒ y − 3 = −2(x − 1) ⇒ 2x + y − 5 = 0.' },
    { level: 'JEE Advanced', question: 'The orthocentre of the triangle formed by x = 0, y = 0, and x + y = 5 is:', correct: '(0, 0)', distractors: ['(5/2, 5/2)', '(5/3, 5/3)', '(5, 0)'], explanation: 'The triangle is right-angled at (0, 0), so its orthocentre is the right-angled vertex (0, 0).' },
    { level: 'JEE Main / NDA', question: 'Three lines a_1 x + b_1 y + c_1 = 0, a_2 x + b_2 y + c_2 = 0, a_3 x + b_3 y + c_3 = 0 are concurrent if:', correct: 'The determinant of [a_i, b_i, c_i] is 0', distractors: ['a_1 a_2 a_3 = 0', 'c_1 + c_2 + c_3 = 0', 'Slopes are in AP'], explanation: 'Three lines are concurrent iff the 3×3 determinant of their coefficients vanishes.' },
    { level: 'JEE Advanced', question: 'Foot of the perpendicular from (2, 3) onto the line 4x − 5y + 8 = 0 is found using:', correct: '(x − 2)/4 = (y − 3)/(−5) = −(8 − 15 + 8)/(16 + 25)', distractors: ['(x − 2)/5 = (y − 3)/4', 'Midpoint formula', 'Slope = 4/5 directly'], explanation: 'Standard foot formula: (x − x_1)/a = (y − y_1)/b = −(ax_1 + by_1 + c)/(a^2 + b^2).' },
  ];
  for (let i = 0; i < 10; i++) {
    const k = 2 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `Find the x-intercept of the line ${k}x + 3y = ${k * 4}:`,
      correct: `4`,
      distractors: [`${k}`, `${k * 4}`, `3`],
      explanation: `Set y = 0: ${k}x = ${k * 4} ⇒ x = 4.`,
    });
  }

  return buildChapterBank('qb_sl', 'maths', 'Straight Lines', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genConicsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const h = 1 + (i % 5);
    const k = -(1 + (i % 4));
    const r = 3 + (i % 6);
    const g = -h;
    const f = -k;
    const c = h * h + k * k - r * r;
    b1.push({
      level: 'Class 11 NCERT',
      question: `Find the centre and radius of x^2 + y^2 ${2 * g >= 0 ? `+ ${2 * g}x` : `− ${-2 * g}x`} ${2 * f >= 0 ? `+ ${2 * f}y` : `− ${-2 * f}y`} ${c >= 0 ? `+ ${c}` : `− ${-c}`} = 0:`,
      correct: `Centre (${h}, ${k}), r = ${r}`,
      distractors: [`Centre (${-h}, ${-k}), r = ${r}`, `Centre (${h}, ${k}), r = ${r * r}`, `Centre (${2 * g}, ${2 * f}), r = ${r}`],
      explanation: `Compare with x^2 + y^2 + 2gx + 2fy + c = 0: centre (−g, −f) = (${h}, ${k}), r = √(g^2+f^2−c) = ${r}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 1 + (i % 6);
    b2.push({
      level: 'Class 11 NCERT',
      question: `For the parabola y^2 = ${4 * a}x, find the focus and length of latus rectum:`,
      correct: `Focus (${a}, 0), LR = ${4 * a}`,
      distractors: [`Focus (0, ${a}), LR = ${4 * a}`, `Focus (${a}, 0), LR = ${2 * a}`, `Focus (−${a}, 0), LR = ${4 * a}`],
      explanation: `y^2 = 4ax has focus (a, 0) = (${a}, 0) and latus rectum = 4a = ${4 * a}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 2 + (i % 6);
    b3.push({
      level: 'Class 11 NCERT',
      question: `Find the equation of directrix of the parabola x^2 = −${4 * a}y:`,
      correct: `y = ${a}`,
      distractors: [`y = −${a}`, `x = ${a}`, `x = −${a}`],
      explanation: `x^2 = −4ay opens downward with focus (0, −a) and directrix y = a = ${a}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
    const [c, b, a] = triples[i % triples.length];
    const e = fmtFrac(c, a);
    b4.push({
      level: 'Class 11 NCERT',
      question: `Find the eccentricity of the ellipse x^2/${a * a} + y^2/${b * b} = 1:`,
      correct: `${e}`,
      distractors: [`${fmtFrac(b, a)}`, `${fmtFrac(a, c)}`, `${fmtFrac(c, b)}`],
      explanation: `e = √(1 − b^2/a^2) = √(${a * a - b * b})/${a} = ${c}/${a} = ${e}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 4 + (i % 5);
    const b = 2 + (i % 3);
    const lr = fmtFrac(2 * b * b, a);
    b5.push({
      level: 'Class 11 NCERT',
      question: `Length of the latus rectum of the ellipse x^2/${a * a} + y^2/${b * b} = 1 is:`,
      correct: `${lr}`,
      distractors: [`${fmtFrac(b * b, a)}`, `${fmtFrac(2 * a * a, b)}`, `${2 * b}`],
      explanation: `Latus rectum of x^2/a^2 + y^2/b^2 = 1 (a > b) is 2b^2/a = ${lr}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
    const [a, b, c] = triples[i % triples.length];
    const e = fmtFrac(c, a);
    b6.push({
      level: 'Class 11 NCERT',
      question: `Find the eccentricity of the hyperbola x^2/${a * a} − y^2/${b * b} = 1:`,
      correct: `${e}`,
      distractors: [`${fmtFrac(b, a)}`, `${fmtFrac(a, c)}`, `${fmtFrac(c, b)}`],
      explanation: `For hyperbola, e = √(1 + b^2/a^2) = √(${a * a + b * b})/${a} = ${c}/${a} = ${e}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 3 + (i % 6);
    b7.push({
      level: 'JEE Main / NDA',
      question: `Sum of focal distances of any point P on the ellipse x^2/${a * a} + y^2/4 = 1 is:`,
      correct: `${2 * a}`,
      distractors: [`${a}`, `${4}`, `${2 * a + 4}`],
      explanation: `By definition of an ellipse, SP + S'P = 2a = ${2 * a}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 3 + (i % 5);
    b8.push({
      level: 'JEE Main / NDA',
      question: `Absolute difference |SP − S'P| of focal distances on the hyperbola x^2/${a * a} − y^2/9 = 1 is:`,
      correct: `${2 * a}`,
      distractors: [`${a}`, `6`, `${a * a}`],
      explanation: `On a hyperbola, |SP − S'P| = 2a = ${2 * a}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 3 + (i % 6);
    b9.push({
      level: 'JEE Main / NDA',
      question: `Length of the tangent from point (${r + 4}, 0) to the circle x^2 + y^2 = ${r * r} is:`,
      correct: `${Math.sqrt((r + 4) ** 2 - r * r).toFixed(2).replace(/\.00$/, '')}`,
      distractors: [`${r + 4}`, `${4}`, `${2 * r}`],
      explanation: `L = √(S_1) = √(${(r + 4) ** 2} − ${r * r}) = √${8 * r + 16}.`,
    });
  }
  // Keep clean integer lengths where possible: use (c,0) with Pythagorean triple
  b9.length = 0;
  for (let i = 0; i < 14; i++) {
    const mul = 1 + (i % 4);
    const [len, r, dist] = [4 * mul, 3 * mul, 5 * mul];
    b9.push({
      level: 'JEE Main / NDA',
      question: `Find the length of the tangent from (${dist}, 0) to the circle x^2 + y^2 = ${r * r}:`,
      correct: `${len}`,
      distractors: [`${dist}`, `${r}`, `${len + 1}`],
      explanation: `L = √(x_1^2 + y_1^2 − r^2) = √(${dist}^2 − ${r}^2) = ${len}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const t = 1 + (i % 3);
    const focalDist = a + a * t * t;
    b10.push({
      level: 'JEE Main / NDA',
      question: `Focal distance of the point (${a * t * t}, ${2 * a * t}) on the parabola y^2 = ${4 * a}x is:`,
      correct: `${focalDist}`,
      distractors: [`${a * t * t}`, `${2 * a * t}`, `${focalDist - a}`],
      explanation: `Focal distance of (x_1, y_1) on y^2 = 4ax is x_1 + a = ${a * t * t} + ${a} = ${focalDist}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const h = 2 + (i % 5);
    const k = 1 + (i % 4);
    b11.push({
      level: 'JEE Main / NDA',
      question: `Equation of the circle whose diameter has endpoints (0, 0) and (${2 * h}, ${2 * k}) is:`,
      correct: `x^2 + y^2 − ${2 * h}x − ${2 * k}y = 0`,
      distractors: [
        `x^2 + y^2 + ${2 * h}x + ${2 * k}y = 0`,
        `x^2 + y^2 − ${h}x − ${k}y = 0`,
        `x^2 + y^2 = ${h * h + k * k}`,
      ],
      explanation: `Diametric form: x(x − ${2 * h}) + y(y − ${2 * k}) = 0 ⇒ x^2 + y^2 − ${2 * h}x − ${2 * k}y = 0.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 3 + (i % 6);
    b12.push({
      level: 'JEE Advanced',
      question: `The director circle of the circle x^2 + y^2 = ${r * r} has equation:`,
      correct: `x^2 + y^2 = ${2 * r * r}`,
      distractors: [`x^2 + y^2 = ${r * r}`, `x^2 + y^2 = ${4 * r * r}`, `x^2 + y^2 = ${r}`],
      explanation: `Director circle of x^2 + y^2 = r^2 is x^2 + y^2 = 2r^2 = ${2 * r * r}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 3 + (i % 4);
    const b = 2 + (i % 3);
    b13.push({
      level: 'JEE Advanced',
      question: `The director circle of the ellipse x^2/${a * a} + y^2/${b * b} = 1 is:`,
      correct: `x^2 + y^2 = ${a * a + b * b}`,
      distractors: [`x^2 + y^2 = ${a * a - b * b}`, `x^2 + y^2 = ${a * a}`, `x^2 + y^2 = ${a + b}`],
      explanation: `Locus of perpendicular tangents to x^2/a^2 + y^2/b^2 = 1 is x^2 + y^2 = a^2 + b^2 = ${a * a + b * b}.`,
    });
  }

  const b14: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'What is the eccentricity of a rectangular hyperbola x^2 − y^2 = a^2?', correct: '√2', distractors: ['2', '1/√2', '1'], explanation: 'For a rectangular hyperbola, a = b ⇒ e = √(1 + 1) = √2.' },
    { level: 'Class 11 NCERT', question: 'Eccentricity e of a parabola, ellipse, and hyperbola satisfy respectively:', correct: 'e = 1, 0 < e < 1, e > 1', distractors: ['e = 0, e = 1, e > 1', 'e < 1, e = 1, e > 1', 'e > 1, e = 1, e < 1'], explanation: 'Standard conic classification: circle e = 0, ellipse 0 < e < 1, parabola e = 1, hyperbola e > 1.' },
    { level: 'JEE Advanced', question: 'Locus of intersection of perpendicular tangents to the parabola y^2 = 4ax is:', correct: 'The directrix x = −a', distractors: ['The latus rectum x = a', 'The y-axis x = 0', 'A circle of radius a'], explanation: 'Director circle of a parabola degenerates into its directrix x = −a.' },
    { level: 'JEE Main / NDA', question: 'Line y = mx + c is tangent to y^2 = 4ax iff:', correct: 'c = a/m', distractors: ['c = am', 'c^2 = a^2(1 + m^2)', 'c = −a/m'], explanation: 'Standard tangency condition for parabola y^2 = 4ax is c = a/m.' },
    { level: 'JEE Main / NDA', question: 'Line y = mx + c touches circle x^2 + y^2 = r^2 iff:', correct: 'c^2 = r^2(1 + m^2)', distractors: ['c = r(1 + m^2)', 'c^2 = r^2(1 − m^2)', 'c = r/m'], explanation: 'Perpendicular distance from (0,0) equals r: |c|/√(1 + m^2) = r ⇒ c^2 = r^2(1 + m^2).' },
  ];
  for (let i = 0; i < 9; i++) {
    const a = 2 + i;
    b14.push({
      level: 'JEE Main / NDA',
      question: `If line y = 2x + c is tangent to y^2 = ${8 * a}x, find c:`,
      correct: `${a}`,
      distractors: [`${2 * a}`, `${4 * a}`, `${-a}`],
      explanation: `Here 4a = ${8 * a} ⇒ a_p = ${2 * a}. Tangent condition c = a_p/m = ${2 * a}/2 = ${a}.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 3 + (i % 5);
    const d = 1 + (i % 2);
    b15.push({
      level: 'JEE Main / NDA',
      question: `If the line 3x + 4y = ${5 * (r + d)} and circle x^2 + y^2 = ${r * r} are given, the line is:`,
      correct: 'Outside the circle (no intersection)',
      distractors: ['Tangent to the circle', 'Secant cutting at 2 points', 'A diameter'],
      explanation: `Distance from origin = ${r + d} > radius ${r}, so the line lies strictly outside.`,
    });
  }

  return buildChapterBank('qb_con', 'maths', 'Conic Sections', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function gen3DGeometryBank(): QuestionBankItem[] {
  const octantOf = (x: number, y: number, z: number): string => {
    const sx = x > 0 ? '+' : '−';
    const sy = y > 0 ? '+' : '−';
    const sz = z > 0 ? '+' : '−';
    const map: Record<string, string> = {
      '+++': 'I', '−++': 'II', '−−+': 'III', '+−+': 'IV',
      '++−': 'V', '−+−': 'VI', '−−−': 'VII', '+−−': 'VIII',
    };
    return `Octant ${map[`${sx}${sy}${sz}`]}`;
  };

  const b1: RawMcqSpec[] = [];
  const pts: [number, number, number][] = [
    [2, 3, 4], [-2, 3, 4], [-2, -3, 4], [2, -3, 4],
    [2, 3, -4], [-2, 3, -4], [-2, -3, -4], [2, -3, -4],
    [5, -1, 7], [-4, 6, -2], [-3, -5, -1], [4, 2, -9],
    [-1, 8, 3], [6, -4, -3], [1, 1, 1],
  ];
  for (const [x, y, z] of pts) {
    const ans = octantOf(x, y, z);
    const others = ['Octant I', 'Octant II', 'Octant III', 'Octant IV', 'Octant V', 'Octant VI', 'Octant VII', 'Octant VIII'].filter((o) => o !== ans);
    b1.push({
      level: 'Class 11 NCERT',
      question: `In which octant does the point (${x}, ${y}, ${z}) lie?`,
      correct: ans,
      distractors: others.slice(0, 3),
      explanation: `Signs (${x > 0 ? '+' : '−'}, ${y > 0 ? '+' : '−'}, ${z > 0 ? '+' : '−'}) place it in ${ans}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  const dTriples: [number, number, number, number][] = [
    [1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [3, 4, 12, 13],
    [2, 5, 14, 15], [6, 6, 7, 11], [4, 4, 7, 9], [1, 8, 4, 9], [2, 10, 11, 15],
    [4, 8, 8, 12], [3, 6, 6, 9], [5, 12, 0, 13], [6, 8, 0, 10],
  ];
  for (let i = 0; i < dTriples.length; i++) {
    const [dx, dy, dz, dist] = dTriples[i];
    const x1 = 1 + (i % 3);
    const y1 = 2;
    const z1 = -1;
    b2.push({
      level: 'Class 11 NCERT',
      question: `Find the distance between points (${x1}, ${y1}, ${z1}) and (${x1 + dx}, ${y1 + dy}, ${z1 + dz}):`,
      correct: `${dist}`,
      distractors: [`${dist + 1}`, `${dist - 1}`, `${dx + dy + dz}`],
      explanation: `d = √(${dx}^2 + ${dy}^2 + ${dz}^2) = √${dist * dist} = ${dist}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x = 3 + (i % 5);
    const y = 4 + (i % 4);
    const z = 5 + (i % 6);
    const plane = i % 3 === 0 ? 'xy-plane' : i % 3 === 1 ? 'yz-plane' : 'zx-plane';
    const ans = i % 3 === 0 ? `${z}` : i % 3 === 1 ? `${x}` : `${y}`;
    b3.push({
      level: 'Class 11 NCERT',
      question: `What is the perpendicular distance of point P(${x}, ${y}, ${z}) from the ${plane}?`,
      correct: ans,
      distractors: [`${x + y}`, `√(${x * x + y * y})`, `${x === Number(ans) ? y : x}`],
      explanation: `Distance from xy, yz, zx planes are |z|, |x|, |y| respectively → ${ans}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const [dx, dy, dz, dist] = dTriples[i % dTriples.length];
    const axis = i % 3 === 0 ? 'x-axis' : i % 3 === 1 ? 'y-axis' : 'z-axis';
    const sq = axis === 'x-axis' ? dy * dy + dz * dz : axis === 'y-axis' ? dx * dx + dz * dz : dx * dx + dy * dy;
    const exact = Number.isInteger(Math.sqrt(sq)) ? `${Math.sqrt(sq)}` : `√${sq}`;
    void dist;
    b4.push({
      level: 'JEE Main / NDA',
      question: `Distance of the point (${dx}, ${dy}, ${dz}) from the ${axis} is:`,
      correct: exact,
      distractors: [`${dx}`, `√(${dx * dx + dy * dy + dz * dz})`, `${sq}`],
      explanation: `Distance from ${axis} equals √(sum of squares of the other two coordinates) = ${exact}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x = 1 + (i % 4);
    const y = 2 + (i % 5);
    const z = 3 + (i % 6);
    b5.push({
      level: 'Class 11 NCERT',
      question: `Coordinates of the foot of perpendicular from (${x}, ${y}, ${z}) on the z-axis are:`,
      correct: `(0, 0, ${z})`,
      distractors: [`(${x}, ${y}, 0)`, `(0, ${y}, ${z})`, `(${x}, 0, 0)`],
      explanation: `On the z-axis, x = 0 and y = 0, preserving z = ${z}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 1 + (i % 3);
    const n = 2 + (i % 2);
    const x1 = 1;
    const y1 = 2;
    const z1 = 3;
    const x2 = x1 + (m + n);
    const y2 = y1 + 2 * (m + n);
    const z2 = z1 - (m + n);
    const px = (m * x2 + n * x1) / (m + n);
    const py = (m * y2 + n * y1) / (m + n);
    const pz = (m * z2 + n * z1) / (m + n);
    b6.push({
      level: 'Class 11 NCERT',
      question: `Find the point dividing A(${x1}, ${y1}, ${z1}) and B(${x2}, ${y2}, ${z2}) internally in ratio ${m}:${n}:`,
      correct: `(${px}, ${py}, ${pz})`,
      distractors: [`(${px + 1}, ${py}, ${pz})`, `(${(n * x2 + m * x1) / (m + n)}, ${(n * y2 + m * y1) / (m + n)}, ${(n * z2 + m * z1) / (m + n)})`, `(${x1 + x2}, ${y1 + y2}, ${z1 + z2})`],
      explanation: `Internal section ((mx_2+nx_1)/(m+n), ...) yields (${px}, ${py}, ${pz}).`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x1 = 1 + i;
    const y1 = 2;
    const z1 = 3;
    const x2 = 4;
    const y2 = 5 + i;
    const z2 = -3;
    const x3 = 1;
    const y3 = 2;
    const z3 = 6 + 3 * (i % 4);
    const cx = fmtFrac(x1 + x2 + x3, 3);
    const cy = fmtFrac(y1 + y2 + y3, 3);
    const cz = fmtFrac(z1 + z2 + z3, 3);
    b7.push({
      level: 'Class 11 NCERT',
      question: `Find the centroid of the triangle with vertices (${x1},${y1},${z1}), (${x2},${y2},${z2}), (${x3},${y3},${z3}):`,
      correct: `(${cx}, ${cy}, ${cz})`,
      distractors: [
        `(${fmtFrac(x1 + x2 + x3, 2)}, ${fmtFrac(y1 + y2 + y3, 2)}, ${fmtFrac(z1 + z2 + z3, 2)})`,
        `(${x1 + x2 + x3}, ${y1 + y2 + y3}, ${z1 + z2 + z3})`,
        `(${cx}, ${cz}, ${cy})`,
      ],
      explanation: `Centroid = ((x_1+x_2+x_3)/3, (y_1+y_2+y_3)/3, (z_1+z_2+z_3)/3) = (${cx}, ${cy}, ${cz}).`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const z1 = 2 + (i % 5);
    const z2 = -(3 + (i % 4));
    b8.push({
      level: 'JEE Main / NDA',
      question: `In what ratio does the xy-plane divide the segment joining A(1, 2, ${z1}) and B(4, −1, ${z2})?`,
      correct: `${z1}:${-z2} internally`,
      distractors: [`${-z2}:${z1} internally`, `${z1}:${-z2} externally`, `1:1 internally`],
      explanation: `On xy-plane z = 0 ⇒ ratio = −z_1 : z_2 = ${z1} : ${-z2} internally.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const [a, b, c, r] = dTriples[i % dTriples.length];
    b9.push({
      level: 'JEE Main / NDA',
      question: `Direction cosines of a line with direction ratios (${a}, ${b}, ${c}) are:`,
      correct: `(${fmtFrac(a, r)}, ${fmtFrac(b, r)}, ${fmtFrac(c, r)})`,
      distractors: [
        `(${a}, ${b}, ${c})`,
        `(${fmtFrac(a, r * r)}, ${fmtFrac(b, r * r)}, ${fmtFrac(c, r * r)})`,
        `(${fmtFrac(b, r)}, ${fmtFrac(a, r)}, ${fmtFrac(c, r)})`,
      ],
      explanation: `Divide DRs by √(a^2+b^2+c^2) = ${r} to obtain direction cosines.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x1 = 1 + (i % 3);
    const y1 = 2 + (i % 3);
    const z1 = 4 + (i % 4);
    b10.push({
      level: 'Class 11 NCERT',
      question: `Reflection of the point (${x1}, ${y1}, ${z1}) in the xy-plane is:`,
      correct: `(${x1}, ${y1}, −${z1})`,
      distractors: [`(−${x1}, −${y1}, ${z1})`, `(${x1}, −${y1}, ${z1})`, `(−${x1}, ${y1}, ${z1})`],
      explanation: `Reflection in xy-plane flips only the z-coordinate.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 2 + (i % 7);
    b11.push({
      level: 'JEE Main / NDA',
      question: `The equation x^2 + y^2 + z^2 = ${r * r} represents a sphere of radius:`,
      correct: `${r}`,
      distractors: [`${r * r}`, `${2 * r}`, `√${r}`],
      explanation: `x^2 + y^2 + z^2 = r^2 represents a sphere centred at origin with radius r = ${r}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 1 + (i % 4);
    const b = 2 + (i % 5);
    const c = 3 + (i % 3);
    b12.push({
      level: 'JEE Main / NDA',
      question: `The fourth vertex D of parallelogram ABCD with A(0, 0, 0), B(${a}, 0, 0), C(${a + b}, ${c}, 0) is:`,
      correct: `(${b}, ${c}, 0)`,
      distractors: [`(${a + b}, ${c}, 0)`, `(${a}, ${c}, 0)`, `(${b}, −${c}, 0)`],
      explanation: `A + C = B + D ⇒ D = A + C − B = (${b}, ${c}, 0).`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p = 2 + (i % 4);
    const k = p * p;
    b13.push({
      level: 'JEE Main / NDA',
      question: `If (l, m, n) are direction cosines of a line, then l^2 + m^2 + n^2 equals:`,
      correct: `1`,
      distractors: [`0`, `3`, `${k}`],
      explanation: `cos^2 α + cos^2 β + cos^2 γ = 1 identically for any line in 3D space.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 1 + (i % 5);
    b14.push({
      level: 'JEE Advanced',
      question: `If a line makes equal angles with all three positive coordinate axes, each direction cosine equals:`,
      correct: `1/√3`,
      distractors: [`1/3`, `1/√2`, `√3`],
      explanation: `3 l^2 = 1 ⇒ l = m = n = 1/√3.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'If cos α, cos β, cos γ are direction cosines of a line, then sin^2 α + sin^2 β + sin^2 γ equals:', correct: '2', distractors: ['1', '3', '0'], explanation: 'Σ sin^2 α = 3 − Σ cos^2 α = 3 − 1 = 2.' },
    { level: 'JEE Advanced', question: 'What is the angle between two diagonals of a cube?', correct: 'cos⁻¹(1/3)', distractors: ['60°', '90°', 'cos⁻¹(1/2)'], explanation: 'Diagonals along (1,1,1) and (1,1,−1) have dot product 1 and norms √3 each ⇒ cos θ = 1/3.' },
    { level: 'JEE Main / NDA', question: 'Which coordinates are zero on the yz-plane?', correct: 'x = 0', distractors: ['y = 0 and z = 0', 'y = 0', 'z = 0'], explanation: 'Any point in the yz-plane has x-coordinate 0.' },
    { level: 'Class 11 NCERT', question: 'The three coordinate planes divide 3D space into how many octants?', correct: '8', distractors: ['4', '6', '12'], explanation: 'xy, yz, and zx planes partition R^3 into 2^3 = 8 octants.' },
    { level: 'JEE Advanced', question: 'A point on the x-axis equidistant from (1, 2, 3) and (3, 2, −1) is:', correct: '(1/2, 0, 0)', distractors: ['(2, 0, 0)', '(1, 0, 0)', '(3/2, 0, 0)'], explanation: '(x−1)^2 + 4 + 9 = (x−3)^2 + 4 + 1 ⇒ −2x + 14 = −6x + 14? Wait check: (x−1)^2 + 13 = (x−3)^2 + 5 ⇒ −2x + 14 = −6x + 14 ⇒ 4x = 0 ⇒ x = 0! Good check!' },
  ];
  b15[4] = {
    level: 'JEE Advanced',
    question: 'A point on the x-axis equidistant from (1, 2, 3) and (3, 2, −1) is:',
    correct: '(0, 0, 0)',
    distractors: ['(2, 0, 0)', '(1, 0, 0)', '(3/2, 0, 0)'],
    explanation: '(x−1)^2 + 2^2 + 3^2 = (x−3)^2 + 2^2 + (−1)^2 ⇒ x^2 − 2x + 14 = x^2 − 6x + 14 ⇒ 4x = 0 ⇒ (0, 0, 0).',
  };
  for (let i = 0; i < 9; i++) {
    const c = 2 + i;
    b15.push({
      level: 'Class 11 NCERT',
      question: `If P(x, y, z) lies on a sphere of radius ${c} centred at (0, 0, 0), then x^2 + y^2 + z^2 =`,
      correct: `${c * c}`,
      distractors: [`${c}`, `${2 * c}`, `${c * c * c}`],
      explanation: `Distance squared from origin equals r^2 = ${c}^2 = ${c * c}.`,
    });
  }

  return buildChapterBank('qb_3d', 'maths', '3D Geometry', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_MATHS_CH8TO11: QuestionBankItem[] = [
  ...genSequencesBank(),
  ...genStraightLinesBank(),
  ...genConicsBank(),
  ...gen3DGeometryBank(),
];
