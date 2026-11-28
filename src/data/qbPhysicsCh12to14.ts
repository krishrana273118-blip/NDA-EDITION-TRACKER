import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, type RawMcqSpec } from './qbGeneratorUtils';

function genKtgBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const f = [3, 5, 6, 7][i % 4];
    const desc = f === 3 ? 'Monoatomic (He, Ar)' : f === 5 ? 'Rigid Diatomic (N_2, O_2)' : f === 6 ? 'Non-linear Triatomic (H_2O)' : 'Diatomic with vibration (high T)';
    const gamma = fmtFrac(f + 2, f);
    b1.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 4) + 1}) For a ${desc} gas with f = ${f} degrees of freedom, adiabatic exponent γ = C_P / C_V equals:`,
      correct: `${gamma}`,
      distractors: [`${fmtFrac(f, f + 2)}`, `${fmtFrac(f + 1, f)}`, `${fmtFrac(f + 2, 2)}`],
      explanation: `γ = 1 + 2/f = (f + 2)/f = ${f + 2}/${f} = ${gamma}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const k = 2 + (i % 5);
    const t1 = 27 + (i % 4) * 20;
    const T1 = t1 + 273;
    const T2 = k * k * T1;
    b2.push({
      level: 'JEE Main / NDA',
      question: `To increase the RMS speed of gas molecules by a factor of ${k} from initial temperature ${T1} K, the new temperature must be:`,
      correct: `${T2} K`,
      distractors: [`${k * T1} K`, `${T1 / k} K`, `${2 * k * T1} K`],
      explanation: `v_rms = √(3RT/M) ∝ √T ⇒ to scale v_rms by ${k}, T must scale by ${k}^2 = ${k * k}: ${T1} × ${k * k} = ${T2} K.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const d = 1 + (i % 6);
    b3.push({
      level: 'Class 11 NCERT',
      question: `For an ideal gas at a fixed temperature (case ${d}), the order of speeds v_rms, v_avg, and v_mp is:`,
      correct: `v_rms > v_avg > v_mp`,
      distractors: [`v_mp > v_avg > v_rms`, `v_avg > v_rms > v_mp`, `All three are equal`],
      explanation: `v_rms : v_avg : v_mp = √3 : √(8/π) : √2 ≈ 1.732 : 1.596 : 1.414.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const mRatio = [4, 16, 9, 25][i % 4];
    const r = Math.sqrt(mRatio);
    b4.push({
      level: 'JEE Main / NDA',
      question: `At the same temperature, Gas A and Gas B have molar masses in ratio M_A : M_B = ${mRatio} : 1 (set ${Math.floor(i / 4) + 1}). Ratio of their RMS speeds v_A : v_B is:`,
      correct: `1 : ${r}`,
      distractors: [`${r} : 1`, `1 : ${mRatio}`, `${mRatio} : 1`],
      explanation: `v_rms ∝ 1/√M ⇒ v_A / v_B = √(M_B / M_A) = 1/${r}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 300 + i * 50;
    b5.push({
      level: 'Class 11 NCERT',
      question: `Average translational kinetic energy of ANY ideal gas molecule at ${T} K depends ONLY on temperature and equals:`,
      correct: `(3/2) k_B T`,
      distractors: [`(1/2) k_B T`, `(5/2) k_B T`, `(3/2) R T`],
      explanation: `Per molecule, translational KE = (3/2) k_B T (per mole it is (3/2) RT).`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const f = i % 2 === 0 ? 3 : 5;
    const type = f === 3 ? 'monoatomic' : 'rigid diatomic';
    const cv = `${f}R/2`;
    const cp = `${f + 2}R/2`;
    b6.push({
      level: 'Class 11 NCERT',
      question: `Molar specific heat at constant volume C_V (set ${Math.floor(i / 2) + 1}) for a ${type} ideal gas is:`,
      correct: cv,
      distractors: [cp, `${f}R`, `R/2`],
      explanation: `By equipartition theorem, U = (f/2)nRT ⇒ C_V = (${f}/2)R = ${cv}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const rho = 1 + (i % 4);
    const v = 300 + i * 30;
    const P = (rho * v * v) / 3;
    b7.push({
      level: 'JEE Main / NDA',
      question: `According to KTG, an ideal gas of density ${rho} kg/m^3 and RMS speed ${v} m/s exerts a pressure P = ⅓ ρ v_rms^2 equal to:`,
      correct: `${P} Pa`,
      distractors: [`${(rho * v * v) / 2} Pa`, `${rho * v * v} Pa`, `${(2 * rho * v * v) / 3} Pa`],
      explanation: `Fundamental KTG pressure equation: P = (1/3)(${rho})(${v}^2) = ${P} Pa.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 7);
    const factorT = 1 + Math.floor(i / 7);
    b8.push({
      level: 'JEE Main / NDA',
      question: `In a gas where molecular diameter is scaled by ${k} while number density n is scaled by ${factorT}, mean free path λ = 1/(√2 π n d^2) becomes:`,
      correct: `λ / ${factorT * k * k}`,
      distractors: [`${factorT * k * k} λ`, `λ / ${factorT * k}`, `λ / ${k}`],
      explanation: `Since λ ∝ 1/(n d^2), scaling d → ${k}d and n → ${factorT}n divides λ by ${factorT} × ${k}^2 = ${factorT * k * k}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + i;
    b9.push({
      level: 'JEE Main / NDA',
      question: `At constant temperature, if the pressure of an ideal gas is increased ${k} times, its mean free path λ becomes:`,
      correct: `λ / ${k}`,
      distractors: [`${k} λ`, `λ / ${k * k}`, `λ`],
      explanation: `Since λ = k_B T / (√2 π d^2 P), at fixed T, λ ∝ 1/P ⇒ λ/${k}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n1 = 1 + (i % 3); // monoatomic C_v = 3R/2
    const n2 = 1 + ((i + 1) % 3); // diatomic C_v = 5R/2
    const num = 3 * n1 + 5 * n2;
    const den = 2 * (n1 + n2);
    b10.push({
      level: 'JEE Advanced',
      question: `${n1} mole(s) of a monoatomic gas and ${n2} mole(s) of a rigid diatomic gas are mixed (set ${Math.floor(i / 3) + 1}). Effective C_V of the mixture is:`,
      correct: `(${fmtFrac(num, den)}) R`,
      distractors: [`2 R`, `(${fmtFrac(num + 2, den)}) R`, `(${fmtFrac(3 * n1 + 5 * n2, n1 + n2)}) R`],
      explanation: `C_V,mix = (n_1 C_V1 + n_2 C_V2)/(n_1 + n_2) = (${n1}·3R/2 + ${n2}·5R/2)/(${n1 + n2}) = (${fmtFrac(num, den)}) R.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + i;
    b11.push({
      level: 'Class 11 NCERT',
      question: `At constant temperature (Boyle's Law), if pressure increases ${k} times, volume becomes:`,
      correct: `V / ${k}`,
      distractors: [`${k} V`, `V / ${k * k}`, `V`],
      explanation: `PV = constant ⇒ V ∝ 1/P.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T1 = 300;
    const V1 = 2 + (i % 5);
    const T2 = 600 + i * 30;
    const V2 = (V1 * T2) / T1;
    b12.push({
      level: 'Class 11 NCERT',
      question: `At constant pressure (Charles's Law), ${V1} L of gas at 300 K is heated to ${T2} K. New volume is:`,
      correct: `${V2} L`,
      distractors: [`${V1} L`, `${fmtFrac(V1 * T1, T2)} L`, `${V2 + 1} L`],
      explanation: `V_1 / T_1 = V_2 / T_2 ⇒ V_2 = ${V1} × (${T2}/300) = ${V2} L.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const P1 = 2 + (i % 4);
    const P2 = 4 + (i % 5);
    const V1 = 3 + (i % 3);
    const V2 = 2 + (i % 4);
    const Peff = fmtFrac(P1 * V1 + P2 * V2, V1 + V2);
    b13.push({
      level: 'JEE Main / NDA',
      question: `Two isothermal chambers (${V1} L at ${P1} atm and ${V2} L at ${P2} atm, same gas & T) are connected. Final equilibrium pressure is:`,
      correct: `${Peff} atm`,
      distractors: [`${P1 + P2} atm`, `${fmtFrac(P1 + P2, 2)} atm`, `${fmtFrac(P1 * V2 + P2 * V1, V1 + V2)} atm`],
      explanation: `Total moles conserved at constant T: P_f(V_1 + V_2) = P_1 V_1 + P_2 V_2 ⇒ P_f = ${Peff} atm.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 300 + i * 20;
    b14.push({
      level: 'JEE Main / NDA',
      question: `By Equipartition of Energy, mean energy associated with EACH quadratic degree of freedom per molecule at ${T} K is:`,
      correct: `½ k_B T`,
      distractors: [`k_B T`, `(3/2) k_B T`, `½ R T`],
      explanation: `Each degree of freedom contributes ½ k_B T per molecule.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Real gases approach ideal gas behaviour most closely at:', correct: 'High temperature and Low pressure', distractors: ['Low temperature and High pressure', 'High temperature and High pressure', 'Low temperature and Low pressure'], explanation: 'At low P and high T, intermolecular volume & attraction become negligible.' },
    { level: 'JEE Main / NDA', question: 'Graham’s Law: Rate of diffusion of a gas at given T and P is proportional to:', correct: '1 / √M (or 1 / √ρ)', distractors: ['√M', '1 / M', 'M^2'], explanation: 'Rate r ∝ v_rms ∝ 1/√M.' },
    { level: 'JEE Advanced', question: 'Ratio of internal energy of 1 mole of He to 1 mole of O_2 at room temperature T is:', correct: '3 : 5', distractors: ['5 : 3', '1 : 1', '3 : 7'], explanation: 'He (f=3) has U = (3/2)RT; O_2 (f=5) has U = (5/2)RT ⇒ ratio 3 : 5.' },
    { level: 'JEE Main / NDA', question: 'What is the value of Boltzmann constant k_B = R / N_A?', correct: '1.38 × 10^(−23) J/K', distractors: ['8.314 J/K', '6.63 × 10^(−34) J/K', '1.6 × 10^(−19) J/K'], explanation: 'k_B = 8.314 / (6.022 × 10^23) ≈ 1.38 × 10^(−23) J/K.' },
    { level: 'Class 11 NCERT', question: 'At Absolute Zero (0 K), ideal gas molecular translational kinetic energy becomes:', correct: 'Zero (classical motion ceases)', distractors: ['Maximum', 'Equal to 273 J', 'Infinite'], explanation: 'KE_trans = (3/2)k_B T vanishes as T → 0 K.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 1 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `If ${r} mole(s) of O_2 and ${r} mole(s) of He are at the same temperature T, ratio of their average molecular kinetic energy per molecule is:`,
      correct: `3 : 5 (total KE), or 1 : 1 (translational KE)`,
      distractors: [`4 : 32`, `32 : 4`, `5 : 3`],
      explanation: `Translational KE depends only on T (1:1); total internal energy reflects degrees of freedom (3:5).`,
    });
  }

  return buildChapterBank('qb_ktg', 'physics', 'Kinetic Theory of Gases', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genOscillationsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const w = 2 + (i % 6);
    const A = 2 + (i % 5);
    b1.push({
      level: 'Class 11 NCERT',
      question: `A particle executes SHM with ω = ${w} rad/s and amplitude A = ${A} m. Maximum speed is:`,
      correct: `${w * A} m/s`,
      distractors: [`${w * w * A} m/s`, `${w} m/s`, `${fmtFrac(w * A, 2)} m/s`],
      explanation: `v_max = ω A = ${w} × ${A} = ${w * A} m/s (at mean position).`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const w = 2 + (i % 6);
    const A = 2 + (i % 4);
    b2.push({
      level: 'Class 11 NCERT',
      question: `In SHM with ω = ${w} rad/s and amplitude A = ${A} m, maximum magnitude of acceleration is:`,
      correct: `${w * w * A} m/s^2`,
      distractors: [`${w * A} m/s^2`, `${w * A * A} m/s^2`, `0 m/s^2`],
      explanation: `a_max = ω^2 A = ${w}^2 × ${A} = ${w * w * A} m/s^2 (at extreme positions).`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const m = 1 + (i % 5);
    const k = m * (4 + (i % 4)) * (4 + (i % 4)); // sqrt(k/m) = 4,5,6,7
    const w = Math.sqrt(k / m);
    b3.push({
      level: 'Class 11 NCERT',
      question: `A ${m} kg block on a spring of constant k = ${k} N/m oscillates horizontally. Time period T is:`,
      correct: `2π / ${w} s`,
      distractors: [`2π × ${w} s`, `π / ${w} s`, `1 / ${w} s`],
      explanation: `T = 2π √(m/k) = 2π / √(${k}/${m}) = 2π / ${w} s.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 2 + (i % 6);
    b4.push({
      level: 'JEE Main / NDA',
      question: `A simple pendulum of length L has period ${T} s. If its length is quadrupled to 4L, new period becomes:`,
      correct: `${2 * T} s`,
      distractors: [`${4 * T} s`, `${T / 2} s`, `${T} s`],
      explanation: `T = 2π √(L/g) ∝ √L ⇒ quadrupling L doubles T to ${2 * T} s.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const A = 4 + i;
    b5.push({
      level: 'JEE Main / NDA',
      question: `In SHM of amplitude ${A} m, at what displacement x from mean position are Kinetic Energy and Potential Energy EQUAL?`,
      correct: `±${A}/√2 m`,
      distractors: [`±${A}/2 m`, `±${A} m`, `0 m`],
      explanation: `K = U ⇒ ½ k(A^2 − x^2) = ½ k x^2 ⇒ 2x^2 = A^2 ⇒ x = ±A/√2.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const E = 20 + i * 10;
    // x = A/2 => U = E/4, K = 3E/4
    b6.push({
      level: 'JEE Main / NDA',
      question: `Total mechanical energy of an SHM oscillator is ${E} J. At displacement x = A/2, its Kinetic Energy is:`,
      correct: `${(3 * E) / 4} J`,
      distractors: [`${E / 4} J`, `${E / 2} J`, `${E} J`],
      explanation: `At x = A/2, U = (x/A)^2 E = E/4 ⇒ K = E − U = 3E/4 = ${(3 * E) / 4} J.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const A = 3 + (i % 5);
    const w = 2 + (i % 4);
    b7.push({
      level: 'Class 11 NCERT',
      question: `For SHM x = ${A} sin(${w}t + π/3) m, the angular frequency and amplitude are:`,
      correct: `ω = ${w} rad/s, A = ${A} m`,
      distractors: [`ω = ${A} rad/s, A = ${w} m`, `ω = π/3 rad/s, A = ${A} m`, `ω = ${w} Hz, A = ${2 * A} m`],
      explanation: `Compare with x = A sin(ωt + φ): A = ${A} m and ω = ${w} rad/s.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k1 = 100 + i * 20;
    const k2 = 100 + i * 20;
    b8.push({
      level: 'JEE Main / NDA',
      question: `Two springs of constants k_1 = ${k1} N/m and k_2 = ${k2} N/m are joined in SERIES supporting mass m. Effective spring constant k_eq is:`,
      correct: `${k1 / 2} N/m`,
      distractors: [`${k1 * 2} N/m`, `${k1} N/m`, `${k1 / 4} N/m`],
      explanation: `Series: 1/k_eq = 1/${k1} + 1/${k2} ⇒ k_eq = ${k1 / 2} N/m.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 6 + i * 2;
    b9.push({
      level: 'JEE Advanced',
      question: `A particle in SHM has period T = ${T} s. Minimum time taken to travel from mean position (x = 0) to x = A/2 is:`,
      correct: `T/12 = ${fmtFrac(T, 12)} s`,
      distractors: [`T/8 = ${fmtFrac(T, 8)} s`, `T/4 = ${fmtFrac(T, 4)} s`, `T/6 = ${fmtFrac(T, 6)} s`],
      explanation: `x = A sin(2πt/T) = A/2 ⇒ 2πt/T = π/6 ⇒ t = T/12 = ${fmtFrac(T, 12)} s.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 6 + i * 2;
    b10.push({
      level: 'JEE Advanced',
      question: `A particle in SHM has period T = ${T} s. Time taken to move from extreme (x = A) to x = A/2 is:`,
      correct: `T/6 = ${fmtFrac(T, 6)} s`,
      distractors: [`T/12 = ${fmtFrac(T, 12)} s`, `T/8 = ${fmtFrac(T, 8)} s`, `T/4 = ${fmtFrac(T, 4)} s`],
      explanation: `From x = A: x = A cos(2πt/T) = A/2 ⇒ 2πt/T = π/3 ⇒ t = T/6 = ${fmtFrac(T, 6)} s.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const freq = 5 + i * 3;
    b11.push({
      level: 'Class 11 NCERT',
      question: `If a simple harmonic oscillator executes oscillation at frequency ${freq} Hz, at what frequency does its Kinetic Energy oscillate?`,
      correct: `${2 * freq} Hz`,
      distractors: [`${freq} Hz`, `${freq / 2} Hz`, `0 Hz`],
      explanation: `KE = ½ m ω^2 A^2 cos^2(ωt) oscillates at frequency 2f = ${2 * freq} Hz.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 2 + (i % 5); // a_lift upward
    const g = 10;
    b12.push({
      level: 'JEE Main / NDA',
      question: `A simple pendulum is inside a lift accelerating UPWARD at ${a} m/s^2 (g = 10 m/s^2). Its time period T becomes:`,
      correct: `2π √(L / ${g + a}) (decreases)`,
      distractors: [`2π √(L / ${g - a}) (increases)`, `Unchanged`, `Infinite`],
      explanation: `g_eff = g + a = ${g + a} m/s^2 ⇒ T = 2π√(L/g_eff) decreases.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const A = 3 + (i % 5);
    const B = 4 + (i % 3);
    b13.push({
      level: 'JEE Main / NDA',
      question: `Superposition of x_1 = ${A} sin(ωt) and x_2 = ${B} cos(ωt) gives SHM of resultant amplitude:`,
      correct: `${Math.hypot(A, B).toFixed(2).replace(/\.00$/, '')}`,
      distractors: [`${A + B}`, `${Math.abs(B - A)}`, `${A * B}`],
      explanation: `Phase difference between sin and cos is π/2, so A_res = √(${A}^2 + ${B}^2).`,
    });
  }

  const b14: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Time period of a Seconds Pendulum is:', correct: '2 seconds', distractors: ['1 second', '0.5 seconds', '4 seconds'], explanation: 'A seconds pendulum takes 1 s for each half-swing, giving full period T = 2 s (L ≈ 1 m).' },
    { level: 'Class 11 NCERT', question: 'What is the phase difference between velocity and displacement in SHM?', correct: 'π/2 (velocity leads by 90°)', distractors: ['0', 'π', 'π/4'], explanation: 'x = A sin ωt ⇒ v = Aω cos ωt = Aω sin(ωt + π/2).' },
    { level: 'Class 11 NCERT', question: 'Phase difference between acceleration and displacement in SHM is:', correct: 'π rad (180°)', distractors: ['0', 'π/2', 'π/4'], explanation: 'a = −ω^2 x is always opposite to displacement (180° out of phase).' },
    { level: 'JEE Main / NDA', question: 'Period of a simple pendulum inside a freely falling satellite (orbiting Earth) is:', correct: 'Infinite (does not oscillate)', distractors: ['2 s', '0 s', 'Unchanged'], explanation: 'In free fall, g_eff = 0 ⇒ T = 2π√(L/0) → ∞.' },
    { level: 'JEE Advanced', question: 'Period of an infinitely long simple pendulum (L → ∞) near Earth’s surface (radius R) approaches:', correct: '2π √(R/g) ≈ 84.6 min', distractors: ['Infinite', '2 s', '24 hours'], explanation: 'T = 2π √(1 / (g(1/L + 1/R))). As L → ∞, T → 2π√(R/g) ≈ 84.6 min.' },
  ];
  for (let i = 0; i < 9; i++) {
    const m = 1 + i;
    b14.push({
      level: 'Class 11 NCERT',
      question: `If a bob of mass ${m} kg on a simple pendulum is replaced by a 2× heavier bob (same length), the time period:`,
      correct: `Remains unchanged`,
      distractors: [`Doubles`, `Halves`, `Increases by √2`],
      explanation: `T = 2π √(L/g) is completely independent of bob mass.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 2 + (i % 5);
    b15.push({
      level: 'JEE Main / NDA',
      question: `A spring-mass oscillator has period ${T} s on Earth. When taken to the Moon (g_moon = g/6), its period is:`,
      correct: `${T} s (unchanged)`,
      distractors: [`${T}√6 s`, `${T}/√6 s`, `6${T} s`],
      explanation: `Spring-mass period T = 2π √(m/k) does not depend on g.`,
    });
  }

  return buildChapterBank('qb_shm', 'physics', 'Oscillations (SHM)', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genWavesBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const f = 100 + i * 50;
    const lam = 2 + (i % 4);
    b1.push({
      level: 'Class 11 NCERT',
      question: `A wave has frequency ${f} Hz and wavelength ${lam} m. Wave speed is:`,
      correct: `${f * lam} m/s`,
      distractors: [`${fmtFrac(f, lam)} m/s`, `${f + lam} m/s`, `${f * lam / 2} m/s`],
      explanation: `v = f λ = ${f} × ${lam} = ${f * lam} m/s.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const w = 10 + i * 5;
    const k = 2 + (i % 4);
    const v = fmtFrac(w, k);
    b2.push({
      level: 'Class 11 NCERT',
      question: `For progressive wave y = 0.05 sin(${w}t − ${k}x) (SI units), wave speed is:`,
      correct: `${v} m/s along +x`,
      distractors: [`${v} m/s along −x`, `${w * k} m/s along +x`, `${w} m/s along +x`],
      explanation: `v = ω / k = ${w}/${k} = ${v} m/s; minus sign indicates +x direction.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const f1 = 250 + i * 10;
    const beats = 2 + (i % 6);
    b3.push({
      level: 'Class 11 NCERT',
      question: `Tuning fork A (${f1} Hz) produces ${beats} beats/s with fork B. Possible frequencies of B are:`,
      correct: `${f1 + beats} Hz or ${f1 - beats} Hz`,
      distractors: [`Only ${f1 + beats} Hz`, `${f1 * beats} Hz`, `${f1 + 2 * beats} Hz or ${f1 - 2 * beats} Hz`],
      explanation: `Beat frequency f_b = |f_A − f_B| = ${beats} ⇒ f_B = ${f1} ± ${beats} Hz.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const f = 150 + i * 25;
    b4.push({
      level: 'JEE Main / NDA',
      question: `An open organ pipe (both ends open) has fundamental frequency ${f} Hz. Its 2nd harmonic (1st overtone) and 3rd harmonic are:`,
      correct: `${2 * f} Hz and ${3 * f} Hz`,
      distractors: [`${3 * f} Hz and ${5 * f} Hz`, `${2 * f} Hz and ${4 * f} Hz`, `${f / 2} Hz and ${f} Hz`],
      explanation: `Open pipes support ALL harmonics: f, 2f, 3f, ...`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const f = 100 + i * 20;
    b5.push({
      level: 'JEE Main / NDA',
      question: `A closed organ pipe (one end closed) has fundamental frequency ${f} Hz. Its first overtone (next allowed frequency) is:`,
      correct: `${3 * f} Hz`,
      distractors: [`${2 * f} Hz`, `${4 * f} Hz`, `${5 * f} Hz`],
      explanation: `Closed pipes produce only ODD harmonics: f, 3f, 5f, ... so 1st overtone = 3f = ${3 * f} Hz.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const v = 40 + i * 5;
    b6.push({
      level: 'Class 11 NCERT',
      question: `Transverse wave speed on a stretched string is ${v} m/s. If tension T is quadrupled (4T), new wave speed becomes:`,
      correct: `${2 * v} m/s`,
      distractors: [`${4 * v} m/s`, `${v / 2} m/s`, `${v} m/s`],
      explanation: `v = √(T/μ) ∝ √T ⇒ quadrupling tension doubles wave speed to ${2 * v} m/s.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dxNum = 1 + (i % 3); // Δx = (dxNum/4) λ
    const dp = `${dxNum === 1 ? 'π/2' : dxNum === 2 ? 'π' : '3π/2'}`;
    b7.push({
      level: 'Class 11 NCERT',
      question: `What is the phase difference Δφ between two points separated by path difference Δx = ${dxNum}λ/4? (set ${Math.floor(i / 3) + 1})`,
      correct: `${dp} rad`,
      distractors: [`2π rad`, `π/4 rad`, `π/6 rad`].filter((x) => x !== `${dp} rad`).slice(0, 3),
      explanation: `Δφ = (2π/λ) · Δx = (2π/λ)(${dxNum}λ/4) = ${dp} rad.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const L = 50 + i * 10; // cm
    b8.push({
      level: 'JEE Main / NDA',
      question: `Ratio of fundamental frequency of an open pipe of length ${L} cm to a closed pipe of the SAME length ${L} cm is:`,
      correct: `2 : 1`,
      distractors: [`1 : 2`, `4 : 1`, `1 : 1`],
      explanation: `f_open = v/(2L) and f_closed = v/(4L), so f_open / f_closed = 2 : 1.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a1 = 2 + (i % 4);
    const a2 = 3 + (i % 3);
    const iMax = (a1 + a2) ** 2;
    const iMin = (a1 - a2) ** 2;
    b9.push({
      level: 'JEE Main / NDA',
      question: `Two coherent waves with amplitudes ${a1} and ${a2} interfere. Ratio of maximum to minimum intensity I_max : I_min is:`,
      correct: `${iMax} : ${iMin}`,
      distractors: [`${a1 + a2} : ${Math.abs(a1 - a2)}`, `${a1 * a1} : ${a2 * a2}`, `${iMax + iMin} : ${iMin}`],
      explanation: `I_max / I_min = (a_1 + a_2)^2 / (a_1 − a_2)^2 = ${iMax} : ${iMin}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const v = 330 + (i % 3) * 10;
    b10.push({
      level: 'JEE Main / NDA',
      question: `Sound travels at ${v} m/s in dry air. When pressure is doubled at CONSTANT temperature, speed of sound becomes:`,
      correct: `${v} m/s (unchanged)`,
      distractors: [`${2 * v} m/s`, `${v}√2 m/s`, `${v / 2} m/s`],
      explanation: `v = √(γRT/M): at constant temperature, speed of sound in an ideal gas is independent of pressure.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const v0 = 300;
    const k = 2 + (i % 3);
    b11.push({
      level: 'Class 11 NCERT',
      question: `If Kelvin temperature T of an ideal gas increases ${k * k} times (speed v_0 at T), speed of sound becomes:`,
      correct: `${k} v_0`,
      distractors: [`${k * k} v_0`, `v_0 / ${k}`, `v_0`],
      explanation: `v_sound = √(γRT/M) ∝ √T ⇒ ${k} v_0.`,
    });
    void v0;
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const f0 = 300 + i * 30;
    // Source approaches stationary observer at vs = v/11 -> f' = f0 * v / (v - v/11) = 11/10 * f0
    const fApp = (11 * f0) / 10;
    b12.push({
      level: 'JEE Main / NDA',
      question: `A whistle emitting ${f0} Hz approaches a stationary listener at speed v/11 (v = speed of sound). Apparent frequency heard is:`,
      correct: `${fApp} Hz`,
      distractors: [`${(9 * f0) / 10} Hz`, `${(10 * f0) / 11} Hz`, `${f0} Hz`],
      explanation: `Doppler effect: f' = f_0 [v / (v − v/11)] = (11/10) × ${f0} = ${fApp} Hz.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 6);
    b13.push({
      level: 'Class 11 NCERT',
      question: `A standing wave y = 2A sin(kx) cos(ωt) is formed on a string clamped at both ends with ${n} loops (antinodes). Distance between two adjacent nodes is:`,
      correct: `λ / 2`,
      distractors: [`λ / 4`, `λ`, `2λ`],
      explanation: `Distance between adjacent nodes = λ/2; between a node and adjacent antinode = λ/4.`,
    });
  }

  const b14: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Why did Laplace correct Newton’s formula for speed of sound in air?', correct: 'Sound propagation in air is adiabatic (v = √(γP/ρ)), not isothermal', distractors: ['Air is non-ideal', 'Temperature increases pressure inversely', 'Sound is transverse in air'], explanation: 'Compressions/rarefactions happen too fast for heat exchange, so adiabatic bulk modulus γP applies.' },
    { level: 'Class 11 NCERT', question: 'What is the distance between a node and its nearest antinode in a stationary wave?', correct: 'λ / 4', distractors: ['λ / 2', 'λ', '3λ / 4'], explanation: 'Node to adjacent antinode spacing is λ/4.' },
    { level: 'JEE Main / NDA', question: 'Transverse mechanical waves CANNOT propagate through:', correct: 'Gases and liquids (bulk)', distractors: ['Solids', 'Stretched strings', 'Steel rods'], explanation: 'Fluids lack shear rigidity needed to transmit bulk transverse mechanical waves.' },
    { level: 'JEE Main / NDA', question: 'When a transverse wave reflects from a RIGID (fixed) boundary, it suffers a phase change of:', correct: 'π radians (180°)', distractors: ['0 radians', 'π/2 radians', '2π radians'], explanation: 'Reflection from a denser/fixed end inverts the wave (phase shift π).' },
    { level: 'JEE Advanced', question: 'Two tuning forks A and B give 4 beats/s. Filing A slightly INCREASES beats to 6/s. If f_B = 256 Hz, what was initial f_A?', correct: '260 Hz', distractors: ['252 Hz', '262 Hz', '250 Hz'], explanation: 'Filing raises f_A; since beat count |f_A − 256| grew from 4 to 6, f_A > 256 ⇒ f_A = 256 + 4 = 260 Hz.' },
  ];
  for (let i = 0; i < 9; i++) {
    const f = 100 + i * 25;
    b14.push({
      level: 'JEE Main / NDA',
      question: `Tuning fork A (${f} Hz) and B give 5 beats/s. Waxing B slightly raises beats to 7/s. Original frequency of B was:`,
      correct: `${f - 5} Hz`,
      distractors: [`${f + 5} Hz`, `${f - 7} Hz`, `${f + 7} Hz`],
      explanation: `Waxing lowers f_B; since |${f} − f_B| increased from 5 to 7, f_B was already below f_A ⇒ ${f - 5} Hz.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const f1 = 200 + i * 10;
    b15.push({
      level: 'JEE Main / NDA',
      question: `Sound intensity level increases by ${10 * (1 + (i % 4))} dB. By what factor does sound intensity I increase?`,
      correct: `10^${1 + (i % 4)} times`,
      distractors: [`${1 + (i % 4)} times`, `10 times`, `2^${1 + (i % 4)} times`],
      explanation: `Δβ = 10 log_10(I_2/I_1) ⇒ ${10 * (1 + (i % 4))} dB corresponds to factor 10^${1 + (i % 4)}.`,
    });
  }

  return buildChapterBank('qb_wav', 'physics', 'Waves & Sound', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_PHYSICS_CH12TO14: QuestionBankItem[] = [
  ...genKtgBank(),
  ...genOscillationsBank(),
  ...genWavesBank(),
];
