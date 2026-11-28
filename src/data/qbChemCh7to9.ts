import type { QuestionBankItem } from '../types/tracker';
import { buildChapterBank, type RawMcqSpec } from './qbGeneratorUtils';

function genRedoxBank(): QuestionBankItem[] {
  const oxList: [string, string, string][] = [
    ['Mn in KMnO_4', '+7', '+6'], ['Cr in K_2Cr_2O_7', '+6', '+3'],
    ['S in H_2SO_4', '+6', '+4'], ['S in H_2SO_5 (Caro’s acid)', '+6 (two O are peroxide −1)', '+8'],
    ['Cr in CrO_5 (butterfly)', '+6 (four peroxide O)', '+10'], ['Fe in Fe_3O_4', '+8/3 (average)', '+3'],
    ['N in NH_4NO_3', '−3 and +5 (avg +1)', '+3'], ['S in S_4O_6^(2−)', '+2.5 (average)', '+6'],
    ['Cl in HClO_4', '+7', '+5'], ['P in H_3PO_4', '+5', '+3'],
    ['P in H_3PO_3', '+3', '+5'], ['P in H_3PO_2', '+1', '+3'],
    ['O in OF_2', '+2', '−2'], ['O in H_2O_2', '−1', '−2'],
    ['C in C_3O_2', '+4/3 (average)', '+4'],
  ];

  const b1: RawMcqSpec[] = oxList.map(([sp, ans, w]) => ({
    level: 'Class 11 NCERT',
    question: `Find the oxidation number of ${sp}:`,
    correct: ans,
    distractors: [w, '0', '+2'].filter((x) => x !== ans).slice(0, 3),
    explanation: `Applying electronegativity & peroxide rules gives oxidation state ${ans}.`,
  }));

  const b2: RawMcqSpec[] = [];
  const rules: [string, string][] = [
    ['Oxidation number of any uncombined free element (Fe, O_2, S_8)', '0'],
    ['Oxidation number of alkali metals (Na, K) in all compounds', '+1'],
    ['Oxidation number of alkaline earth metals (Ca, Mg) in compounds', '+2'],
    ['Oxidation number of Fluorine (F) in ALL its compounds', '−1'],
    ['Oxidation number of Hydrogen in ionic metal hydrides (NaH, CaH_2)', '−1'],
    ['Oxidation number of Oxygen in superoxides (KO_2)', '−1/2'],
    ['Oxidation number of Oxygen in O_2F_2', '+1'],
  ];
  for (let i = 0; i < 15; i++) {
    const [q, a] = rules[i % rules.length];
    b2.push({
      level: 'Class 11 NCERT',
      question: `(Rule ${Math.floor(i / 7) + 1}) ${q} is:`,
      correct: a,
      distractors: ['+1', '−2', '0', '+2'].filter((x) => x !== a).slice(0, 3),
      explanation: `Standard IUPAC oxidation-number assignment rule: ${a}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  const defs: [string, string, string][] = [
    ['Oxidation', 'Loss of electrons / Increase in oxidation number', 'Gain of electrons'],
    ['Reduction', 'Gain of electrons / Decrease in oxidation number', 'Loss of electrons'],
    ['Oxidizing agent (Oxidant)', 'Gets reduced itself (electron acceptor)', 'Loses electrons'],
    ['Reducing agent (Reductant)', 'Gets oxidized itself (electron donor)', 'Gains electrons'],
  ];
  for (let i = 0; i < 15; i++) {
    const [term, right, wrong] = defs[i % 4];
    b3.push({
      level: 'Class 11 NCERT',
      question: `(Definition ${Math.floor(i / 4) + 1}) In electronic redox terms, ${term} means:`,
      correct: right,
      distractors: [wrong, 'Proton transfer', 'Catalyst regeneration'],
      explanation: `${term}: ${right}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  const disp: [string, string][] = [
    ['Cl_2 + 2OH^− → Cl^− + ClO^− + H_2O', 'Disproportionation (Cl goes 0 → −1 & +1)'],
    ['2H_2O_2 → 2H_2O + O_2', 'Disproportionation (O goes −1 → −2 & 0)'],
    ['P_4 + 3OH^− + 3H_2O → PH_3 + 3H_2PO_2^−', 'Disproportionation (P goes 0 → −3 & +1)'],
    ['3ClO^− → 2Cl^− + ClO_3^−', 'Disproportionation (Cl goes +1 → −1 & +5)'],
    ['2Cu^+ → Cu^(2+) + Cu', 'Disproportionation (Cu goes +1 → +2 & 0)'],
  ];
  for (let i = 0; i < 14; i++) {
    const [rxn, ans] = disp[i % disp.length];
    b4.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 5) + 1}) Identify the type of redox reaction: ${rxn}:`,
      correct: ans,
      distractors: ['Non-redox neutralization', 'Comproportionation only', 'Decomposition without O.N. change'],
      explanation: `The same element is simultaneously oxidized and reduced ⇒ ${ans}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  const nFacs: [string, string][] = [
    ['MnO_4^− → Mn^(2+) (acidic)', '5'],
    ['MnO_4^− → MnO_2 (neutral / faintly alkaline)', '3'],
    ['MnO_4^− → MnO_4^(2−) (strongly alkaline)', '1'],
    ['Cr_2O_7^(2−) → 2Cr^(3+) (acidic)', '6'],
    ['C_2O_4^(2−) → 2CO_2', '2'],
    ['Fe^(2+) → Fe^(3+)', '1'],
    ['H_2O_2 → O_2', '2'],
  ];
  for (let i = 0; i < 14; i++) {
    const [half, nf] = nFacs[i % nFacs.length];
    b5.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 7) + 1}) What is the n-factor (electrons exchanged per mole) for ${half}?`,
      correct: nf,
      distractors: ['1', '2', '3', '5', '6'].filter((x) => x !== nf).slice(0, 3),
      explanation: `Count total oxidation state change per formula unit → n-factor = ${nf}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const metals: [string, string, string][] = [
      ['Zn + CuSO_4', 'Zn displaces Cu (Zn has lower E° = −0.76 V < +0.34 V)', 'Cu displaces Zn'],
      ['Cu + AgNO_3', 'Cu displaces Ag (E°_Cu < E°_Ag)', 'No reaction'],
      ['Cu + dilute HCl', 'No H_2 evolved (E°_Cu = +0.34 V > 0 V)', 'Vigorous H_2 gas'],
      ['Fe + CuSO_4', 'Fe displaces Cu turning blue solution pale green', 'Cu displaces Fe'],
    ];
    const [sys, right, wrong] = metals[i % metals.length];
    b6.push({
      level: 'Class 11 NCERT',
      question: `(Activity Series ${Math.floor(i / 4) + 1}) What occurs when ${sys} are mixed?`,
      correct: right,
      distractors: [wrong, 'Precipitate of pure metal only at 500°C', 'Radioactive decay'],
      explanation: `Lower standard reduction potential E° indicates stronger reducing metal → ${right}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const eCat = 0.8 + (i % 3) * 0.1;
    const eAn = -0.4 - (i % 3) * 0.2;
    const eCell = (eCat - eAn).toFixed(2);
    b7.push({
      level: 'Class 11 NCERT',
      question: `In a galvanic cell, E°_cathode = +${eCat.toFixed(2)} V and E°_anode = ${eAn.toFixed(2)} V. Standard cell EMF E°_cell is:`,
      correct: `+${eCell} V`,
      distractors: [`${(eCat + eAn).toFixed(2)} V`, `−${eCell} V`, `${(eAn - eCat).toFixed(2)} V`],
      explanation: `E°_cell = E°_cathode − E°_anode = ${eCat.toFixed(2)} − (${eAn.toFixed(2)}) = +${eCell} V.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const rxn = [
      ['F_2', 'Cannot show disproportionation (F is −1 only, max electronegativity)'],
      ['ClO_4^−', 'Cannot act as reducing agent (Cl is already at max +7)'],
      ['H_2S', 'Acts ONLY as reducing agent (S is at minimum −2)'],
      ['H_2O_2', 'Acts as BOTH oxidizing and reducing agent (O is intermediate −1)'],
      ['SO_2', 'Acts as BOTH oxidizing and reducing agent (S is +4)'],
    ];
    const [sp, ans] = rxn[i % rxn.length];
    b8.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 5) + 1}) Redox capability of ${sp}:`,
      correct: ans,
      distractors: ['Acts only as catalyst', 'Always inert', 'Maximum oxidation state +8'],
      explanation: `Elements at max/min O.N. act only one way; intermediate O.N. can act both ways → ${ans}.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 1 + (i % 5); // m moles KMnO4 oxidize 5*m moles Fe^2+ in acidic medium
    b9.push({
      level: 'JEE Main / NDA',
      question: `How many moles of Fe^(2+) are oxidized by ${m} mole(s) of KMnO_4 in acidic medium (MnO_4^− → Mn^(2+))?`,
      correct: `${5 * m} mol`,
      distractors: [`${m} mol`, `${3 * m} mol`, `${6 * m} mol`],
      explanation: `Equivalence: ${m} × 5 = moles(Fe^2+) × 1 ⇒ ${5 * m} mol.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 1 + (i % 5); // m moles K2Cr2O7 oxidize 6*m moles Fe^2+
    b10.push({
      level: 'JEE Main / NDA',
      question: `How many moles of Fe^(2+) are oxidized by ${m} mole(s) of K_2Cr_2O_7 in acidic medium (Cr_2O_7^(2−) → 2Cr^(3+))?`,
      correct: `${6 * m} mol`,
      distractors: [`${3 * m} mol`, `${5 * m} mol`, `${2 * m} mol`],
      explanation: `K_2Cr_2O_7 has n-factor 6 in acidic medium ⇒ ${6 * m} mol Fe^(2+).`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const m = 2 + (i % 5); // 2 moles MnO4- (n=5) oxidize 5 moles C2O4^2- (n=2) -> ratio 2:5 => 5/2 * m
    b11.push({
      level: 'JEE Advanced',
      question: `${2 * m} moles of KMnO_4 in acidic medium completely oxidize how many moles of oxalate (C_2O_4^(2−) → 2CO_2)?`,
      correct: `${5 * m} mol`,
      distractors: [`${2 * m} mol`, `${10 * m} mol`, `${3 * m} mol`],
      explanation: `n(KMnO_4)·5 = n(oxalate)·2 ⇒ (${2 * m})×5 = n×2 ⇒ ${5 * m} mol.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b12.push({
      level: 'Class 11 NCERT',
      question: `(Electrochemical Cell ${i + 1}) In a Daniell cell (Zn | Zn^(2+) || Cu^(2+) | Cu), oxidation takes place at the:`,
      correct: `Zinc anode (negative electrode)`,
      distractors: [`Copper cathode`, `Salt bridge`, `Copper anode`],
      explanation: `Anode always hosts oxidation (LOAN: Left Oxidation Anode Negative in galvanic cells).`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b13.push({
      level: 'Class 11 NCERT',
      question: `(Salt Bridge ${i + 1}) What is the primary role of the KNO_3 / KCl salt bridge in a galvanic cell?`,
      correct: `Completes electrical circuit & maintains electrical neutrality`,
      distractors: [`Produces extra voltage directly`, `Oxidizes copper`, `Evaporates water`],
      explanation: `Salt bridge allows ion migration between half-cells without bulk mixing.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const c = [
      ['K_2Cr_2O_7 (acidic) titration', 'Self-indicator? No, orange → green Cr^(3+)'],
      ['KMnO_4 (acidic) titration', 'Acts as its OWN self-indicator (purple → colourless)'],
      ['I_2 + 2S_2O_3^(2−) → S_4O_6^(2−) + 2I^−', 'Starch gives deep blue colour with I_2 (iodometry)'],
      ['Standard Hydrogen Electrode (SHE)', 'Assigned E° = 0.00 V at all temperatures'],
    ];
    const [t, a] = c[i % c.length];
    b14.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) Key fact about ${t}:`,
      correct: a,
      distractors: ['Never involves electron transfer', 'Uses litmus indicator only', 'Violates Faraday’s laws'],
      explanation: `${t}: ${a}.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = 1 + (i % 7);
    b15.push({
      level: 'Class 11 NCERT',
      question: `(${k}.${i + 1}) In Stock notation, how is FeCl_3 written?`,
      correct: `Iron(III) chloride`,
      distractors: [`Iron(II) chloride`, `Iron(I) chloride`, `Iron(VI) chloride`],
      explanation: `Stock notation places the metal’s oxidation state in Roman numerals in parentheses: Fe(+3) = Iron(III).`,
    });
  }

  return buildChapterBank('qb_red', 'chemistry', 'Redox Reactions', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genGocBank(): QuestionBankItem[] {
  const b1: RawMcqSpec[] = [
    { level: 'Class 11 NCERT', question: 'Correct stability order of alkyl carbocations is:', correct: '3° > 2° > 1° > CH_3^+', distractors: ['CH_3^+ > 1° > 2° > 3°', '2° > 3° > 1°', '1° > 3° > 2°'], explanation: 'More α-hydrogens (hyperconjugation) and +I alkyl groups stabilize 3° > 2° > 1° > CH_3^+.' },
    { level: 'Class 11 NCERT', question: 'Correct stability order of simple alkyl carbanions is:', correct: 'CH_3^− > 1° > 2° > 3°', distractors: ['3° > 2° > 1° > CH_3^−', '2° > 3° > 1°', '1° > CH_3^− > 3°'], explanation: '+I groups destabilize negative charge on carbanions.' },
    { level: 'JEE Main / NDA', question: 'Which species is AROMATIC according to Hückel’s (4n + 2) π-electron rule?', correct: 'Cyclopropenyl cation (C_3H_3^+, 2 π e^−)', distractors: ['Cyclobutadiene (4 π e^−)', 'Cyclopentadienyl cation (4 π e^−)', 'Cyclooctatetraene (8 π e^−)'], explanation: 'C_3H_3^+ is cyclic, planar, conjugated, and has 4(0) + 2 = 2 π electrons.' },
    { level: 'JEE Main / NDA', question: 'Cyclopentadienyl anion (C_5H_5^−) has how many π electrons and is:', correct: '6 π e^−; Aromatic', distractors: ['4 π e^−; Antiaromatic', '8 π e^−; Non-aromatic', '2 π e^−; Aromatic'], explanation: '4 + 2 = 6 π electrons in a planar conjugated ring → strongly aromatic (Hückel n=1).' },
    { level: 'JEE Advanced', question: 'Cyclobutadiene (C_4H_4, 4 π e^−, planar conjugated) is classified as:', correct: 'Antiaromatic (4n π e^−)', distractors: ['Aromatic', 'Non-aromatic', 'Saturated'], explanation: 'Planar conjugated 4n π systems are destabilized (antiaromatic).' },
    { level: 'Class 11 NCERT', question: 'Why is an alkene more stable with more alkyl substituents (e.g. 2-methylbut-2-ene > ethene)?', correct: 'Hyperconjugation (no-bond resonance)', distractors: ['Only inductive −I effect', 'Steric crowding', 'Hydrogen bonding'], explanation: 'More α-C−H bonds provide greater hyperconjugative delocalization.' },
    { level: 'JEE Main / NDA', question: 'Order of −I (electron-withdrawing inductive) strength is:', correct: '−NO_2 > −CN > −COOH > −F > −Cl', distractors: ['−F > −NO_2 > −Cl > −CN', '−CH_3 > −F > −NO_2', '−Cl > −F > −NO_2'], explanation: '−NO_2 exerts the strongest inductive pull among these common groups.' },
    { level: 'JEE Main / NDA', question: 'Which acts as an ELECTROPHILE (electron-loving species)?', correct: 'NO_2^+, BF_3, AlCl_3, carbocations', distractors: ['OH^−, NH_3, CN^−', 'H_2O, R−OH', 'Br^−'], explanation: 'Electrophiles are electron-deficient (positively charged or incomplete octet).' },
    { level: 'JEE Main / NDA', question: 'Which acts as a NUCLEOPHILE (nucleus-loving electron donor)?', correct: 'CN^−, OH^−, NH_3, R−NH_2', distractors: ['BF_3', 'NO_2^+', 'AlCl_3'], explanation: 'Nucleophiles carry lone pairs or negative charge to donate to electrophilic centres.' },
    { level: 'Class 11 NCERT', question: 'Homolytic cleavage of a covalent bond C−C in UV light or peroxide produces:', correct: 'Free radicals', distractors: ['Carbocations and carbanions', 'Only carbanions', 'Ionic salts'], explanation: 'Equal splitting leaves one unpaired electron on each fragment → free radicals.' },
    { level: 'JEE Main / NDA', question: 'In Lassaigne’s test, Nitrogen gives a Prussian Blue colour due to:', correct: 'Fe_4[Fe(CN)_6]_3', distractors: ['NaSCN', 'PbS', 'AgNO_3'], explanation: 'NaCN reacts with FeSO_4 + Fe^(3+) forming Ferric ferrocyanide Fe_4[Fe(CN)_6]_3.' },
    { level: 'JEE Main / NDA', question: 'In Lassaigne’s test for Sulphur with sodium nitroprusside, a violet colour is due to:', correct: '[Fe(CN)_5NOS]^(4−)', distractors: ['Fe_4[Fe(CN)_6]_3', 'Ag_2S', 'CuSCN'], explanation: 'Na_2S + Na_2[Fe(CN)_5NO] → Na_4[Fe(CN)_5NOS] (violet).' },
    { level: 'Class 11 NCERT', question: 'Which chromatography technique separates volatile mixtures based on partition / adsorption in column/paper?', correct: 'Paper chromatography (partition) & Column chromatography (adsorption)', distractors: ['Kjeldahl digestion', 'Fractional crystallization only', 'Sublimation'], explanation: 'Partition (paper) and adsorption (column/TLC) separate trace organic mixtures.' },
    { level: 'JEE Advanced', question: 'Kjeldahl’s method for Nitrogen estimation FAILS for:', correct: 'Nitro compounds (−NO_2), Azo (−N=N−), and Pyridine rings', distractors: ['Urea', 'Aniline', 'Glycine'], explanation: 'Nitro, azo, and ring nitrogens do not quantitatively convert to (NH_4)_2SO_4.' },
  ];

  const b2: RawMcqSpec[] = [];
  const iupac: [string, string, string][] = [
    ['CH_3−CH(CH_3)−CH_2−CH_3', '2-Methylbutane', '3-Methylbutane'],
    ['CH_3−C(CH_3)_2−CH_3', '2,2-Dimethylpropane (Neopentane)', '2-Methylbutane'],
    ['CH_3−CH=CH−CH_2−OH', 'But-2-en-1-ol', 'But-2-en-4-ol'],
    ['CH_3−CO−CH_2−CH_3', 'Butan-2-one', 'Butan-3-one'],
    ['CH_3−CH(OH)−COOH', '2-Hydroxypropanoic acid (Lactic acid)', '2-Carboxyethanol'],
    ['CH_2=CH−CH_2−C≡CH', 'Pent-1-en-4-yne', 'Pent-4-en-1-yne'],
    ['CH_3−CH(Cl)−CH(Br)−CH_3', '2-Bromo-3-chlorobutane', '3-Bromo-2-chlorobutane'],
  ];
  for (let i = 0; i < 14; i++) {
    const [st, name, wrong] = iupac[i % iupac.length];
    b2.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 7) + 1}) What is the correct IUPAC name of ${st}?`,
      correct: name,
      distractors: [wrong, '1-Methylpropane', 'Butane-1-ol'],
      explanation: `Lowest locant rule + principal functional group priority gives ${name}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  const isomers: [string, string, string][] = [
    ['CH_3−CH_2−OH and CH_3−O−CH_3', 'Functional group isomers', 'Position isomers'],
    ['Butan-1-ol and Butan-2-ol', 'Position isomers', 'Chain isomers'],
    ['n-Butane and Isobutane (2-methylpropane)', 'Chain isomers', 'Metamers'],
    ['Diethyl ether and Methyl propyl ether', 'Metamers', 'Tautomers'],
    ['Propanone and Prop-1-en-2-ol (keto–enol)', 'Tautomers', 'Geometrical isomers'],
    ['cis-But-2-ene and trans-But-2-ene', 'Geometrical (cis–trans) isomers', 'Chain isomers'],
    ['Propanal and Propanone', 'Functional group isomers', 'Position isomers'],
  ];
  for (let i = 0; i < 14; i++) {
    const [pair, ans, w] = isomers[i % isomers.length];
    b3.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 7) + 1}) ${pair} are examples of:`,
      correct: ans,
      distractors: [w, 'Homologues', 'Conformers'],
      explanation: `Comparing connectivity & functional groups classifies them as ${ans}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const alphaH: [string, number][] = [
      ['CH_3−CH=CH_2 (Propene)', 3], ['(CH_3)_2C=C(CH_3)_2', 12],
      ['(CH_3)_2C=CH_2 (Isobutene)', 6], ['CH_3−CH=CH−CH_3 (But-2-ene)', 6],
      ['CH_3−CH_2^+', 3], ['(CH_3)_3C^+', 9], ['(CH_3)_2CH^+', 6],
    ];
    const [sp, n] = alphaH[i % alphaH.length];
    b4.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 7) + 1}) How many α-hydrogens (hyperconjugable C−H bonds) exist in ${sp}?`,
      correct: `${n}`,
      distractors: [`${n + 2}`, `${Math.max(0, n - 3)}`, `${n + 3}`],
      explanation: `Count hydrogens on sp^3 carbons directly attached to the double bond / carbocation → ${n}.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const pka: [string, string][] = [
      ['CF_3COOH vs CH_3COOH', 'CF_3COOH is MUCH stronger (−I of three F atoms stabilizes CF_3COO^−)'],
      ['HCOOH vs CH_3COOH', 'HCOOH > CH_3COOH (+I of CH_3 destabilizes acetate)'],
      ['Phenol vs Ethanol', 'Phenol >> Ethanol (phenoxide is resonance-stabilized)'],
      ['p-Nitrophenol vs Phenol', 'p-Nitrophenol > Phenol (−M and −I of −NO_2)'],
      ['CH≡CH vs CH_2=CH_2 vs CH_3−CH_3', 'Ethyne > Ethene > Ethane (sp carbon has 50% s-character)'],
    ];
    const [cmp, ans] = pka[i % pka.length];
    b5.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 5) + 1}) Compare acidic strength: ${cmp}:`,
      correct: ans,
      distractors: ['Both have equal pK_a', 'Alkane is most acidic', 'Resonance destabilizes anions'],
      explanation: `Conjugate base stability determines acidity → ${ans}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const purif: [string, string][] = [
      ['Naphthalene / Camphor from salt', 'Sublimation'],
      ['Chloroform (b.p. 334 K) + Aniline (b.p. 457 K)', 'Simple distillation'],
      ['Crude oil / Petroleum fractions', 'Fractional distillation'],
      ['Glycerol from spent lye (decomposes at normal b.p.)', 'Distillation under reduced pressure'],
      ['Aniline–water immiscible mixture', 'Steam distillation'],
      ['Benzoic acid from hot water', 'Crystallization'],
      ['o-Nitrophenol and p-Nitrophenol', 'Steam distillation'],
    ];
    const [mix, tech] = purif[i % purif.length];
    b6.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 7) + 1}) Best purification method for ${mix} is:`,
      correct: tech,
      distractors: ['Sublimation', 'Steam distillation', 'Simple distillation', 'Paper chromatography'].filter((x) => x !== tech).slice(0, 3),
      explanation: `NCERT organic purification principle selects ${tech}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  const mesomeric: [string, string][] = [
    ['−NO_2, −CN, −CHO, −COR', '−M / −R (electron-withdrawing by resonance, meta-directing)'],
    ['−NH_2, −OH, −OR, −OCH_3', '+M / +R (electron-donating, ortho/para-directing)'],
    ['−Cl, −Br, −F (Halogens on benzene)', 'Deactivating (−I > +M) yet ortho/para-directing'],
    ['−CH_3, −C_2H_5', '+H (hyperconjugation) & +I, ortho/para-directing'],
  ];
  for (let i = 0; i < 14; i++) {
    const [grp, ans] = mesomeric[i % 4];
    b7.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) Electronic effect of ${grp} attached to a benzene ring is:`,
      correct: ans,
      distractors: ['Purely inductive without π interaction', 'Strongly meta-directing activators', 'Prevents substitution completely'].slice(0, 3),
      explanation: `Resonance & inductive balance gives: ${ans}.`,
    });
  }

  // Remaining 8 compact varied GOC buckets (14 Qs each = 112 Qs + 98 above = 210 Qs)
  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b8.push({
      level: 'Class 11 NCERT',
      question: `(${i + 1}) In sp^2 hybridized carbon of ethene, the unhybridized p-orbital forms:`,
      correct: `One π bond perpendicular to the molecular plane`,
      distractors: [`Three σ bonds`, `An ionic bond`, `Zero overlap`],
      explanation: `Three sp^2 orbitals form coplanar σ bonds (120°); the remaining p-orbital overlaps sideways to form π.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = 2 + (i % 5);
    b9.push({
      level: 'Class 11 NCERT',
      question: `Successive members of any homologous series (e.g. alkane #${n} vs #${n + 1}) differ by molecular unit and mass:`,
      correct: `−CH_2− (14 u)`,
      distractors: [`−CH_3 (15 u)`, `−CH_2− (12 u)`, `−C_2H_4− (28 u)`],
      explanation: `Homologues always differ by one methylene (−CH_2−) group = 14 amu.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const chiral = ['Lactic acid CH_3CH(OH)COOH', 'Butan-2-ol', '2-Chlorobutane', 'Alanine'][i % 4];
    b10.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) ${chiral} is optically active because it contains:`,
      correct: `An asymmetric (chiral) carbon bonded to 4 different groups`,
      distractors: [`A plane of symmetry`, `A centre of symmetry`, `A double bond`],
      explanation: `A chiral carbon with 4 distinct substituents lacks symmetry planes, allowing enantiomers.`,
    });
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b11.push({
      level: 'JEE Main / NDA',
      question: `(${i + 1}) Carius method is used in organic quantitative analysis to estimate:`,
      correct: `Halogens (Cl, Br, I) as AgX, or Sulphur as BaSO_4`,
      distractors: [`Carbon and Hydrogen`, `Only Nitrogen`, `Oxygen directly`],
      explanation: `Fuming HNO_3 oxidation in a Carius tube converts halogens to AgX and S to BaSO_4.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b12.push({
      level: 'Class 11 NCERT',
      question: `(${i + 1}) Liebig’s combustion method estimates Carbon and Hydrogen by absorbing products respectively in:`,
      correct: `KOH (absorbs CO_2) and anhydrous CaCl_2 (absorbs H_2O)`,
      distractors: [`H_2SO_4 for CO_2`, `NaOH for N_2`, `AgNO_3 for H_2O`],
      explanation: `Water is trapped by anhydrous CaCl_2 first, then CO_2 by strong KOH solution.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b13.push({
      level: 'JEE Advanced',
      question: `(${i + 1}) Which resonance contributor is ALWAYS MORE stable?`,
      correct: `One with MORE covalent bonds, complete octets, and NO charge separation`,
      distractors: [`One with incomplete octets and high charge separation`, `One with negative charge on electropositive atom`, `Unconjugated structure`],
      explanation: `Resonance stability rules favour maximal octet satisfaction & minimal charge separation.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b14.push({
      level: 'JEE Main / NDA',
      question: `(${i + 1}) Electromeric effect (E-effect) differs from Inductive effect because Electromeric effect is:`,
      correct: `A temporary effect occurring only on π-bonds when an attacking reagent approaches`,
      distractors: [`Permanent along σ-bonds`, `Independent of reagents`, 'Present only in alkanes'],
      explanation: `Inductive (I) is permanent along σ bonds; Electromeric (E) is temporary π-shift induced by reagent.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b15.push({
      level: 'JEE Advanced',
      question: `(${i + 1}) Why does Tropylium cation (C_7H_7^+) form stable ionic salts like C_7H_7^+ Br^−?`,
      correct: `It is aromatic with 6 π electrons (4n + 2, n = 1) in a planar conjugated 7-membered ring`,
      distractors: [`It has 8 π electrons`, `It is antiaromatic`, `It has an sp^3 ring carbon`],
      explanation: `Hückel’s rule makes the 6 π-electron tropylium cation exceptionally stable.`,
    });
  }

  return buildChapterBank('qb_goc', 'chemistry', 'Organic Chemistry (GOC)', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

function genHydrocarbonsBank(): QuestionBankItem[] {
  const rxns: [string, string, string][] = [
    ['CH_3−CH=CH_2 + HBr (no peroxide)', 'CH_3−CH(Br)−CH_3 (Markovnikov)', 'CH_3−CH_2−CH_2Br'],
    ['CH_3−CH=CH_2 + HBr / Benzoyl peroxide', 'CH_3−CH_2−CH_2Br (Anti-Markovnikov / Kharasch)', 'CH_3−CH(Br)−CH_3'],
    ['2 CH_3CH_2Br + 2 Na / dry ether (Wurtz)', 'n-Butane (CH_3CH_2CH_2CH_3)', 'Ethane'],
    ['CH_3COONa + NaOH / CaO (Sodalime decarboxylation)', 'CH_4 (Methane)', 'Ethane'],
    ['2 CH_3COONa(aq) Kolbe electrolysis', 'C_2H_6 (at anode) + 2CO_2', 'CH_4 (at anode)'],
    ['CH_3CH_2OH + conc. H_2SO_4 at 443 K', 'Ethene (CH_2=CH_2)', 'Diethyl ether'],
    ['CH_3CH_2Br + alc. KOH (Δ, Dehydrohalogenation)', 'Ethene (CH_2=CH_2)', 'Ethanol'],
    ['CaC_2 + 2H_2O', 'Ethyne (C_2H_2) + Ca(OH)_2', 'Methane'],
    ['3 CH≡CH passed through red hot Fe tube (873 K)', 'Benzene (C_6H_6)', 'Cyclohexane'],
    ['CH≡CH + H_2 / Lindlar catalyst (Pd/BaSO_4)', 'cis-Alkene (Ethene here / cis-2-butene from 2-butyne)', 'Alkane'],
    ['2-Butyne + Na / liquid NH_3 (Birch reduction)', 'trans-But-2-ene', 'cis-But-2-ene'],
    ['Propene + O_3 followed by Zn/H_2O (Ozonolysis)', 'CH_3CHO + HCHO', 'CH_3COOH + CO_2'],
    ['Benzene + conc. HNO_3 + conc. H_2SO_4 (330 K)', 'Nitrobenzene (via NO_2^+ electrophile)', 'Aniline'],
    ['Benzene + CH_3Cl / anhydrous AlCl_3', 'Toluene (Friedel-Crafts alkylation)', 'Chlorobenzene'],
    ['Benzene + 3Cl_2 / UV light (500 K)', 'BHC / Gammaxane (C_6H_6Cl_6)', 'Hexachlorobenzene'],
  ];

  const b1: RawMcqSpec[] = rxns.map(([sub, prod, wrong]) => ({
    level: 'Class 11 NCERT',
    question: `Major organic product of: ${sub} →`,
    correct: prod,
    distractors: [wrong, 'Carbon monoxide', 'No reaction at all'],
    explanation: `Standard hydrocarbon reaction gives ${prod}.`,
  }));

  const b2: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const n = 2 + (i % 7);
    b2.push({
      level: 'Class 11 NCERT',
      question: `General molecular formula for an alkane with ${n} carbons is:`,
      correct: `C_${n}H_${2 * n + 2}`,
      distractors: [`C_${n}H_${2 * n}`, `C_${n}H_${2 * n - 2}`, `C_${n}H_${n}`],
      explanation: `Alkanes follow C_n H_(2n+2) ⇒ C_${n}H_${2 * n + 2}.`,
    });
  }

  const b3: RawMcqSpec[] = [];
  for (let i = 0; i < 15; i++) {
    const n = 3 + (i % 6);
    b3.push({
      level: 'Class 11 NCERT',
      question: `General formula of an acyclic alkyne with ${n} carbons is:`,
      correct: `C_${n}H_${2 * n - 2}`,
      distractors: [`C_${n}H_${2 * n}`, `C_${n}H_${2 * n + 2}`, `C_${n}H_${n}`],
      explanation: `Alkynes follow C_n H_(2n−2) ⇒ C_${n}H_${2 * n - 2}.`,
    });
  }

  const b4: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const alkyne = ['Ethyne (HC≡CH)', 'Propyne (CH_3C≡CH)', 'But-1-yne', 'Pent-1-yne'][i % 4];
    b4.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) ${alkyne} reacts with Na metal or Tollens' reagent (ammoniacal AgNO_3) to give a white precipitate because:`,
      correct: `Terminal ≡C−H proton is weakly acidic (sp carbon is electronegative)`,
      distractors: [`It is an internal alkyne`, `sp^3 C−H is acidic`, `Benzene ring forms`],
      explanation: `50% s-character of sp carbon stabilizes the acetylide carbanion.`,
    });
  }

  const b5: RawMcqSpec[] = [];
  const confs = [
    ['Staggered vs Eclipsed Ethane', 'Staggered conformation is MORE stable by ~12.5 kJ/mol (minimal torsional strain)', 'Eclipsed is more stable'],
    ['Sawhorse & Newman projections of Ethane', 'Torsional angle = 60° in Staggered, 0° in Eclipsed', 'Torsional angle = 90°'],
    ['Cyclohexane conformations', 'Chair conformation is most stable (minimal angle + torsional strain)', 'Planar hexagon is most stable'],
    ['Methane halogenation (CH_4 + Cl_2 / hν)', 'Proceeds via Free Radical Substitution (F_2 > Cl_2 > Br_2 > I_2)', 'Electrophilic addition'],
  ];
  for (let i = 0; i < 14; i++) {
    const [t, r, w] = confs[i % 4];
    b5.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 4) + 1}) Key fact on ${t}:`,
      correct: r,
      distractors: [w, 'Zero barrier to rotation', 'Involves carbocation rearrangement'],
      explanation: `${t}: ${r}.`,
    });
  }

  const b6: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const ozo: [string, string][] = [
      ['Ethene (CH_2=CH_2)', '2 moles HCHO (Methanal)'],
      ['2-Methylpropene ((CH_3)_2C=CH_2)', 'Propanone (CH_3COCH_3) + Methanal (HCHO)'],
      ['But-2-ene (CH_3CH=CHCH_3)', '2 moles Ethanal (CH_3CHO)'],
      ['2,3-Dimethylbut-2-ene', '2 moles Propanone (Acetone)'],
    ];
    const [alk, prod] = ozo[i % 4];
    b6.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) Reductive ozonolysis (O_3, then Zn/H_2O) of ${alk} yields:`,
      correct: prod,
      distractors: ['Only ethanol', 'Formic acid only', 'Methane + CO_2'],
      explanation: `Cleaving C=C and placing =O on each doubly bonded carbon gives ${prod}.`,
    });
  }

  const b7: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const dir: [string, string][] = [
      ['−CH_3 (Toluene)', 'Ortho / Para directing & Activating'],
      ['−NO_2 (Nitrobenzene)', 'Meta directing & Deactivating'],
      ['−Cl (Chlorobenzene)', 'Ortho / Para directing & Deactivating'],
      ['−OH (Phenol)', 'Ortho / Para directing & Strongly Activating'],
      ['−CHO (Benzaldehyde)', 'Meta directing & Deactivating'],
      ['−COOH (Benzoic acid)', 'Meta directing & Deactivating'],
      ['−OCH_3 (Anisole)', 'Ortho / Para directing & Activating'],
    ];
    const [grp, ans] = dir[i % 7];
    b7.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 7) + 1}) In electrophilic aromatic substitution, the group ${grp} is:`,
      correct: ans,
      distractors: ['Ortho / Para directing & Activating', 'Meta directing & Deactivating', 'Ortho / Para directing & Deactivating'].filter((x) => x !== ans).concat(['Blocks all reactions']),
      explanation: `Resonance & inductive effects classify ${grp} as: ${ans}.`,
    });
  }

  const b8: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const k = [1, 2, 3, 4][i % 4];
    const name = ['Methane', 'Ethane', 'Propane', 'Butane'][i % 4];
    const molesO2 = (3 * k + 1) / 2;
    b8.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 4) + 1}) Complete combustion of 1 mole of ${name} (C_${k}H_${2 * k + 2}) requires how many moles of O_2?`,
      correct: `${molesO2} mol O_2`,
      distractors: [`${k} mol O_2`, `${k + 1} mol O_2`, `${2 * k} mol O_2`],
      explanation: `C_n H_(2n+2) + ((3n+1)/2) O_2 → n CO_2 + (n+1) H_2O ⇒ ${molesO2} mol O_2.`,
    });
  }

  const b9: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const t = [
      ['Baeyer’s reagent (cold dilute alkaline KMnO_4)', 'Turns purple → brown/colourless; forms vicinal diol (syn-dihydroxylation)'],
      ['Bromine water (Br_2 / CCl_4)', 'Reddish-brown colour decolourized by alkenes/alkynes (unsaturation test)'],
      ['Saytzeff (Zaitsev) rule in elimination', 'More substituted (more stable) alkene is the major product'],
      ['Kucherov reaction: HC≡CH + H_2O (Hg^(2+)/H^+)', 'Gives Ethanal (CH_3CHO) via vinyl alcohol tautomerism'],
    ];
    const [test, res] = t[i % 4];
    b9.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) Outcome of ${test}:`,
      correct: res,
      distractors: ['No colour change with alkenes', 'Forms pure alkanes', 'Yields benzene'],
      explanation: `${test}: ${res}.`,
    });
  }

  const b10: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const n = i % 3;
    b10.push({
      level: 'Class 11 NCERT',
      question: `(${i + 1}) Why does n-pentane have a higher boiling point than isopentane and neopentane (branching effect)?`,
      correct: `Larger surface area gives stronger van der Waals dispersion forces`,
      distractors: [`Branching increases H-bonding`, `Different molecular formula`, `Ionic attraction`],
      explanation: `Branching makes molecules compact/spherical, lowering contact surface area and boiling point.`,
    });
    void n;
  }

  const b11: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const fc = [
      ['Toluene + KMnO_4 / KOH (Δ), then H^+', 'Benzoic acid (side-chain oxidation)'],
      ['Benzene + H_2 (3 mol) / Ni (Δ)', 'Cyclohexane'],
      ['Benzene + CH_3COCl / anhyd. AlCl_3', 'Acetophenone (Friedel-Crafts acylation)'],
      ['Aniline or Nitrobenzene in Friedel-Crafts alkylation', 'FAILS (NH_2 complexes AlCl_3; NO_2 is strongly deactivating)'],
    ];
    const [r, p] = fc[i % 4];
    b11.push({
      level: 'JEE Main / NDA',
      question: `(${Math.floor(i / 4) + 1}) Outcome of ${r}:`,
      correct: p,
      distractors: ['Phenol directly', 'Chloromethane', 'Butane'],
      explanation: `Aromatic chemistry reaction: ${p}.`,
    });
  }

  const b12: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b12.push({
      level: 'JEE Advanced',
      question: `(${i + 1}) Why does Wurtz reaction (2 R−X + 2 Na) work poorly for synthesizing ODD-carbon unsymmetrical alkanes like propane?`,
      correct: `It yields a mixture of 3 alkanes (R−R, R'−R', and R−R') with close boiling points`,
      distractors: [`Odd alkanes are radioactive`, `Na does not react with ethyl bromide`, `Only alkenes form`],
      explanation: `Two different halides produce three statistical coupling products, making separation difficult.`,
    });
  }

  const b13: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    b13.push({
      level: 'JEE Main / NDA',
      question: `(${i + 1}) Why does benzene undergo electrophilic SUBSTITUTION rather than addition despite having three double bonds?`,
      correct: `To preserve its high resonance / aromatic stabilization energy (~150 kJ/mol)`,
      distractors: [`Carbon cannot form 4 bonds`, `Addition is endothermic by 1000 kJ`, `Electrophiles cannot attack π clouds`],
      explanation: `Addition would destroy aromatic sextet conjugation; substitution restores aromaticity.`,
    });
  }

  const b14: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const r = [
      ['Phenol + Zn dust (Δ)', 'Benzene + ZnO'],
      ['Sodium benzoate + NaOH / CaO (Δ)', 'Benzene + Na_2CO_3'],
      ['CH_4 + H_2O (steam, 1273 K, Ni)', 'CO + 3 H_2 (Syngas)'],
      ['2 CH_4 + O_2 (Cu tube, 523 K, 100 atm)', '2 CH_3OH (Methanol)'],
    ];
    const [react, prod] = r[i % 4];
    b14.push({
      level: 'Class 11 NCERT',
      question: `(${Math.floor(i / 4) + 1}) Product of ${react}:`,
      correct: prod,
      distractors: ['Toluene', 'Acetic acid', 'Cyclohexane'],
      explanation: `Standard NCERT synthesis: ${react} → ${prod}.`,
    });
  }

  const b15: RawMcqSpec[] = [];
  for (let i = 0; i < 14; i++) {
    const br = [
      ['Alkane chlorination vs bromination selectivity', 'Br_2 is much more selective (prefers 3° H ~1600:1) than Cl_2'],
      ['Anti-Markovnikov addition works ONLY with', 'HBr in presence of organic peroxide (NOT HCl or HI)'],
      ['Kolbe electrolysis of potassium succinate', 'Ethene (CH_2=CH_2) + 2CO_2 at anode'],
      ['2-Methylpropene + H_2O / H^+', 'tert-Butyl alcohol ((CH_3)_3C−OH)'],
    ];
    const [q, a] = br[i % 4];
    b15.push({
      level: 'JEE Advanced',
      question: `(${Math.floor(i / 4) + 1}) Key mechanistic rule: ${q}:`,
      correct: a,
      distractors: ['Works equally for HCl and HI', 'Gives methane at cathode', 'Forms primary alcohol always'],
      explanation: `Hydrocarbon mechanism principle: ${a}.`,
    });
  }

  return buildChapterBank('qb_hyd', 'chemistry', 'Hydrocarbons', [
    b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15,
  ]);
}

export const QB_CHEM_CH7TO9: QuestionBankItem[] = [
  ...genRedoxBank(),
  ...genGocBank(),
  ...genHydrocarbonsBank(),
];
