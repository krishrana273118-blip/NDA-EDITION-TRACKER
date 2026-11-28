import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, fmtFrac, type RawMcqSpec } from './qbGeneratorUtils';

function genMoleConceptBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  const compounds: [string, number][] = [
    ['H_2O', 18], ['CO_2', 44], ['CH_4', 16], ['NH_3', 17], ['CaCO_3', 100],
    ['H_2SO_4', 98], ['NaOH', 40], ['Glucose (C_6H_(12)O_6)', 180], ['Urea (NH_2CONH_2)', 60],
    ['NaCl', 58.5], ['O_2', 32], ['N_2', 28], ['SO_2', 64], ['HCl', 36.5], ['KOH', 56],
  ];
  for (let i = 0; i < compounds.length; i++) {
    const [formula, M] = compounds[i];
    const moles = [0.5, 2, 0.25, 3, 1.5][i % 5];
    const mass = Number((M * moles).toFixed(2));
    b1.push({
      level: 'Class 11 NCERT',
      question: `How many moles are present in ${mass} g of ${formula} (Molar mass = ${M} g/mol)?`,
      correct: `${moles} mol`,
      distractors: [`${moles * 2} mol`, `${Number((moles / 2).toFixed(3))} mol`, `${mass} mol`],
      explanation: `Moles n = Mass / Molar Mass = ${mass} / ${M} = ${moles} mol.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const [formula, M] = compounds[i % 10];
    const n = 2 + (i % 4);
    b2.push({
      level: 'Class 11 NCERT',
      question: `What is the mass of ${n} moles of ${formula} (M = ${M} g/mol)?`,
      correct: `${n * M} g`,
      distractors: [`${M} g`, `${fmtFrac(M, n)} g`, `${(n + 1) * M} g`],
      explanation: `Mass = n × Molar mass = ${n} × ${M} = ${n * M} g.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const vol = [11.2, 22.4, 44.8, 5.6, 67.2][i % 5];
    const mol = vol / 22.4;
    const gasM = [32, 28, 44, 16, 2][i % 5];
    const gasName = ['O_2', 'N_2', 'CO_2', 'CH_4', 'H_2'][i % 5];
    b3.push({
      level: 'Class 11 NCERT',
      question: `At STP (22.4 L/mol), what is the mass of ${vol} L of ${gasName} gas (M = ${gasM} g/mol)?`,
      correct: `${mol * gasM} g`,
      distractors: [`${gasM} g`, `${mol * gasM * 2} g`, `${vol} g`],
      explanation: `Moles = ${vol}/22.4 = ${mol} mol ⇒ Mass = ${mol} × ${gasM} = ${mol * gasM} g.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const wSolute = 4 + i * 2; // NaOH M=40? Let's make exact clean molarity!
    const moles = [0.5, 1, 2, 0.25, 1.5][i % 5];
    const volL = [0.5, 1, 2, 0.25, 0.5][i % 5];
    const M = moles / volL;
    b4.push({
      level: 'Class 11 NCERT',
      question: `${moles} mol of NaOH is dissolved in water to make ${volL * 1000} mL of solution (set ${Math.floor(i / 5) + 1}). Molarity is:`,
      correct: `${M} M`,
      distractors: [`${M * 2} M`, `${M / 2} M`, `${moles * volL} M`],
      explanation: `Molarity M = n_solute / V_solution(L) = ${moles}/${volL} = ${M} M.`,
    });
    void wSolute;
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m1 = 2 + (i % 5);
    const v1 = 100 + i * 20;
    const v2 = v1 * (2 + (i % 3));
    const m2 = fmtFrac(m1 * v1, v2);
    b5.push({
      level: 'JEE Main / NDA',
      question: `${v1} mL of ${m1} M HCl is diluted with water to a final volume of ${v2} mL. New molarity is:`,
      correct: `${m2} M`,
      distractors: [`${m1} M`, `${m1 * (v2 / v1)} M`, `${fmtFrac(m1, 2)} M`],
      explanation: `M_1 V_1 = M_2 V_2 ⇒ M_2 = (${m1} × ${v1})/${v2} = ${m2} M.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n1 = 1 + (i % 4);
    const n2 = 4 + (i % 5);
    b6.push({
      level: 'Class 11 NCERT',
      question: `A binary solution contains ${n1} mole(s) of ethanol and ${n2} moles of water. Mole fraction of ethanol is:`,
      correct: `${fmtFrac(n1, n1 + n2)}`,
      distractors: [`${fmtFrac(n2, n1 + n2)}`, `${fmtFrac(n1, n2)}`, `${n1}`],
      explanation: `χ_ethanol = n_ethanol / (n_ethanol + n_water) = ${n1}/(${n1}+${n2}) = ${fmtFrac(n1, n1 + n2)}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const nSolute = 1 + (i % 5);
    const wSolvent = 2 + (i % 3); // kg
    const m = fmtFrac(nSolute, wSolvent);
    b7.push({
      level: 'Class 11 NCERT',
      question: `${nSolute} mole(s) of glucose is dissolved in ${wSolvent} kg of pure water. Molality (m) is:`,
      correct: `${m} m`,
      distractors: [`${nSolute * wSolvent} m`, `${fmtFrac(wSolvent, nSolute)} m`, `${nSolute} M`],
      explanation: `Molality m = moles of solute / mass of solvent (kg) = ${nSolute}/${wSolvent} = ${m} m.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const nH2 = 3 + (i % 5);
    const nO2 = 2 + (i % 4); // 2 H2 + O2 -> 2 H2O; H2 needs 0.5*nH2 O2
    const lr = nH2 < 2 * nO2 ? 'H_2' : nH2 > 2 * nO2 ? 'O_2' : 'Neither (stoichiometric mix)';
    const molesH2O = Math.min(nH2, 2 * nO2);
    b8.push({
      level: 'JEE Main / NDA',
      question: `For 2 H_2 + O_2 → 2 H_2O, ${nH2} mol H_2 reacts with ${nO2} mol O_2. Limiting reagent & H_2O formed are:`,
      correct: `${lr}; ${molesH2O} mol H_2O`,
      distractors: [
        `${lr === 'H_2' ? 'O_2' : 'H_2'}; ${Math.max(nH2, 2 * nO2)} mol H_2O`,
        `Neither; ${nH2 + nO2} mol H_2O`,
        `H_2; ${nH2 + 1} mol H_2O`,
      ],
      explanation: `1 mol O_2 consumes 2 mol H_2. Compare n(H_2)/2 vs n(O_2)/1 ⇒ limiting reagent is ${lr}, giving ${molesH2O} mol H_2O.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const Cpct = [40, 24, 52.17, 75, 85.7][i % 5];
    const Hpct = [6.67, 4, 13.04, 25, 14.3][i % 5];
    const Opct = [53.33, 72, 34.79, 0, 0][i % 5];
    const emp = ['CH_2O', 'CO_2H (or CHO_2)', 'C_2H_6O', 'CH_4', 'CH_2'][i % 5];
    b9.push({
      level: 'JEE Main / NDA',
      question: `(Set ${Math.floor(i / 5) + 1}) A compound has mass % composition C = ${Cpct}%, H = ${Hpct}%, O = ${Opct}%. Its empirical formula is:`,
      correct: emp,
      distractors: ['CH_3O', 'C_2H_4O_2', 'C_2H_2O'].filter((x) => x !== emp).concat(['C_3H_8']).slice(0, 3),
      explanation: `Divide % by atomic mass (C=12, H=1, O=16) and normalize to lowest integer ratio → ${emp}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const nf = [1, 2, 3][i % 3]; // Normality = n-factor * Molarity
    const acid = nf === 1 ? 'HCl' : nf === 2 ? 'H_2SO_4' : 'H_3PO_4';
    const M = 1 + (i % 4);
    b10.push({
      level: 'JEE Main / NDA',
      question: `(Case ${Math.floor(i / 3) + 1}) What is the Normality of a ${M} M aqueous solution of ${acid}?`,
      correct: `${M * nf} N`,
      distractors: [`${M} N`, `${fmtFrac(M, nf)} N`, `${M + nf} N`],
      explanation: `Normality = Molarity × n-factor = ${M} × ${nf} = ${M * nf} N.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 1 + (i % 5);
    b11.push({
      level: 'Class 11 NCERT',
      question: `How many total atoms are present in ${n} mole(s) of NH_3?`,
      correct: `${4 * n} N_A`,
      distractors: [`${n} N_A`, `${3 * n} N_A`, `${2 * n} N_A`],
      explanation: `Each NH_3 molecule has 1 N + 3 H = 4 atoms ⇒ ${n} × 4 × N_A = ${4 * n} N_A.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const g = 18 * (1 + (i % 4)); // 18, 36, 54, 72 g of H2O
    const moles = g / 18;
    b12.push({
      level: 'JEE Main / NDA',
      question: `How many total electrons are present in ${g} g of H_2O? (1 H_2O molecule = 10 e^−)`,
      correct: `${10 * moles} N_A`,
      distractors: [`${moles} N_A`, `${18 * moles} N_A`, `${8 * moles} N_A`],
      explanation: `Moles of H_2O = ${g}/18 = ${moles}. Each molecule has 2(1)+8 = 10 electrons ⇒ ${10 * moles} N_A.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const M1 = 1 + (i % 3);
    const V1 = 200;
    const M2 = 2 + (i % 4);
    const V2 = 300;
    const Mmix = fmtFrac(M1 * V1 + M2 * V2, V1 + V2);
    b13.push({
      level: 'JEE Main / NDA',
      question: `${V1} mL of ${M1} M HCl is mixed with ${V2} mL of ${M2} M HCl. Final molarity is:`,
      correct: `${Mmix} M`,
      distractors: [`${M1 + M2} M`, `${fmtFrac(M1 + M2, 2)} M`, `${fmtFrac(M1 * V2 + M2 * V1, V1 + V2)} M`],
      explanation: `M_mix = (M_1 V_1 + M_2 V_2)/(V_1 + V_2) = (${M1 * V1 + M2 * V2})/500 = ${Mmix} M.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 6);
    const vd = 15 + i * 5;
    b14.push({
      level: 'JEE Main / NDA',
      question: `Vapour density of a gas is ${vd}. What is its molar mass?`,
      correct: `${2 * vd} g/mol`,
      distractors: [`${vd} g/mol`, `${vd / 2} g/mol`, `${4 * vd} g/mol`],
      explanation: `Molar mass = 2 × Vapour Density = 2 × ${vd} = ${2 * vd} g/mol.`,
    });
    void n;
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Which concentration term is TEMPERATURE-INDEPENDENT?', correct: 'Molality (m) and Mole Fraction (χ)', distractors: ['Molarity (M)', 'Normality (N)', '% w/v'], explanation: 'Molality and mole fraction depend strictly on mass/moles, whereas M and N depend on volume which expands with T.' },
    { level: 'JEE Main / NDA', question: 'Equivalent weight of KMnO_4 (molar mass M) in ACIDIC medium (MnO_4^− → Mn^(2+)) is:', correct: 'M / 5', distractors: ['M / 3', 'M / 1', 'M / 7'], explanation: 'Mn drops from +7 to +2 (ΔO.N. = 5 = n-factor) ⇒ E = M/5.' },
    { level: 'JEE Main / NDA', question: 'Equivalent weight of H_3PO_3 (phosphorous acid, dibasic) of molar mass M is:', correct: 'M / 2', distractors: ['M / 3', 'M', '2M'], explanation: 'H_3PO_3 has only two P–OH acidic hydrogens (one P–H is non-ionizable) ⇒ n-factor = 2.' },
    { level: 'JEE Advanced', question: '10 g of 90% pure CaCO_3 is heated strongly. Mass of CO_2 evolved (CaCO_3 → CaO + CO_2) is:', correct: '3.96 g', distractors: ['4.4 g', '4.0 g', '2.2 g'], explanation: 'Pure CaCO_3 = 9 g = 0.09 mol ⇒ 0.09 mol CO_2 = 0.09 × 44 = 3.96 g.' },
    { level: 'Class 11 NCERT', question: 'Law of Multiple Proportions is illustrated by which pair of compounds?', correct: 'CO and CO_2 (or H_2O and H_2O_2)', distractors: ['H_2O and D_2O', 'NaCl and NaBr', 'CH_4 and CCl_4'], explanation: 'Two elements combining to form more than one compound combine in simple whole-number mass ratios.' },
  ];
  for (let i = 0; i < 9; i++) {
    const pct = 10 + i * 5;
    b15.push({
      level: 'JEE Main / NDA',
      question: `If ${pct} g of pure CaCO_3 (M = 100) decomposes completely, moles of CO_2 gas liberated =`,
      correct: `${pct / 100} mol`,
      distractors: [`${pct / 50} mol`, `${pct / 44} mol`, `${pct / 10} mol`],
      explanation: `1 mol CaCO_3 yields 1 mol CO_2 ⇒ ${pct}/100 = ${pct / 100} mol.`,
    });
  }

  return buildChapterBank('qb_mol', 'chemistry', 'Mole Concept', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genAtomBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let n = 1; n <= 5; n++) {
    for (let Z = 1; Z <= 3; Z++) {
      const rFactor = fmtFrac(n * n, Z);
      b1.push({
        level: 'Class 11 NCERT',
        question: `In Bohr's model, radius of the n = ${n} orbit of ${Z === 1 ? 'H' : Z === 2 ? 'He^+' : 'Li^(2+)'} (Z = ${Z}) in units of Bohr radius a_0 is:`,
        correct: `${rFactor} a_0`,
        distractors: [`${fmtFrac(Z, n * n)} a_0`, `${fmtFrac(n, Z)} a_0`, `${n * Z} a_0`],
        explanation: `r_n = (n^2 / Z) a_0 = (${n}^2 / ${Z}) a_0 = ${rFactor} a_0.`,
      });
    }
  }

  const b2: RawMcqSpec[] = [];
  for (let n = 1; n <= 4; n++) {
    for (let Z = 1; Z <= 4; Z++) {
      if (b2.length >= 15) break;
      const e = Number(((-13.6 * Z * Z) / (n * n)).toFixed(2));
      b2.push({
        level: 'Class 11 NCERT',
        question: `Total energy of the electron in the n = ${n} state of a hydrogen-like ion with Z = ${Z} is:`,
        correct: `${e} eV`,
        distractors: [`+${Math.abs(e)} eV`, `${(-13.6 * Z) / n} eV`, `${(e / 2).toFixed(2)} eV`],
        explanation: `E_n = −13.6 (Z^2 / n^2) eV = −13.6 × ${Z * Z}/${n * n} = ${e} eV.`,
      });
    }
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const n = 2 + (i % 5);
    const Z = 1 + (i % 3);
    const lMax = n - 1;
    b3.push({
      level: 'Class 11 NCERT',
      question: `For principal quantum number n = ${n} (case Z = ${Z}), what are all allowed values of azimuthal quantum number l?`,
      correct: `0 to ${lMax}`,
      distractors: [`1 to ${n}`, `0 to ${n}`, `−${lMax} to +${lMax}`],
      explanation: `l takes integer values from 0 up to n − 1 = ${lMax}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  const subshells: [number, number, string][] = [
    [1, 0, '1s'], [2, 0, '2s'], [2, 1, '2p'], [3, 0, '3s'], [3, 1, '3p'],
    [3, 2, '3d'], [4, 0, '4s'], [4, 1, '4p'], [4, 2, '4d'], [4, 3, '4f'],
    [5, 0, '5s'], [5, 1, '5p'], [5, 2, '5d'], [6, 0, '6s'],
  ];
  for (const [n, l, name] of subshells) {
    const radNodes = n - l - 1;
    b4.push({
      level: 'JEE Main / NDA',
      question: `How many radial (spherical) nodes are present in a ${name} orbital (n = ${n}, l = ${l})?`,
      correct: `${radNodes}`,
      distractors: [`${n - 1}`, `${l}`, `${n - l}`],
      explanation: `Number of radial nodes = n − l − 1 = ${n} − ${l} − 1 = ${radNodes}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (const [n, l, name] of subshells) {
    b5.push({
      level: 'Class 11 NCERT',
      question: `How many angular (planar/conical) nodes does a ${name} orbital (l = ${l}) possess?`,
      correct: `${l}`,
      distractors: [`${n - l - 1}`, `${n - 1}`, `${2 * l + 1}`],
      explanation: `Number of angular nodes equals l = ${l}; total nodes = n − 1.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const l = i % 4; // s,p,d,f
    const name = ['s', 'p', 'd', 'f'][l];
    const orbCount = 2 * l + 1;
    const maxE = 2 * orbCount;
    b6.push({
      level: 'Class 11 NCERT',
      question: `(Set ${Math.floor(i / 4) + 1}) A '${name}' subshell (l = ${l}) contains how many orbitals and max electrons?`,
      correct: `${orbCount} orbitals, ${maxE} electrons`,
      distractors: [`${l + 1} orbitals, ${2 * (l + 1)} electrons`, `${orbCount} orbitals, ${orbCount} electrons`, `${2 * l} orbitals, ${4 * l} electrons`],
      explanation: `Orbitals = 2l + 1 = ${orbCount}; each holds 2 electrons ⇒ max ${maxE} e^−.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n2 = 3 + (i % 5);
    const lines = (n2 * (n2 - 1)) / 2;
    b7.push({
      level: 'JEE Main / NDA',
      question: `An electron in a sample of H-atoms is excited to n = ${n2}. Maximum distinct emission spectral lines emitted while returning to ground state (n = 1) is:`,
      correct: `${lines}`,
      distractors: [`${n2 - 1}`, `${n2}`, `${n2 * n2}`],
      explanation: `Total lines = n(n − 1)/2 = ${n2}(${n2 - 1})/2 = ${lines}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const Z = [24, 29, 26, 25, 28, 30, 15, 7][i % 8];
    const elem = ['Cr (Z=24)', 'Cu (Z=29)', 'Fe (Z=26)', 'Mn (Z=25)', 'Ni (Z=28)', 'Zn (Z=30)', 'P (Z=15)', 'N (Z=7)'][i % 8];
    const unp = [6, 1, 4, 5, 2, 0, 3, 3][i % 8];
    void Z;
    b8.push({
      level: 'JEE Main / NDA',
      question: `(Set ${Math.floor(i / 8) + 1}) Number of unpaired electrons in ground state of ${elem} is:`,
      correct: `${unp}`,
      distractors: [`${(unp + 2) % 7}`, `${(unp + 1) % 7}`, `${(unp + 3) % 7}`],
      explanation: `Using Aufbau + Hund's Rule (noting Cr: [Ar]3d^5 4s^1 and Cu: [Ar]3d^(10) 4s^1), unpaired e^− = ${unp}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const series = ['Lyman', 'Balmer', 'Paschen', 'Brackett', 'Pfund'][i % 5];
    const region = ['Ultraviolet (UV)', 'Visible', 'Infrared (IR)', 'Infrared (IR)', 'Far Infrared'][i % 5];
    const nf = (i % 5) + 1;
    b9.push({
      level: 'Class 11 NCERT',
      question: `(Q${Math.floor(i / 5) + 1}) Transitions ending at n_1 = ${nf} belong to the ${series} series, which lies in the:`,
      correct: region,
      distractors: ['Ultraviolet (UV)', 'Visible', 'X-ray region'].filter((x) => x !== region).concat(['Radio']).slice(0, 3),
      explanation: `${series} series ends at n_1 = ${nf} in the ${region} spectrum.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const l = i % 4;
    const name = ['s', 'p', 'd', 'f'][l];
    b10.push({
      level: 'JEE Main / NDA',
      question: `(Case ${Math.floor(i / 4) + 1}) Orbital angular momentum of an electron in a '${name}' orbital (l = ${l}) is:`,
      correct: l === 0 ? '0' : `√(${l * (l + 1)}) ħ`,
      distractors: [`${l} ħ`, `${l + 1} ħ`, `√(${l * l + 2}) ħ`].filter((x) => x !== (l === 0 ? '0' : `√(${l * (l + 1)}) ħ`)).slice(0, 3),
      explanation: `L = √(l(l + 1)) · (h/2π) = √(${l}(${l + 1})) ħ.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const lam = [200, 300, 400, 500, 600][i % 5]; // nm -> E ≈ 1240 / lam eV
    const ev = (1240 / lam).toFixed(2);
    b11.push({
      level: 'JEE Main / NDA',
      question: `(Set ${Math.floor(i / 5) + 1}) Approximate energy (in eV) of a photon of wavelength ${lam} nm (hc ≈ 1240 eV·nm) is:`,
      correct: `${ev} eV`,
      distractors: [`${(620 / lam).toFixed(2)} eV`, `${(2480 / lam).toFixed(2)} eV`, `${lam} eV`],
      explanation: `E(eV) = hc/λ ≈ 1240 / ${lam} = ${ev} eV.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const KE = 5 + (i % 5); // eV, de Broglie or kinetic energy scaling
    const k = 2 + (i % 3);
    b12.push({
      level: 'JEE Main / NDA',
      question: `If the kinetic energy of an electron is increased ${k * k} times (from ${KE} eV), its de Broglie wavelength λ becomes:`,
      correct: `λ / ${k}`,
      distractors: [`${k} λ`, `λ / ${k * k}`, `λ`],
      explanation: `λ = h/√(2mK) ∝ 1/√K ⇒ scaling K by ${k * k} divides λ by ${k}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pairs: [string, string, string][] = [
      ['4s', '3d', '4s (n+l=4 vs 5)'],
      ['3p', '4s', '3p (n=3 vs 4, both n+l=4)'],
      ['5s', '4d', '5s (n+l=5 vs 6)'],
      ['4p', '3d', '3d (both n+l=5, lower n=3)'],
      ['4f', '5d', '4f (both n+l=7, lower n=4)'],
      ['6s', '4f', '6s (n+l=6 vs 7)'],
      ['5p', '4d', '4d (n+l=6, lower n=4)'],
    ];
    const [a, b, ans] = pairs[i % pairs.length];
    b13.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 7) + 1}) According to the (n + l) Aufbau rule, between ${a} and ${b}, which fills FIRST (lower energy)?`,
      correct: ans,
      distractors: [ans.includes(a) ? b : a, 'Both have identical energy', 'Depends on spin s'],
      explanation: `Smaller (n + l) fills first; on tie, smaller n fills first → ${ans}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 4);
    const Z = 1 + (i % 3);
    b14.push({
      level: 'JEE Advanced',
      question: `In Bohr's orbit (n = ${n}, Z = ${Z}), if Total Energy is E, Kinetic Energy K and Potential Energy U satisfy:`,
      correct: `K = −E, U = 2E`,
      distractors: [`K = E, U = −2E`, `K = −2E, U = E`, `K = −E/2, U = E`],
      explanation: `For inverse-square Coulomb attraction: K = −E and U = 2E.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Heisenberg’s Uncertainty Principle is mathematically expressed as:', correct: 'Δx · Δp ≥ h / (4π)', distractors: ['Δx · Δp = 0', 'Δx · Δp ≤ h / (2π)', 'Δx / Δp ≥ h'], explanation: 'Position and momentum cannot both be known with arbitrary precision: Δx·Δp ≥ ħ/2 = h/(4π).' },
    { level: 'Class 11 NCERT', question: 'Pauli Exclusion Principle states that:', correct: 'No two electrons in an atom can have all four quantum numbers identical', distractors: ['Electrons pair before filling degenerate orbitals', 'Orbitals fill in increasing n only', 'Spin is always +1/2'], explanation: 'Each orbital holds at most 2 electrons with opposite spins (+½ and −½).' },
    { level: 'JEE Main / NDA', question: 'In photoelectric effect, maximum kinetic energy of emitted photoelectrons depends linearly on:', correct: 'Frequency ν of incident light (above ν_0)', distractors: ['Intensity of light', 'Exposure duration', 'Plate area'], explanation: 'K_max = hν − Φ_0 depends on photon frequency ν, whereas photocurrent depends on intensity.' },
    { level: 'JEE Advanced', question: 'In an orbital ψ_(n,l,m), the quantum number m determines its:', correct: 'Spatial orientation in a magnetic field', distractors: ['Energy in H-atom', 'Shape of orbital', 'Intrinsic spin'], explanation: 'n gives size/energy, l gives shape, m_l gives orientation, and m_s gives spin.' },
    { level: 'JEE Main / NDA', question: 'Which pair is ISOELECTRONIC?', correct: 'CO and N_2 (both 14 electrons)', distractors: ['O_2 and N_2', 'NO and CO', 'CO_2 and SO_2'], explanation: 'CO (6+8=14 e^−) and N_2 (7+7=14 e^−) are isoelectronic.' },
  ];
  for (let i = 0; i < 9; i++) {
    const n = 2 + (i % 5);
    b15.push({
      level: 'JEE Main / NDA',
      question: `Bohr's quantization condition states that angular momentum L in the ${n}th orbit equals:`,
      correct: `${n} h / (2π)`,
      distractors: [`h / (2π ${n})`, `${n}^2 h / (2π)`, `${n} h`],
      explanation: `mvr = n h / (2π) = ${n}ħ.`,
    });
  }

  return buildChapterBank('qb_atom', 'chemistry', 'Structure of Atom', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genPeriodicityBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Correct increasing order of first ionization enthalpy among Be, B, C, N, O is:', correct: 'B < Be < C < O < N', distractors: ['Be < B < C < N < O', 'B < Be < C < N < O', 'Be < B < O < N < C'], explanation: 'Be (2s^2) > B (2p^1), and N (half-filled 2p^3) > O (2p^4).' },
    { level: 'Class 11 NCERT', question: 'Which halogen has the MOST negative electron gain enthalpy?', correct: 'Chlorine (Cl)', distractors: ['Fluorine (F)', 'Bromine (Br)', 'Iodine (I)'], explanation: 'Due to compact 2p repulsion in F, Cl has the most negative Δ_eg H (−349 kJ/mol).' },
    { level: 'Class 11 NCERT', question: 'Correct order of ionic radii for isoelectronic species N^(3−), O^(2−), F^−, Na^+, Mg^(2+) is:', correct: 'Mg^(2+) < Na^+ < F^− < O^(2−) < N^(3−)', distractors: ['N^(3−) < O^(2−) < F^− < Na^+ < Mg^(2+)', 'Na^+ < Mg^(2+) < F^− < O^(2−) < N^(3−)', 'F^− < O^(2−) < N^(3−) < Na^+ < Mg^(2+)'], explanation: 'For isoelectronic species (10 e^−), higher nuclear charge Z pulls shells closer → smaller radius.' },
    { level: 'JEE Main / NDA', question: 'Most electronegative element on Pauling’s scale is:', correct: 'Fluorine (F, χ = 4.0)', distractors: ['Chlorine (Cl)', 'Oxygen (O)', 'Nitrogen (N)'], explanation: 'Pauling electronegativity order: F (4.0) > O (3.5) > N ≈ Cl (3.0).' },
    { level: 'Class 11 NCERT', question: 'Noble gases have POSITIVE electron gain enthalpy because:', correct: 'Their valence ns^2 np^6 octets are completely filled', distractors: ['They have highest atomic radius', 'They are metallic', 'They have zero protons'], explanation: 'An added electron must enter the next higher principal shell, costing energy.' },
    { level: 'JEE Main / NDA', question: 'Which set contains ONLY amphoteric oxides?', correct: 'Al_2O_3, ZnO, PbO, BeO', distractors: ['Na_2O, CaO, MgO', 'CO_2, SO_3, N_2O_5', 'CO, NO, N_2O'], explanation: 'Al_2O_3, ZnO, BeO, SnO, PbO react with both acids and bases.' },
    { level: 'JEE Main / NDA', question: 'Neutral oxides among the following are:', correct: 'CO, NO, N_2O', distractors: ['CO_2, NO_2, SO_2', 'Al_2O_3, ZnO', 'Na_2O, K_2O'], explanation: 'CO, NO, and N_2O are neutral oxides (neither acidic nor basic).' },
    { level: 'Class 11 NCERT', question: 'Diagonal relationship exists between which pairs of elements?', correct: 'Li–Mg, Be–Al, B–Si', distractors: ['Na–K, Ca–Sr', 'Li–Be, B–C', 'C–Si, N–P'], explanation: 'Similar charge-to-radius ratios link (Li, Mg), (Be, Al), and (B, Si) diagonally.' },
    { level: 'Class 11 NCERT', question: 'Anomalous jump between IE_1 and IE_2 is largest for:', correct: 'Alkali metals (Group 1, e.g., Na)', distractors: ['Alkaline earth metals (Group 2)', 'Halogens (Group 17)', 'Noble gases (Group 18)'], explanation: 'Removing the 2nd electron from an alkali metal breaks a stable noble gas core.' },
    { level: 'JEE Advanced', question: 'Correct order of acidic strength of oxides: Cl_2O_7, SO_3, P_4O_(10), SiO_2:', correct: 'SiO_2 < P_4O_(10) < SO_3 < Cl_2O_7', distractors: ['Cl_2O_7 < SO_3 < P_4O_(10) < SiO_2', 'P_4O_(10) < SiO_2 < SO_3 < Cl_2O_7', 'SO_3 < Cl_2O_7 < P_4O_(10) < SiO_2'], explanation: 'Across Period 3, non-metallic character and oxide acidity increase from Si to Cl.' },
    { level: 'JEE Main / NDA', question: 'IUPAC official symbol and systematic name for Z = 104–120 use roots; what is the systematic name for Z = 118?', correct: 'Ununoctium (Uuo; IUPAC name Oganesson Og)', distractors: ['Ununseptium', 'Ununennium', 'Unnilpentium'], explanation: '1=un, 1=un, 8=oct ⇒ Ununoctium (Oganesson).' },
    { level: 'Class 11 NCERT', question: 'General outer electronic configuration of d-block (transition) elements is:', correct: '(n − 1)d^(1–10) ns^(0–2)', distractors: ['ns^2 np^(1–6)', '(n − 2)f^(1–14) ns^2', 'ns^(1–2)'], explanation: 'd-block fills (n−1)d subshells alongside ns.' },
    { level: 'Class 11 NCERT', question: 'Which of the following is a metalloid?', correct: 'Silicon (Si) / Germanium (Ge) / Arsenic (As)', distractors: ['Aluminium (Al)', 'Phosphorus (P)', 'Gallium (Ga)'], explanation: 'B, Si, Ge, As, Sb, Te are borderline metalloids.' },
    { level: 'JEE Main / NDA', question: 'Lanthanoid contraction explains why:', correct: 'Zr (4d) and Hf (5d) have nearly identical atomic radii', distractors: ['Li and Na have equal radii', 'F is larger than Cl', 'He has lowest IE'], explanation: 'Poor 4f shielding shrinks 5d radii down to match 4d congeners.' },
  ];

  // Systematic IUPAC names & periodic classification parameterized buckets
  const b2: RawMcqSpec[] = [];
  const roots = ['nil', 'un', 'bi', 'tri', 'quad', 'pent', 'hex', 'sept', 'oct', 'enn'];
  for (let Z = 101; Z <= 115; Z++) {
    const d1 = Math.floor(Z / 100);
    const d2 = Math.floor((Z % 100) / 10);
    const d3 = Z % 10;
    const raw = `${roots[d1]}${roots[d2]}${roots[d3]}ium`;
    const name = raw.charAt(0).toUpperCase() + raw.slice(1).replace(/ii$/, 'i');
    const sym = `${roots[d1][0].toUpperCase()}${roots[d2][0]}${roots[d3][0]}`;
    b2.push({
      level: 'Class 11 NCERT',
      question: `What is the systematic IUPAC three-letter symbol for element with atomic number Z = ${Z}?`,
      correct: `${sym} (${name})`,
      distractors: [`U${roots[(d2 + 1) % 10][0]}${roots[d3][0]}`, `U${roots[d2][0]}${roots[(d3 + 1) % 10][0]}`, `B${roots[d2][0]}${roots[d3][0]}`],
      explanation: `Digits ${d1}-${d2}-${d3} map to ${roots[d1]}-${roots[d2]}-${roots[d3]} ⇒ ${sym}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  const elems: [number, string, number, number, string][] = [
    [11, 'Na', 3, 1, 's'], [12, 'Mg', 3, 2, 's'], [13, 'Al', 3, 13, 'p'], [14, 'Si', 3, 14, 'p'],
    [15, 'P', 3, 15, 'p'], [16, 'S', 3, 16, 'p'], [17, 'Cl', 3, 17, 'p'], [19, 'K', 4, 1, 's'],
    [20, 'Ca', 4, 2, 's'], [21, 'Sc', 4, 3, 'd'], [24, 'Cr', 4, 6, 'd'], [26, 'Fe', 4, 8, 'd'],
    [29, 'Cu', 4, 11, 'd'], [30, 'Zn', 4, 12, 'd'], [35, 'Br', 4, 17, 'p'],
  ];
  for (const [Z, sym, per, grp, blk] of elems) {
    b3.push({
      level: 'Class 11 NCERT',
      question: `Identify the Period, Group, and Block of element ${sym} (Z = ${Z}):`,
      correct: `Period ${per}, Group ${grp}, ${blk}-block`,
      distractors: [
        `Period ${per + 1}, Group ${grp}, ${blk}-block`,
        `Period ${per}, Group ${grp === 1 ? 2 : grp - 1}, ${blk}-block`,
        `Period ${per}, Group ${grp}, ${blk === 'p' ? 'd' : 'p'}-block`,
      ],
      explanation: `Electronic configuration places Z = ${Z} (${sym}) in Period ${per}, Group ${grp}, ${blk}-block.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  const isoSets: [string[], string, string][] = [
    [['N^(3−)', 'O^(2−)', 'F^−', 'Na^+'], 'N^(3−)', 'Na^+'],
    [['P^(3−)', 'S^(2−)', 'Cl^−', 'K^+'], 'P^(3−)', 'K^+'],
    [['O^(2−)', 'F^−', 'Mg^(2+)', 'Al^(3+)'], 'O^(2−)', 'Al^(3+)'],
    [['S^(2−)', 'Cl^−', 'Ca^(2+)', 'Sc^(3+)'], 'S^(2−)', 'Sc^(3+)'],
  ];
  for (let i = 0; i < 14; i++) {
    const [sp, largest, smallest] = isoSets[i % isoSets.length];
    if (i % 2 === 0) {
      b4.push({
        level: 'JEE Main / NDA',
        question: `(Set ${Math.floor(i / 2) + 1}) Among isoelectronic ions ${sp.join(', ')}, which has the LARGEST radius?`,
        correct: largest,
        distractors: sp.filter((x) => x !== largest),
        explanation: `Smallest nuclear charge Z (most negative anion) yields weakest nuclear pull ⇒ largest radius (${largest}).`,
      });
    } else {
      b4.push({
        level: 'JEE Main / NDA',
        question: `(Set ${Math.floor(i / 2) + 1}) Among isoelectronic ions ${sp.join(', ')}, which has the SMALLEST radius?`,
        correct: smallest,
        distractors: sp.filter((x) => x !== smallest),
        explanation: `Highest nuclear charge Z yields strongest pull ⇒ smallest radius (${smallest}).`,
      });
    }
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const grp = [1, 2, 13, 14, 15, 16, 17][i % 7];
    const name = ['Alkali metals', 'Alkaline earth metals', 'Boron family', 'Carbon family', 'Pnictogens (N family)', 'Chalcogens (O family)', 'Halogens'][i % 7];
    const val = grp <= 2 ? grp : grp - 10;
    b5.push({
      level: 'Class 11 NCERT',
      question: `(Q${Math.floor(i / 7) + 1}) Group ${grp} (${name}) elements have how many valence electrons?`,
      correct: `${val}`,
      distractors: [`${val + 1}`, `${Math.max(1, val - 1)}`, `${8 - val === val ? 2 : 8 - val}`],
      explanation: `Main-group valence electrons equal Group number (or Group − 10 for Groups 13–18) = ${val}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  const iePairs: [string, string, string][] = [
    ['Be', 'B', 'Be (fully filled 2s^2 subshell)'],
    ['N', 'O', 'N (half-filled symmetric 2p^3)'],
    ['Mg', 'Al', 'Mg (fully filled 3s^2 subshell)'],
    ['P', 'S', 'P (half-filled 3p^3 subshell)'],
    ['Ne', 'Na', 'Ne (stable octet)'],
    ['F', 'O', 'F (higher Z_eff in same period)'],
    ['Cl', 'S', 'Cl (higher Z_eff across Period 3)'],
  ];
  for (let i = 0; i < 14; i++) {
    const [a, b, win] = iePairs[i % iePairs.length];
    b6.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 7) + 1}) Which has the HIGHER first ionization enthalpy (IE_1): ${a} or ${b}?`,
      correct: win,
      distractors: [win.startsWith(a) ? b : a, 'Both are equal', 'Cannot be determined'],
      explanation: `Electronic configuration & Z_eff explain why ${win} has higher IE_1.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  const period3Oxides: [string, string][] = [
    ['Na_2O', 'Strongly Basic'], ['MgO', 'Basic'], ['Al_2O_3', 'Amphoteric'],
    ['SiO_2', 'Weakly Acidic'], ['P_4O_(10)', 'Acidic'], ['SO_3', 'Strongly Acidic'], ['Cl_2O_7', 'Most Acidic'],
  ];
  for (let i = 0; i < 14; i++) {
    const [ox, nat] = period3Oxides[i % period3Oxides.length];
    b7.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 7) + 1}) What is the acid–base character of the Period-3 oxide ${ox}?`,
      correct: nat,
      distractors: ['Strongly Basic', 'Amphoteric', 'Neutral', 'Strongly Acidic'].filter((x) => x !== nat).slice(0, 3),
      explanation: `Across Period 3, oxides shift from basic (Na_2O, MgO) → amphoteric (Al_2O_3) → acidic (SiO_2 to Cl_2O_7).`,
    });
  }

  const b8: RawMcqSpec[] = [];
  const trends: [string, string, string][] = [
    ['Atomic radius down a group', 'Increases (new shells added)', 'Decreases'],
    ['Atomic radius across a period (left to right)', 'Decreases (higher Z_eff)', 'Increases'],
    ['Ionization enthalpy across a period (general trend)', 'Increases', 'Decreases'],
    ['Ionization enthalpy down a group', 'Decreases (greater shielding/size)', 'Increases'],
    ['Electronegativity across a period', 'Increases', 'Decreases'],
    ['Electronegativity down a group', 'Decreases', 'Increases'],
    ['Metallic character down a group', 'Increases', 'Decreases'],
  ];
  for (let i = 0; i < 14; i++) {
    const [prop, right, wrong] = trends[i % trends.length];
    b8.push({
      level: 'Class 11 NCERT',
      question: `(Trend ${Math.floor(i / 7) + 1}) How does ${prop} generally vary?`,
      correct: right,
      distractors: [wrong, 'Remains constant', 'Becomes zero'],
      explanation: `Periodic trend: ${prop} ${right.toLowerCase()}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const grp = ['F, Cl, Br, I', 'O, S, Se, Te', 'N, P, As, Sb', 'Li, Na, K, Rb'][i % 4];
    const order = grp.split(', ').reverse().join(' > '); // decreasing EN vs increasing radius
    if (i % 2 === 0) {
      b9.push({
        level: 'JEE Main / NDA',
        question: `(${Math.floor(i / 2) + 1}) Correct order of atomic radius for ${grp} is:`,
        correct: grp.replace(/, /g, ' < '),
        distractors: [order, grp.replace(/, /g, ' = '), `${grp.split(', ')[0]} > others`],
        explanation: `Down any group, adding principal shells increases atomic radius.`,
      });
    } else {
      b9.push({
        level: 'JEE Main / NDA',
        question: `(${Math.floor(i / 2) + 1}) Correct order of electronegativity for ${grp} is:`,
        correct: grp.replace(/, /g, ' > '),
        distractors: [grp.replace(/, /g, ' < '), grp.replace(/, /g, ' = '), 'Reversed at period 3'],
        explanation: `Down a group, increasing size reduces nuclear attraction for bonding electrons.`,
      });
    }
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const sp = ['K^+', 'Ar', 'Cl^−', 'Ca^(2+)'];
    const ion = sp[i % 4];
    b10.push({
      level: 'Class 11 NCERT',
      question: `(Set ${Math.floor(i / 4) + 1}) Which ion is isoelectronic with ${ion} (18 electrons)?`,
      correct: sp[(i + 1) % 4],
      distractors: ['Na^+ (10 e^−)', 'Mg^(2+) (10 e^−)', 'Li^+ (2 e^−)'],
      explanation: `Ar, K^+, Ca^(2+), Cl^−, and S^(2−) all contain 18 electrons.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const anom = [
      ['O vs S (Δ_eg H)', 'S has more negative Δ_eg H than O', 'O is more negative than S'],
      ['F vs Cl (Δ_eg H)', 'Cl has more negative Δ_eg H than F', 'F is more negative than Cl'],
      ['Al vs Ga (atomic radius)', 'Ga (135 pm) is slightly smaller than Al (143 pm)', 'Ga is much larger than Al'],
      ['B vs Al (IE_1)', 'B > Al', 'Al > B'],
      ['Tl vs In (IE_1)', 'Tl has higher IE_1 than In (poor 4f shielding)', 'In > Tl significantly'],
    ];
    const [pair, right, wrong] = anom[i % anom.length];
    b11.push({
      level: 'JEE Advanced',
      question: `(${Math.floor(i / 5) + 1}) Notable periodic anomaly in ${pair}:`,
      correct: right,
      distractors: [wrong, 'Both are identical', 'Violates Mendeleev’s proton count'],
      explanation: `Known NCERT/JEE anomaly: ${right}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const e1 = 500 + i * 50;
    const e2 = 1000 + i * 80;
    const e3 = 6500 + i * 200; // huge jump after 2nd IE -> Group 2!
    b12.push({
      level: 'JEE Main / NDA',
      question: `Successive ionization enthalpies (kJ/mol) of an element X are IE_1 = ${e1}, IE_2 = ${e2}, IE_3 = ${e3}, IE_4 = ${e3 + 1500}. To which group does X belong?`,
      correct: `Group 2 (Alkaline Earth, +2 valence)`,
      distractors: [`Group 1 (+1)`, `Group 13 (+3)`, `Group 17`],
      explanation: `Massive jump between IE_2 and IE_3 shows 2 valence electrons outside a noble gas core ⇒ Group 2.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const cat = 1 + (i % 4);
    b13.push({
      level: 'Class 11 NCERT',
      question: `(${cat}.${i + 1}) For any atom M, compare radii of M^+, M, and M^−:`,
      correct: `r(M^+) < r(M) < r(M^−)`,
      distractors: [`r(M^−) < r(M) < r(M^+)`, `r(M) < r(M^+) < r(M^−)`, `r(M^+) = r(M^−)`],
      explanation: `Cation has higher Z_eff (smaller); anion has extra e^−-e^− repulsion (larger).`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b14.push({
      level: 'Class 11 NCERT',
      question: `(Q${i + 1}) Modern Periodic Law (Henry Moseley, 1913) states that properties of elements are periodic functions of their:`,
      correct: `Atomic numbers (Z)`,
      distractors: [`Atomic masses`, `Neutron counts`, `Densities`],
      explanation: `Moseley proved X-ray frequencies correlate with atomic number Z rather than atomic weight.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const l = ['f-block (Lanthanoids: 4f, Z=58–71)', 'f-block (Actinoids: 5f, Z=90–103)', 'd-block (Group 12: Zn, Cd, Hg)', 's-block (Alkali + Alkaline Earth)', 'p-block (Groups 13–18)'];
    const pick = l[i % l.length];
    b15.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 5) + 1}) Which block/group contains radioactive synthetic actinides starting after Ac (Z=89)?`,
      correct: 'f-block (Actinoids: 5f series, Z = 90–103)',
      distractors: ['d-block 3d series', 'p-block Group 18', 's-block Group 2'],
      explanation: `Actinoids (Th Z=90 to Lr Z=103) fill the 5f subshell.`,
    });
    void pick;
  }
  // Diversify b15 so each question asks a crisp distinct block question
  b15.length = 0;
  const blockQs: [string, string, string[]][] = [
    ['Which series fills the 4f subshell (Z = 58 to 71)?', 'Lanthanoids', ['Actinoids', '3d transition series', 'Chalcogens']],
    ['Which series fills the 5f subshell (Z = 90 to 103)?', 'Actinoids', ['Lanthanoids', '4d series', 'Halogens']],
    ['Why are Zn, Cd, Hg NOT considered typical transition elements?', 'Their d^(10) orbitals are completely filled in ground & common +2 states', ['They are gases', 'They have f-electrons', 'They are non-metals'], ],
    ['Liquid non-metal and liquid metal at room temperature (25°C) are respectively:', 'Bromine (Br_2) and Mercury (Hg)', ['Iodine and Gallium', 'Chlorine and Sodium', 'Bromine and Sodium']],
    ['Which element has the highest density among naturally occurring elements?', 'Osmium (Os) / Iridium (Ir)', ['Lead (Pb)', 'Uranium (U)', 'Gold (Au)']],
    ['Covalent radius vs van der Waals radius of an element satisfies:', 'r_vdW > r_metallic > r_covalent', ['r_covalent > r_vdW', 'All equal', 'r_metallic < r_covalent']],
    ['Second electron gain enthalpy (Δ_eg H_2) of Oxygen (O^− + e^− → O^(2−)) is always:', 'Positive (endothermic due to electrostatic repulsion)', ['Negative (exothermic)', 'Zero', 'Equal to IE_1']],
  ];
  for (let i = 0; i < 14; i++) {
    const [q, a, d] = blockQs[i % blockQs.length];
    b15.push({
      level: i % 3 === 0 ? 'JEE Advanced' : 'JEE Main / NDA',
      question: `(${Math.floor(i / 7) + 1}) ${q}`,
      correct: a,
      distractors: d,
      explanation: `Periodic property concept: ${a}.`,
    });
  }

  return buildChapterBank('qb_per', 'chemistry', 'Periodicity', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_CHEM_CH1TO3: QuestionBankItem[] = [
  ...genMoleConceptBank(),
  ...genAtomBank(),
  ...genPeriodicityBank(),
];
