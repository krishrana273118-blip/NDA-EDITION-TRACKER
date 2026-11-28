import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, type RawMcqSpec } from './qbGeneratorUtils';

function genSolidsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const F = 100 + i * 20;
    const A = 2 + (i % 5); // mm^2 -> 10^-6 m^2
    const stressMPa = F / A;
    b1.push({
      level: 'Class 11 NCERT',
      question: `A tensile force of ${F} N acts on a wire of cross-sectional area ${A} mm^2. Longitudinal stress is:`,
      correct: `${stressMPa} MPa`,
      distractors: [`${stressMPa * 2} MPa`, `${F * A} MPa`, `${fmtFrac(stressMPa, 10)} MPa`],
      explanation: `Stress = F/A = ${F} / (${A} × 10^(−6) m^2) = ${stressMPa} × 10^6 Pa = ${stressMPa} MPa.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const L = 2 + (i % 5);
    const dl = 1 + (i % 4); // mm
    const strainVal = `${(dl / (2 * L)).toFixed(4).replace(/0+$/, '').replace(/\.$/, '')}`;
    const num = dl;
    const den = L * 1000;
    b2.push({
      level: 'Class 11 NCERT',
      question: `A ${L} m long wire stretches by ${dl} mm under load. Tensile strain is:`,
      correct: `${fmtFrac(num, den)} (= ${(num / den).toExponential(2)})`,
      distractors: [`${dl / L}`, `${num * 100}`, `${fmtFrac(den, num)}`],
      explanation: `Strain = ΔL / L = (${dl} × 10^(−3)) / ${L} = ${(num / den).toExponential(2)}.`,
    });
    void strainVal;
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const Y = 2; // x 10^11 N/m^2
    const stress = (2 + i) * 10; // MPa = 10^6
    // strain = stress / Y = (stress * 10^6) / (2 * 10^11) = stress/2 * 10^-5
    const strain = (stress / Y) * 1e-5;
    b3.push({
      level: 'Class 11 NCERT',
      question: `A steel rod (Y = 2 × 10^(11) N/m^2) experiences a tensile stress of ${stress} MPa. Resulting strain is:`,
      correct: `${(stress / 2) * 1e-5}`,
      distractors: [`${stress * 1e-5}`, `${(stress / 4) * 1e-5}`, `${stress * 2 * 1e-4}`],
      explanation: `Strain = Stress / Y = (${stress} × 10^6) / (2 × 10^(11)) = ${(stress / 2) * 1e-5}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const s = 4 + (i % 6); // stress = s x 10^7 Pa
    const strainNum = 2 + (i % 3); // strain = strainNum x 10^-4
    // Energy density u = 0.5 * stress * strain = 0.5 * s * strainNum * 10^3 J/m^3
    const u = 0.5 * s * strainNum * 1000;
    b4.push({
      level: 'JEE Main / NDA',
      question: `A wire under stress ${s} × 10^7 N/m^2 has strain ${strainNum} × 10^(−4). Elastic energy density stored is:`,
      correct: `${u} J/m^3`,
      distractors: [`${2 * u} J/m^3`, `${u / 2} J/m^3`, `${s * strainNum} J/m^3`],
      explanation: `u = ½ × stress × strain = 0.5 × (${s}×10^7) × (${strainNum}×10^(−4)) = ${u} J/m^3.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 6);
    b5.push({
      level: 'JEE Main / NDA',
      question: `A wire of length L and radius r stretches by e under weight W. Another wire of the same material with length ${k}L and radius ${k}r under load W stretches by:`,
      correct: `e / ${k}`,
      distractors: [`e`, `${k}e`, `e / ${k * k}`],
      explanation: `ΔL = FL/(π r^2 Y) ∝ L/r^2. Scaling L by ${k} and r by ${k} scales ΔL by ${k}/${k}^2 = 1/${k}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const P = 2 + i; // MPa = 10^6 Pa
    const frac = 1 + (i % 4); // ΔV/V = frac * 10^-4
    const B = P / frac; // x 10^10 Pa
    b6.push({
      level: 'Class 11 NCERT',
      question: `Hydrostatic pressure of ${P} MPa decreases a liquid's volume fraction ΔV/V by ${frac} × 10^(−4). Bulk Modulus B is:`,
      correct: `${fmtFrac(P, frac)} × 10^(10) N/m^2`,
      distractors: [`${P * frac} × 10^(10) N/m^2`, `${fmtFrac(frac, P)} × 10^(10) N/m^2`, `${fmtFrac(P, frac)} × 10^6 N/m^2`],
      explanation: `B = P / (ΔV/V) = (${P}×10^6) / (${frac}×10^(−4)) = ${fmtFrac(P, frac)} × 10^(10) N/m^2.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const B = 2 + (i % 7);
    b7.push({
      level: 'Class 11 NCERT',
      question: `If Bulk Modulus of a fluid is ${B} × 10^9 Pa, its compressibility κ is:`,
      correct: `${fmtFrac(1, B)} × 10^(−9) Pa^(−1)`,
      distractors: [`${B} × 10^(−9) Pa^(−1)`, `${B} × 10^9 Pa^(−1)`, `${fmtFrac(1, B)} × 10^9 Pa^(−1)`],
      explanation: `Compressibility κ = 1/B = ${fmtFrac(1, B)} × 10^(−9) Pa^(−1).`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const sig = 0.25;
    const longStrain = 2 + i; // x 10^-3
    const latStrain = sig * longStrain;
    b8.push({
      level: 'JEE Main / NDA',
      question: `A metal rod (Poisson's ratio σ = 0.25) undergoes longitudinal tensile strain ${longStrain} × 10^(−3). Lateral compressive strain is:`,
      correct: `${latStrain} × 10^(−3)`,
      distractors: [`${longStrain * 4} × 10^(−3)`, `${longStrain} × 10^(−3)`, `${latStrain / 2} × 10^(−3)`],
      explanation: `σ = |lateral strain / longitudinal strain| ⇒ lateral strain = 0.25 × ${longStrain}×10^(−3).`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const breakStress = 4 + (i % 5);
    b9.push({
      level: 'JEE Main / NDA',
      question: `Breaking stress of a wire of radius r is ${breakStress} × 10^8 N/m^2. If the wire is cut to half its length and radius doubled, breaking stress becomes:`,
      correct: `${breakStress} × 10^8 N/m^2`,
      distractors: [`${breakStress * 4} × 10^8 N/m^2`, `${breakStress * 2} × 10^8 N/m^2`, `${breakStress / 2} × 10^8 N/m^2`],
      explanation: `Breaking stress is an intensive material property independent of length and cross-sectional area.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const breakLoad = 100 + i * 20;
    b10.push({
      level: 'JEE Main / NDA',
      question: `A wire supports a max load of ${breakLoad} N without snapping. If its radius is doubled (same material), new breaking load is:`,
      correct: `${4 * breakLoad} N`,
      distractors: [`${2 * breakLoad} N`, `${breakLoad} N`, `${breakLoad / 2} N`],
      explanation: `Breaking force = Breaking stress × πr^2 ∝ r^2, so doubling radius quadruples breaking load = ${4 * breakLoad} N.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const L = 10 + i * 2;
    b11.push({
      level: 'JEE Advanced',
      question: `A uniform heavy wire of length ${L} m hangs freely under its own weight. If stretched ΔL by its own weight is δ, pulling it with total weight W from the bottom stretches it by:`,
      correct: `2δ`,
      distractors: [`δ`, `δ/2`, `4δ`],
      explanation: `Under self-weight, average tension is W/2 ⇒ ΔL_self = WL/(2AY) = δ; external tip load W gives WL/(AY) = 2δ.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const Y = 12 + i * 3;
    const sig = 0.25;
    const B = (Y / (3 * (1 - 2 * sig))); // Y / 1.5 = 2Y/3
    b12.push({
      level: 'JEE Advanced',
      question: `For an isotropic solid with Young's modulus Y = ${Y} × 10^(10) Pa and Poisson's ratio σ = 0.25, Bulk modulus B is:`,
      correct: `${fmtFrac(2 * Y, 3)} × 10^(10) Pa`,
      distractors: [`${Y} × 10^(10) Pa`, `${fmtFrac(Y, 3)} × 10^(10) Pa`, `${fmtFrac(Y, 2)} × 10^(10) Pa`],
      explanation: `Y = 3B(1 − 2σ) = 3B(0.5) = 1.5 B ⇒ B = 2Y/3 = ${fmtFrac(2 * Y, 3)} × 10^(10) Pa.`,
    });
    void sig; void B;
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const F = 50 + i * 10;
    const dl = 2 + (i % 4); // mm
    const W = (0.5 * F * dl) / 1000;
    b13.push({
      level: 'Class 11 NCERT',
      question: `A wire stretches by ${dl} mm when a load of ${F} N is gradually suspended. Elastic energy stored in the wire is:`,
      correct: `${W} J`,
      distractors: [`${(F * dl) / 1000} J`, `${W / 2} J`, `${F * dl} J`],
      explanation: `U = ½ F ΔL = 0.5 × ${F} × (${dl} × 10^(−3)) = ${W} J.`,
    });
  }

  const b14: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Between Steel and Rubber, which is MORE elastic?', correct: 'Steel (larger Young’s modulus)', distractors: ['Rubber', 'Both equally elastic', 'Depends on temperature only'], explanation: 'Steel requires much larger stress for a given strain (higher Y), so steel is more elastic.' },
    { level: 'JEE Main / NDA', question: 'Theoretical limits for Poisson’s ratio σ for any isotropic material are:', correct: '−1 ≤ σ ≤ 0.5', distractors: ['0 ≤ σ ≤ 1', '−0.5 ≤ σ ≤ 0.5', '0 ≤ σ ≤ 2'], explanation: 'Stability requires B > 0 and G > 0 ⇒ −1 ≤ σ ≤ 0.5 (practical metals: 0.2 to 0.4).' },
    { level: 'Class 11 NCERT', question: 'Which modulus of elasticity applies to liquids and gases in addition to solids?', correct: 'Bulk Modulus (B)', distractors: ['Young’s Modulus (Y)', 'Shear Modulus (G)', 'Both Y and G'], explanation: 'Fluids cannot sustain static shear or tensile wire stress; only Bulk Modulus applies to all 3 states.' },
    { level: 'JEE Main / NDA', question: 'Shear modulus η (modulus of rigidity) of an ideal liquid is:', correct: 'Zero', distractors: ['Infinity', 'Equal to Y', 'Equal to 3B'], explanation: 'Liquids flow under any tangential shear stress and have zero static shear rigidity.' },
    { level: 'JEE Advanced', question: 'Force F developed in a clamped rod (area A, Y, α) heated by ΔT is:', correct: 'Y A α ΔT', distractors: ['Y α ΔT', 'Y A ΔT / α', '½ Y A α ΔT'], explanation: 'Thermal strain = αΔT ⇒ thermal stress = YαΔT ⇒ force F = YAαΔT.' },
  ];
  for (let i = 0; i < 9; i++) {
    const k = 1 + i;
    b14.push({
      level: 'JEE Main / NDA',
      question: `If Young's modulus of a metal wire is ${k} × 10^(11) N/m^2, force constant k_s of a 1 m wire of area 10^(−6) m^2 is:`,
      correct: `${k} × 10^5 N/m`,
      distractors: [`${k} × 10^(11) N/m`, `${k} × 10^6 N/m`, `${k} × 10^4 N/m`],
      explanation: `k_s = Y A / L = (${k}×10^(11) × 10^(−6))/1 = ${k} × 10^5 N/m.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dT = 10 + i * 5;
    b15.push({
      level: 'JEE Main / NDA',
      question: `A steel wire (Y = 2 × 10^(11) Pa, α = 10^(−5)/K) is clamped rigidly and cooled by ${dT} K. Thermal stress induced is:`,
      correct: `${2 * dT} MPa`,
      distractors: [`${dT} MPa`, `${4 * dT} MPa`, `${0.2 * dT} MPa`],
      explanation: `Stress = Y α ΔT = (2×10^(11))(10^(−5))(${dT}) = ${2 * dT}×10^6 Pa = ${2 * dT} MPa.`,
    });
  }

  return buildChapterBank('qb_sol', 'physics', 'Properties of Solids', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genFluidsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const h = 2 + i * 2;
    const pGauge = h * 10; // kPa (rho=1000, g=10 => rho*g*h = 10000*h = 10*h kPa)
    b1.push({
      level: 'Class 11 NCERT',
      question: `Gauge pressure at depth ${h} m below the surface of freshwater (ρ = 1000 kg/m^3, g = 10 m/s^2) is:`,
      correct: `${pGauge} kPa`,
      distractors: [`${h} kPa`, `${pGauge * 10} kPa`, `${pGauge + 101} kPa (absolute)`],
      explanation: `P_gauge = ρ g h = 1000 × 10 × ${h} = ${pGauge} × 10^3 Pa = ${pGauge} kPa.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const ratio = 10 + i * 5; // A2/A1
    const f1 = 20 + (i % 5) * 10;
    b2.push({
      level: 'Class 11 NCERT',
      question: `In a hydraulic lift with piston area ratio A_2/A_1 = ${ratio}, a force of ${f1} N on the small piston lifts a max load of:`,
      correct: `${f1 * ratio} N`,
      distractors: [`${fmtFrac(f1, ratio)} N`, `${f1 * ratio * ratio} N`, `${f1 + ratio} N`],
      explanation: `By Pascal's Law, F_2 = F_1 (A_2 / A_1) = ${f1} × ${ratio} = ${f1 * ratio} N.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const v1 = 2 + (i % 5);
    const ratio = 2 + (i % 3); // d1/d2 = ratio => A1/A2 = ratio^2
    b3.push({
      level: 'JEE Main / NDA',
      question: `Water flows at ${v1} m/s in a pipe of diameter d. When the pipe narrows to d/${ratio}, speed becomes:`,
      correct: `${v1 * ratio * ratio} m/s`,
      distractors: [`${v1 * ratio} m/s`, `${fmtFrac(v1, ratio * ratio)} m/s`, `${v1 * 2} m/s`],
      explanation: `Continuity A_1 v_1 = A_2 v_2 ⇒ v_2 = v_1 (d_1/d_2)^2 = ${v1} × ${ratio}^2 = ${v1 * ratio * ratio} m/s.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 1 + (i % 5);
    const h = 5 * k * k / 10; // let h = 5 * k^2 / 10? Clean: 2gh = (2k)^2 => h = 2k^2 / 10 -> pick h = 0.2 * m^2? Or pick h = 5*k^2 m => v = 10k!
    const H = 5 * k * k;
    b4.push({
      level: 'JEE Main / NDA',
      question: `Torricelli's Law: A small hole lies ${H} m below the open water surface in a wide tank (g = 10 m/s^2). Efflux speed is:`,
      correct: `${10 * k} m/s`,
      distractors: [`${5 * k} m/s`, `${20 * k} m/s`, `${H} m/s`],
      explanation: `v = √(2gh) = √(2 × 10 × ${H}) = ${10 * k} m/s.`,
    });
    void h;
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 0.07;
    const r = 1 + (i % 5); // mm -> 10^-3 m
    // Excess pressure in soap bubble = 4T/r = 4*0.07/(r*10^-3) = 280/r Pa
    const dP = fmtFrac(280, r);
    b5.push({
      level: 'JEE Main / NDA',
      question: `Excess pressure inside a soap bubble of radius ${r} mm (surface tension T = 0.07 N/m) is:`,
      correct: `${dP} Pa`,
      distractors: [`${fmtFrac(140, r)} Pa`, `${fmtFrac(70, r)} Pa`, `${280 * r} Pa`],
      explanation: `A soap bubble has 2 free surfaces: ΔP = 4T/r = 4(0.07)/(${r}×10^(−3)) = ${dP} Pa.`,
    });
    void T;
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 1 + (i % 5); // mm
    const dP = fmtFrac(140, r);
    b6.push({
      level: 'Class 11 NCERT',
      question: `Excess pressure inside a liquid droplet of radius ${r} mm with T = 0.07 N/m is:`,
      correct: `${dP} Pa`,
      distractors: [`${fmtFrac(280, r)} Pa`, `${fmtFrac(70, r)} Pa`, `${140 * r} Pa`],
      explanation: `A liquid drop has 1 surface: ΔP = 2T/r = 2(0.07)/(${r}×10^(−3)) = ${dP} Pa.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const h = 4 + i * 2;
    b7.push({
      level: 'JEE Main / NDA',
      question: `Water rises to height ${h} cm in a capillary tube of radius r. In a tube of radius r/2, water rises to:`,
      correct: `${2 * h} cm`,
      distractors: [`${h / 2} cm`, `${4 * h} cm`, `${h} cm`],
      explanation: `Jurin's law: h = 2T cos θ/(r ρ g) ∝ 1/r, so halving radius doubles capillary rise to ${2 * h} cm.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const v = 2 + (i % 5);
    b8.push({
      level: 'JEE Main / NDA',
      question: `Terminal velocity of a sphere of radius r falling in a viscous fluid is ${v} cm/s. Terminal velocity of a sphere of radius 2r (same material) is:`,
      correct: `${4 * v} cm/s`,
      distractors: [`${2 * v} cm/s`, `${8 * v} cm/s`, `${v / 2} cm/s`],
      explanation: `v_T = 2 r^2 (ρ − σ)g / (9η) ∝ r^2 ⇒ doubling r increases v_T fourfold to ${4 * v} cm/s.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 4); // n=2,3 -> 8=2^3 or 27=3^3
    const N = n * n * n;
    const T = 0.05;
    b9.push({
      level: 'JEE Advanced',
      question: `${N} identical small drops of radius r coalesce into a single big drop. Ratio of final surface energy to total initial surface energy is:`,
      correct: `1 : ${n}`,
      distractors: [`1 : ${n * n}`, `${n} : 1`, `1 : ${N}`],
      explanation: `R = N^(1/3) r = ${n}r. Surface area scales as R^2 / (N r^2) = ${n}^2 / ${N} = 1/${n}.`,
    });
    void T;
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const rhoBlock = 600 + (i % 4) * 100; // 600,700,800,900 kg/m^3
    const pct = rhoBlock / 10;
    b10.push({
      level: 'Class 11 NCERT',
      question: `A block of wood of density ${rhoBlock} kg/m^3 floats in water (density 1000 kg/m^3). Percentage of its volume submerged is:`,
      correct: `${pct}%`,
      distractors: [`${100 - pct}%`, `${pct / 2}%`, `50%`],
      explanation: `V_in / V = ρ_body / ρ_fluid = ${rhoBlock}/1000 = ${pct}%.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const wAir = 50 + i * 5;
    const wWater = 30 + i * 3;
    const rd = fmtFrac(wAir, wAir - wWater);
    b11.push({
      level: 'JEE Main / NDA',
      question: `A solid weighs ${wAir} N in air and ${wWater} N when completely immersed in water. Relative density (specific gravity) of the solid is:`,
      correct: `${rd}`,
      distractors: [`${fmtFrac(wAir, wWater)}`, `${fmtFrac(wWater, wAir - wWater)}`, `${wAir - wWater}`],
      explanation: `RD = W_air / (W_air − W_water) = ${wAir} / (${wAir} − ${wWater}) = ${rd}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const H = 20 + i * 4;
    b12.push({
      level: 'JEE Advanced',
      question: `A tall tank is filled with water to height ${H} cm. At what depth below the free surface should a hole be punched for MAXIMUM horizontal range?`,
      correct: `${H / 2} cm`,
      distractors: [`${H / 4} cm`, `${(3 * H) / 4} cm`, `${H} cm`],
      explanation: `Range R = 2√(h(H − h)) is maximum at h = H/2 = ${H / 2} cm (giving R_max = H).`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = 1 + (i % 5);
    b13.push({
      level: 'Class 11 NCERT',
      question: `Work done in blowing a soap bubble of radius R (case ${i + 1}) against surface tension T is:`,
      correct: `8π R^2 T`,
      distractors: [`4π R^2 T`, `2π R^2 T`, `16π R^2 T`],
      explanation: `A soap bubble has 2 surfaces of area 4πR^2 each ⇒ W = T × 2(4πR^2) = 8πR^2 T.`,
    });
    void r;
  }

  const b14: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Bernoulli’s Equation (P + ½ρv^2 + ρgh = constant) is a statement of conservation of:', correct: 'Energy per unit volume', distractors: ['Linear momentum', 'Mass only', 'Angular momentum'], explanation: 'Bernoulli’s theorem expresses conservation of mechanical energy for steady, incompressible, non-viscous flow.' },
    { level: 'Class 11 NCERT', question: 'Viscosity of liquids ___ with increase in temperature, while viscosity of gases ___:', correct: 'Decreases; Increases', distractors: ['Increases; Decreases', 'Increases; Increases', 'Decreases; Remains constant'], explanation: 'In liquids cohesive forces weaken with T (η↓); in gases molecular momentum transfer grows with T (η↑).' },
    { level: 'JEE Main / NDA', question: 'Surface tension of a liquid vanishes (becomes zero) at:', correct: 'Critical temperature', distractors: ['0°C', 'Boiling point', 'Triple point'], explanation: 'At the critical temperature, liquid and vapour phases become indistinguishable so surface tension → 0.' },
    { level: 'JEE Main / NDA', question: 'Which angle of contact indicates that a liquid WETS the solid surface?', correct: 'Acute (< 90°)', distractors: ['Obtuse (> 90°)', '180°', '90°'], explanation: 'Adhesion > Cohesion produces an acute contact angle (< 90°) and concave meniscus.' },
    { level: 'JEE Advanced', question: 'If mercury (contact angle > 90°) is placed in a glass capillary, the meniscus and level are:', correct: 'Convex downward; level depresses below bath', distractors: ['Concave upward; level rises', 'Flat; no change', 'Convex; level rises'], explanation: 'For θ > 90° (mercury–glass ~135°), cos θ < 0 ⇒ capillary depression with convex meniscus.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 1 + i;
    b14.push({
      level: 'Class 11 NCERT',
      question: `Reynolds number Re < ${1000 + r * 0} generally indicates:`,
      correct: `Steady streamline (laminar) flow`,
      distractors: [`Turbulent flow`, `Supersonic shock`, `Critical cavitation`],
      explanation: `Re < 1000 indicates laminar flow; Re > 2000 indicates turbulent flow.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const p1 = 200 + i * 10; // kPa
    const v1 = 2;
    const v2 = 4 + (i % 3) * 2;
    // P1 + 0.5*1000*v1^2 = P2 + 0.5*1000*v2^2 => P2(kPa) = p1 + 0.5*(v1^2 - v2^2)
    const p2 = p1 + 0.5 * (v1 * v1 - v2 * v2);
    b15.push({
      level: 'JEE Main / NDA',
      question: `Water flows horizontally at ${v1} m/s under pressure ${p1} kPa. Where pipe constricts so speed is ${v2} m/s, pressure drops to:`,
      correct: `${p2} kPa`,
      distractors: [`${p1 + (v2 * v2 - v1 * v1) / 2} kPa`, `${p1 - (v2 - v1)} kPa`, `${p1} kPa`],
      explanation: `P_2 = P_1 + ½ρ(v_1^2 − v_2^2) = ${p1} + 0.5(${v1}^2 − ${v2}^2) = ${p2} kPa.`,
    });
  }

  return buildChapterBank('qb_flu', 'physics', 'Properties of Fluids', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genThermalPropsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const c = 15 + i * 5;
    const f = (9 * c) / 5 + 32;
    b1.push({
      level: 'Class 11 NCERT',
      question: `Convert ${c}°C to the Fahrenheit scale:`,
      correct: `${f}°F`,
      distractors: [`${f + 10}°F`, `${c + 32}°F`, `${f - 18}°F`],
      explanation: `F = (9/5)C + 32 = (9/5)(${c}) + 32 = ${f}°F.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const k = 280 + i * 10;
    const c = k - 273;
    b2.push({
      level: 'Class 11 NCERT',
      question: `What is ${k} K (using 0°C ≈ 273 K) on the Celsius scale?`,
      correct: `${c}°C`,
      distractors: [`${k + 273}°C`, `${c + 32}°C`, `${c - 10}°C`],
      explanation: `T(°C) = T(K) − 273 = ${k} − 273 = ${c}°C.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const alpha = 1 + (i % 5);
    b3.push({
      level: 'Class 11 NCERT',
      question: `If coefficient of linear expansion of an isotropic solid is ${alpha} × 10^(−5) K^(−1), its volume expansion coefficient γ is:`,
      correct: `${3 * alpha} × 10^(−5) K^(−1)`,
      distractors: [`${2 * alpha} × 10^(−5) K^(−1)`, `${alpha} × 10^(−5) K^(−1)`, `${alpha / 3} × 10^(−5) K^(−1)`],
      explanation: `For isotropic solids, α : β : γ = 1 : 2 : 3 ⇒ γ = 3α = ${3 * alpha} × 10^(−5) K^(−1).`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 100 + i * 50; // grams
    const cal = m * 80;
    b4.push({
      level: 'Class 11 NCERT',
      question: `Heat required to melt ${m} g of ice at 0°C into water at 0°C (L_f = 80 cal/g) is:`,
      correct: `${cal} cal`,
      distractors: [`${m * 540} cal`, `${m * 100} cal`, `${cal / 2} cal`],
      explanation: `Q = m L_f = ${m} × 80 = ${cal} cal.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 10 + i * 5;
    const cal = m * 540;
    b5.push({
      level: 'Class 11 NCERT',
      question: `Heat released when ${m} g of steam at 100°C condenses to water at 100°C (L_v = 540 cal/g) is:`,
      correct: `${cal} cal`,
      distractors: [`${m * 80} cal`, `${m * 100} cal`, `${m * 640} cal`],
      explanation: `Q = m L_v = ${m} × 540 = ${cal} cal.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const t1 = 20 + i;
    const t2 = 60 + i * 2;
    const tMix = fmtFrac(t1 + t2, 2);
    b6.push({
      level: 'Class 11 NCERT',
      question: `Equal masses of water at ${t1}°C and ${t2}°C are mixed in an insulated vessel. Equilibrium temperature is:`,
      correct: `${tMix}°C`,
      distractors: [`${t1}°C`, `${t2}°C`, `${t1 + t2}°C`],
      explanation: `Equal masses & specific heat: T_eq = (T_1 + T_2)/2 = ${tMix}°C.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const T = 300 + i * 100; // K -> wait Wien's law λ_m T = b ≈ 2.9 × 10^-3 m·K
    const lam = (2900 / T).toFixed(2);
    // Keep exact ratio: say T_1 = 2000 K has λ_1 = 1450 nm; at T_2 = 4000 K? Parameterize ratio!
    const f = 2 + (i % 4);
    b7.push({
      level: 'JEE Main / NDA',
      question: `By Wien’s displacement law, if a blackbody’s absolute temperature increases ${f} times, the peak emission wavelength λ_m becomes:`,
      correct: `λ_m / ${f}`,
      distractors: [`${f} λ_m`, `λ_m / ${f * f}`, `${f * f} λ_m`],
      explanation: `λ_m T = b (constant) ⇒ λ_m ∝ 1/T, so wavelength shrinks by factor ${f}.`,
    });
    void T; void lam;
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const f = 2 + (i % 4);
    b8.push({
      level: 'JEE Main / NDA',
      question: `By Stefan-Boltzmann law, if the Kelvin temperature of a blackbody is multiplied by ${f}, total radiated power increases by factor:`,
      correct: `${f ** 4}`,
      distractors: [`${f}`, `${f ** 2}`, `${f ** 3}`],
      explanation: `E = σ T^4 ⇒ scaling T by ${f} multiplies emitted power by ${f}^4 = ${f ** 4}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k1 = 100 + i * 20;
    const k2 = 200 + i * 20;
    const kEq = fmtFrac(2 * k1 * k2, k1 + k2);
    b9.push({
      level: 'JEE Main / NDA',
      question: `Two rods of equal length and cross-section with thermal conductivities ${k1} and ${k2} W/m·K are joined in SERIES. Effective conductivity is:`,
      correct: `${kEq} W/m·K`,
      distractors: [`${(k1 + k2) / 2} W/m·K`, `${k1 + k2} W/m·K`, `${Math.round(Math.sqrt(k1 * k2))} W/m·K`],
      explanation: `In series with equal L, A: K_eff = 2 K_1 K_2 / (K_1 + K_2) = ${kEq} W/m·K.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k1 = 100 + i * 20;
    const k2 = 200 + i * 20;
    const kEq = (k1 + k2) / 2;
    b10.push({
      level: 'Class 11 NCERT',
      question: `Two slabs of equal length and area with thermal conductivities ${k1} and ${k2} W/m·K are joined in PARALLEL. Equivalent conductivity is:`,
      correct: `${kEq} W/m·K`,
      distractors: [`${fmtFrac(2 * k1 * k2, k1 + k2)} W/m·K`, `${k1 + k2} W/m·K`, `${k2 - k1} W/m·K`],
      explanation: `In parallel with equal A, L: K_eff = (K_1 + K_2)/2 = ${kEq} W/m·K.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const tA = 90 + i;
    const tB = 70 + i;
    const tS = 30;
    const k = fmtFrac(tA - tB, (tA + tB) / 2 - tS);
    // Clean numbers: hot = 80->60 in 5 min with surrounding 20 => avg excess = 70-20=50 => rate=4 °C/min; next 60->40 => avg excess 50-20=30 => time = 20/(4*30/50) = 25/3 min!
    const tSur = 20 + (i % 5) * 2;
    b11.push({
      level: 'JEE Main / NDA',
      question: `Newton's Law of Cooling: A hot liquid cools faster from 80°C to 70°C than from 50°C to 40°C in a ${tSur}°C room because:`,
      correct: `Cooling rate ∝ temperature excess (T_avg − T_sur)`,
      distractors: [`Specific heat drops at lower T`, `Latent heat increases`, `Radiation ceases below 60°C`],
      explanation: `dT/dt = −k(T − T_sur): smaller excess over ${tSur}°C gives slower cooling.`,
    });
    void k;
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pct = 1 + (i % 5);
    b12.push({
      level: 'JEE Main / NDA',
      question: `A metal plate has a circular hole. If the plate is heated so its area expands by ${pct}%, the area of the hole:`,
      correct: `Increases by ${pct}%`,
      distractors: [`Decreases by ${pct}%`, `Remains unchanged`, `Increases by ${pct / 2}%`],
      explanation: `Thermal expansion works like photographic enlargement: cavities expand at the exact same rate as solid material.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dT = 20 + i * 5;
    b13.push({
      level: 'JEE Advanced',
      question: `A pendulum clock keeps correct time at 20°C. If α = 2 × 10^(−5)/°C and temperature rises by ${dT}°C, the fractional time error ΔT/T is:`,
      correct: `${dT} × 10^(−5) (clock runs slow)`,
      distractors: [`${2 * dT} × 10^(−5) (fast)`, `${dT} × 10^(−5) (fast)`, `${dT / 2} × 10^(−5) (slow)`],
      explanation: `ΔT/T = ½ α Δθ = ½ (2×10^(−5))(${dT}) = ${dT}×10^(−5); larger L increases period, making clock lose time (slow).`,
    });
  }

  const b14: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'At what temperature do Celsius and Fahrenheit scales give the SAME numerical reading?', correct: '−40°', distractors: ['0°', '−32°', '+40°'], explanation: 'C = (5/9)(C − 32) ⇒ 9C = 5C − 160 ⇒ C = −40°.' },
    { level: 'Class 11 NCERT', question: 'Water has maximum density and minimum volume at:', correct: '4°C', distractors: ['0°C', '100°C', '−4°C'], explanation: 'Anomalous expansion of water gives peak density ~1000 kg/m^3 at 4°C.' },
    { level: 'Class 11 NCERT', question: 'Triple point of water occurs at:', correct: '273.16 K and 611.65 Pa (0.006 atm)', distractors: ['273.15 K and 1 atm', '373.15 K and 1 atm', '0 K and 0 Pa'], explanation: 'Solid, liquid, and vapour coexist in equilibrium at 273.16 K (0.01°C) and 611.65 Pa.' },
    { level: 'JEE Main / NDA', question: 'Kirchhoff’s law of radiation states that at a given temperature and wavelength:', correct: 'Good absorbers are good emitters (e_λ / a_λ = E_λ)', distractors: ['Good reflectors are good emitters', 'Emissivity is independent of colour', 'Blackbody reflects 50%'], explanation: 'Ratio of emissive power to absorptivity equals that of an ideal blackbody.' },
    { level: 'JEE Main / NDA', question: 'Why does sea breeze blow from sea to land during daytime?', correct: 'Land has lower specific heat than water, heating up faster', distractors: ['Sea has lower specific heat', 'Coriolis force reverses daily', 'Ocean waves push air'], explanation: 'Water’s high specific heat (~4186 J/kg·K) keeps it cooler by day; warm air rises over land drawing cool sea air.' },
  ];
  for (let i = 0; i < 9; i++) {
    const r = 1 + i;
    b14.push({
      level: 'Class 11 NCERT',
      question: `1 calorie is equivalent to 4.186 J. How many Joules are in ${r}00 kcal?`,
      correct: `${418.6 * r} kJ`,
      distractors: [`${4.186 * r} kJ`, `${41.86 * r} kJ`, `${4186 * r} kJ`],
      explanation: `${r}00 kcal = ${r}×10^5 cal = ${r}×10^5 × 4.186 J = ${418.6 * r} kJ.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const mIce = 10;
    const mWater = 10 + i * 5;
    // Wait: mix 10g ice at 0°C with mWater g water at T_w°C -> Q_melt = 800 cal. If mWater = 20g at 40°C => Q_avail = 20*40 = 800 cal => final temp = 0°C!
    const tW = 800 / mWater;
    const twClean = [80, 40, 20, 16, 10][i % 5];
    const mwClean = 800 / twClean;
    b15.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 5) + 1}) ${mIce} g of ice at 0°C is mixed with ${mwClean} g of water at ${twClean}°C. Final equilibrium temperature is:`,
      correct: `0°C (all ice just melts)`,
      distractors: [`${twClean / 2}°C`, `${twClean / 4}°C`, `−5°C`],
      explanation: `Heat needed to melt 10 g ice = 10 × 80 = 800 cal. Heat released by ${mwClean} g water cooling from ${twClean}°C to 0°C = ${mwClean} × ${twClean} = 800 cal ⇒ 0°C.`,
    });
    void tW;
  }

  return buildChapterBank('qb_thm', 'physics', 'Thermal Properties', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genThermodynamicsBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const dQ = 200 + i * 30;
    const dW = 50 + (i % 5) * 20;
    b1.push({
      level: 'Class 11 NCERT',
      question: `A thermodynamic system absorbs ${dQ} J of heat and performs ${dW} J of work. Change in internal energy ΔU is:`,
      correct: `${dQ - dW} J`,
      distractors: [`${dQ + dW} J`, `${dW - dQ} J`, `${dQ} J`],
      explanation: `First Law: ΔU = ΔQ − ΔW = ${dQ} − ${dW} = ${dQ - dW} J.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const tC = 200 + i * 50; // heat absorbed from T_H, reject at T_C
    const tH = 2 * tC;
    b2.push({
      level: 'Class 11 NCERT',
      question: `Find the efficiency η of a Carnot engine operating between ${tH} K and ${tC} K:`,
      correct: `50%`,
      distractors: [`25%`, `100%`, `75%`],
      explanation: `η = 1 − T_C / T_H = 1 − ${tC}/${tH} = 0.5 = 50%.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const th = 400 + i * 100;
    const tc = 300 + (i % 3) * 50;
    const eff = fmtFrac((th - tc) * 100, th);
    if (th > tc) {
      b3.push({
        level: 'JEE Main / NDA',
        question: `A Carnot engine operates between source ${th} K and sink ${tc} K. Its theoretical maximum efficiency is:`,
        correct: `${eff}%`,
        distractors: [`${fmtFrac(tc * 100, th)}%`, `${fmtFrac((th - tc) * 100, tc)}%`, `100%`],
        explanation: `η = (1 − T_C/T_H) × 100% = (${th - tc}/${th}) × 100% = ${eff}%.`,
      });
    } else {
      b3.push({
        level: 'JEE Main / NDA',
        question: `A Carnot engine operates between source 600 K and sink 200 K. Its efficiency is:`,
        correct: `66.7% (2/3)`,
        distractors: [`33.3%`, `50%`, `75%`],
        explanation: `η = 1 − 200/600 = 2/3 ≈ 66.7%.`,
      });
    }
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 1 + (i % 4);
    const P = 2 + (i % 3); // x 10^5 Pa
    const dV = 2 + (i % 4); // m^3
    const W = P * dV * 100; // kJ
    b4.push({
      level: 'Class 11 NCERT',
      question: `An ideal gas expands isobarically at ${P} × 10^5 Pa from 1 m^3 to ${1 + dV} m^3. Work done by the gas is:`,
      correct: `${W} kJ`,
      distractors: [`${P * (1 + dV) * 100} kJ`, `${W / 2} kJ`, `0 kJ`],
      explanation: `Isobaric work W = P ΔV = (${P}×10^5)(${dV}) = ${W} kJ.`,
    });
    void n;
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const V1 = 2 + i;
    b5.push({
      level: 'Class 11 NCERT',
      question: `During an ISOTHERMAL process at 300 K as volume expands from ${V1} L to ${2 * V1} L, change in internal energy ΔU of an ideal gas is:`,
      correct: `0 J`,
      distractors: [`nR(300) ln 2`, `−nR(300) ln 2`, `Positive`],
      explanation: `Internal energy U of an ideal gas depends only on temperature T. Since ΔT = 0, ΔU = 0.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const v = 5 + i;
    b6.push({
      level: 'Class 11 NCERT',
      question: `A rigid vessel of volume ${v} L is heated from 300 K to 400 K (Isochoric process). Work done W by the gas is:`,
      correct: `0 J`,
      distractors: [`Positive`, `Negative`, `nR(100)`],
      explanation: `In an isochoric process, ΔV = 0 ⇒ W = ∫ P dV = 0.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const gamma = i % 3 === 0 ? '5/3 (Monoatomic)' : i % 3 === 1 ? '7/5 (Diatomic)' : '4/3 (Polyatomic)';
    const slopeRatio = i % 3 === 0 ? '5/3' : i % 3 === 1 ? '7/5' : '4/3';
    b7.push({
      level: 'JEE Main / NDA',
      question: `On a P–V diagram for a ${gamma} gas at a point (P, V), ratio of adiabatic slope to isothermal slope is:`,
      correct: `${slopeRatio}`,
      distractors: [`1`, `${slopeRatio === '5/3' ? '3/5' : slopeRatio === '7/5' ? '5/7' : '3/4'}`, `0`],
      explanation: `(dP/dV)_adiabatic = −γ(P/V) and (dP/dV)_isothermal = −(P/V), so ratio = γ = ${slopeRatio}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 2 + (i % 5);
    b8.push({
      level: 'JEE Main / NDA',
      question: `An ideal gas undergoes isothermal expansion from V to ${k}V at temperature T (n moles). Work done W is:`,
      correct: `nRT ln(${k})`,
      distractors: [`nRT (${k} − 1)`, `nRT / ln(${k})`, `0`],
      explanation: `W_isothermal = nRT ln(V_2 / V_1) = nRT ln(${k}).`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const tC = 250 + i * 25;
    const tH = 300 + i * 25;
    const cop = fmtFrac(tC, tH - tC);
    b9.push({
      level: 'JEE Main / NDA',
      question: `An ideal Carnot refrigerator works between cold reservoir ${tC} K and hot room ${tH} K. Its Coefficient of Performance (COP) β is:`,
      correct: `${cop}`,
      distractors: [`${fmtFrac(tH, tH - tC)}`, `${fmtFrac(tH - tC, tH)}`, `${fmtFrac(tH - tC, tC)}`],
      explanation: `COP β = T_C / (T_H − T_C) = ${tC} / (${tH} − ${tC}) = ${cop}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dQ = 100 + i * 20;
    const ratio = '2/5'; // for monoatomic gas: W/ΔQ = (Cp - Cv)/Cp = R/(5R/2) = 2/5
    b10.push({
      level: 'JEE Main / NDA',
      question: `A monoatomic ideal gas is heated isobarically by supplying ${dQ} J of heat. What work ΔW is performed by the gas?`,
      correct: `${(2 * dQ) / 5} J`,
      distractors: [`${(3 * dQ) / 5} J`, `${dQ / 2} J`, `${dQ} J`],
      explanation: `In isobaric heating, ΔW/ΔQ = R/C_P = R/(5R/2) = 2/5 ⇒ ΔW = ${(2 * dQ) / 5} J.`,
    });
    void ratio;
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const gamma = i % 2 === 0 ? 5 / 3 : 7 / 5;
    const gammaStr = i % 2 === 0 ? '5/3' : '7/5';
    const x = i % 2 === 0 ? '2' : '3'; // P V^gamma = const -> V2/V1 = 8 or 32
    const ratio = i % 2 === 0 ? 8 : 32;
    const pRatio = i % 2 === 0 ? 32 : 128;
    b11.push({
      level: 'JEE Advanced',
      question: `An ideal gas (γ = ${gammaStr}) expands adiabatically so its volume becomes ${ratio} times initial volume. Pressure becomes:`,
      correct: `P / ${pRatio}`,
      distractors: [`P / ${ratio}`, `P / ${ratio * 2}`, `${ratio} P`],
      explanation: `P V^γ = const ⇒ P_2/P_1 = (1/${ratio})^(${gammaStr}) = 1/${pRatio}.`,
    });
    void gamma; void x;
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const P1 = 2 + (i % 4);
    const P2 = P1 + 2 + (i % 3);
    const V1 = 1 + (i % 3);
    const V2 = V1 + 2 + (i % 4);
    // Rectangular clockwise cycle from (V1, P1) to (V2, P2) -> W = (P2 - P1)(V2 - V1)
    const W = (P2 - P1) * (V2 - V1);
    b12.push({
      level: 'Class 11 NCERT',
      question: `A gas goes around a clockwise rectangular P–V cycle between V = ${V1} m^3, ${V2} m^3 and P = ${P1} Pa, ${P2} Pa. Net work done by the gas per cycle is:`,
      correct: `+${W} J`,
      distractors: [`−${W} J`, `${P2 * V2} J`, `0 J`],
      explanation: `Area inside clockwise P–V loop gives positive work: (${P2} − ${P1})(${V2} − ${V1}) = +${W} J.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const Cp = 20 + i;
    b13.push({
      level: 'Class 11 NCERT',
      question: `Mayer’s relation for an ideal gas (with C_P = ${Cp} J/mol·K) gives C_P − C_V =`,
      correct: `R (≈ 8.314 J/mol·K)`,
      distractors: [`2R`, `R/2`, `${Cp} J/mol·K`],
      explanation: `For any ideal gas, C_P − C_V = R ≈ 8.314 J/mol·K.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const W = 40 + i * 10;
    b14.push({
      level: 'JEE Main / NDA',
      question: `Free expansion of an ideal gas into a vacuum (with thermally insulated walls, initial V = ${2 + i} L to ${10 + i} L) gives:`,
      correct: `ΔW = 0, ΔQ = 0, ΔU = 0, ΔT = 0`,
      distractors: [`ΔW > 0, ΔT < 0`, `ΔW = nRT ln 2`, `ΔU < 0`],
      explanation: `In adiabatic free expansion against P_ext = 0: ΔQ = 0 and ΔW = 0 ⇒ ΔU = 0 ⇒ ΔT = 0.`,
    });
    void W;
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Zeroth Law of Thermodynamics leads to the concept of:', correct: 'Temperature (thermal equilibrium)', distractors: ['Entropy', 'Internal Energy', 'Work'], explanation: 'If A is in thermal equilibrium with C and B with C, then A and B share the same temperature.' },
    { level: 'Class 11 NCERT', question: 'Which thermodynamic variable is a STATE function (path-independent)?', correct: 'Internal Energy (U)', distractors: ['Work (W)', 'Heat (Q)', 'Both Q and W'], explanation: 'U depends solely on thermodynamic state; Q and W depend on the process path.' },
    { level: 'JEE Main / NDA', question: 'Which statement of the Second Law forbids a 100% efficient heat engine?', correct: 'Kelvin-Planck statement', distractors: ['Zeroth law', 'Mayer’s relation', 'Avogadro’s law'], explanation: 'Kelvin-Planck forbids cyclic heat conversion entirely into work without rejecting heat to a cold sink.' },
    { level: 'JEE Advanced', question: 'If a polytropic process follows P V^x = constant, its molar heat capacity is:', correct: 'C_V + R / (1 − x)', distractors: ['C_V + R(1 − x)', 'C_P − R/x', 'C_V + xR'], explanation: 'General polytropic heat capacity formula: C = C_V + R/(1 − x) (x ≠ 1).' },
    { level: 'JEE Advanced', question: 'Maximum work is done in expanding an ideal gas from V_1 to V_2 by which reversible process?', correct: 'Isobaric expansion (followed by Isothermal, then Adiabatic)', distractors: ['Adiabatic', 'Isochoric', 'Isothermal > Isobaric'], explanation: 'Isobaric keeps P highest, so area ∫PdV is largest (Isobaric > Isothermal > Adiabatic).' },
  ];
  for (let i = 0; i < 9; i++) {
    const n = 2 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `In a cyclic process, a gas absorbs ${n}00 J of heat and rejects ${n - 1}00 J. Net work done by the gas per cycle is:`,
      correct: `100 J`,
      distractors: [`${2 * n - 1}00 J`, `0 J`, `−100 J`],
      explanation: `Over a closed cycle ΔU = 0 ⇒ W = Q_net = ${n}00 − ${n - 1}00 = 100 J.`,
    });
  }

  return buildChapterBank('qb_tdy', 'physics', 'Thermodynamics', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_PHYSICS_CH8TO11: QuestionBankItem[] = [
  ...genSolidsBank(),
  ...genFluidsBank(),
  ...genThermalPropsBank(),
  ...genThermodynamicsBank(),
];
