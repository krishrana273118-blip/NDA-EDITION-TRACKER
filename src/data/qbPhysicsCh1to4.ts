import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, type RawMcqSpec } from './qbGeneratorUtils';

function genUnitsErrorBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Dimensional formula of Force is:', correct: '[M^1 L^1 T^(−2)]', distractors: ['[M^1 L^2 T^(−2)]', '[M^1 L^1 T^(−1)]', '[M^1 L^(−1) T^(−2)]'], explanation: 'F = ma ⇒ [M][L T^(−2)] = [M^1 L^1 T^(−2)].' },
    { level: 'Class 11 NCERT', question: 'Dimensional formula of Work / Energy is:', correct: '[M^1 L^2 T^(−2)]', distractors: ['[M^1 L^1 T^(−2)]', '[M^1 L^2 T^(−3)]', '[M^1 L^(−1) T^(−2)]'], explanation: 'W = F·d ⇒ [M L T^(−2)][L] = [M^1 L^2 T^(−2)].' },
    { level: 'Class 11 NCERT', question: 'Dimensional formula of Power is:', correct: '[M^1 L^2 T^(−3)]', distractors: ['[M^1 L^2 T^(−2)]', '[M^1 L^1 T^(−3)]', '[M^1 L^3 T^(−3)]'], explanation: 'P = W/t ⇒ [M L^2 T^(−2)]/[T] = [M^1 L^2 T^(−3)].' },
    { level: 'JEE Main / NDA', question: 'Dimensional formula of Universal Gravitational Constant G is:', correct: '[M^(−1) L^3 T^(−2)]', distractors: ['[M^1 L^3 T^(−2)]', '[M^(−1) L^2 T^(−2)]', '[M^(−2) L^3 T^(−2)]'], explanation: 'G = Fr^2/(m_1 m_2) ⇒ [M L T^(−2)][L^2]/[M^2] = [M^(−1) L^3 T^(−2)].' },
    { level: 'JEE Main / NDA', question: 'Dimensional formula of Planck’s constant h is identical to:', correct: 'Angular Momentum', distractors: ['Linear Momentum', 'Torque', 'Surface Tension'], explanation: 'h = E/ν ⇒ [M L^2 T^(−2)]/[T^(−1)] = [M L^2 T^(−1)], same as L = r × p.' },
    { level: 'JEE Main / NDA', question: 'Dimensional formula of Coefficient of Viscosity η is:', correct: '[M^1 L^(−1) T^(−1)]', distractors: ['[M^1 L^(−1) T^(−2)]', '[M^1 L^1 T^(−1)]', '[M^1 L^(−2) T^(−1)]'], explanation: 'F = 6πηrv ⇒ [η] = [M L T^(−2)]/([L][L T^(−1)]) = [M L^(−1) T^(−1)].' },
    { level: 'JEE Main / NDA', question: 'Dimensional formula of Surface Tension is:', correct: '[M^1 L^0 T^(−2)]', distractors: ['[M^1 L^(−1) T^(−2)]', '[M^1 L^1 T^(−2)]', '[M^1 L^2 T^(−2)]'], explanation: 'T = F/L ⇒ [M L T^(−2)]/[L] = [M L^0 T^(−2)].' },
    { level: 'Class 11 NCERT', question: 'Dimensional formula of Pressure / Stress / Young’s Modulus is:', correct: '[M^1 L^(−1) T^(−2)]', distractors: ['[M^1 L^1 T^(−2)]', '[M^1 L^(−2) T^(−2)]', '[M^1 L^2 T^(−2)]'], explanation: 'Stress = F/A ⇒ [M L T^(−2)]/[L^2] = [M L^(−1) T^(−2)].' },
    { level: 'JEE Main / NDA', question: 'Dimensional formula of Moment of Inertia I is:', correct: '[M^1 L^2 T^0]', distractors: ['[M^1 L^1 T^0]', '[M^1 L^2 T^(−1)]', '[M^2 L^2 T^0]'], explanation: 'I = Σ m r^2 ⇒ [M^1 L^2 T^0].' },
    { level: 'JEE Main / NDA', question: 'Dimensional formula of Latent Heat L is:', correct: '[M^0 L^2 T^(−2)]', distractors: ['[M^1 L^2 T^(−2)]', '[M^0 L^2 T^(−2) K^(−1)]', '[M^0 L^1 T^(−2)]'], explanation: 'Q = mL ⇒ L = Q/m ⇒ [M L^2 T^(−2)]/[M] = [L^2 T^(−2)].' },
    { level: 'JEE Advanced', question: 'Dimensional formula of Stefan-Boltzmann constant σ is:', correct: '[M^1 L^0 T^(−3) K^(−4)]', distractors: ['[M^1 L^2 T^(−3) K^(−4)]', '[M^1 L^0 T^(−2) K^(−4)]', '[M^1 L^(−1) T^(−3) K^(−4)]'], explanation: 'P = σ A T^4 ⇒ [σ] = [M L^2 T^(−3)] / ([L^2][K^4]) = [M T^(−3) K^(−4)].' },
    { level: 'JEE Advanced', question: 'Dimensional formula of Gas Constant R is:', correct: '[M^1 L^2 T^(−2) K^(−1) mol^(−1)]', distractors: ['[M^1 L^2 T^(−2) K^(−1)]', '[M^1 L^(−1) T^(−2) K^(−1)]', '[M^1 L^2 T^(−3) K^(−1)]'], explanation: 'PV = nRT ⇒ [R] = Energy / (mol · K).' },
    { level: 'Class 11 NCERT', question: 'Which physical quantity is dimensionless?', correct: 'Strain', distractors: ['Stress', 'Pressure', 'Momentum'], explanation: 'Strain = ΔL/L is a ratio of two lengths, hence dimensionless.' },
    { level: 'JEE Main / NDA', question: '1 parsec is approximately equal to:', correct: '3.08 × 10^(16) m (3.26 light years)', distractors: ['9.46 × 10^(15) m', '1.496 × 10^(11) m', '10^(−10) m'], explanation: '1 parsec = distance at which 1 AU subtends 1 arcsec ≈ 3.08 × 10^(16) m = 3.26 ly.' },
    { level: 'Class 11 NCERT', question: '1 Astronomical Unit (AU) equals:', correct: '1.496 × 10^(11) m', distractors: ['9.46 × 10^(15) m', '3.08 × 10^(16) m', '1.5 × 10^8 m'], explanation: '1 AU = average Earth–Sun distance ≈ 1.496 × 10^(11) m.' },
  ];

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const a = 1 + (i % 4);
    const b = 2 + Math.floor(i / 4);
    const c = 1 + (i % 3);
    const ea = 1 + (i % 3);
    const eb = 2 + (i % 4);
    const ec = 1 + Math.floor(i / 5);
    const err = a * ea + b * eb + c * ec;
    b2.push({
      level: 'JEE Main / NDA',
      question: `If X = A^${a} B^${b} / C^${c}, and percentage errors in A, B, C are ${ea}%, ${eb}%, ${ec}% respectively, max % error in X is:`,
      correct: `${err}%`,
      distractors: [`${a * ea + b * eb - c * ec}%`, `${ea + eb + ec}%`, `${err + 2}%`],
      explanation: `Max % error adds magnitudes: ${a}(${ea}%) + ${b}(${eb}%) + ${c}(${ec}%) = ${err}%.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const er = Number((0.5 * (i + 1)).toFixed(1));
    const volErr = Number((3 * er).toFixed(1));
    b3.push({
      level: 'Class 11 NCERT',
      question: `If the percentage error in measuring the radius of a sphere is ${er}%, the percentage error in its volume is:`,
      correct: `${volErr}%`,
      distractors: [`${Number((2 * er).toFixed(1))}%`, `${er}%`, `${Number((4 * er).toFixed(1))}%`],
      explanation: `V = (4/3)π r^3 ⇒ ΔV/V = 3(Δr/r) = 3 × ${er}% = ${volErr}%.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const em = 1 + (i % 5);
    const ev = 1 + Math.floor(i / 2);
    const ek = em + 2 * ev;
    b4.push({
      level: 'JEE Main / NDA',
      question: `Error in measuring mass is ${em}% and velocity is ${ev}%. Max % error in Kinetic Energy (½mv^2) is:`,
      correct: `${ek}%`,
      distractors: [`${em + ev}%`, `${2 * em + ev}%`, `${ek + 1}%`],
      explanation: `% error in KE = %m + 2(%v) = ${em}% + 2(${ev}%) = ${ek}%.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  const sigSamples: [string, number][] = [
    ['0.00450', 3], ['2.0300', 5], ['0.07080', 4], ['6.022 × 10^(23)', 4], ['0.0005', 1],
    ['100.0', 4], ['4050', 3], ['0.03040', 4], ['1.005', 4], ['0.0800', 3],
    ['5.0 × 10^4', 2], ['0.00120', 3], ['300.00', 5], ['7.00', 3],
  ];
  for (const [num, sig] of sigSamples) {
    b5.push({
      level: 'Class 11 NCERT',
      question: `How many significant figures are in ${num}?`,
      correct: `${sig}`,
      distractors: [`${sig + 1}`, `${Math.max(1, sig - 1)}`, `${sig + 2}`],
      explanation: `Leading zeros are never significant; trailing zeros after a decimal point are always significant ⇒ ${sig}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const N = 10 + (i % 4) * 10; // e.g. 10, 20, 30, 40 divisions
    const msr = i % 2 === 0 ? 1 : 0.5; // mm
    const lc = Number((msr / N).toFixed(4));
    b6.push({
      level: 'JEE Main / NDA',
      question: `In a Vernier Callipers, ${N} Vernier scale divisions coincide with ${N - 1} main scale divisions (1 MSD = ${msr} mm). Find the Least Count:`,
      correct: `${lc} mm`,
      distractors: [`${(lc * 2).toFixed(4)} mm`, `${msr} mm`, `${(msr / (N - 1)).toFixed(4)} mm`],
      explanation: `LC = 1 MSD − 1 VSD = 1 MSD / ${N} = ${msr}/${N} = ${lc} mm.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pitch = i % 2 === 0 ? 1 : 0.5;
    const divs = i % 3 === 0 ? 100 : 50;
    const lc = pitch / divs;
    b7.push({
      level: 'JEE Main / NDA',
      question: `A screw gauge has a pitch of ${pitch} mm and ${divs} divisions on its circular scale. Its Least Count is:`,
      correct: `${lc} mm`,
      distractors: [`${lc * 10} mm`, `${lc / 2} mm`, `${pitch / (divs - 10)} mm`],
      explanation: `Least Count = Pitch / Number of circular divisions = ${pitch}/${divs} = ${lc} mm.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = 1 + (i % 4);
    b8.push({
      level: 'Class 11 NCERT',
      question: `Two resistances R_1 = (${10 + a} ± 0.${b}) Ω and R_2 = (${20 + a} ± 0.${b + 1}) Ω are connected in series. Equivalent resistance is:`,
      correct: `(${30 + 2 * a} ± ${(0.1 * (2 * b + 1)).toFixed(1)}) Ω`,
      distractors: [
        `(${30 + 2 * a} ± 0.1) Ω`,
        `(${10 + a} ± ${(0.1 * (2 * b + 1)).toFixed(1)}) Ω`,
        `(${30 + 2 * a} ± ${(0.1 * (b + 1)).toFixed(1)}) Ω`,
      ],
      explanation: `In series R = R_1 + R_2 and ΔR = ΔR_1 + ΔR_2.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const vScale = 2 + (i % 4);
    b9.push({
      level: 'JEE Main / NDA',
      question: `If force (F), acceleration (A), and time (T) are chosen as fundamental units, dimensional formula of Energy is:`,
      correct: `[F^1 A^1 T^2]`,
      distractors: [`[F^1 A^2 T^1]`, `[F^1 A^1 T^(−2)]`, `[F^2 A^1 T^2]`],
      explanation: `E = F · s = F · (½ A t^2) ⇒ [E] = [F A T^2]. (Independent of scale ${vScale})`,
    });
  }
  b9.length = 0;
  const altDims: [string, string, string, string][] = [
    ['Velocity V, Force F, Time T', 'Mass', '[F V^(−1) T^1]', '[F V T]'],
    ['Velocity V, Force F, Time T', 'Energy', '[F^1 V^1 T^1]', '[F V^2 T]'],
    ['Force F, Length L, Time T', 'Density', '[F L^(−4) T^2]', '[F L^(−3) T^2]'],
    ['Energy E, Velocity V, Time T', 'Surface Tension', '[E V^(−2) T^(−2)]', '[E V^(−1) T^(−2)]'],
    ['Energy E, Velocity V, Time T', 'Force', '[E V^(−1) T^(−1)]', '[E V T]'],
    ['Momentum p, Area A, Time T', 'Energy', '[p A^(1/2) T^(−1)]', '[p A T^(−1)]'],
    ['Force F, Acceleration a, Time T', 'Energy', '[F^1 a^1 T^2]', '[F^1 a^1 T^(−2)]'],
  ];
  for (let i = 0; i < 14; i++) {
    const [base, target, ans, wrong1] = altDims[i % altDims.length];
    b9.push({
      level: 'JEE Advanced',
      question: `(${i + 1}) If ${base} are taken as fundamental quantities, what is the dimension of ${target}?`,
      correct: ans,
      distractors: [wrong1, '[F^2 L T]', '[M^0 L^0 T^0]'],
      explanation: `Express ${target} by dimensional matching in terms of ${base} → ${ans}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p = i + 1;
    b10.push({
      level: 'Class 11 NCERT',
      question: `In the equation v = a + bt + ${p}c/(d + t) (v = velocity, t = time), dimensions of c are:`,
      correct: `[L^1 T^0]`,
      distractors: [`[L T^(−1)]`, `[L T^(−2)]`, `[L^1 T^1]`],
      explanation: `By homogeneity, d has dimension [T], and c/T has dimension [v] = [L T^(−1)] ⇒ [c] = [L].`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b11.push({
      level: 'JEE Main / NDA',
      question: `In van der Waals equation (P + a/V^2)(V − b) = RT (batch ${i + 1}), dimensional formula of constant 'a' is:`,
      correct: `[M^1 L^5 T^(−2)]`,
      distractors: [`[M^1 L^3 T^(−2)]`, `[M^1 L^(−1) T^(−2)]`, `[L^3]`],
      explanation: `[a/V^2] = [P] ⇒ [a] = [M L^(−1) T^(−2)][L^6] = [M^1 L^5 T^(−2)].`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 1 + (i % 5);
    const l = 2 + (i % 4);
    b12.push({
      level: 'JEE Main / NDA',
      question: `In y = A sin(ωt − kx) (case ${i + 1}), what are the dimensions of ω/k?`,
      correct: `[L^1 T^(−1)] (Speed)`,
      distractors: [`[T^(−1)]`, `[L^(−1)]`, `[L^1 T^(−2)]`],
      explanation: `ωt and kx are dimensionless ⇒ [ω] = [T^(−1)], [k] = [L^(−1)] ⇒ [ω/k] = [L T^(−1)].`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n1 = i + 1;
    b13.push({
      level: 'Class 11 NCERT',
      question: `${n1} Joule equals how many Ergs in CGS units?`,
      correct: `${n1} × 10^7 erg`,
      distractors: [`${n1} × 10^5 erg`, `${n1} × 10^6 erg`, `${n1} × 10^8 erg`],
      explanation: `1 J = 1 kg·m^2/s^2 = 10^3 g · 10^4 cm^2/s^2 = 10^7 erg ⇒ ${n1} J = ${n1} × 10^7 erg.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + i;
    b14.push({
      level: 'Class 11 NCERT',
      question: `${n} Newton equals how many Dynes in CGS units?`,
      correct: `${n} × 10^5 dyne`,
      distractors: [`${n} × 10^7 dyne`, `${n} × 10^3 dyne`, `${n} × 10^4 dyne`],
      explanation: `1 N = 1 kg·m/s^2 = 10^3 g · 10^2 cm/s^2 = 10^5 dyne.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'Which pair of physical quantities has the SAME dimensional formula?', correct: 'Torque and Work', distractors: ['Force and Power', 'Impulse and Force', 'Stress and Energy'], explanation: 'Both Torque (r × F) and Work (F · d) have dimensions [M L^2 T^(−2)].' },
    { level: 'JEE Main / NDA', question: 'Which pair has IDENTICAL dimensions?', correct: 'Impulse and Linear Momentum', distractors: ['Angular momentum and Torque', 'Pressure and Force', 'Momentum and Energy'], explanation: 'Impulse = Δp = F·Δt has dimension [M L T^(−1)], same as momentum.' },
    { level: 'JEE Advanced', question: 'Dimensional formula of √(ε_0 / μ_0) (or 1/√(μ_0 ε_0)) — what is 1/√(μ_0 ε_0)?', correct: 'Speed of light [L T^(−1)]', distractors: ['Resistance', 'Inductance', 'Permittivity'], explanation: 'c = 1/√(μ_0 ε_0) ⇒ dimensions of speed [L T^(−1)].' },
    { level: 'Class 11 NCERT', question: 'Systematic errors can be minimized by:', correct: 'Improving experimental technique & zero-error calibration', distractors: ['Taking more random readings only', 'Rounding off to 1 sig fig', 'Ignoring least count'], explanation: 'Random errors reduce by repeating N times (∝ 1/√N); systematic errors require instrument calibration.' },
    { level: 'JEE Advanced', question: 'A screw gauge gives MSR = 2 mm and CSR = 35 with LC = 0.01 mm and zero error = +0.03 mm. Corrected diameter is:', correct: '2.32 mm', distractors: ['2.35 mm', '2.38 mm', '2.05 mm'], explanation: 'Observed = 2 + 35(0.01) = 2.35 mm. True = Observed − (+zero error) = 2.35 − 0.03 = 2.32 mm.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 1 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `If period T of a pendulum depends on L^a g^b, what are (a, b)? (check set ${r})`,
      correct: `(1/2, −1/2)`,
      distractors: [`(1, −1)`, `(−1/2, 1/2)`, `(1/2, 1/2)`],
      explanation: `T ∝ √(L/g) = L^(1/2) g^(−1/2).`,
    });
  }

  return buildChapterBank('qb_uoa', 'physics', 'Units & Error Analysis', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genMotion1DBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const v1 = 20 + i * 5;
    const v2 = 30 + i * 5;
    const avg = fmtFrac(2 * v1 * v2, v1 + v2);
    b1.push({
      level: 'JEE Main / NDA',
      question: `A car covers the first half of a total distance at ${v1} km/h and the second half at ${v2} km/h. Average speed for the entire trip is:`,
      correct: `${avg} km/h`,
      distractors: [`${fmtFrac(v1 + v2, 2)} km/h`, `${v1 + v2} km/h`, `${Math.round(Math.sqrt(v1 * v2))} km/h`],
      explanation: `For equal distances, v_avg = 2 v_1 v_2 / (v_1 + v_2) = ${avg} km/h.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const v1 = 10 + i * 4;
    const v2 = 20 + i * 4;
    const avg = fmtFrac(v1 + v2, 2);
    b2.push({
      level: 'Class 11 NCERT',
      question: `A particle moves for equal time intervals at speeds ${v1} m/s and ${v2} m/s along a straight line. Its average speed is:`,
      correct: `${avg} m/s`,
      distractors: [`${fmtFrac(2 * v1 * v2, v1 + v2)} m/s`, `${v1 + v2} m/s`, `${Math.abs(v2 - v1)} m/s`],
      explanation: `For equal time intervals, v_avg = (v_1 + v_2)/2 = ${avg} m/s.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const u = 10 + i * 5;
    const h = (u * u) / 20;
    b3.push({
      level: 'Class 11 NCERT',
      question: `A ball is thrown vertically upward at ${u} m/s (g = 10 m/s^2). Maximum height reached is:`,
      correct: `${h} m`,
      distractors: [`${h * 2} m`, `${h / 2} m`, `${u * 2} m`],
      explanation: `H_max = u^2/(2g) = ${u * u}/20 = ${h} m.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const t = 2 + (i % 7);
    const h = 5 * t * t;
    b4.push({
      level: 'Class 11 NCERT',
      question: `A stone is dropped from a tower of height ${h} m (g = 10 m/s^2). Time taken to reach the ground is:`,
      correct: `${t} s`,
      distractors: [`${t + 1} s`, `${t * 2} s`, `${Math.max(1, t - 1)} s`],
      explanation: `h = ½ g t^2 ⇒ ${h} = 5 t^2 ⇒ t = ${t} s.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 7);
    const d = 5 * (2 * n - 1);
    b5.push({
      level: 'JEE Main / NDA',
      question: `A body falls freely from rest (g = 10 m/s^2). Distance travelled during the ${n}th second is:`,
      correct: `${d} m`,
      distractors: [`${5 * n * n} m`, `${10 * n} m`, `${d + 5} m`],
      explanation: `s_n = u + (g/2)(2n − 1) = 0 + 5(2·${n} − 1) = ${d} m.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = 3 + (i % 4);
    const t = 1 + (i % 3);
    const v = 2 * a * t + b;
    const acc = 2 * a;
    if (i % 2 === 0) {
      b6.push({
        level: 'JEE Main / NDA',
        question: `Position of a particle is x(t) = ${a}t^2 + ${b}t + 5 (SI units). Instantaneous velocity at t = ${t} s is:`,
        correct: `${v} m/s`,
        distractors: [`${acc} m/s`, `${a * t * t + b * t + 5} m/s`, `${v + 5} m/s`],
        explanation: `v = dx/dt = ${2 * a}t + ${b} ⇒ v(${t}) = ${v} m/s.`,
      });
    } else {
      b6.push({
        level: 'Class 11 NCERT',
        question: `If x(t) = ${a}t^2 + ${b}t + 5, the constant acceleration of the particle is:`,
        correct: `${acc} m/s^2`,
        distractors: [`${a} m/s^2`, `${v} m/s^2`, `${b} m/s^2`],
        explanation: `a = d^2x/dt^2 = 2(${a}) = ${acc} m/s^2.`,
      });
    }
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const u = 10 + i * 2;
    b7.push({
      level: 'JEE Main / NDA',
      question: `A car moving at ${u} m/s stops in distance d on braking. If its initial speed is doubled to ${2 * u} m/s with the same deceleration, stopping distance becomes:`,
      correct: `4d`,
      distractors: [`2d`, `8d`, `d`],
      explanation: `Stopping distance s = u^2/(2a) ∝ u^2, so doubling speed quadruples stopping distance (4d).`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const tUp = 2 + (i % 6);
    const u = 10 * tUp;
    b8.push({
      level: 'Class 11 NCERT',
      question: `A ball is thrown vertically upward at ${u} m/s (g = 10 m/s^2). Total time of flight until it returns to the thrower is:`,
      correct: `${2 * tUp} s`,
      distractors: [`${tUp} s`, `${4 * tUp} s`, `${tUp + 2} s`],
      explanation: `T = 2u/g = 2(${u})/10 = ${2 * tUp} s.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const va = 15 + i * 2;
    const vb = 10 + (i % 5) * 3;
    b9.push({
      level: 'Class 11 NCERT',
      question: `Train A moves East at ${va} m/s and Train B moves West at ${vb} m/s. Speed of A relative to B is:`,
      correct: `${va + vb} m/s`,
      distractors: [`${Math.abs(va - vb)} m/s`, `${va} m/s`, `${vb} m/s`],
      explanation: `Opposite directions: |v_AB| = v_A − (−v_B) = ${va} + ${vb} = ${va + vb} m/s.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const s = 4 + (i % 6);
    const ratio = `1 : 3 : 5`;
    b10.push({
      level: 'JEE Main / NDA',
      question: `A body starts from rest with uniform acceleration ${s} m/s^2. Ratio of distances covered in 1st, 2nd, and 3rd seconds is:`,
      correct: ratio,
      distractors: [`1 : 2 : 3`, `1 : 4 : 9`, `1 : 3 : 6`],
      explanation: `Galileo's law of odd numbers: s_n ∝ (2n − 1) ⇒ 1 : 3 : 5.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 7 + i * 7;
    b11.push({
      level: 'Class 11 NCERT',
      question: `An athlete completes one half-round on a circular track of radius ${r} m. Magnitude of displacement is:`,
      correct: `${2 * r} m`,
      distractors: [`π·${r} m`, `0 m`, `${r} m`],
      explanation: `After half a circle, the athlete is diametrically opposite, so displacement = 2R = ${2 * r} m.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const v0 = 4 + (i % 4);
    const t = 2 + (i % 3);
    const dv = a * t;
    b12.push({
      level: 'JEE Main / NDA',
      question: `Area under an acceleration–time (a–t) graph from t = 0 to t = ${t} s with constant a = ${a} m/s^2 gives:`,
      correct: `Change in velocity = ${dv} m/s`,
      distractors: [`Displacement = ${dv} m`, `Final velocity = ${v0} m/s only`, `Jerk = ${a} m/s^3`],
      explanation: `∫ a dt = Δv = ${a} × ${t} = ${dv} m/s.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 1 + (i % 5);
    b13.push({
      level: 'JEE Advanced',
      question: `If v = ${k}x (velocity proportional to position x), then acceleration a = v(dv/dx) equals:`,
      correct: `${k * k}x`,
      distractors: [`${k}`, `${k}x`, `0`],
      explanation: `a = v (dv/dx) = (${k}x)(${k}) = ${k * k}x.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const t = 2 + (i % 5);
    b14.push({
      level: 'JEE Advanced',
      question: `A particle starts from rest with acceleration a = 6t m/s^2. Velocity at t = ${t} s is:`,
      correct: `${3 * t * t} m/s`,
      distractors: [`${6 * t} m/s`, `${t ** 3} m/s`, `${6 * t * t} m/s`],
      explanation: `v = ∫_0^${t} 6t dt = 3t^2 = 3(${t}^2) = ${3 * t * t} m/s.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Slope of a position–time (x–t) graph at any instant represents:', correct: 'Instantaneous velocity', distractors: ['Acceleration', 'Displacement', 'Impulse'], explanation: 'dx/dt = instantaneous velocity.' },
    { level: 'Class 11 NCERT', question: 'Area under a velocity–time (v–t) graph gives:', correct: 'Displacement', distractors: ['Acceleration', 'Force', 'Average speed always'], explanation: '∫ v dt = Δx = net displacement.' },
    { level: 'JEE Main / NDA', question: 'A ball is thrown vertically upwards. At the highest point, its velocity and acceleration are:', correct: 'v = 0, a = g downward', distractors: ['v = 0, a = 0', 'v = g, a = 0', 'v = u, a = g'], explanation: 'Velocity momentarily vanishes at peak while gravity continues acting at g downward.' },
    { level: 'JEE Advanced', question: 'If t = α x^2 + β x (α, β > 0), what is the retardation of the particle?', correct: '2 α v^3', distractors: ['2 α v^2', '−2 α v', 'α v^3'], explanation: 'dt/dx = 2αx + β = 1/v. Differentiating wrt t: −(1/v^2)(dv/dt) = 2α v ⇒ a = −2α v^3.' },
    { level: 'JEE Main / NDA', question: 'Can a body have zero velocity and non-zero acceleration simultaneously?', correct: 'Yes (e.g. peak of vertical throw)', distractors: ['No, impossible', 'Only in circular motion', 'Only in SHM equilibrium'], explanation: 'At maximum height of vertical projection, v = 0 while a = g ≠ 0.' },
  ];
  for (let i = 0; i < 9; i++) {
    const h = 20 + i * 10;
    b15.push({
      level: 'JEE Main / NDA',
      question: `From a balloon rising at constant 10 m/s, a stone is released at height ${h} m. Just after release, acceleration of the stone is:`,
      correct: `g downward`,
      distractors: [`0`, `10 m/s^2 upward`, `Depends on height ${h} m`],
      explanation: `Once released, only gravity acts on the stone, so a = g downward regardless of height ${h} m.`,
    });
  }

  return buildChapterBank('qb_m1d', 'physics', 'Motion in a Straight Line', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genMotion2DBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const u = 20 + i * 5;
    const deg = i % 2 === 0 ? 30 : 45;
    const h = deg === 30 ? fmtFrac(u * u, 80) : fmtFrac(u * u, 40);
    b1.push({
      level: 'Class 11 NCERT',
      question: `A projectile is launched at ${u} m/s at θ = ${deg}° above horizontal (g = 10 m/s^2). Maximum height H is:`,
      correct: `${h} m`,
      distractors: [`${fmtFrac(u * u, 20)} m`, `${fmtFrac(u * u, 10)} m`, `${u} m`],
      explanation: `H = u^2 sin^2 θ / (2g). For θ = ${deg}°, H = ${h} m.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const u = 10 + i * 5;
    const rMax = (u * u) / 10;
    b2.push({
      level: 'Class 11 NCERT',
      question: `Maximum horizontal range possible for a projectile fired at ${u} m/s (g = 10 m/s^2) is:`,
      correct: `${rMax} m (at 45°)`,
      distractors: [`${rMax / 2} m`, `${rMax * 2} m`, `${u * 2} m`],
      explanation: `R_max = u^2/g achieved at θ = 45° ⇒ ${u * u}/10 = ${rMax} m.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const u = 20 + i * 10;
    const t = u / 10; // for 30°, sin 30 = 1/2 => T = 2u sin30/g = u/10
    b3.push({
      level: 'Class 11 NCERT',
      question: `A projectile is fired at ${u} m/s at 30° to the horizontal (g = 10 m/s^2). Time of flight T is:`,
      correct: `${t} s`,
      distractors: [`${2 * t} s`, `${t / 2} s`, `${u / 5} s`],
      explanation: `T = 2u sin 30° / g = 2(${u})(0.5)/10 = ${t} s.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const u = 20 + i * 4;
    b4.push({
      level: 'JEE Main / NDA',
      question: `A projectile is launched at ${u} m/s at 60° above horizontal. Its speed at the highest point is:`,
      correct: `${u / 2} m/s`,
      distractors: [`0 m/s`, `${u} m/s`, `${u / 2}√3 m/s`],
      explanation: `At peak, vertical velocity v_y = 0, leaving v_x = u cos 60° = ${u} × 0.5 = ${u / 2} m/s.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 2 + (i % 6);
    const v = 4 + (i % 5) * 2;
    const ac = fmtFrac(v * v, r);
    b5.push({
      level: 'Class 11 NCERT',
      question: `A particle moves in a circle of radius ${r} m at constant speed ${v} m/s. Magnitude of centripetal acceleration is:`,
      correct: `${ac} m/s^2`,
      distractors: [`0 m/s^2`, `${fmtFrac(v, r)} m/s^2`, `${v * r} m/s^2`],
      explanation: `a_c = v^2 / r = ${v * v}/${r} = ${ac} m/s^2 directed towards the centre.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
    const [a, b, res] = triples[i % triples.length];
    b6.push({
      level: 'Class 11 NCERT',
      question: `Two vectors of magnitudes ${a} and ${b} are perpendicular to each other. Magnitude of their resultant is:`,
      correct: `${res}`,
      distractors: [`${a + b}`, `${Math.abs(b - a)}`, `${res + 1}`],
      explanation: `At 90°, |R| = √(${a}^2 + ${b}^2) = ${res}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const F = 5 + i;
    b7.push({
      level: 'JEE Main / NDA',
      question: `Two equal forces each of magnitude ${F} N act at an angle of 120° to each other. Their resultant magnitude is:`,
      correct: `${F} N`,
      distractors: [`${2 * F} N`, `${F}√2 N`, `${F}√3 N`],
      explanation: `R = 2F cos(120°/2) = 2F cos 60° = F = ${F} N.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const F = 4 + i;
    b8.push({
      level: 'JEE Main / NDA',
      question: `Two equal forces of ${F} N act at 60° to each other. Magnitude of their resultant is:`,
      correct: `${F}√3 N`,
      distractors: [`${F} N`, `${F}√2 N`, `${2 * F} N`],
      explanation: `R = 2F cos 30° = ${F}√3 N.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const x = 1 + (i % 4);
    const y = 2 + (i % 3);
    const z = 1 + (i % 2);
    const p = 2;
    const q = -1;
    const r = 3;
    const dot = x * p + y * q + z * r;
    b9.push({
      level: 'Class 11 NCERT',
      question: `Find the dot product A · B for A = ${x}î + ${y}ĵ + ${z}k̂ and B = 2î − ĵ + 3k̂:`,
      correct: `${dot}`,
      distractors: [`${dot + 2}`, `${x * p - y * q + z * r}`, `${x + y + z}`],
      explanation: `A · B = ${x}(2) + ${y}(−1) + ${z}(3) = ${dot}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 4);
    const b = 3 + (i % 5);
    const c = 4;
    // A = a i + 2 j, B = b i - c j -> perp => ab - 2c = 0? Let's put unknown k: A = a i + k j + 2 k̂, B = 2 i + 3 j - 4 k̂
    // a*2 + 3k - 8 = 0 -> make it clean: A = 2 i + a j + k k̂, B = 3 i - 2 j + 6 k̂ => dot = 6 - 2a + 6k = 0 -> k = (2a-6)/6
    // Simpler: A = 2î + aĵ + k̂, B = 3î − 2ĵ + λk̂ ⇒ 6 − 2a + λ = 0 ⇒ λ = 2a − 6
    const lam = 2 * a - 6;
    b10.push({
      level: 'JEE Main / NDA',
      question: `Vectors A = 2î + ${a}ĵ + k̂ and B = 3î − 2ĵ + λk̂ are perpendicular. Find λ:`,
      correct: `${lam}`,
      distractors: [`${lam + 2}`, `${-lam}`, `${2 * a + 6}`],
      explanation: `A · B = 0 ⇒ 2(3) + ${a}(−2) + 1(λ) = 0 ⇒ λ = 2(${a}) − 6 = ${lam}.`,
    });
    void b; void c;
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const theta = 15 + (i % 6) * 5;
    b11.push({
      level: 'Class 11 NCERT',
      question: `For a given launch speed u, if one projectile gives range R at ${theta}°, another angle giving the SAME range R is:`,
      correct: `${90 - theta}°`,
      distractors: [`${180 - theta}°`, `${45 + theta}°`, `${2 * theta}°`],
      explanation: `Complementary angles θ and (90° − θ) yield identical horizontal range R.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const h = 20 + i * 25;
    // h = 5 t^2 => choose t cleanly:
    const t = 2 + (i % 5);
    const hh = 5 * t * t;
    const vx = 10 + i * 2;
    b12.push({
      level: 'Class 11 NCERT',
      question: `A ball is thrown horizontally at ${vx} m/s from a cliff of height ${hh} m (g = 10 m/s^2). Horizontal distance travelled before hitting ground:`,
      correct: `${vx * t} m`,
      distractors: [`${vx} m`, `${hh} m`, `${vx * (t + 1)} m`],
      explanation: `t = √(2h/g) = √(${2 * hh}/10) = ${t} s. Range = v_x · t = ${vx} × ${t} = ${vx * t} m.`,
    });
    void h;
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const vb = 6 + i;
    const vr = 2 + (i % 3);
    const w = 100 * (1 + (i % 4));
    const t = fmtFrac(w, vb);
    b13.push({
      level: 'JEE Main / NDA',
      question: `A swimmer crosses a ${w} m wide river flowing at ${vr} m/s in MINIMUM time, with still-water speed ${vb} m/s. Minimum crossing time is:`,
      correct: `${t} s`,
      distractors: [`${fmtFrac(w, vb + vr)} s`, `${fmtFrac(w, vb - vr)} s`, `${fmtFrac(w, vr)} s`],
      explanation: `Minimum time occurs when heading perpendicular to flow: t_min = width / v_swimmer = ${w}/${vb} = ${t} s.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 5);
    b14.push({
      level: 'JEE Advanced',
      question: `A projectile is launched such that its horizontal range is ${n} times its maximum height (R = ${n}H). Then tan θ equals:`,
      correct: `${fmtFrac(4, n)}`,
      distractors: [`${fmtFrac(n, 4)}`, `${fmtFrac(2, n)}`, `${fmtFrac(1, n)}`],
      explanation: `Relation: R tan θ = 4H ⇒ tan θ = 4H/R = 4/${n} = ${fmtFrac(4, n)}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'What is the angle between velocity and acceleration at the highest point of an oblique projectile?', correct: '90°', distractors: ['0°', '180°', '45°'], explanation: 'Velocity is purely horizontal while acceleration (g) is vertically downward ⇒ 90°.' },
    { level: 'JEE Main / NDA', question: 'In uniform circular motion, which quantity remains constant?', correct: 'Speed and Kinetic Energy', distractors: ['Velocity', 'Acceleration vector', 'Linear momentum'], explanation: 'Magnitude of velocity stays constant; velocity & acceleration directions rotate continuously.' },
    { level: 'JEE Advanced', question: 'If |A × B| = √3 (A · B), the angle between vectors A and B is:', correct: '60°', distractors: ['30°', '45°', '90°'], explanation: 'AB sin θ = √3 AB cos θ ⇒ tan θ = √3 ⇒ θ = 60°.' },
    { level: 'JEE Advanced', question: 'Equation of trajectory of a projectile is y = √3 x − (g/2)x^2. Angle of projection is:', correct: '60°', distractors: ['30°', '45°', '75°'], explanation: 'Compare with y = x tan θ − gx^2/(2u^2 cos^2 θ): tan θ = √3 ⇒ θ = 60°.' },
    { level: 'JEE Main / NDA', question: 'Minimum number of unequal coplanar vectors whose vector sum can be zero is:', correct: '3', distractors: ['2', '4', '1'], explanation: 'Two unequal vectors cannot cancel; three unequal coplanar vectors forming a triangle sum to zero.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 2 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `If particle moves with angular velocity ω = ${r} rad/s in a circle of radius 2 m, its linear speed v is:`,
      correct: `${2 * r} m/s`,
      distractors: [`${r} m/s`, `${r * r} m/s`, `${fmtFrac(r, 2)} m/s`],
      explanation: `v = ω r = ${r} × 2 = ${2 * r} m/s.`,
    });
  }

  return buildChapterBank('qb_m2d', 'physics', 'Motion in a Plane', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genLawsMotionBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const m = 2 + (i % 7);
    const f = 12 + i * 4;
    const a = fmtFrac(f, m);
    b1.push({
      level: 'Class 11 NCERT',
      question: `A net force of ${f} N acts on a ${m} kg block on a smooth horizontal floor. Acceleration produced is:`,
      correct: `${a} m/s^2`,
      distractors: [`${f * m} m/s^2`, `${fmtFrac(m, f)} m/s^2`, `${f} m/s^2`],
      explanation: `a = F_net / m = ${f}/${m} = ${a} m/s^2.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const m1 = 2 + (i % 4);
    const m2 = m1 + 2 + (i % 4);
    const a = fmtFrac(10 * (m2 - m1), m1 + m2);
    b2.push({
      level: 'JEE Main / NDA',
      question: `In an Atwood machine with m_1 = ${m1} kg and m_2 = ${m2} kg over a smooth pulley (g = 10 m/s^2), acceleration of the system is:`,
      correct: `${a} m/s^2`,
      distractors: [`10 m/s^2`, `${fmtFrac(10 * (m1 + m2), m2 - m1)} m/s^2`, `${fmtFrac(10 * m2, m1 + m2)} m/s^2`],
      explanation: `a = (m_2 − m_1)g / (m_1 + m_2) = ${10 * (m2 - m1)} / ${m1 + m2} = ${a} m/s^2.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const m1 = 2 + (i % 5);
    const m2 = 3 + (i % 4);
    const t = fmtFrac(20 * m1 * m2, m1 + m2);
    b3.push({
      level: 'JEE Main / NDA',
      question: `In an Atwood machine with masses ${m1} kg and ${m2} kg (g = 10 m/s^2), tension T in the light inextensible string is:`,
      correct: `${t} N`,
      distractors: [`${fmtFrac(10 * m1 * m2, m1 + m2)} N`, `${10 * (m1 + m2)} N`, `${10 * Math.abs(m2 - m1)} N`],
      explanation: `T = 2 m_1 m_2 g / (m_1 + m_2) = 2(${m1})(${m2})(10)/(${m1 + m2}) = ${t} N.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const muNum = 2 + (i % 5); // mu = muNum/10
    const m = 4 + (i % 6);
    const fMax = (muNum * m * 10) / 10; // mu * m * g
    b4.push({
      level: 'Class 11 NCERT',
      question: `A ${m} kg block rests on a horizontal floor with μ_s = 0.${muNum} (g = 10 m/s^2). Maximum static friction force is:`,
      correct: `${fMax} N`,
      distractors: [`${10 * m} N`, `${fMax / 2} N`, `${fMax * 2} N`],
      explanation: `f_max = μ_s N = μ_s m g = 0.${muNum} × ${m} × 10 = ${fMax} N.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 5 + (i % 5);
    const fLim = 2 * m * 10 * 0.4; // say mu=0.4 -> f_lim = 4m
    const fApplied = 2 * m; // < f_lim = 4m!
    b5.push({
      level: 'JEE Main / NDA',
      question: `A ${m} kg block rests on a floor (μ_s = 0.4, g = 10 m/s^2, so f_max = ${4 * m} N). A horizontal force of ${fApplied} N is applied. What is the friction force acting?`,
      correct: `${fApplied} N`,
      distractors: [`${4 * m} N`, `0 N`, `${10 * m} N`],
      explanation: `Since applied force ${fApplied} N < f_max (${4 * m} N), the block remains at rest and static friction matches applied force = ${fApplied} N.`,
    });
    void fLim;
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 50 + i * 5;
    const a = 2 + (i % 4);
    if (i % 2 === 0) {
      b6.push({
        level: 'Class 11 NCERT',
        question: `A ${m} kg cadet stands in a lift accelerating UPWARD at ${a} m/s^2 (g = 10 m/s^2). Apparent weight is:`,
        correct: `${m * (10 + a)} N`,
        distractors: [`${m * (10 - a)} N`, `${m * 10} N`, `${m * a} N`],
        explanation: `Moving up with acceleration a: N = m(g + a) = ${m}(10 + ${a}) = ${m * (10 + a)} N.`,
      });
    } else {
      b6.push({
        level: 'Class 11 NCERT',
        question: `A ${m} kg cadet stands in a lift accelerating DOWNWARD at ${a} m/s^2 (g = 10 m/s^2). Apparent weight is:`,
        correct: `${m * (10 - a)} N`,
        distractors: [`${m * (10 + a)} N`, `${m * 10} N`, `0 N`],
        explanation: `Moving down with acceleration a: N = m(g − a) = ${m}(10 − ${a}) = ${m * (10 - a)} N.`,
      });
    }
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m1 = 2 + (i % 4);
    const m2 = 3 + (i % 5);
    const F = (m1 + m2) * (2 + (i % 4));
    const nContact = (m2 * F) / (m1 + m2);
    b7.push({
      level: 'JEE Main / NDA',
      question: `Two blocks A (${m1} kg) and B (${m2} kg) sit in contact on a smooth surface. A horizontal push of ${F} N acts on A. Contact force between A and B is:`,
      correct: `${nContact} N`,
      distractors: [`${F} N`, `${(m1 * F) / (m1 + m2)} N`, `${F / 2} N`],
      explanation: `a = ${F}/(${m1 + m2}). Contact force pushes only B: N = m_2 a = ${nContact} N.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const M = 4 + (i % 5);
    const mb = 20 + i * 5; // g = mb/1000 kg -> better keep in kg or clean g: say 50g = 0.05 kg, v = 200 m/s
    const v = 200 + i * 20;
    const mbKg = 0.02;
    const recoil = fmtFrac(2 * v, M * 100);
    b8.push({
      level: 'Class 11 NCERT',
      question: `A ${mbKg * 1000} g bullet is fired at ${v} m/s from a ${M} kg rifle. Recoil speed of the rifle is:`,
      correct: `${recoil} m/s`,
      distractors: [`${fmtFrac(v, M)} m/s`, `${v} m/s`, `${fmtFrac(2 * v, M * 10)} m/s`],
      explanation: `By momentum conservation, M V = m v ⇒ V = (0.02 × ${v})/${M} = ${recoil} m/s.`,
    });
    void mb;
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5);
    const u = 3 + (i % 4);
    const v = 9 + (i % 5);
    const dt = 0.5;
    const f = (m * (v - u)) / dt;
    b9.push({
      level: 'Class 11 NCERT',
      question: `A constant force changes the speed of a ${m} kg body from ${u} m/s to ${v} m/s in 0.5 s along the same direction. Magnitude of force is:`,
      correct: `${f} N`,
      distractors: [`${m * (v - u)} N`, `${f / 2} N`, `${m * (v + u)} N`],
      explanation: `F = Δp/Δt = ${m}(${v} − ${u})/0.5 = ${f} N.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 40 + i * 10;
    const mu = 0.4;
    const vMax = Math.sqrt(mu * r * 10);
    // Pick r = 10 * k^2 / 4? Clean integer: mu = 0.4, g = 10 => mu*g = 4, pick r = k^2 => v = 2k!
    const k = 3 + i;
    const rad = k * k;
    b10.push({
      level: 'JEE Main / NDA',
      question: `Maximum safe speed without skidding on an unbanked level circular road of radius ${rad} m with μ_s = 0.4 (g = 10 m/s^2) is:`,
      correct: `${2 * k} m/s`,
      distractors: [`${4 * k} m/s`, `${k} m/s`, `${rad * 0.4} m/s`],
      explanation: `v_max = √(μ_s g r) = √(0.4 × 10 × ${rad}) = √(4 × ${rad}) = ${2 * k} m/s.`,
    });
    void r; void vMax;
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const deg = 30;
    const a = 5 * (i % 2 === 0 ? 1 : 0);
    const theta = [30, 37, 45, 53, 60][i % 5];
    const muMap: Record<number, string> = { 30: '1/√3', 37: '3/4', 45: '1', 53: '4/3', 60: '√3' };
    b11.push({
      level: 'Class 11 NCERT',
      question: `A block just begins to slide down an inclined plane at angle of repose θ = ${theta}° (case ${i + 1}). Coefficient of static friction μ_s is:`,
      correct: muMap[theta],
      distractors: ['1/2', '2', '0.5'].filter((x) => x !== muMap[theta]).concat(['√2']).slice(0, 3),
      explanation: `At angle of repose, μ_s = tan θ = tan ${theta}° = ${muMap[theta]}.`,
    });
    void deg; void a;
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const deg = 30;
    const m = 4 + i;
    const a = 5; // g sin 30 = 5 m/s^2
    b12.push({
      level: 'Class 11 NCERT',
      question: `A ${m} kg block slides down a smooth 30° incline (g = 10 m/s^2). Its downward acceleration is:`,
      correct: `5 m/s^2`,
      distractors: [`10 m/s^2`, `5√3 m/s^2`, `${5 * m} m/s^2`],
      explanation: `On a frictionless incline, a = g sin θ = 10 sin 30° = 5 m/s^2 (independent of mass ${m} kg).`,
    });
    void deg; void a;
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 6);
    const v = 5 + (i % 5);
    const imp = 2 * m * v;
    b13.push({
      level: 'JEE Main / NDA',
      question: `A ${m} kg ball hits a rigid wall perpendicularly at ${v} m/s and rebounds with the SAME speed ${v} m/s. Magnitude of impulse imparted is:`,
      correct: `${imp} N·s`,
      distractors: [`${m * v} N·s`, `0 N·s`, `${fmtFrac(m * v, 2)} N·s`],
      explanation: `Δp = m(v − (−v)) = 2mv = 2(${m})(${v}) = ${imp} N·s.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const mu = 0.2;
    const g = 10;
    const m = 2 + (i % 5);
    const aMin = 10 / mu; // 50? Wait: f = mu*N = mu*m*a >= m*g => a >= g/mu
    const muVal = [0.2, 0.25, 0.4, 0.5][i % 4];
    const reqA = g / muVal;
    b14.push({
      level: 'JEE Advanced',
      question: `A ${m} kg block is held against the vertical front of a cart accelerating horizontally with μ_s = ${muVal} (g = 10 m/s^2). Minimum cart acceleration to keep it from falling:`,
      correct: `${reqA} m/s^2`,
      distractors: [`${muVal * g} m/s^2`, `${g} m/s^2`, `${reqA / 2} m/s^2`],
      explanation: `Normal reaction N = ma. Friction f = μ_s N = μ_s ma ≥ mg ⇒ a_min = g/μ_s = 10/${muVal} = ${reqA} m/s^2.`,
    });
    void mu; void aMin;
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Newton’s First Law of Motion defines:', correct: 'Inertia and Qualitative Force', distractors: ['Only acceleration', 'Action-Reaction pairs', 'Conservation of Energy'], explanation: 'First law defines inertia (resistance to state change) and force qualitatively.' },
    { level: 'JEE Main / NDA', question: 'A pseudo force must be introduced when analyzing motion in:', correct: 'A non-inertial (accelerating) frame', distractors: ['Any inertial frame', 'Space with zero gravity', 'Only rotating frames'], explanation: 'Pseudo force (−m a_frame) accounts for frame acceleration in non-inertial reference frames.' },
    { level: 'JEE Advanced', question: 'On a rough horizontal floor, is it easier to PULL or PUSH a lawn roller at angle θ above/below horizontal?', correct: 'Pull (reduces normal reaction N = mg − F sin θ)', distractors: ['Push (reduces normal reaction)', 'Both require identical force', 'Depends only on roller radius'], explanation: 'Pulling adds an upward vertical component reducing N and hence friction μN.' },
    { level: 'JEE Main / NDA', question: 'If a lift cable snaps and it falls freely under gravity, the apparent weight of a passenger is:', correct: 'Zero (Weightlessness)', distractors: ['mg', '2mg', 'mg/2'], explanation: 'Free fall gives a = g downward ⇒ N = m(g − g) = 0.' },
    { level: 'JEE Advanced', question: 'Area under a Force–time (F–t) graph equals:', correct: 'Impulse (Change in linear momentum)', distractors: ['Work done', 'Kinetic energy', 'Power'], explanation: 'J = ∫ F dt = Δp.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 10 + i * 10;
    b15.push({
      level: 'JEE Main / NDA',
      question: `Optimal banking angle θ (no friction) for speed 10 m/s on curve of radius ${r} m (g = 10 m/s^2) satisfies tan θ =`,
      correct: `${fmtFrac(10, r)}`,
      distractors: [`${fmtFrac(r, 10)}`, `${fmtFrac(1, r)}`, `${fmtFrac(100, r * r)}`],
      explanation: `tan θ = v^2/(rg) = 100/(${r} × 10) = ${fmtFrac(10, r)}.`,
    });
  }

  return buildChapterBank('qb_nlm', 'physics', 'Laws of Motion & Friction', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_PHYSICS_CH1TO4: QuestionBankItem[] = [
  ...genUnitsErrorBank(),
  ...genMotion1DBank(),
  ...genMotion2DBank(),
  ...genLawsMotionBank(),
];
