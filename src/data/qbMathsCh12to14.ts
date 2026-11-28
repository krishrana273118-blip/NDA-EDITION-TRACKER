import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, nCr, type RawMcqSpec } from './qbGeneratorUtils';

function genLimitsDerivativesBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 2 + (i % 7);
    const n = 3 + (i % 4);
    const ans = n * (a ** (n - 1));
    b1.push({
      level: 'Class 11 NCERT',
      question: `Evaluate lim (x → ${a}) (x^${n} − ${a ** n}) / (x − ${a}):`,
      correct: `${ans}`,
      distractors: [`${a ** n}`, `${n * a}`, `${n * (a ** n)}`],
      explanation: `Using lim (x→a) (x^n − a^n)/(x − a) = n·a^(n−1) = ${n}·${a}^${n - 1} = ${ans}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const p = 2 + (i % 6);
    const q = 3 + ((i * 2) % 7);
    b2.push({
      level: 'Class 11 NCERT',
      question: `Evaluate lim (x → 0) (sin ${p}x) / (sin ${q}x):`,
      correct: `${fmtFrac(p, q)}`,
      distractors: [`${fmtFrac(q, p)}`, `1`, `0`],
      explanation: `lim (x→0) [(sin px / px) · (qx / sin qx) · (p/q)] = ${fmtFrac(p, q)}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const k = 2 + (i % 7);
    const ans = fmtFrac(k * k, 2);
    b3.push({
      level: 'JEE Main / NDA',
      question: `Evaluate lim (x → 0) (1 − cos ${k}x) / x^2:`,
      correct: `${ans}`,
      distractors: [`${k}`, `${k * k}`, `${fmtFrac(k, 2)}`],
      explanation: `1 − cos kx = 2 sin^2(kx/2), so limit equals 2(k/2)^2 = k^2/2 = ${ans}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 6);
    const b = 3 + (i % 5);
    b4.push({
      level: 'Class 11 NCERT',
      question: `Evaluate lim (x → ∞) (${a}x^2 + 5x − 1) / (${b}x^2 − 2x + 7):`,
      correct: `${fmtFrac(a, b)}`,
      distractors: [`0`, `∞`, `${fmtFrac(-1, 7)}`],
      explanation: `Dividing numerator and denominator by highest power x^2 leaves ${a}/${b} = ${fmtFrac(a, b)}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 6);
    b5.push({
      level: 'JEE Main / NDA',
      question: `Evaluate lim (x → ∞) (1 + ${k}/x)^x:`,
      correct: `e^${k}`,
      distractors: [`e`, `1`, `e^(${k - 1})`],
      explanation: `Standard 1^∞ form: lim (x→∞) (1 + a/x)^(bx) = e^(ab) = e^${k}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const x0 = 1 + (i % 3);
    const der = 3 * a * x0 * x0 + 4;
    b6.push({
      level: 'Class 11 NCERT',
      question: `If f(x) = ${a}x^3 + 4x − 7, find f'(${x0}):`,
      correct: `${der}`,
      distractors: [`${der - 4}`, `${3 * a * x0 + 4}`, `${a * x0 ** 3 + 4 * x0 - 7}`],
      explanation: `f'(x) = ${3 * a}x^2 + 4 ⇒ f'(${x0}) = ${3 * a}(${x0}^2) + 4 = ${der}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 6);
    b7.push({
      level: 'Class 11 NCERT',
      question: `What is d/dx [sin(${k}x)]?`,
      correct: `${k} cos(${k}x)`,
      distractors: [`cos(${k}x)`, `−${k} cos(${k}x)`, `${k} sin(${k}x)`],
      explanation: `By chain rule, d/dx[sin(kx)] = k cos(kx) = ${k} cos(${k}x).`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 7);
    const b = 5 + (i % 6);
    b8.push({
      level: 'JEE Main / NDA',
      question: `Evaluate lim (x → 0) (e^(${a}x) − 1) / (${b}x):`,
      correct: `${fmtFrac(a, b)}`,
      distractors: [`${a}`, `${fmtFrac(b, a)}`, `1`],
      explanation: `Using lim (u→0) (e^u − 1)/u = 1, answer = ${a}/${b} = ${fmtFrac(a, b)}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 7);
    b9.push({
      level: 'Class 11 NCERT',
      question: `Evaluate lim (x → 0) ln(1 + ${a}x) / x:`,
      correct: `${a}`,
      distractors: [`1`, `1/${a}`, `0`],
      explanation: `lim (x→0) ln(1 + ax)/(ax) · a = ${a}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 6);
    const at = 1;
    const val = 2 * k * at;
    b10.push({
      level: 'JEE Main / NDA',
      question: `Find the derivative of f(x) = x^${k} e^x at x = 1:`,
      correct: `${k + 1}e`,
      distractors: [`${k}e`, `${k - 1}e`, `e`],
      explanation: `Product rule: f'(x) = (${k}x^(${k - 1}) + x^${k})e^x. At x = 1, f'(1) = ${k + 1}e.`,
    });
    void val;
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const c = 1 + (i % 7);
    b11.push({
      level: 'JEE Main / NDA',
      question: `Evaluate lim (x → ${c}^+) |x − ${c}| / (x − ${c}):`,
      correct: `1`,
      distractors: [`−1`, `0`, `Does not exist`],
      explanation: `As x → ${c}^+, x − ${c} > 0, so |x − ${c}| = x − ${c} and the ratio is 1.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 6);
    b12.push({
      level: 'JEE Advanced',
      question: `Evaluate lim (x → 0) (tan ${k}x − sin ${k}x) / x^3:`,
      correct: `${fmtFrac(k ** 3, 2)}`,
      distractors: [`${k ** 3}`, `${fmtFrac(k, 2)}`, `0`],
      explanation: `tan u − sin u = sin u(1 − cos u)/cos u ~ u · (u^2/2) = u^3/2. With u = ${k}x, limit = ${k}^3/2 = ${fmtFrac(k ** 3, 2)}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = 3 + (i % 4);
    b13.push({
      level: 'JEE Main / NDA',
      question: `If y = (${a}x + 1)/(${b}x + 1), find dy/dx at x = 0:`,
      correct: `${a - b}`,
      distractors: [`${a + b}`, `${b - a}`, `${a * b}`],
      explanation: `Quotient rule: y' = [(${b}x+1)${a} − (${a}x+1)${b}]/(${b}x+1)^2 = (${a - b})/(${b}x+1)^2. At x=0, y'(0) = ${a - b}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 3 + (i % 6);
    b14.push({
      level: 'Class 11 NCERT',
      question: `Evaluate lim (x → 0) [√(${a} + x) − √${a}] / x:`,
      correct: `1 / (2√${a})`,
      distractors: [`1 / √${a}`, `2√${a}`, `√${a} / 2`],
      explanation: `Rationalizing numerator gives 1/[√(${a}+x) + √${a}] → 1/(2√${a}).`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'lim (x → 0) (a^x − b^x)/x equals (a, b > 0):', correct: 'ln(a/b)', distractors: ['ln(ab)', 'a − b', 'ln(b/a)'], explanation: 'Split into (a^x − 1)/x − (b^x − 1)/x = ln a − ln b = ln(a/b).' },
    { level: 'JEE Advanced', question: 'At x = 2, the function f(x) = |x − 2| is:', correct: 'Continuous but NOT differentiable', distractors: ['Differentiable and continuous', 'Discontinuous', 'Neither continuous nor differentiable'], explanation: 'LHL = RHL = f(2) = 0 (continuous), but LHD = −1 ≠ RHD = +1 (sharp corner).' },
    { level: 'Class 11 NCERT', question: 'd/dx [sec x] equals:', correct: 'sec x tan x', distractors: ['−sec x tan x', 'sec^2 x', 'cosec x cot x'], explanation: 'Standard derivative: (sec x)\' = sec x tan x.' },
    { level: 'JEE Advanced', question: 'lim (x → 0) x^2 sin(1/x) equals:', correct: '0', distractors: ['1', 'Does not exist', '∞'], explanation: 'By Squeeze Theorem, −x^2 ≤ x^2 sin(1/x) ≤ x^2, and both bounds tend to 0.' },
    { level: 'JEE Main / NDA', question: 'If f(x) = [x] (greatest integer function), then lim (x → 2^−) [x] is:', correct: '1', distractors: ['2', '0', 'Does not exist'], explanation: 'Just below 2 (e.g. 1.999), [x] = 1.' },
  ];
  for (let i = 0; i < 9; i++) {
    const k = 2 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `Evaluate lim (x → 0) sin(${k}x) / x:`,
      correct: `${k}`,
      distractors: [`1/${k}`, `1`, `0`],
      explanation: `lim (x→0) [sin(kx)/(kx)] · k = ${k}.`,
    });
  }

  return buildChapterBank('qb_lim', 'maths', 'Limits & Derivatives', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genStatisticsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const mean = 10 + i * 2;
    const shift = 3 + (i % 5);
    b1.push({
      level: 'Class 11 NCERT',
      question: `If the mean of 20 observations is ${mean} and ${shift} is added to every observation, the new mean is:`,
      correct: `${mean + shift}`,
      distractors: [`${mean}`, `${mean * shift}`, `${mean + shift / 2}`],
      explanation: `Adding a constant k to each value increases the mean by k: ${mean} + ${shift} = ${mean + shift}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const varOld = 4 + (i % 7);
    const scale = 2 + (i % 4);
    b2.push({
      level: 'JEE Main / NDA',
      question: `Variance of a dataset is ${varOld}. If every observation is multiplied by ${scale}, the new variance becomes:`,
      correct: `${varOld * scale * scale}`,
      distractors: [`${varOld * scale}`, `${varOld + scale}`, `${varOld}`],
      explanation: `Var(kx) = k^2 Var(x) = ${scale}^2 × ${varOld} = ${varOld * scale * scale}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const sdOld = 3 + (i % 6);
    const shift = 10 + i;
    b3.push({
      level: 'Class 11 NCERT',
      question: `If the standard deviation of a dataset is ${sdOld} and ${shift} is added to every observation, the new SD is:`,
      correct: `${sdOld}`,
      distractors: [`${sdOld + shift}`, `${sdOld * shift}`, `${sdOld ** 2}`],
      explanation: `Standard deviation is independent of change of origin (adding/subtracting a constant does not alter spread).`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 3 + 2 * (i % 6); // odd n: 3,5,7,9,11,13
    const mean = (n + 1) / 2;
    const vari = (n * n - 1) / 12;
    if (i % 2 === 0) {
      b4.push({
        level: 'JEE Main / NDA',
        question: `Find the variance of the first ${n} natural numbers {1, 2, ..., ${n}}:`,
        correct: `${vari}`,
        distractors: [`${mean}`, `${vari + 1}`, `${n * n / 12}`],
        explanation: `Variance of {1, ..., n} = (n^2 − 1)/12 = (${n * n} − 1)/12 = ${vari}.`,
      });
    } else {
      b4.push({
        level: 'Class 11 NCERT',
        question: `Mean of the first ${n} natural numbers {1, ..., ${n}} is:`,
        correct: `${mean}`,
        distractors: [`${vari}`, `${n / 2}`, `${n}`],
        explanation: `Mean = (n + 1)/2 = (${n} + 1)/2 = ${mean}.`,
      });
    }
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const base = 10 + i;
    const nums = [base - 4, base - 2, base, base + 2, base + 4];
    const md = (4 + 2 + 0 + 2 + 4) / 5; // 2.4
    b5.push({
      level: 'Class 11 NCERT',
      question: `Find the Mean Deviation about the mean for the data: ${nums.join(', ')}:`,
      correct: `${md}`,
      distractors: [`2`, `3`, `2.8`],
      explanation: `Mean = ${base}. Deviations |x − ${base}| are 4, 2, 0, 2, 4; mean deviation = 12/5 = 2.4.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const sd = 4 + (i % 6);
    const mean = 20 + i * 5;
    const cv = fmtFrac(sd * 100, mean);
    b6.push({
      level: 'Class 11 NCERT',
      question: `If Mean = ${mean} and Standard Deviation = ${sd}, find the Coefficient of Variation (CV %):`,
      correct: `${cv}%`,
      distractors: [`${fmtFrac(mean * 100, sd)}%`, `${sd}%`, `${fmtFrac(sd * sd * 100, mean)}%`],
      explanation: `CV = (σ / x̄) × 100% = (${sd}/${mean}) × 100% = ${cv}%.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const base = 10 + i * 2;
    const arr = [base, base + 2, base + 4, base + 6, base + 8];
    // Variance of AP with d=2, n=5: sum of (-4,-2,0,2,4)^2 / 5 = 40/5 = 8
    b7.push({
      level: 'JEE Main / NDA',
      question: `Find the variance of the 5 observations ${arr.join(', ')}:`,
      correct: `8`,
      distractors: [`4`, `10`, `2.4`],
      explanation: `Mean = ${base + 4}. Deviations are −4, −2, 0, 2, 4. Variance = (16+4+0+4+16)/5 = 40/5 = 8.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n1 = 10;
    const n2 = 15 + (i % 3) * 5;
    const m1 = 20 + i;
    const m2 = 30 + i;
    const combined = fmtFrac(n1 * m1 + n2 * m2, n1 + n2);
    b8.push({
      level: 'JEE Main / NDA',
      question: `Two groups of sizes ${n1} and ${n2} have means ${m1} and ${m2}. Find the combined mean:`,
      correct: `${combined}`,
      distractors: [`${fmtFrac(m1 + m2, 2)}`, `${m1 + m2}`, `${fmtFrac(n1 * m2 + n2 * m1, n1 + n2)}`],
      explanation: `Combined mean = (n_1 x̄_1 + n_2 x̄_2)/(n_1 + n_2) = ${combined}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 5;
    const sumX = 25 + i * 5; // mean = 5 + i
    const mean = sumX / n;
    const sumX2 = n * (mean * mean + 9); // variance = 9, SD = 3
    b9.push({
      level: 'JEE Main / NDA',
      question: `For ${n} observations, Σx_i = ${sumX} and Σx_i^2 = ${sumX2}. Find the standard deviation:`,
      correct: `3`,
      distractors: [`9`, `${mean}`, `√${mean}`],
      explanation: `Var = Σx^2/n − (Σx/n)^2 = ${sumX2 / n} − ${mean * mean} = 9 ⇒ SD = √9 = 3.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const mean = 20 + i;
    const median = 22 + i;
    const mode = 3 * median - 2 * mean;
    b10.push({
      level: 'Class 11 NCERT',
      question: `For a moderately skewed distribution with Mean = ${mean} and Median = ${median}, the empirical Mode is:`,
      correct: `${mode}`,
      distractors: [`${(mean + median) / 2}`, `${2 * median - mean}`, `${3 * mean - 2 * median}`],
      explanation: `Empirical formula: Mode = 3·Median − 2·Mean = 3(${median}) − 2(${mean}) = ${mode}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 12 + i;
    const wrong = 10 + i;
    const right = 20 + i; // diff = +10 over 10 obs -> +1 to mean
    b11.push({
      level: 'JEE Main / NDA',
      question: `The mean of 10 numbers was ${m}. Later, one entry ${wrong} was corrected to ${right}. Find the corrected mean:`,
      correct: `${m + 1}`,
      distractors: [`${m - 1}`, `${m + 10}`, `${m}`],
      explanation: `Sum increases by (${right} − ${wrong}) = 10, so mean increases by 10/10 = 1 ⇒ ${m + 1}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const d = 3 + (i % 5);
    const n = 7;
    const vari = (d * d * (n * n - 1)) / 12; // 4 * d^2
    b12.push({
      level: 'JEE Advanced',
      question: `Find the variance of an arithmetic progression of ${n} terms with common difference d = ${d}:`,
      correct: `${vari}`,
      distractors: [`${4 * d}`, `${d * d}`, `${vari + d}`],
      explanation: `Variance of n-term AP with difference d is d^2(n^2 − 1)/12 = ${d}^2(48)/12 = ${vari}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const base = 5 + i;
    const s = [base, base + 1, base + 3, base + 7, base + 12];
    b13.push({
      level: 'Class 11 NCERT',
      question: `What is the median of the observations ${s[2]}, ${s[0]}, ${s[4]}, ${s[1]}, ${s[3]}?`,
      correct: `${s[2]}`,
      distractors: [`${s[1]}`, `${s[3]}`, `${base + 4}`],
      explanation: `Sort ascending: ${s.join(', ')}. The middle (3rd) value is ${s[2]}.`,
    });
  }

  const b14: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'The sum of deviations of observations from their arithmetic mean Σ(x_i − x̄) is always:', correct: '0', distractors: ['1', 'n·x̄', 'Minimum non-zero'], explanation: 'Σ(x_i − x̄) = Σx_i − n·x̄ = 0 identically.' },
    { level: 'JEE Main / NDA', question: 'Mean Deviation about a value a is MINIMUM when a equals:', correct: 'Median', distractors: ['Mean', 'Mode', 'Range midpoint'], explanation: 'Σ|x_i − a| is minimized when a is the Median.' },
    { level: 'JEE Main / NDA', question: 'Sum of squares of deviations Σ(x_i − a)^2 is MINIMUM when a equals:', correct: 'Arithmetic Mean', distractors: ['Median', 'Mode', 'Geometric Mean'], explanation: 'd/da Σ(x_i − a)^2 = 0 gives a = x̄ (Mean).' },
    { level: 'JEE Advanced', question: 'If every observation is transformed by y_i = a x_i + b (a ≠ 0), then σ_y equals:', correct: '|a| σ_x', distractors: ['a σ_x + b', 'a^2 σ_x', 'σ_x + |b|'], explanation: 'SD scales by |a| and is invariant to shift b.' },
    { level: 'JEE Main / NDA', question: 'Which measure of dispersion is easiest to compute but ignores intermediate values?', correct: 'Range (Max − Min)', distractors: ['Standard Deviation', 'Mean Deviation', 'Variance'], explanation: 'Range = x_max − x_min depends solely on the two extreme values.' },
  ];
  for (let i = 0; i < 9; i++) {
    const a = 3 + i;
    const b = 12 + i * 2;
    b14.push({
      level: 'Class 11 NCERT',
      question: `For the data ${a + 2}, ${a}, ${b}, ${a + 5}, find the Range:`,
      correct: `${b - a}`,
      distractors: [`${b + a}`, `${b - a - 2}`, `${a}`],
      explanation: `Range = Max − Min = ${b} − ${a} = ${b - a}.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const cvA = 12 + i;
    const cvB = 25 + i;
    b15.push({
      level: 'Class 11 NCERT',
      question: `Dataset A has CV = ${cvA}% and Dataset B has CV = ${cvB}%. Which dataset is more consistent?`,
      correct: `Dataset A`,
      distractors: [`Dataset B`, `Both equally consistent`, `Cannot compare without means`],
      explanation: `Smaller Coefficient of Variation implies lower relative dispersion and higher consistency.`,
    });
  }

  return buildChapterBank('qb_stat', 'maths', 'Statistics', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genProbabilityBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let s = 2; s <= 12; s++) {
    const ways = s <= 7 ? s - 1 : 13 - s;
    b1.push({
      level: 'Class 11 NCERT',
      question: `Two fair dice are thrown simultaneously. Probability of getting a sum equal to ${s} is:`,
      correct: `${fmtFrac(ways, 36)}`,
      distractors: [`${fmtFrac(ways + 1, 36)}`, `${fmtFrac(Math.max(1, ways - 1), 36)}`, `${fmtFrac(1, 6)}`],
      explanation: `There are ${ways} outcomes out of 36 summing to ${s} ⇒ P = ${fmtFrac(ways, 36)}.`,
    });
  }
  b1.push(
    { level: 'JEE Main / NDA', question: 'Two dice are rolled. Probability that the sum is a prime number is:', correct: '5/12', distractors: ['1/2', '7/12', '1/3'], explanation: 'Prime sums (2,3,5,7,11) have 1+2+4+6+2 = 15 outcomes out of 36 ⇒ 15/36 = 5/12.' },
    { level: 'JEE Main / NDA', question: 'Two dice are rolled. Probability of getting a doublet (both faces equal) is:', correct: '1/6', distractors: ['1/12', '1/36', '5/36'], explanation: '6 doublets out of 36 outcomes ⇒ 6/36 = 1/6.' },
    { level: 'JEE Main / NDA', question: 'Two dice are thrown. Probability of getting an even sum is:', correct: '1/2', distractors: ['1/3', '5/12', '7/18'], explanation: '18 out of 36 pairs have an even sum ⇒ 1/2.' },
    { level: 'JEE Advanced', question: 'Two dice are rolled. Probability that the product of faces is a multiple of 6 is:', correct: '5/12', distractors: ['1/2', '1/3', '7/18'], explanation: '15 out of 36 pairs have product divisible by 6: (6,x),(x,6) -> 11 pairs + (2,3),(3,2),(3,4),(4,3) -> 4 more = 15/36 = 5/12.' }
  );

  const b2: RawMcqSpec[] = [];
  for (let n = 2; n <= 5; n++) {
    for (let k = 0; k <= n; k++) {
      if (b2.length >= 15) break;
      const tot = 2 ** n;
      const fav = nCr(n, k);
      b2.push({
        level: 'Class 11 NCERT',
        question: `${n} fair coins are tossed together. Probability of getting exactly ${k} heads is:`,
        correct: `${fmtFrac(fav, tot)}`,
        distractors: [`${fmtFrac(fav + 1, tot)}`, `${fmtFrac(1, tot)}`, `${fmtFrac(k, n)}`],
        explanation: `^${n}C_${k} / 2^${n} = ${fav}/${tot} = ${fmtFrac(fav, tot)}.`,
      });
    }
  }

  const b3: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'One card is drawn from a well-shuffled 52-card deck. Probability of getting a King is:', correct: '1/13', distractors: ['1/52', '1/4', '2/13'], explanation: '4 Kings in 52 cards ⇒ 4/52 = 1/13.' },
    { level: 'Class 11 NCERT', question: 'Probability of drawing a red face card (J, Q, K of Hearts/Diamonds) from 52 cards is:', correct: '3/26', distractors: ['3/13', '1/13', '1/26'], explanation: '6 red face cards out of 52 ⇒ 6/52 = 3/26.' },
    { level: 'Class 11 NCERT', question: 'Probability of drawing an Ace or a Spade from a 52-card deck is:', correct: '4/13', distractors: ['17/52', '1/4', '3/13'], explanation: '4 Aces + 13 Spades − 1 Ace of Spades = 16 cards ⇒ 16/52 = 4/13.' },
    { level: 'JEE Main / NDA', question: 'Two cards are drawn together from 52 cards. Probability both are Aces is:', correct: '1/221', distractors: ['1/169', '1/52', '3/221'], explanation: '^4C_2 / ^52C_2 = 6 / 1326 = 1/221.' },
    { level: 'JEE Main / NDA', question: 'Two cards are drawn simultaneously from 52 cards. Probability both are from the same suit is:', correct: '4/17', distractors: ['1/4', '1/17', '3/17'], explanation: '4 × ^13C_2 / ^52C_2 = 4(78)/1326 = 312/1326 = 4/17.' },
    { level: 'JEE Advanced', question: 'Two cards are drawn from 52 cards. Probability one is red and one is black is:', correct: '26/51', distractors: ['1/2', '25/51', '13/51'], explanation: '(^26C_1 · ^26C_1) / ^52C_2 = 676 / 1326 = 26/51.' },
    { level: 'Class 11 NCERT', question: 'Probability of getting a non-face card from a standard 52-card deck is:', correct: '10/13', distractors: ['3/13', '9/13', '11/13'], explanation: '52 − 12 face cards = 40 non-face cards ⇒ 40/52 = 10/13.' },
  ];
  for (let i = 0; i < 8; i++) {
    const r = 3 + (i % 4);
    const b = 4 + (i % 3);
    const tot = r + b;
    b3.push({
      level: 'Class 11 NCERT',
      question: `A bag has ${r} red and ${b} blue balls. One ball is drawn at random. Probability it is red:`,
      correct: `${fmtFrac(r, tot)}`,
      distractors: [`${fmtFrac(b, tot)}`, `${fmtFrac(1, tot)}`, `${fmtFrac(r, b)}`],
      explanation: `P(Red) = ${r} / (${r} + ${b}) = ${fmtFrac(r, tot)}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const paNum = 3 + (i % 5);
    const pbNum = 4 + (i % 4);
    const pabNum = 2;
    const den = 10;
    const union = fmtFrac(paNum + pbNum - pabNum, den);
    b4.push({
      level: 'Class 11 NCERT',
      question: `If P(A) = ${paNum}/10, P(B) = ${pbNum}/10, and P(A ∩ B) = 2/10, find P(A ∪ B):`,
      correct: `${union}`,
      distractors: [`${fmtFrac(paNum + pbNum, den)}`, `${fmtFrac(paNum + pbNum + pabNum, den)}`, `${fmtFrac(10 - (paNum + pbNum - pabNum), den)}`],
      explanation: `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = (${paNum} + ${pbNum} − 2)/10 = ${union}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const paNum = 2 + (i % 5);
    const pbNum = 3 + (i % 4);
    const union = fmtFrac(paNum + pbNum, 10);
    b5.push({
      level: 'Class 11 NCERT',
      question: `If A and B are mutually exclusive with P(A) = ${paNum}/10 and P(B) = ${pbNum}/10, find P(A ∪ B):`,
      correct: `${union}`,
      distractors: [`${fmtFrac(paNum * pbNum, 100)}`, `0`, `${fmtFrac(Math.abs(paNum - pbNum), 10)}`],
      explanation: `For mutually exclusive events, P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B) = ${union}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pNum = 2 + (i % 7);
    const den = 10 + (i % 5);
    b6.push({
      level: 'Class 11 NCERT',
      question: `If odds in favour of an event E are ${pNum}:${den - pNum}, what is P(E)?`,
      correct: `${fmtFrac(pNum, den)}`,
      distractors: [`${fmtFrac(den - pNum, den)}`, `${fmtFrac(pNum, den - pNum)}`, `${fmtFrac(1, den)}`],
      explanation: `Odds in favour = a:b ⇒ P(E) = a/(a + b) = ${pNum}/${den} = ${fmtFrac(pNum, den)}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 3 + (i % 4);
    const b = 3 + (i % 3);
    const tot = r + b;
    const p = fmtFrac(nCr(r, 2), nCr(tot, 2));
    b7.push({
      level: 'JEE Main / NDA',
      question: `From an urn with ${r} red and ${b} black balls, 2 balls are drawn without replacement. Probability both are red:`,
      correct: `${p}`,
      distractors: [`${fmtFrac(r * r, tot * tot)}`, `${fmtFrac(r, tot)}`, `${fmtFrac(nCr(b, 2), nCr(tot, 2))}`],
      explanation: `^${r}C_2 / ^${tot}C_2 = ${nCr(r, 2)}/${nCr(tot, 2)} = ${p}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p = 1 + (i % 4); // P(A) = p/5
    const q = 1 + ((i * 2) % 3); // P(B) = q/4
    const ans = fmtFrac(20 - (5 - p) * (4 - q), 20);
    b8.push({
      level: 'JEE Main / NDA',
      question: `Two cadets A and B independently try to hit a target with probabilities ${p}/5 and ${q}/4. Probability that the target is hit:`,
      correct: `${ans}`,
      distractors: [`${fmtFrac(p * q, 20)}`, `${fmtFrac((5 - p) * (4 - q), 20)}`, `${fmtFrac(p + q, 9)}`],
      explanation: `P(hit) = 1 − P(both miss) = 1 − (${5 - p}/5)(${4 - q}/4) = ${ans}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const d1 = days[i % 7];
    const mode = i % 2;
    if (mode === 0) {
      b9.push({
        level: 'JEE Main / NDA',
        question: `What is the probability that a LEAP year selected at random contains 53 ${d1}s?`,
        correct: `2/7`,
        distractors: [`1/7`, `53/366`, `3/7`],
        explanation: `A leap year has 366 days = 52 weeks + 2 extra consecutive days. Out of 7 pairs, 2 contain ${d1} ⇒ 2/7.`,
      });
    } else {
      b9.push({
        level: 'Class 11 NCERT',
        question: `What is the probability that a NON-LEAP year selected at random contains 53 ${d1}s?`,
        correct: `1/7`,
        distractors: [`2/7`, `53/365`, `1/365`],
        explanation: `365 days = 52 weeks + 1 extra day, so P(53 ${d1}s) = 1/7.`,
      });
    }
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 3 + (i % 5);
    const pAtLeastOne = fmtFrac(2 ** n - 1, 2 ** n);
    b10.push({
      level: 'Class 11 NCERT',
      question: `A fair coin is tossed ${n} times. Probability of getting AT LEAST one head is:`,
      correct: `${pAtLeastOne}`,
      distractors: [`${fmtFrac(1, 2 ** n)}`, `1/2`, `${fmtFrac(n, 2 ** n)}`],
      explanation: `1 − P(all tails) = 1 − 1/${2 ** n} = ${pAtLeastOne}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pa = 2 + (i % 3); // /6
    const pb = 2 + (i % 2); // /5 -> P(A and B) if independent = pa*pb/30
    const pBoth = fmtFrac(pa * pb, 30);
    b11.push({
      level: 'JEE Main / NDA',
      question: `If A and B are independent events with P(A) = ${pa}/6 and P(B) = ${pb}/5, then P(A ∩ B) is:`,
      correct: `${pBoth}`,
      distractors: [`${fmtFrac(pa + pb, 11)}`, `0`, `${fmtFrac(pa, 6)}`],
      explanation: `Independence means P(A ∩ B) = P(A) · P(B) = (${pa}/6)(${pb}/5) = ${pBoth}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pNot = fmtFrac(10 - (i % 5 + 2), 10);
    const pVal = fmtFrac((i % 5) + 2, 10);
    b12.push({
      level: 'Class 11 NCERT',
      question: `If P(A' ∩ B') = ${pNot}, then by De Morgan's law P(A ∪ B) equals:`,
      correct: `${pVal}`,
      distractors: [`${pNot}`, `1`, `0`],
      explanation: `P(A ∪ B) = 1 − P((A ∪ B)') = 1 − P(A' ∩ B') = 1 − ${pNot} = ${pVal}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 4 + (i % 6);
    const ans = fmtFrac(2, n);
    b13.push({
      level: 'JEE Main / NDA',
      question: `${n} persons sit in a row at random. Probability that two specific friends sit together is:`,
      correct: `${ans}`,
      distractors: [`${fmtFrac(1, n)}`, `${fmtFrac(1, n * (n - 1))}`, `${fmtFrac(2, n - 1)}`],
      explanation: `(n−1)! · 2! / n! = 2 / n = ${ans}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 5 + (i % 6);
    const ans = fmtFrac(2, n - 1);
    b14.push({
      level: 'JEE Advanced',
      question: `${n} persons sit around a circular table. Probability that two specific friends sit next to each other is:`,
      correct: `${ans}`,
      distractors: [`${fmtFrac(2, n)}`, `${fmtFrac(1, n - 1)}`, `${fmtFrac(1, n)}`],
      explanation: `Circular ways together = (n−2)!·2!; total = (n−1)!. Ratio = 2/(n − 1) = ${ans}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'If A and B are any two events with P(A) > 0, P(B) > 0, can they be BOTH mutually exclusive AND independent?', correct: 'No, never', distractors: ['Yes, always', 'Only when P(A) = P(B)', 'Only if P(A) + P(B) = 1'], explanation: 'Mutually exclusive ⇒ P(A∩B) = 0; independent ⇒ P(A∩B) = P(A)P(B) > 0, a contradiction.' },
    { level: 'JEE Advanced', question: '4 letters and 4 addressed envelopes are paired randomly. Probability that ALL 4 go into wrong envelopes:', correct: '3/8', distractors: ['1/24', '9/24 = 3/8 (same)', '5/8'], explanation: 'D_4 / 4! = 9 / 24 = 3/8.' },
    { level: 'JEE Advanced', question: 'Three numbers are chosen at random from {1, 2, ..., 20}. Probability they are consecutive:', correct: '3/190', distractors: ['1/190', '9/380', '1/57'], explanation: '18 consecutive triples out of ^20C_3 = 1140 ⇒ 18/1140 = 3/190.' },
    { level: 'JEE Main / NDA', question: 'A number is chosen from {1, 2, ..., 100}. Probability it is divisible by 4 OR 6 is:', correct: '33/100', distractors: ['41/100', '1/3', '17/50'], explanation: '⌊100/4⌋ + ⌊100/6⌋ − ⌊100/12⌋ = 25 + 16 − 8 = 33 ⇒ 33/100.' },
    { level: 'JEE Advanced', question: 'A bag contains 3 white and 2 black balls. 2 balls are drawn. Probability they are of DIFFERENT colours:', correct: '3/5', distractors: ['2/5', '6/25', '12/25'], explanation: '(^3C_1 · ^2C_1) / ^5C_2 = 6 / 10 = 3/5.' },
  ];
  b15[1].distractors = ['1/24', '1/4', '5/8'];
  for (let i = 0; i < 9; i++) {
    const N = 20 + i * 10;
    const div = Math.floor(N / 5);
    b15.push({
      level: 'Class 11 NCERT',
      question: `One integer is chosen from 1 to ${N}. Probability it is a multiple of 5 is:`,
      correct: `${fmtFrac(div, N)}`,
      distractors: [`${fmtFrac(div + 1, N)}`, `${fmtFrac(1, N)}`, `${fmtFrac(div - 1, N)}`],
      explanation: `There are ${div} multiples of 5 from 1 to ${N} ⇒ ${fmtFrac(div, N)}.`,
    });
  }

  return buildChapterBank('qb_prob', 'maths', 'Probability', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_MATHS_CH12TO14: QuestionBankItem[] = [
  ...genLimitsDerivativesBank(),
  ...genStatisticsBank(),
  ...genProbabilityBank(),
];
