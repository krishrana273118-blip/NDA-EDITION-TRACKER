import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, type RawMcqSpec } from './qbGeneratorUtils';

function genWepBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const m = 2 + (i % 6);
    const v = 4 + (i % 7) * 2;
    const ke = 0.5 * m * v * v;
    b1.push({
      level: 'Class 11 NCERT',
      question: `A body of mass ${m} kg moves at ${v} m/s. Its kinetic energy is:`,
      correct: `${ke} J`,
      distractors: [`${m * v * v} J`, `${m * v} J`, `${ke / 2} J`],
      explanation: `KE = ½ m v^2 = 0.5 × ${m} × ${v}^2 = ${ke} J.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const pct = [10, 20, 30, 40, 50, 100, 300][i % 7];
    const pFactor = 1 + pct / 100;
    const kePct = Math.round((pFactor * pFactor - 1) * 100);
    b2.push({
      level: 'JEE Main / NDA',
      question: `If the linear momentum of a body is increased by ${pct}%, by what percentage does its Kinetic Energy increase?`,
      correct: `${kePct}%`,
      distractors: [`${pct}%`, `${2 * pct}%`, `${kePct + 10}%`],
      explanation: `KE = p^2/(2m) ∝ p^2 ⇒ ((1 + ${pct / 100})^2 − 1) × 100% = ${kePct}%.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const k = 100 + i * 50;
    const x = 0.1 + (i % 4) * 0.1;
    const xStr = x.toFixed(1);
    const pe = Number((0.5 * k * x * x).toFixed(2));
    b3.push({
      level: 'Class 11 NCERT',
      question: `A spring of spring constant k = ${k} N/m is stretched by ${xStr} m. Elastic potential energy stored is:`,
      correct: `${pe} J`,
      distractors: [`${Number((k * x * x).toFixed(2))} J`, `${Number((k * x).toFixed(2))} J`, `${Number((pe / 2).toFixed(2))} J`],
      explanation: `U = ½ k x^2 = 0.5 × ${k} × (${xStr})^2 = ${pe} J.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const F = 10 + i * 5;
    const d = 4 + (i % 5);
    const W = (F * d) / 2; // cos 60° = 0.5
    b4.push({
      level: 'Class 11 NCERT',
      question: `A force of ${F} N pulls a block by ${d} m along the floor at 60° to the displacement. Work done is:`,
      correct: `${W} J`,
      distractors: [`${F * d} J`, `${W}√3 J`, `0 J`],
      explanation: `W = F d cos 60° = ${F} × ${d} × 0.5 = ${W} J.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5);
    const h = 5 + i * 3;
    const v = Math.sqrt(2 * 10 * h);
    const cleanH = ((2 + (i % 5)) ** 2) * 5; // 20, 45, 80, 125, 180 -> v = 20, 30, 40, 50, 60
    const cleanV = 2 * (2 + (i % 5)) * 5;
    b5.push({
      level: 'Class 11 NCERT',
      question: `A ${m} kg block slides down a frictionless curved ramp of vertical height ${cleanH} m from rest (g = 10 m/s^2). Speed at the bottom is:`,
      correct: `${cleanV} m/s`,
      distractors: [`${cleanV / 2} m/s`, `${cleanV * 2} m/s`, `${cleanH} m/s`],
      explanation: `By energy conservation, v = √(2gh) = √(2 × 10 × ${cleanH}) = ${cleanV} m/s.`,
    });
    void h; void v;
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5);
    const t = 5 + (i % 4);
    const h = 10 + i * 2;
    const P = (m * 10 * h) / t;
    b6.push({
      level: 'Class 11 NCERT',
      question: `A motor lifts ${m} kg of water vertically by ${h} m in ${t} s (g = 10 m/s^2). Average output power is:`,
      correct: `${P} W`,
      distractors: [`${m * 10 * h} W`, `${P * t} W`, `${P / 2} W`],
      explanation: `P = mgh/t = (${m} × 10 × ${h})/${t} = ${P} W.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const F = 20 + i * 5;
    const v = 5 + (i % 6);
    b7.push({
      level: 'Class 11 NCERT',
      question: `An engine exerts ${F} N force on a vehicle moving at a constant velocity of ${v} m/s. Instantaneous power delivered is:`,
      correct: `${F * v} W`,
      distractors: [`${fmtFrac(F, v)} W`, `${F + v} W`, `0 W`],
      explanation: `P = F · v = ${F} × ${v} = ${F * v} W.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 4);
    const b = 3 + (i % 5);
    const w = a * 4 + b * 2 - 5;
    b8.push({
      level: 'JEE Main / NDA',
      question: `Force F = (${a}î + ${b}ĵ − 5k̂) N displaces a body by r = (4î + 2ĵ + k̂) m. Work done is:`,
      correct: `${w} J`,
      distractors: [`${w + 10} J`, `${a * 4 + b * 2 + 5} J`, `${a + b + 5} J`],
      explanation: `W = F · r = ${a}(4) + ${b}(2) − 5(1) = ${w} J.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 5);
    const xMax = 2 + (i % 4);
    // F = 3 k x^2 => W from 0 to xMax = k * xMax^3
    const W = k * (xMax ** 3);
    b9.push({
      level: 'JEE Main / NDA',
      question: `A variable force F(x) = ${3 * k}x^2 N moves a particle from x = 0 to x = ${xMax} m. Work done is:`,
      correct: `${W} J`,
      distractors: [`${3 * k * xMax * xMax} J`, `${3 * k * xMax} J`, `${W / 2} J`],
      explanation: `W = ∫_0^${xMax} ${3 * k}x^2 dx = [${k}x^3]_0^${xMax} = ${W} J.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5);
    const u = 10 + i * 2;
    // Hits stationary equal mass elastically -> first stops, second moves at u; OR hits stationary M = 3m -> v_2 = 2mu/(m+3m) = u/2
    const M = 3 * m;
    b10.push({
      level: 'JEE Main / NDA',
      question: `A sphere of mass ${m} kg moving at ${u} m/s collides head-on ELASTICALLY with a stationary sphere of mass ${M} kg. Speed of the ${M} kg sphere after collision is:`,
      correct: `${fmtFrac(u, 2)} m/s`,
      distractors: [`${u} m/s`, `${fmtFrac(u, 4)} m/s`, `${fmtFrac(2 * u, 3)} m/s`],
      explanation: `v_2 = 2 m_1 u_1 / (m_1 + m_2) = 2(${m})(${u})/(4·${m}) = u/2 = ${fmtFrac(u, 2)} m/s.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5);
    const u = 6 + i * 2;
    const vFinal = u / 2;
    const keLoss = 0.25 * m * u * u;
    b11.push({
      level: 'JEE Main / NDA',
      question: `A ${m} kg block moving at ${u} m/s sticks to an identical stationary ${m} kg block (perfectly inelastic). Kinetic energy lost is:`,
      correct: `${keLoss} J`,
      distractors: [`${keLoss * 2} J`, `${keLoss / 2} J`, `0 J`],
      explanation: `ΔKE = ½ (m_1 m_2 / (m_1 + m_2)) u^2 = ½ (${m}/2) ${u}^2 = ${keLoss} J (50% lost).`,
    });
    void vFinal;
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const R = 1 + (i % 6);
    const vMin = Math.sqrt(5 * 10 * R); // make R multiples of 2/5? Better express √(5gR): if R = 2*k^2/5? Or R = 2, 8, 18, 32 -> 50*R = 100, 400, 900, 1600!
    const k = 1 + (i % 5);
    const rad = 2 * k * k;
    b12.push({
      level: 'JEE Main / NDA',
      question: `Minimum speed at the lowest point for a ball on a string of length ${rad} m to complete a full vertical circle (g = 10 m/s^2) is:`,
      correct: `${10 * k} m/s`,
      distractors: [`${2 * k} m/s`, `${10 * k / 2} m/s`, `${20 * k} m/s`],
      explanation: `v_min = √(5gR) = √(5 × 10 × ${rad}) = √(${100 * k * k}) = ${10 * k} m/s.`,
    });
    void R; void vMin;
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const h = 4 + i * 2;
    const e = 0.5;
    b13.push({
      level: 'JEE Main / NDA',
      question: `A ball dropped from height ${h} m rebounds with restitution coefficient e = 0.5. Height after the 1st bounce is:`,
      correct: `${h / 4} m`,
      distractors: [`${h / 2} m`, `${h / 8} m`, `${h} m`],
      explanation: `h_1 = e^2 h = (0.5)^2 × ${h} = ${h / 4} m.`,
    });
    void e;
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5);
    const b = 8 + (i % 6);
    const reqX = fmtFrac(2 * a, b);
    b14.push({
      level: 'JEE Advanced',
      question: `Potential energy of a particle is U(x) = ${a}/x^2 − ${b}/x (a,b > 0). Its equilibrium position x_0 is:`,
      correct: `${reqX}`,
      distractors: [`${fmtFrac(a, b)}`, `${fmtFrac(b, 2 * a)}`, `${fmtFrac(4 * a, b)}`],
      explanation: `F = −dU/dx = 0 ⇒ 2(${a})/x^3 = ${b}/x^2 ⇒ x = ${reqX}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Work done by centripetal force on a body in circular motion is always:', correct: 'Zero', distractors: ['mv^2', '2πrF', 'Negative'], explanation: 'Centripetal force is perpendicular to instantaneous displacement at every instant (cos 90° = 0).' },
    { level: 'Class 11 NCERT', question: 'Work–Energy Theorem states that work done by ALL forces equals:', correct: 'Change in Kinetic Energy (ΔK)', distractors: ['Change in Potential Energy', 'Total Mechanical Energy', 'Force × Time'], explanation: 'W_all = ΔKE holds universally for conservative and non-conservative forces alike.' },
    { level: 'JEE Main / NDA', question: 'At stable equilibrium, potential energy U(x) has:', correct: 'Minimum (d^2U/dx^2 > 0)', distractors: ['Maximum (d^2U/dx^2 < 0)', 'Zero slope and zero curvature', 'Negative infinity'], explanation: 'Stable equilibrium occurs at a local minimum of U(x).' },
    { level: 'JEE Advanced', question: 'For F = −kx, work done by conservative force in taking a body around any closed path is:', correct: 'Zero', distractors: ['½kx^2', 'kx^2', 'Depends on path'], explanation: 'By definition, work done by a conservative force over any closed loop is identically zero.' },
    { level: 'Class 11 NCERT', question: '1 kWh (kilowatt-hour) equals how many Joules?', correct: '3.6 × 10^6 J', distractors: ['3.6 × 10^5 J', '1000 J', '8.64 × 10^4 J'], explanation: '1 kWh = 1000 W × 3600 s = 3.6 × 10^6 J.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 1 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `If two springs with k_1 = ${100 * r} N/m and k_2 = ${100 * r} N/m are connected in PARALLEL, effective spring constant is:`,
      correct: `${200 * r} N/m`,
      distractors: [`${50 * r} N/m`, `${100 * r} N/m`, `${400 * r} N/m`],
      explanation: `In parallel, k_eff = k_1 + k_2 = ${200 * r} N/m.`,
    });
  }

  return buildChapterBank('qb_wep', 'physics', 'Work, Energy & Power', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genRotationBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Moment of inertia of a uniform thin ring of mass M and radius R about its central perpendicular axis is:', correct: 'MR^2', distractors: ['½ MR^2', '2/5 MR^2', '1/12 MR^2'], explanation: 'Every mass element is at distance R, so I = MR^2.' },
    { level: 'Class 11 NCERT', question: 'Moment of inertia of a uniform circular disc of mass M and radius R about its central perpendicular axis is:', correct: '½ MR^2', distractors: ['MR^2', '¼ MR^2', '2/5 MR^2'], explanation: 'For a solid disc, I = ½ MR^2.' },
    { level: 'Class 11 NCERT', question: 'Moment of inertia of a solid sphere of mass M and radius R about a diameter is:', correct: '(2/5) MR^2', distractors: ['(2/3) MR^2', '½ MR^2', '(7/5) MR^2'], explanation: 'Solid sphere about diameter: I = (2/5) MR^2.' },
    { level: 'Class 11 NCERT', question: 'Moment of inertia of a hollow spherical shell of mass M and radius R about a diameter is:', correct: '(2/3) MR^2', distractors: ['(2/5) MR^2', '½ MR^2', '(5/3) MR^2'], explanation: 'Thin spherical shell about diameter: I = (2/3) MR^2.' },
    { level: 'Class 11 NCERT', question: 'Moment of inertia of a thin uniform rod of mass M and length L about an axis through its centre perpendicular to length:', correct: '(1/12) ML^2', distractors: ['(1/3) ML^2', '½ ML^2', '(1/6) ML^2'], explanation: 'Rod about CM perpendicular axis: I = ML^2/12.' },
    { level: 'Class 11 NCERT', question: 'Moment of inertia of a thin rod of mass M and length L about one end perpendicular to length:', correct: '(1/3) ML^2', distractors: ['(1/12) ML^2', '½ ML^2', '(1/4) ML^2'], explanation: 'By parallel axis theorem: I = ML^2/12 + M(L/2)^2 = ML^2/3.' },
    { level: 'JEE Main / NDA', question: 'Moment of inertia of a solid sphere (M, R) about a tangent is:', correct: '(7/5) MR^2', distractors: ['(2/5) MR^2', '(5/3) MR^2', '(2/3) MR^2'], explanation: 'I_tangent = (2/5)MR^2 + MR^2 = (7/5)MR^2.' },
    { level: 'JEE Main / NDA', question: 'Moment of inertia of a uniform disc (M, R) about a diameter is:', correct: '¼ MR^2', distractors: ['½ MR^2', 'MR^2', '(3/2) MR^2'], explanation: 'By perpendicular axis theorem, I_d + I_d = ½MR^2 ⇒ I_d = ¼ MR^2.' },
    { level: 'JEE Main / NDA', question: 'Moment of inertia of a uniform disc (M, R) about a tangent in its own plane is:', correct: '(5/4) MR^2', distractors: ['(3/2) MR^2', '¼ MR^2', '½ MR^2'], explanation: 'I = I_diameter + MR^2 = ¼MR^2 + MR^2 = (5/4)MR^2.' },
    { level: 'JEE Main / NDA', question: 'Moment of inertia of a uniform ring (M, R) about a tangent in its own plane is:', correct: '(3/2) MR^2', distractors: ['2 MR^2', '½ MR^2', 'MR^2'], explanation: 'I_diameter = ½MR^2 ⇒ I_tangent = ½MR^2 + MR^2 = (3/2)MR^2.' },
    { level: 'JEE Main / NDA', question: 'Moment of inertia of a solid cylinder (M, R) about its symmetry axis is:', correct: '½ MR^2', distractors: ['MR^2', '(2/5) MR^2', '¼ MR^2'], explanation: 'A cylinder behaves like stacked discs ⇒ I = ½ MR^2.' },
    { level: 'JEE Main / NDA', question: 'Radius of gyration k of a uniform disc of radius R about its central perpendicular axis is:', correct: 'R / √2', distractors: ['R', 'R / 2', 'R √(2/5)'], explanation: 'k = √(I/M) = √(½ R^2) = R/√2.' },
    { level: 'JEE Advanced', question: 'A square lamina (side a, mass M) has I = (1/6)Ma^2 about central perpendicular axis. What is I about a diagonal?', correct: '(1/12) Ma^2', distractors: ['(1/6) Ma^2', '(1/3) Ma^2', '(1/24) Ma^2'], explanation: 'By symmetry of two perpendicular diagonals, 2 I_diag = I_z = Ma^2/6 ⇒ I_diag = Ma^2/12.' },
    { level: 'JEE Main / NDA', question: 'What is the rotational analogue of Mass in Newton’s Second Law?', correct: 'Moment of Inertia', distractors: ['Torque', 'Angular Momentum', 'Radius of Gyration'], explanation: 'τ = I α mirrors F = m a, so I is rotational inertia.' },
  ];

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const m1 = 2 + (i % 4);
    const m2 = 4 + (i % 5);
    const d = (m1 + m2) * (1 + (i % 2));
    const xCm = fmtFrac(m2 * d, m1 + m2);
    b2.push({
      level: 'Class 11 NCERT',
      question: `Particles of masses ${m1} kg and ${m2} kg lie on the x-axis at x = 0 and x = ${d} m. Distance of their Centre of Mass from x = 0 is:`,
      correct: `${xCm} m`,
      distractors: [`${fmtFrac(d, 2)} m`, `${fmtFrac(m1 * d, m1 + m2)} m`, `${d} m`],
      explanation: `x_cm = (m_1·0 + m_2·${d})/(m_1 + m_2) = ${xCm} m.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const I = 2 + (i % 6);
    const alpha = 3 + (i % 5);
    b3.push({
      level: 'Class 11 NCERT',
      question: `A flywheel of moment of inertia ${I} kg·m^2 has angular acceleration ${alpha} rad/s^2. Net torque acting on it is:`,
      correct: `${I * alpha} N·m`,
      distractors: [`${fmtFrac(I, alpha)} N·m`, `${I + alpha} N·m`, `${2 * I * alpha} N·m`],
      explanation: `τ = I α = ${I} × ${alpha} = ${I * alpha} N·m.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const I1 = 4 + (i % 5);
    const w1 = 6 + (i % 4);
    const I2 = 2 + (i % 3);
    const w2 = fmtFrac(I1 * w1, I2);
    b4.push({
      level: 'JEE Main / NDA',
      question: `A rotating table (I_1 = ${I1} kg·m^2, ω_1 = ${w1} rad/s) reduces its moment of inertia to I_2 = ${I2} kg·m^2 with no external torque. New angular speed is:`,
      correct: `${w2} rad/s`,
      distractors: [`${w1} rad/s`, `${fmtFrac(I2 * w1, I1)} rad/s`, `${I1 * w1} rad/s`],
      explanation: `Conservation of angular momentum: I_1 ω_1 = I_2 ω_2 ⇒ ω_2 = ${w2} rad/s.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const I = 2 + (i % 6);
    const w = 4 + (i % 5) * 2;
    const ke = 0.5 * I * w * w;
    b5.push({
      level: 'Class 11 NCERT',
      question: `A wheel with I = ${I} kg·m^2 rotates at ${w} rad/s. Its rotational kinetic energy is:`,
      correct: `${ke} J`,
      distractors: [`${I * w * w} J`, `${I * w} J`, `${ke / 2} J`],
      explanation: `K_rot = ½ I ω^2 = 0.5 × ${I} × ${w}^2 = ${ke} J.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  const rollBodies: [string, number, number][] = [
    ['Solid Sphere', 2, 5],
    ['Solid Disc / Cylinder', 1, 2],
    ['Hollow Spherical Shell', 2, 3],
    ['Thin Ring / Hollow Cylinder', 1, 1],
  ];
  for (let i = 0; i < 14; i++) {
    const [name, p, q] = rollBodies[i % rollBodies.length];
    const ratio = fmtFrac(p, p + q);
    b6.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) A ${name} rolls without slipping on a level floor. Fraction of its total kinetic energy that is ROTATIONAL is:`,
      correct: `${ratio}`,
      distractors: [`${fmtFrac(q, p + q)}`, `${fmtFrac(p, q)}`, `1/2`].filter((x) => x !== ratio).slice(0, 3),
      explanation: `K_rot / K_total = (k^2/R^2) / (1 + k^2/R^2) = (${p}/${q}) / (1 + ${p}/${q}) = ${ratio}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const [name, p, q] = rollBodies[i % rollBodies.length];
    // a = g sin 30 / (1 + p/q) = 5 q / (p + q)
    const acc = fmtFrac(5 * q, p + q);
    b7.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) A ${name} rolls without slipping down a 30° incline (g = 10 m/s^2). Its linear acceleration is:`,
      correct: `${acc} m/s^2`,
      distractors: [`5 m/s^2`, `${fmtFrac(10 * q, p + q)} m/s^2`, `${fmtFrac(5 * p, p + q)} m/s^2`].filter((x) => x !== `${acc} m/s^2`).slice(0, 3),
      explanation: `a = g sin θ / (1 + k^2/R^2) = 5 / (1 + ${p}/${q}) = ${acc} m/s^2.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const deg = i % 2 === 0 ? 30 : 45;
    const F = 10 + i * 2;
    const r = 2 + (i % 3);
    const tau = deg === 30 ? (F * r) / 2 : `${F * r}/√2`;
    b8.push({
      level: 'Class 11 NCERT',
      question: `A force of ${F} N acts at distance ${r} m from the pivot at an angle of ${deg}° to the position vector. Magnitude of torque is:`,
      correct: `${tau} N·m`,
      distractors: [`${F * r} N·m`, `${F * r}√3/2 N·m`, `0 N·m`],
      explanation: `τ = r F sin θ = ${r} × ${F} × sin ${deg}° = ${tau} N·m.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 4);
    const b = 3 + (i % 3);
    // r = a i, F = b j => r x F = a*b k̂
    b9.push({
      level: 'Class 11 NCERT',
      question: `If r = ${a}î m and force F = ${b}ĵ N, the torque τ = r × F about the origin is:`,
      correct: `${a * b}k̂ N·m`,
      distractors: [`−${a * b}k̂ N·m`, `${a * b}î N·m`, `0 N·m`],
      explanation: `(${a}î) × (${b}ĵ) = ${a * b}(î × ĵ) = ${a * b}k̂ N·m.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const v = 5 + i * 2;
    b10.push({
      level: 'JEE Main / NDA',
      question: `A wheel rolls without slipping with centre-of-mass speed ${v} m/s. Instantaneous speed of the topmost point is:`,
      correct: `${2 * v} m/s`,
      distractors: [`${v} m/s`, `0 m/s`, `${v}√2 m/s`],
      explanation: `At the top, translational v and rotational ωR = v add in the same direction ⇒ 2v = ${2 * v} m/s.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const v = 4 + i * 2;
    b11.push({
      level: 'Class 11 NCERT',
      question: `A disc rolls purely at centre speed ${v} m/s. Instantaneous speed of the point in contact with the stationary ground is:`,
      correct: `0 m/s`,
      distractors: [`${v} m/s`, `${2 * v} m/s`, `${v / 2} m/s`],
      explanation: `No-slipping condition means v_contact = v − ωR = 0 relative to ground.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const w0 = 10 + i * 2;
    const alpha = 2 + (i % 4);
    const t = 3 + (i % 5);
    const wf = w0 + alpha * t;
    b12.push({
      level: 'Class 11 NCERT',
      question: `A disc starts at ω_0 = ${w0} rad/s and accelerates at α = ${alpha} rad/s^2 for ${t} s. Final angular velocity is:`,
      correct: `${wf} rad/s`,
      distractors: [`${w0 + alpha} rad/s`, `${w0 * t} rad/s`, `${wf + alpha} rad/s`],
      explanation: `ω = ω_0 + α t = ${w0} + ${alpha}(${t}) = ${wf} rad/s.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const w = 12 + i * 2;
    const T = 20 + i * 5;
    b13.push({
      level: 'JEE Main / NDA',
      question: `A shaft rotates at ${w} rad/s under a constant torque of ${T} N·m. Rotational power transmitted is:`,
      correct: `${T * w} W`,
      distractors: [`${fmtFrac(T, w)} W`, `${T + w} W`, `${T * w / 2} W`],
      explanation: `P = τ ω = ${T} × ${w} = ${T * w} W.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const tau = 4 + i;
    const dt = 3 + (i % 4);
    b14.push({
      level: 'JEE Main / NDA',
      question: `A net constant torque of ${tau} N·m acts for ${dt} s on an initially stationary flywheel. Final angular momentum is:`,
      correct: `${tau * dt} kg·m^2/s`,
      distractors: [`${tau} kg·m^2/s`, `${fmtFrac(tau, dt)} kg·m^2/s`, `${2 * tau * dt} kg·m^2/s`],
      explanation: `Angular impulse ΔL = τ Δt = ${tau} × ${dt} = ${tau * dt} kg·m^2/s.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Main / NDA', question: 'Between a solid sphere, disc, and ring of equal mass and radius released from rest down an incline, which reaches bottom FIRST?', correct: 'Solid sphere', distractors: ['Thin ring', 'Solid disc', 'All reach together'], explanation: 'Smallest k^2/R^2 = 2/5 gives the largest rolling acceleration a = g sin θ/(1 + k^2/R^2).' },
    { level: 'JEE Advanced', question: 'A solid sphere rolls purely down a rough incline of angle θ. Minimum friction coefficient μ_s to prevent slipping is:', correct: '(2/7) tan θ', distractors: ['(1/3) tan θ', '(1/2) tan θ', 'tan θ'], explanation: 'μ ≥ (tan θ)/(1 + R^2/k^2) = tan θ / (1 + 5/2) = (2/7) tan θ.' },
    { level: 'Class 11 NCERT', question: 'Kepler’s Second Law (equal areas in equal times) is a direct consequence of conservation of:', correct: 'Angular momentum', distractors: ['Linear momentum', 'Kinetic energy', 'Potential energy'], explanation: 'dA/dt = L/(2m) = constant because central gravity produces zero torque.' },
    { level: 'JEE Advanced', question: 'Centre of mass of a uniform semicircular wire (thin ring) of radius R lies at distance ___ from centre:', correct: '2R / π', distractors: ['4R / (3π)', 'R / 2', 'R / π'], explanation: 'Semicircular arc CM: y_cm = 2R/π; semicircular lamina (disc): 4R/(3π).' },
    { level: 'JEE Advanced', question: 'Centre of mass of a uniform solid hemisphere of radius R from its flat base is at height:', correct: '3R / 8', distractors: ['R / 2', 'R / 4', '4R / (3π)'], explanation: 'Solid hemisphere CM = 3R/8; hollow hemispherical shell CM = R/2.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 2 + i;
    b15.push({
      level: 'Class 11 NCERT',
      question: `Centre of mass of a uniform semicircular disc of radius ${r}π m lies at distance ___ from centre:`,
      correct: `${fmtFrac(4 * r, 3)} m`,
      distractors: [`${2 * r} m`, `${fmtFrac(r, 2)} m`, `${r} m`],
      explanation: `y_cm = 4R/(3π) = 4(${r}π)/(3π) = ${fmtFrac(4 * r, 3)} m.`,
    });
  }

  return buildChapterBank('qb_rot', 'physics', 'Rotational Motion', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genGravitationBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const k = 2 + (i % 6);
    b1.push({
      level: 'Class 11 NCERT',
      question: `Two masses attract each other with force F at distance r. If distance is increased to ${k}r, the gravitational force becomes:`,
      correct: `F / ${k * k}`,
      distractors: [`F / ${k}`, `${k * k} F`, `F / ${2 * k}`],
      explanation: `By inverse-square law F ∝ 1/r^2, scaling r by ${k} reduces force by ${k}^2 = ${k * k}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const n = 2 + (i % 5); // h = (n-1)R -> g' = g / n^2
    b2.push({
      level: 'Class 11 NCERT',
      question: `At what height above Earth's surface (radius R) does acceleration due to gravity drop to g/${n * n}?`,
      correct: `${n - 1} R`,
      distractors: [`${n} R`, `${n * n} R`, `R / ${n}`],
      explanation: `g' = g R^2 / (R + h)^2 = g/${n * n} ⇒ R + h = ${n}R ⇒ h = ${n - 1} R.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const frac = [2, 3, 4, 5, 10][i % 5];
    const dFrac = fmtFrac(frac - 1, frac);
    b3.push({
      level: 'JEE Main / NDA',
      question: `At what depth below Earth's surface (radius R) does acceleration due to gravity become g/${frac}? (set ${Math.floor(i / 5) + 1})`,
      correct: `(${dFrac}) R`,
      distractors: [`R / ${frac}`, `(${fmtFrac(frac, frac + 1)}) R`, `(${fmtFrac(1, frac * frac)}) R`],
      explanation: `g_d = g(1 − d/R) = g/${frac} ⇒ d/R = 1 − 1/${frac} = ${dFrac}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const w = 40 + i * 10;
    b4.push({
      level: 'Class 11 NCERT',
      question: `A body weighs ${w} N on Earth's surface. What is its weight at a height equal to Earth's radius R above the surface?`,
      correct: `${w / 4} N`,
      distractors: [`${w / 2} N`, `${w / 9} N`, `${w} N`],
      explanation: `At h = R, r = 2R ⇒ g' = g/4 ⇒ weight = ${w}/4 = ${w / 4} N.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const w = 60 + i * 12;
    b5.push({
      level: 'Class 11 NCERT',
      question: `A body weighs ${w} N on Earth's surface. Its weight halfway to the centre of the Earth (depth d = R/2) is:`,
      correct: `${w / 2} N`,
      distractors: [`${w / 4} N`, `${w} N`, `0 N`],
      explanation: `g_d = g(1 − d/R) = g(1 − ½) = g/2 ⇒ weight = ${w / 2} N.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 5);
    b6.push({
      level: 'JEE Main / NDA',
      question: `Kepler’s Third Law: If a planet orbits at radius ${k} AU instead of 1 AU, its orbital period is:`,
      correct: `${k}√${k} years (= ${k}^(3/2) yr)`,
      distractors: [`${k} years`, `${k * k} years`, `${k * k * k} years`],
      explanation: `T^2 ∝ r^3 ⇒ T = (${k}^3)^(1/2) = ${k}√${k} years.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const h = 4 + (i % 6);
    b7.push({
      level: 'JEE Main / NDA',
      question: `If escape velocity from Earth is 11.2 km/s, what is the escape velocity from a planet with ${h} times Earth's mass and ${h} times Earth's radius?`,
      correct: `11.2 km/s`,
      distractors: [`${11.2 * h} km/s`, `${(11.2 / Math.sqrt(h)).toFixed(1)} km/s`, `5.6 km/s`],
      explanation: `v_e = √(2GM/R). Scaling both M and R by ${h} leaves M/R unchanged ⇒ 11.2 km/s.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const d = 2 + (i % 5);
    b8.push({
      level: 'JEE Main / NDA',
      question: `A planet has the same mean density as Earth but ${d} times its radius. Acceleration due to gravity on its surface is:`,
      correct: `${d}g`,
      distractors: [`g / ${d}`, `g / ${d * d}`, `${d * d}g`],
      explanation: `g = (4/3)π G ρ R ∝ ρ R. At constant density ρ, g ∝ R ⇒ ${d}g.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 6);
    b9.push({
      level: 'Class 11 NCERT',
      question: `Ratio of escape velocity (v_e) to orbital velocity (v_o) very close to a planet's surface (satellite mass ${m} tonnes) is:`,
      correct: `√2 : 1`,
      distractors: [`2 : 1`, `1 : √2`, `1 : 2`],
      explanation: `v_e = √(2gR) and v_o = √(gR), so v_e / v_o = √2 irrespective of mass.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const K = 100 + i * 25;
    b10.push({
      level: 'JEE Main / NDA',
      question: `A satellite in a circular orbit has Kinetic Energy ${K} MJ. What is its Binding Energy (minimum energy to escape)?`,
      correct: `${K} MJ`,
      distractors: [`${2 * K} MJ`, `${K / 2} MJ`, `−${K} MJ`],
      explanation: `For a bound circular orbit: E_total = −K and U = −2K. Binding energy = −E_total = K = ${K} MJ.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const K = 50 + i * 20;
    b11.push({
      level: 'JEE Main / NDA',
      question: `A satellite orbiting Earth has Kinetic Energy ${K} MJ. Its Gravitational Potential Energy is:`,
      correct: `−${2 * K} MJ`,
      distractors: [`−${K} MJ`, `+${2 * K} MJ`, `−${K / 2} MJ`],
      explanation: `In circular orbit, K = GMm/(2r) and U = −GMm/r = −2K = −${2 * K} MJ.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 1 + (i % 5); // lift m to h = nR -> ΔU = mgR * n/(n+1)
    const frac = fmtFrac(n, n + 1);
    b12.push({
      level: 'JEE Main / NDA',
      question: `Work required to raise a mass m from Earth's surface to a height h = ${n}R (where R is Earth's radius) is:`,
      correct: `(${frac}) mgR`,
      distractors: [`${n} mgR`, `(${fmtFrac(1, n + 1)}) mgR`, `½ mgR`],
      explanation: `W = ΔU = mgRh/(R + h) = mgR(${n})/(${n + 1}) = (${frac}) mgR.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const h = 1 + (i % 5);
    b13.push({
      level: 'Class 11 NCERT',
      question: `Gravitational field intensity inside a uniform thin spherical shell (case ${h}) at distance R/2 from centre is:`,
      correct: `0`,
      distractors: [`GM / R^2`, `4GM / R^2`, `GM / (2R^2)`],
      explanation: `By Newton's Shell Theorem, the gravitational field everywhere inside a hollow uniform shell is identically zero.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 4);
    b14.push({
      level: 'JEE Advanced',
      question: `Three point masses M, M, M sit at vertices of an equilateral triangle of side ${n} m. Gravitational potential at the centre is:`,
      correct: `−3√3 GM / ${n}`,
      distractors: [`−3 GM / ${n}`, `0`, `−√3 GM / ${n}`],
      explanation: `Distance from centroid to each vertex is r = a/√3 = ${n}/√3. Total V = 3(−GM/r) = −3√3 GM/${n}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Time period of a geostationary satellite orbiting Earth is:', correct: '24 hours', distractors: ['12 hours', '84.6 minutes', '365 days'], explanation: 'Geostationary satellites match Earth’s sidereal rotation (~24 hours) in the equatorial plane.' },
    { level: 'JEE Main / NDA', question: 'Time period of a satellite orbiting very close to Earth’s surface is approximately:', correct: '84.6 minutes', distractors: ['24 hours', '60 minutes', '120 minutes'], explanation: 'T = 2π √(R/g) ≈ 5075 s ≈ 84.6 min.' },
    { level: 'JEE Advanced', question: 'A body is projected at speed v = 2 v_e (twice escape speed). Its speed in interstellar space far from Earth is:', correct: '√3 v_e', distractors: ['v_e', '2 v_e', '√2 v_e'], explanation: '½ m v_∞^2 = ½ m (2v_e)^2 − ½ m v_e^2 ⇒ v_∞ = √3 v_e.' },
    { level: 'JEE Main / NDA', question: 'Value of acceleration due to gravity g at the centre of the Earth is:', correct: 'Zero', distractors: ['9.8 m/s^2', 'Infinity', '4.9 m/s^2'], explanation: 'At depth d = R, g_centre = g(1 − R/R) = 0.' },
    { level: 'JEE Advanced', question: 'If Earth stopped rotating about its axis, value of g at the equator would:', correct: 'Increase slightly', distractors: ['Decrease slightly', 'Become zero', 'Remain unchanged'], explanation: 'g_eff = g − ω^2 R at equator; setting ω = 0 increases g_eff by ω^2 R ≈ 0.034 m/s^2.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 2 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `If orbital radius of a satellite increases ${r} times, its orbital speed v_o becomes:`,
      correct: `v_o / √${r}`,
      distractors: [`v_o / ${r}`, `√${r} v_o`, `v_o / ${r * r}`],
      explanation: `v_o = √(GM/r) ∝ 1/√r, so speed reduces by √${r}.`,
    });
  }

  return buildChapterBank('qb_grav', 'physics', 'Gravitation', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_PHYSICS_CH5TO7: QuestionBankItem[] = [
  ...genWepBank(),
  ...genRotationBank(),
  ...genGravitationBank(),
];
