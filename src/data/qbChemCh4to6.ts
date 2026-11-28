import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, type RawMcqSpec } from './qbGeneratorUtils';

function genBondingBank(): QuestionBankItem[] {
  const vsepr: [string, string, string, string][] = [
    ['CH_4', 'sp^3', 'Tetrahedral (109.5°)', 'Trigonal planar'],
    ['NH_3', 'sp^3', 'Trigonal pyramidal (107°)', 'Tetrahedral (109.5°)'],
    ['H_2O', 'sp^3', 'Bent / V-shaped (104.5°)', 'Linear (180°)'],
    ['BF_3', 'sp^2', 'Trigonal planar (120°)', 'Trigonal pyramidal'],
    ['BeCl_2 (gas)', 'sp', 'Linear (180°)', 'Bent'],
    ['PCl_5', 'sp^3d', 'Trigonal bipyramidal', 'Square pyramidal'],
    ['SF_4', 'sp^3d', 'See-saw (4 BP + 1 LP)', 'Tetrahedral'],
    ['ClF_3', 'sp^3d', 'T-shaped (3 BP + 2 LP)', 'Trigonal planar'],
    ['XeF_2', 'sp^3d', 'Linear (2 BP + 3 LP)', 'Bent'],
    ['SF_6', 'sp^3d^2', 'Octahedral (90°)', 'Trigonal bipyramidal'],
    ['BrF_5', 'sp^3d^2', 'Square pyramidal (5 BP + 1 LP)', 'Trigonal bipyramidal'],
    ['XeF_4', 'sp^3d^2', 'Square planar (4 BP + 2 LP)', 'Tetrahedral'],
    ['IF_7', 'sp^3d^3', 'Pentagonal bipyramidal', 'Octahedral'],
    ['SO_2', 'sp^2', 'Bent / Angular (2 BP + 1 LP)', 'Linear'],
    ['CO_2', 'sp', 'Linear (180°)', 'Bent'],
  ];

  const b1: RawMcqSpec[] = vsepr.map(([mol, hyb, shape, wrong]) => ({
    level: 'Class 11 NCERT',
    question: `What are the hybridization of the central atom and molecular shape of ${mol}?`,
    correct: `${hyb}; ${shape}`,
    distractors: [`sp^3; ${wrong}`, `${hyb}; ${wrong}`, `sp^2; Tetrahedral`],
    explanation: `Steric number and lone pairs via VSEPR give ${hyb} hybridization and ${shape} geometry.`,
  }));

  const mot: [string, string, string][] = [
    ['N_2', '3', 'Diamagnetic'],
    ['O_2', '2', 'Paramagnetic (2 unpaired e^− in π*)'],
    ['O_2^+', '2.5', 'Paramagnetic'],
    ['O_2^−', '1.5', 'Paramagnetic'],
    ['O_2^(2−)', '1', 'Diamagnetic'],
    ['N_2^+', '2.5', 'Paramagnetic'],
    ['CO', '3', 'Diamagnetic'],
    ['NO', '2.5', 'Paramagnetic'],
    ['B_2', '1', 'Paramagnetic (s-p mixing)'],
    ['C_2', '2', 'Diamagnetic (both π bonds)'],
    ['He_2', '0', 'Does not exist (unstable)'],
    ['H_2', '1', 'Diamagnetic'],
    ['F_2', '1', 'Diamagnetic'],
    ['Li_2', '1', 'Diamagnetic'],
  ];

  const b2: RawMcqSpec[] = mot.map(([sp, bo, mag]) => ({
    level: 'JEE Main / NDA',
    question: `Using Molecular Orbital Theory (MOT), what is the bond order of ${sp}?`,
    correct: bo,
    distractors: [bo === '3' ? '2' : '3', bo === '2' ? '1' : '2', bo === '0' ? '1' : '0.5'],
    explanation: `BO = ½(N_b − N_a) = ${bo}; ${sp} is ${mag}.`,
  }));

  const b3: RawMcqSpec[] = mot.map(([sp, bo, mag]) => ({
    level: 'JEE Main / NDA',
    question: `According to Molecular Orbital Theory, what is the magnetic behaviour of ${sp} (BO = ${bo})?`,
    correct: mag,
    distractors: [
      mag.startsWith('Diamagnetic') ? 'Paramagnetic' : 'Diamagnetic',
      'Ferromagnetic',
      'Superconducting',
    ],
    explanation: `In MOT, presence of unpaired electrons in π* or π MOs determines paramagnetism → ${mag}.`,
  }));

  const b4: RawMcqSpec[] = [];
  const dipoles: [string, string, string][] = [
    ['CO_2', 'Zero (symmetrical linear)', 'Non-zero'],
    ['BF_3', 'Zero (symmetrical trigonal planar)', 'Non-zero'],
    ['CCl_4', 'Zero (symmetrical tetrahedral)', 'Non-zero'],
    ['NH_3 vs NF_3', 'NH_3 has MUCH higher dipole moment than NF_3', 'NF_3 > NH_3'],
    ['H_2O', 'Non-zero (1.85 D, bent)', 'Zero'],
    ['cis vs trans 1,2-dichloroethene', 'cis has non-zero μ; trans has zero μ', 'trans > cis'],
    ['CH_4', 'Zero', 'Non-zero'],
    ['BeF_2', 'Zero', 'Non-zero'],
    ['PF_5', 'Zero (symmetrical TBP)', 'Non-zero'],
    ['SF_6', 'Zero (symmetrical octahedral)', 'Non-zero'],
    ['XeF_4', 'Zero (square planar cancellation)', 'Non-zero'],
    ['SO_2', 'Non-zero (bent, ~1.62 D)', 'Zero'],
    ['CHCl_3', 'Non-zero', 'Zero'],
    ['p-dichlorobenzene', 'Zero (opposing C−Cl dipoles cancel)', 'Highest among isomers'],
  ];
  for (const [mol, right, wrong] of dipoles) {
    b4.push({
      level: 'JEE Main / NDA',
      question: `Net molecular dipole moment (μ) of ${mol}:`,
      correct: right,
      distractors: [wrong, 'Infinite', 'Negative'],
      explanation: `Vector sum of bond dipoles and lone-pair dipoles yields: ${right}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  const sigmaPi: [string, number, number][] = [
    ['Ethene (C_2H_4)', 5, 1], ['Ethyne (C_2H_2)', 3, 2], ['Benzene (C_6H_6)', 12, 3],
    ['Tetracyanoethylene C_2(CN)_4', 9, 9], ['Propyne (CH_3−C≡CH)', 6, 2],
    ['1,3-Butadiene (C_4H_6)', 9, 2], ['CO_2', 2, 2], ['HCN', 2, 2],
    ['Methane (CH_4)', 4, 0], ['Ethane (C_2H_6)', 7, 0],
    ['Naphthalene (C_(10)H_8)', 19, 5], ['Propene (C_3H_6)', 8, 1],
    ['Acetic acid (CH_3COOH)', 7, 1], ['Urea (NH_2CONH_2)', 7, 1],
  ];
  for (const [mol, sig, pi] of sigmaPi) {
    b5.push({
      level: 'Class 11 NCERT',
      question: `Count the number of σ and π covalent bonds in ${mol}:`,
      correct: `${sig} σ, ${pi} π`,
      distractors: [`${sig + 1} σ, ${pi} π`, `${sig} σ, ${pi + 1} π`, `${Math.max(1, sig - 1)} σ, ${pi + 2} π`],
      explanation: `Every single bond = 1σ; double = 1σ+1π; triple = 1σ+2π ⇒ ${sig} σ and ${pi} π bonds.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  const fajans: [string, string, string][] = [
    ['LiCl vs NaCl (covalent character)', 'LiCl is MORE covalent (smaller Li^+ has higher polarizing power)', 'NaCl is more covalent'],
    ['AgI vs AgF (covalent character)', 'AgI is most covalent (larger I^− is most polarizable)', 'AgF is most covalent'],
    ['BeCl_2 vs BaCl_2 (ionic vs covalent)', 'BeCl_2 is predominantly covalent; BaCl_2 is ionic', 'BeCl_2 is more ionic'],
    ['FeCl_3 vs FeCl_2 (covalent character)', 'FeCl_3 is more covalent (higher cation charge +3)', 'FeCl_2 is more covalent'],
    ['AlCl_3 vs NaCl (melting point)', 'NaCl has higher m.p. (ionic) than covalent AlCl_3', 'AlCl_3 has higher m.p.'],
    ['SnCl_4 vs SnCl_2 (covalent character)', 'SnCl_4 (+4) is much more covalent than SnCl_2 (+2)', 'SnCl_2 is more covalent'],
    ['CuCl vs NaCl (both r ≈ 96 pm)', 'CuCl is more covalent (pseudo-noble-gas 18 e^− core polarizes strongly)', 'NaCl is more covalent'],
  ];
  for (let i = 0; i < 14; i++) {
    const [pair, right, wrong] = fajans[i % fajans.length];
    b6.push({
      level: 'JEE Main / NDA',
      question: `(Fajan’s Rule ${Math.floor(i / 7) + 1}) Compare ${pair}:`,
      correct: right,
      distractors: [wrong, 'Both are 100% ionic', 'Both are non-polar covalent'],
      explanation: `Fajan’s rules: small/highly charged cation + large/highly charged anion maximize covalent character → ${right}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  const hbonds: [string, string, string][] = [
    ['o-Nitrophenol vs p-Nitrophenol (boiling point)', 'p-Nitrophenol has higher b.p. due to INTERMOLECULAR H-bonding', 'o-Nitrophenol has higher b.p.'],
    ['H_2O vs H_2S (state at 25°C)', 'H_2O is liquid due to strong intermolecular H-bonds; H_2S is gas', 'H_2S has stronger H-bonds'],
    ['NH_3 vs PH_3 (boiling point)', 'NH_3 > PH_3 due to H-bonding in NH_3', 'PH_3 > NH_3'],
    ['Ice vs Liquid Water (density)', 'Ice floats because cage-like H-bonded lattice leaves open voids', 'Ice has tighter packing'],
    ['o-Nitrophenol (steam volatility)', 'Steam volatile due to INTRAMOLECULAR H-bonding', 'Non-volatile due to ionic bonds'],
    ['HF vs HCl (boiling point)', 'HF (~19.5°C) >> HCl (−85°C) due to intermolecular H-bonding', 'HCl > HF'],
    ['Dimeric Acetic acid in vapour/benzene', 'Forms cyclic dimer via two intermolecular H-bonds', 'Monomeric due to zero H-bonding'],
  ];
  for (let i = 0; i < 14; i++) {
    const [topic, right, wrong] = hbonds[i % hbonds.length];
    b7.push({
      level: 'Class 11 NCERT',
      question: `(H-bonding ${Math.floor(i / 7) + 1}) Explain ${topic}:`,
      correct: right,
      distractors: [wrong, 'Caused by ionic lattice energy', 'Caused by coordinate metallic bond'],
      explanation: `Hydrogen bonding governs physical states, boiling points, and volatility → ${right}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const angles = [
      ['CH_4', '109.5°', '120°'], ['NH_3', '107°', '109.5°'], ['H_2O', '104.5°', '180°'],
      ['BF_3', '120°', '109.5°'], ['BeCl_2', '180°', '120°'], ['SF_6', '90°', '109.5°'],
      ['NO_2^+', '180° (sp)', '120°'],
    ];
    const [m, a, w] = angles[i % angles.length];
    b8.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 7) + 1}) What is the bond angle in ${m}?`,
      correct: a,
      distractors: [w, '60°', '135°'],
      explanation: `By VSEPR lone-pair–bond-pair repulsion, ${m} has bond angle ${a}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const formal: [string, string][] = [
      ['Central O in Ozone (O_3)', '+1'], ['Single-bonded terminal O in O_3', '−1'],
      ['Double-bonded terminal O in O_3', '0'], ['S in H_2SO_4 (with two S=O)', '0'],
      ['C in CO_3^(2−)', '0'], ['N in NH_4^+', '+1'], ['O in CO (triple bond)', '+1'],
    ];
    const [atom, fc] = formal[i % formal.length];
    b9.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 7) + 1}) Formal charge on ${atom} in its standard Lewis structure is:`,
      correct: fc,
      distractors: ['+2', '−2', fc === '0' ? '+1' : '0'].slice(0, 3),
      explanation: `FC = Valence e^− − Non-bonding e^− − ½(Bonding e^−) = ${fc}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const ions: [string, string][] = [
      ['CO_3^(2−)', 'sp^2 (Trigonal planar)'], ['NH_4^+', 'sp^3 (Tetrahedral)'],
      ['NO_3^−', 'sp^2 (Trigonal planar)'], ['NO_2^+', 'sp (Linear)'],
      ['SO_4^(2−)', 'sp^3 (Tetrahedral)'], ['ICl_4^−', 'sp^3d^2 (Square planar)'],
      ['I_3^−', 'sp^3d (Linear)'],
    ];
    const [ion, ans] = ions[i % ions.length];
    b10.push({
      level: 'JEE Advanced',
      question: `(${Math.floor(i / 7) + 1}) Hybridization and geometry of the polyatomic ion ${ion} are:`,
      correct: ans,
      distractors: ['sp^3d (See-saw)', 'sp^2 (Bent)', 'sp^3 (Trigonal pyramidal)'].filter((x) => x !== ans).slice(0, 3),
      explanation: `Counting valence electrons & steric number gives ${ans}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const octets: [string, string][] = [
      ['BF_3 / BeCl_2 / AlCl_3', 'Incomplete octet (< 8 e^− on central atom)'],
      ['SF_6 / PCl_5 / IF_7', 'Expanded octet (> 8 e^− using d-orbitals)'],
      ['NO / NO_2 / ClO_2', 'Odd-electron molecules (paramagnetic)'],
      ['CO_2 / CH_4 / NH_3', 'Follow octet rule strictly (8 valence e^−)'],
    ];
    const [m, reason] = octets[i % octets.length];
    b11.push({
      level: 'Class 11 NCERT',
      question: `(Octet Check ${Math.floor(i / 4) + 1}) Species ${m} exemplify:`,
      correct: reason,
      distractors: [
        'Ionic crystal defects',
        'Metallic bonding',
        'Nuclear fission',
      ],
      explanation: `Class 11 NCERT Octet Rule exceptions: ${m} show ${reason.toLowerCase()}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const res = [
      ['CO_3^(2−)', '1.33 (4/3)'], ['Benzene C−C bond order', '1.5'],
      ['SO_4^(2−) S−O bond order', '1.5 (6/4)'], ['PO_4^(3−) P−O bond order', '1.25 (5/4)'],
      ['ClO_4^− Cl−O bond order', '1.75 (7/4)'], ['NO_3^− N−O bond order', '1.33 (4/3)'],
      ['O_3 O−O bond order', '1.5'],
    ];
    const [sp, bo] = res[i % res.length];
    b12.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 7) + 1}) Average resonance bond order in ${sp} is:`,
      correct: bo,
      distractors: ['1.0', '2.0', '3.0'],
      explanation: `Resonance BO = (Total bonds around peripheral atom)/(Resonating σ positions) = ${bo}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const lat = [
      ['MgO vs NaCl (Lattice enthalpy)', 'MgO >> NaCl (product q_1 q_2 is 4× larger)', 'NaCl > MgO'],
      ['LiF vs LiI (Lattice enthalpy)', 'LiF > LiI (smaller F^− reduces interionic distance)', 'LiI > LiF'],
      ['NaF vs NaCl (Lattice enthalpy)', 'NaF > NaCl', 'NaCl > NaF'],
      ['CaO vs KCl (Lattice enthalpy)', 'CaO >> KCl (+2/−2 vs +1/−1)', 'KCl > CaO'],
    ];
    const [cmp, right, wrong] = lat[i % lat.length];
    b13.push({
      level: 'JEE Main / NDA',
      question: `(Lattice Energy ${Math.floor(i / 4) + 1}) Compare ${cmp}:`,
      correct: right,
      distractors: [wrong, 'Equal lattice energies', 'Zero lattice energy'],
      explanation: `Lattice energy U ∝ |q_1 q_2| / (r_+ + r_−) ⇒ ${right}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const isost: [string, string][] = [
      ['CO_2 and N_2O', 'Both 16 valence e^− and linear'],
      ['BF_3 and NO_3^−', 'Both 24 valence e^− and trigonal planar'],
      ['CH_4 and NH_4^+', 'Both 8 valence e^− and tetrahedral'],
      ['SO_2 and O_3', 'Both 18 valence e^− and bent'],
    ];
    const [pair, desc] = isost[i % isost.length];
    b14.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) Why are ${pair} called isostructural?`,
      correct: desc,
      distractors: ['They have different geometries', 'One is ionic, one covalent', 'They differ in atom count'],
      explanation: `Same number of valence electrons & atoms gives identical VSEPR geometry: ${desc}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'According to VSEPR theory, strength of electron-pair repulsion follows:', correct: 'LP–LP > LP–BP > BP–BP', distractors: ['BP–BP > LP–BP > LP–LP', 'LP–BP > LP–LP > BP–BP', 'All repulsions are equal'], explanation: 'Lone pairs occupy wider angular volume than shared bonding pairs.' },
    { level: 'JEE Main / NDA', question: 'Why is the axial P−Cl bond longer than equatorial P−Cl bonds in PCl_5?', correct: 'Axial pairs suffer 3 repulsions at 90°, whereas equatorial pairs suffer only 2 at 90°', distractors: ['Axial Cl atoms are heavier', 'Equatorial bonds are π bonds', 'PCl_5 is octahedral'], explanation: 'Greater 90° repulsion elongates axial bonds (240 pm vs 202 pm).' },
    { level: 'JEE Advanced', question: 'Which compound exhibits Back Bonding (pπ–dπ / pπ–pπ) reducing Lewis acidity in BX_3?', correct: 'BF_3 (strongest 2p–2p π back bonding → weakest Lewis acid among BX_3)', distractors: ['BI_3 (weakest Lewis acid)', 'All BX_3 equal', 'BCl_3 has no back bonding'], explanation: 'Lewis acidity order: BF_3 < BCl_3 < BBr_3 < BI_3 because 2p–2p overlap is strongest in BF_3.' },
    { level: 'JEE Main / NDA', question: 'Which overlap ALWAYS gives zero (non-bonding) net overlap along the internuclear z-axis?', correct: 's + p_x (or s + d_xy)', distractors: ['s + p_z', 'p_z + p_z', 'p_x + p_x (π)'], explanation: 'Symmetric s and antisymmetric p_x lobes cancel equally along z-axis.' },
    { level: 'Class 11 NCERT', question: 'In sp^3, sp^2, and sp hybridizations, percentage s-character is respectively:', correct: '25%, 33.3%, 50%', distractors: ['50%, 33.3%, 25%', '20%, 25%, 50%', '75%, 66.7%, 50%'], explanation: 'Higher s-character pulls electrons closer to nucleus (higher electronegativity & shorter bonds).' },
  ];
  for (let i = 0; i < 9; i++) {
    const k = 1 + i;
    b15.push({
      level: 'Class 11 NCERT',
      question: `(Set ${k}) How many lone pairs sit on the central Xe atom in XeF_4?`,
      correct: `2 lone pairs (and 4 bond pairs)`,
      distractors: [`1 lone pair`, `0 lone pairs`, `3 lone pairs`],
      explanation: `Xe (8 valence e^−) uses 4 for F bonds, leaving 4 e^− = 2 lone pairs.`,
    });
  }

  return buildChapterBank('qb_bnd', 'chemistry', 'Chemical Bonding', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genChemThermoBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const q = 100 + i * 25;
    const w = 40 + (i % 5) * 15; // system absorbs q (+q) and work done BY system (-w in IUPAC ΔU = q + w!)
    b1.push({
      level: 'Class 11 NCERT',
      question: `A system absorbs ${q} J of heat and does ${w} J of work on surroundings. Using IUPAC convention (ΔU = q + w), ΔU is:`,
      correct: `+${q - w} J`,
      distractors: [`+${q + w} J`, `−${q - w} J`, `+${q} J`],
      explanation: `In IUPAC Chemistry, heat absorbed q = +${q} J and work done by system w = −${w} J ⇒ ΔU = ${q} − ${w} = +${q - w} J.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const dng = [-2, -1, 0, 1, 2][i % 5];
    const rxns: Record<number, string> = {
      [-2]: 'N_2(g) + 3H_2(g) → 2NH_3(g)',
      [-1]: '2SO_2(g) + O_2(g) → 2SO_3(g)',
      0: 'H_2(g) + I_2(g) → 2HI(g)',
      1: 'PCl_5(g) → PCl_3(g) + Cl_2(g)',
      2: 'C_2H_6(g) → C_2H_4(g) + H_2(g)? No Δn=1! Let 2NH_3(g) → N_2(g) + 3H_2(g)',
    };
    const rxn = dng === 2 ? '2NH_3(g) → N_2(g) + 3H_2(g)' : rxns[dng];
    b2.push({
      level: 'JEE Main / NDA',
      question: `(Set ${Math.floor(i / 5) + 1}) For ${rxn}, what is ΔH − ΔU = Δn_g RT?`,
      correct: dng === 0 ? '0 (ΔH = ΔU)' : `${dng} RT`,
      distractors: [`${dng + 1} RT`, `${dng - 1} RT`, `${-dng} RT`].filter((x) => x !== (dng === 0 ? '0 (ΔH = ΔU)' : `${dng} RT`)).slice(0, 3),
      explanation: `Δn_g = n_g(products) − n_g(reactants) = ${dng} ⇒ ΔH − ΔU = ${dng} RT.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const dH = -(40 + i * 10); // kJ/mol
    const dS = -100; // J/(mol·K) = -0.1 kJ/(mol·K)
    const T = 300;
    const dG = dH - T * (dS / 1000); // dH + 30
    b3.push({
      level: 'JEE Main / NDA',
      question: `For a reaction at 300 K, ΔH = ${dH} kJ/mol and ΔS = −100 J/(mol·K). Calculate ΔG:`,
      correct: `${dG} kJ/mol (${dG < 0 ? 'Spontaneous' : 'Non-spontaneous'})`,
      distractors: [`${dH - 30} kJ/mol`, `${dH + 30000} kJ/mol`, `${dH} kJ/mol`],
      explanation: `ΔG = ΔH − TΔS = ${dH} − 300(−0.100) = ${dH} + 30 = ${dG} kJ/mol.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dH = 30 + i * 10; // + kJ = 30000 J
    const dS = 100; // + J/K -> T_eq = dH*1000/dS = 300 + i*100 K
    const Teq = (dH * 1000) / dS;
    b4.push({
      level: 'JEE Main / NDA',
      question: `A reaction has ΔH = +${dH} kJ/mol and ΔS = +100 J/(mol·K). Above what temperature T does it become spontaneous (ΔG < 0)?`,
      correct: `${Teq} K`,
      distractors: [`${Teq / 2} K`, `${Teq + 100} K`, `Spontaneous at all T`],
      explanation: `ΔG = 0 at T_eq = ΔH/ΔS = ${dH * 1000}/100 = ${Teq} K; since ΔH > 0, ΔS > 0, spontaneous above ${Teq} K.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  const signCases: [string, string, string, string][] = [
    ['ΔH < 0 and ΔS > 0', 'Spontaneous at ALL temperatures', 'Non-spontaneous at all T', 'Spontaneous only at low T'],
    ['ΔH > 0 and ΔS < 0', 'Non-spontaneous at ALL temperatures', 'Spontaneous at all T', 'Spontaneous at high T'],
    ['ΔH < 0 and ΔS < 0', 'Spontaneous at LOW temperatures (T < ΔH/ΔS)', 'Spontaneous at high T', 'Always spontaneous'],
    ['ΔH > 0 and ΔS > 0', 'Spontaneous at HIGH temperatures (T > ΔH/ΔS)', 'Spontaneous at low T', 'Never spontaneous'],
  ];
  for (let i = 0; i < 14; i++) {
    const [cond, right, w1, w2] = signCases[i % 4];
    b5.push({
      level: 'Class 11 NCERT',
      question: `(Case ${Math.floor(i / 4) + 1}) For a process with ${cond}, what does ΔG = ΔH − TΔS predict?`,
      correct: right,
      distractors: [w1, w2, 'ΔG is always zero'],
      explanation: `Checking the sign of ΔG = ΔH − TΔS for ${cond} gives: ${right}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const P = 2 + (i % 5); // atm
    const dV = 3 + (i % 4); // L -> W = -P dV L·atm
    b6.push({
      level: 'Class 11 NCERT',
      question: `A gas expands against a constant external pressure of ${P} atm by ΔV = +${dV} L. Work w (in L·atm, IUPAC sign) is:`,
      correct: `−${P * dV} L·atm`,
      distractors: [`+${P * dV} L·atm`, `−${P + dV} L·atm`, `0 L·atm`],
      explanation: `w = −P_ext ΔV = −(${P})(+${dV}) = −${P * dV} L·atm (1 L·atm ≈ 101.3 J).`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const ext = [
      ['Volume (V)', 'Extensive', 'Intensive'],
      ['Enthalpy (H)', 'Extensive', 'Intensive'],
      ['Entropy (S)', 'Extensive', 'Intensive'],
      ['Density (ρ)', 'Intensive', 'Extensive'],
      ['Temperature (T)', 'Intensive', 'Extensive'],
      ['Molarity (M)', 'Intensive', 'Extensive'],
      ['Gibbs Free Energy (G)', 'Extensive', 'Intensive'],
    ];
    const [prop, right, wrong] = ext[i % ext.length];
    b7.push({
      level: 'Class 11 NCERT',
      question: `(Set ${Math.floor(i / 7) + 1}) Classify the thermodynamic property: ${prop}:`,
      correct: `${right} property`,
      distractors: [`${wrong} property`, 'Path function', 'Dimensionless ratio'],
      explanation: `${prop} is an ${right.toLowerCase()} property (${right === 'Extensive' ? 'depends on quantity of matter' : 'independent of system size'}).`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dHvap = 30 + i * 2; // kJ/mol -> 30000 + 2000*i J
    const Tb = 300 + i * 10; // K
    const dS = ((dHvap * 1000) / Tb).toFixed(1);
    b8.push({
      level: 'JEE Main / NDA',
      question: `If ΔH_vap of a liquid is ${dHvap} kJ/mol at its normal boiling point ${Tb} K, ΔS_vap (in J/mol·K) is:`,
      correct: `${dS} J/mol·K`,
      distractors: [`${(Number(dS) / 10).toFixed(1)} J/mol·K`, `${dHvap} J/mol·K`, `${(Number(dS) * 2).toFixed(1)} J/mol·K`],
      explanation: `At phase equilibrium ΔG = 0 ⇒ ΔS_vap = ΔH_vap / T_b = ${dHvap * 1000}/${Tb} = ${dS} J/mol·K.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const a = 100 + i * 20;
    const b = 50 + i * 10;
    b9.push({
      level: 'Class 11 NCERT',
      question: `By Hess's Law, if A → B has ΔH_1 = −${a} kJ and B → C has ΔH_2 = −${b} kJ, then ΔH for C → A is:`,
      correct: `+${a + b} kJ`,
      distractors: [`−${a + b} kJ`, `−${a - b} kJ`, `+${a - b} kJ`],
      explanation: `A → C has ΔH = −(${a + b}) kJ; reversing to C → A flips sign to +${a + b} kJ.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = [10, 100, 1000, 0.1][i % 4];
    const logk = [1, 2, 3, -1][i % 4];
    b10.push({
      level: 'JEE Main / NDA',
      question: `(Set ${Math.floor(i / 4) + 1}) For an equilibrium with K_eq = ${k} at temperature T, standard free energy ΔG° equals:`,
      correct: `${-2.303 * logk} RT`,
      distractors: [`${2.303 * logk} RT`, `0`, `−${k} RT`],
      explanation: `ΔG° = −2.303 RT log_10(K) = −2.303 RT (${logk}) = ${-2.303 * logk} RT.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const beR = 400 + i * 10; // reactants bond enthalpies
    const beP = 480 + i * 10; // products bond enthalpies -> ΔH = BE(reactants) - BE(products) = -80 kJ
    b11.push({
      level: 'JEE Main / NDA',
      question: `If total bond enthalpy of reactants is ${beR} kJ and products is ${beP} kJ, enthalpy of reaction ΔH is:`,
      correct: `−80 kJ (Exothermic)`,
      distractors: [`+80 kJ (Endothermic)`, `+${beR + beP} kJ`, `−${beR + beP} kJ`],
      explanation: `ΔH_rxn = Σ BE(reactants) − Σ BE(products) = ${beR} − ${beP} = −80 kJ.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const f = ['O_2(g)', 'N_2(g)', 'C(graphite)', 'Br_2(l)', 'I_2(s)', 'H_2(g)', 'S_8(rhombic)'][i % 7];
    b12.push({
      level: 'Class 11 NCERT',
      question: `(Set ${Math.floor(i / 7) + 1}) Standard enthalpy of formation Δ_f H° of ${f} at 298 K and 1 bar is defined as:`,
      correct: `0 kJ/mol`,
      distractors: [`+298 kJ/mol`, `−100 kJ/mol`, `+8.314 kJ/mol`],
      explanation: `Reference standard state elements (${f}) have Δ_f H° = 0 by convention.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 1 + (i % 4);
    b13.push({
      level: 'JEE Main / NDA',
      question: `During isothermal reversible expansion of ${n} mol ideal gas from V to 10V at 300 K, work w (IUPAC) is:`,
      correct: `−${n * 2.303} R(300)`,
      distractors: [`+${n * 2.303} R(300)`, `0`, `−${n * 300} R`],
      explanation: `w = −2.303 nRT log_10(V_2/V_1) = −2.303(${n})R(300) log_10(10) = −${n * 2.303} R(300).`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dS = [
      ['2NH_3(g) → N_2(g) + 3H_2(g)', '+ve (2 mol gas → 4 mol gas)'],
      ['H_2O(l) → H_2O(s) (Freezing)', '−ve (more ordered solid)'],
      ['Sublimation: I_2(s) → I_2(g)', '+ve (solid → disordered gas)'],
      ['Condensation: Steam → Water', '−ve (gas → liquid)'],
      ['Dissolution of NaCl(s) in water', '+ve (ions disperse)'],
    ];
    const [rxn, sign] = dS[i % dS.length];
    b14.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 5) + 1}) Predict the sign of entropy change ΔS for: ${rxn}:`,
      correct: sign,
      distractors: [
        sign.startsWith('+') ? '−ve (entropy decreases)' : '+ve (entropy increases)',
        'Always zero',
        'Undefined',
      ],
      explanation: `Entropy tracks molecular disorder and gaseous moles: ${sign}.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Third Law of Thermodynamics states that at 0 K, the entropy of a perfectly crystalline pure substance is:', correct: 'Zero', distractors: ['Infinity', 'Equal to R', 'Negative'], explanation: 'Absolute entropy S → 0 as T → 0 K for a perfect crystal.' },
    { level: 'JEE Main / NDA', question: 'Bomb calorimeter measures heat at constant volume, directly giving:', correct: 'ΔU (Internal energy change)', distractors: ['ΔH directly', 'ΔG', 'ΔS'], explanation: 'Rigid steel bomb keeps ΔV = 0 ⇒ q_v = ΔU.' },
    { level: 'JEE Advanced', question: 'For neutralization of a strong acid and strong base (e.g. HCl + NaOH) in dilute solution, ΔH_neut is always near:', correct: '−57.1 kJ/mol', distractors: ['−100 kJ/mol', '+57.1 kJ/mol', '−10 kJ/mol'], explanation: 'All strong acids & bases ionize completely, so the net reaction is always H^+ + OH^− → H_2O (−57.1 kJ/mol).' },
    { level: 'JEE Main / NDA', question: 'For a spontaneous process in an ISOLATED system, which holds strictly?', correct: 'ΔS_total > 0', distractors: ['ΔS_total < 0', 'ΔU > 0', 'ΔH > 0'], explanation: 'Second Law: entropy of the universe (or isolated system) increases for spontaneous processes.' },
    { level: 'JEE Advanced', question: 'Enthalpy of neutralization of HF + NaOH is MORE negative (~ −68.6 kJ/mol) than −57.1 kJ/mol because:', correct: 'High hydration enthalpy of tiny F^− ion releases extra heat', distractors: ['HF is a strong acid', 'NaF precipitates', 'H^+ reacts faster'], explanation: 'Small F^− has very exothermic hydration overriding HF partial ionization.' },
  ];
  for (let i = 0; i < 9; i++) {
    const k = 2 + i;
    b15.push({
      level: 'JEE Main / NDA',
      question: `If C(s) + O_2(g) → CO_2(g) releases 393.5 kJ/mol, heat released by burning ${k} moles of carbon completely is:`,
      correct: `${(393.5 * k).toFixed(1)} kJ`,
      distractors: [`${(393.5 / k).toFixed(1)} kJ`, `393.5 kJ`, `${(393.5 * (k + 1)).toFixed(1)} kJ`],
      explanation: `Enthalpy is extensive: ${k} × 393.5 = ${(393.5 * k).toFixed(1)} kJ.`,
    });
  }

  return buildChapterBank('qb_cth', 'chemistry', 'Chemical Thermodynamics', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genEquilibriumBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const ph = 1 + (i % 6);
    b1.push({
      level: 'Class 11 NCERT',
      question: `What is the pH of a 10^(−${ph}) M strong monoprotic acid HCl solution at 25°C?`,
      correct: `${ph}`,
      distractors: [`${14 - ph}`, `${ph + 1}`, `${Math.max(0, ph - 1)}`],
      explanation: `[H^+] = 10^(−${ph}) M ⇒ pH = −log_10(10^(−${ph})) = ${ph}.`,
    });
  }

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const exp = 1 + (i % 5);
    const pH = 14 - exp;
    b2.push({
      level: 'Class 11 NCERT',
      question: `What is the pH of a 10^(−${exp}) M strong base NaOH solution at 298 K (K_w = 10^(−14))?`,
      correct: `${pH}`,
      distractors: [`${exp}`, `${7 + exp}`, `${pH - 1}`],
      explanation: `pOH = ${exp} ⇒ pH = 14 − ${exp} = ${pH}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const pka = 3 + (i % 4);
    const concExp = 1 + (i % 3); // C = 10^-concExp M -> pH = 0.5*(pKa - log C) = 0.5*(pKa + concExp)
    const ph = 0.5 * (pka + concExp);
    b3.push({
      level: 'JEE Main / NDA',
      question: `Find the pH of a 10^(−${concExp}) M weak acid HA solution with pK_a = ${pka}:`,
      correct: `${ph}`,
      distractors: [`${pka}`, `${concExp}`, `${pka + concExp}`],
      explanation: `Weak acid formula: pH = ½(pK_a − log C) = ½(${pka} + ${concExp}) = ${ph}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pka = 4 + (i % 3); // say pKa = 4.74 or integer
    const ratio = [1, 10, 0.1, 100][i % 4];
    const logR = [0, 1, -1, 2][i % 4];
    b4.push({
      level: 'JEE Main / NDA',
      question: `In an acidic buffer (pK_a = ${pka}) where [Salt]/[Acid] = ${ratio}, the pH is:`,
      correct: `${pka + logR}`,
      distractors: [`${pka - logR}`, `${14 - pka - logR}`, `${pka}`].filter((x) => x !== `${pka + logR}`).concat([`${pka + 3}`]).slice(0, 3),
      explanation: `Henderson-Hasselbalch: pH = pK_a + log_10([Salt]/[Acid]) = ${pka} + (${logR}) = ${pka + logR}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const types: [string, string][] = [
      ['AB (e.g. AgCl)', 's^2'],
      ['AB_2 / A_2B (e.g. CaF_2, Ag_2CrO_4)', '4s^3'],
      ['AB_3 / A_3B (e.g. Fe(OH)_3)', '27s^4'],
      ['A_2B_3 (e.g. Bi_2S_3)', '108s^5'],
    ];
    const [t, ksp] = types[i % 4];
    b5.push({
      level: 'JEE Main / NDA',
      question: `(Set ${Math.floor(i / 4) + 1}) For a sparingly soluble salt of type ${t} with molar solubility s, K_sp equals:`,
      correct: ksp,
      distractors: ['s^2', '4s^3', '27s^4', '108s^5'].filter((x) => x !== ksp),
      explanation: `For A_x B_y: K_sp = x^x y^y s^(x+y) = ${ksp}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const acids: [string, string][] = [
      ['H_2O', 'OH^−'], ['NH_4^+', 'NH_3'], ['H_2SO_4', 'HSO_4^−'],
      ['HCO_3^−', 'CO_3^(2−)'], ['HCl', 'Cl^−'], ['CH_3COOH', 'CH_3COO^−'], ['H_3O^+', 'H_2O'],
    ];
    const [ac, base] = acids[i % acids.length];
    b6.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 7) + 1}) What is the conjugate base of Brønsted–Lowry acid ${ac}?`,
      correct: base,
      distractors: [`H^+${ac}`, `${ac}^+`, 'H_2O'].filter((x) => x !== base).slice(0, 3),
      explanation: `Conjugate base = Acid minus one H^+ ⇒ ${base}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const lewis = ['BF_3', 'AlCl_3', 'FeCl_3', 'H^+', 'Ag^+'];
    const base = ['NH_3', 'H_2O', 'OH^−', 'Cl^−', 'CN^−'];
    if (i % 2 === 0) {
      b7.push({
        level: 'Class 11 NCERT',
        question: `(${Math.floor(i / 2) + 1}) Which species acts as a Lewis ACID (electron-pair acceptor)?`,
        correct: lewis[i % 5],
        distractors: base.slice(0, 3),
        explanation: `${lewis[i % 5]} is electron-deficient and accepts a lone pair ⇒ Lewis acid.`,
      });
    } else {
      b7.push({
        level: 'Class 11 NCERT',
        question: `(${Math.floor(i / 2) + 1}) Which species acts as a Lewis BASE (electron-pair donor)?`,
        correct: base[i % 5],
        distractors: lewis.slice(0, 3),
        explanation: `${base[i % 5]} donates a lone pair of electrons ⇒ Lewis base.`,
      });
    }
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const kc = 4 + i * 2;
    b8.push({
      level: 'Class 11 NCERT',
      question: `If equilibrium constant for A ⇌ B is K_c = ${kc}, what is K_c for the reverse reaction B ⇌ A?`,
      correct: `1 / ${kc}`,
      distractors: [`−${kc}`, `${kc}^2`, `√${kc}`],
      explanation: `Reversing an equilibrium inverts K: K_rev = 1 / K_fwd = 1/${kc}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k1 = 2 + (i % 5);
    const k2 = 3 + (i % 4);
    b9.push({
      level: 'JEE Main / NDA',
      question: `If K_1 = ${k1} for A ⇌ B and K_2 = ${k2} for B ⇌ C, then K for the overall reaction A ⇌ C is:`,
      correct: `${k1 * k2}`,
      distractors: [`${k1 + k2}`, `${k2 - k1}`, `${k1}/${k2}`],
      explanation: `Adding two chemical equations multiplies their equilibrium constants: K = K_1 × K_2 = ${k1 * k2}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const cases: [string, string][] = [
      ['Q_c < K_c', 'Reaction proceeds FORWARD (towards products)'],
      ['Q_c > K_c', 'Reaction proceeds BACKWARD (towards reactants)'],
      ['Q_c = K_c', 'System is at dynamic equilibrium'],
      ['Adding inert gas at constant VOLUME', 'Equilibrium position remains UNCHANGED'],
      ['Adding a positive catalyst', 'Equilibrium reached FASTER, K_eq unchanged'],
      ['Increasing T in an EXOTHERMIC equilibrium', 'Shifts BACKWARD; K decreases'],
      ['Increasing pressure on N_2 + 3H_2 ⇌ 2NH_3', 'Shifts FORWARD (fewer gas moles: 4 → 2)'],
    ];
    const [q, a] = cases[i % cases.length];
    b10.push({
      level: 'Class 11 NCERT',
      question: `(Le Chatelier ${Math.floor(i / 7) + 1}) What happens when ${q}?`,
      correct: a,
      distractors: [
        'K_eq doubles instantaneously',
        'Reaction stops completely',
        'Mass conservation breaks',
      ],
      explanation: `Equilibrium & Le Chatelier's principle: ${a}.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const salts: [string, string][] = [
      ['CH_3COONa (Weak Acid + Strong Base)', 'Basic (pH > 7)'],
      ['NH_4Cl (Strong Acid + Weak Base)', 'Acidic (pH < 7)'],
      ['NaCl / KNO_3 (Strong Acid + Strong Base)', 'Neutral (pH = 7)'],
      ['Na_2CO_3 (H_2CO_3 + NaOH)', 'Basic (pH > 7)'],
    ];
    const [salt, ans] = salts[i % salts.length];
    b11.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 4) + 1}) An aqueous solution of ${salt} is:`,
      correct: ans,
      distractors: ['Basic (pH > 7)', 'Acidic (pH < 7)', 'Neutral (pH = 7)', 'Strongly oxidizing'].filter((x) => x !== ans).slice(0, 3),
      explanation: `The stronger parent dictates salt hydrolysis pH → ${ans}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const alpha = [0.01, 0.02, 0.05, 0.1][i % 4];
    const c = 0.1;
    const ka = (c * alpha * alpha).toExponential(1);
    b12.push({
      level: 'JEE Main / NDA',
      question: `(Set ${Math.floor(i / 4) + 1}) A 0.1 M weak acid is ${alpha * 100}% dissociated (α = ${alpha}). Using Ostwald's dilution law, K_a ≈ C α^2 is:`,
      correct: ka,
      distractors: [`${alpha}`, `${(c * alpha).toExponential(1)}`, `${(alpha * alpha).toExponential(1)}`],
      explanation: `K_a = C α^2/(1 − α) ≈ 0.1 × (${alpha})^2 = ${ka}.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 5);
    b13.push({
      level: 'JEE Main / NDA',
      question: `If an equilibrium equation with constant K = ${n} is multiplied throughout by factor 2, the new equilibrium constant becomes:`,
      correct: `${n * n} (= K^2)`,
      distractors: [`${2 * n}`, `√${n}`, `${n}`],
      explanation: `Multiplying stoichiometric coefficients by factor m raises K to power m: K' = K^2 = ${n * n}.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b14.push({
      level: 'JEE Main / NDA',
      question: `For K_p = K_c (RT)^(Δn_g), when is K_p numerically EQUAL to K_c at any temperature T (case ${i + 1})?`,
      correct: `When Δn_g = 0 (e.g. H_2 + I_2 ⇌ 2HI)`,
      distractors: [`When Δn_g = 1`, `Only at T = 0 K`, `Never`],
      explanation: `(RT)^0 = 1 ⇒ K_p = K_c iff Δn_g = 0.`,
    });
  }

  const b15: RawMcqSpec[] = [
    { level: 'JEE Advanced', question: 'What is the pH of a 10^(−8) M HCl aqueous solution at 25°C?', correct: '6.98 (just below 7)', distractors: ['8.0', '7.00', '6.0'], explanation: 'Must include water auto-ionization [H^+] from H_2O ≈ 10^(−7) M ⇒ [H^+]_total ≈ 1.05×10^(−7) M ⇒ pH ≈ 6.98.' },
    { level: 'JEE Advanced', question: 'Ionic product of water K_w at 90°C increases to ~10^(−12). Neutral water at 90°C has pH:', correct: '6.0 (neutral)', distractors: ['7.0', '8.0', 'Acidic with pH 6'], explanation: '[H^+] = [OH^−] = √(10^(−12)) = 10^(−6) M ⇒ pH = 6, still strictly neutral.' },
    { level: 'JEE Main / NDA', question: 'Precipitation of an electrolyte occurs in solution only when:', correct: 'Ionic product Q_ip > K_sp', distractors: ['Q_ip < K_sp', 'Q_ip = K_sp', 'pH = 7'], explanation: 'Supersaturated condition Q_ip > K_sp triggers precipitation.' },
    { level: 'JEE Main / NDA', question: 'Adding CH_3COONa to CH_3COOH suppresses acetic acid ionization due to:', correct: 'Common Ion Effect', distractors: ['Tyndall Effect', 'Joule-Thomson Effect', 'Photoelectric Effect'], explanation: 'Extra CH_3COO^− pushes CH_3COOH ⇌ H^+ + CH_3COO^− backward.' },
    { level: 'JEE Advanced', question: 'Solubility of AgCl in 0.1 M NaCl solution (given K_sp(AgCl) = 1.6 × 10^(−10)) is:', correct: '1.6 × 10^(−9) M', distractors: ['1.26 × 10^(−5) M', '1.6 × 10^(−10) M', '0.1 M'], explanation: 's(s + 0.1) ≈ 0.1 s = 1.6×10^(−10) ⇒ s = 1.6×10^(−9) M.' },
  ];
  for (let i = 0; i < 9; i++) {
    const kspExp = 10 + (i % 3) * 2; // Ksp = 10^-10, -12, -14 -> pure water s = 10^-(kspExp/2)
    b15.push({
      level: 'Class 11 NCERT',
      question: `If K_sp of a salt MX is 10^(−${kspExp}) at 298 K, its molar solubility in pure water is:`,
      correct: `10^(−${kspExp / 2}) M`,
      distractors: [`10^(−${kspExp}) M`, `10^(−${kspExp * 2}) M`, `0.1 M`],
      explanation: `K_sp = s^2 ⇒ s = √(10^(−${kspExp})) = 10^(−${kspExp / 2}) M.`,
    });
  }

  return buildChapterBank('qb_eqm', 'chemistry', 'Equilibrium', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_CHEM_CH4TO6: QuestionBankItem[] = [
  ...genBondingBank(),
  ...genChemThermoBank(),
  ...genEquilibriumBank(),
];
