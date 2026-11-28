import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_NOTES_CHEM_PART2: ChapterRevisionNote[] = [
  {
    id: 'note_c6',
    subject: 'chemistry',
    chapterNo: 'Ch 06',
    title: 'Equilibrium (Chemical & Ionic)',
    weightage: 'Highest Physical Chem Weightage · 2–3 Qs in JEE Main/Adv & NDA',
    coreIdea:
      'Dynamic Equilibrium occurs when forward and reverse reaction rates balance (Q = K). Chemical Equilibrium covers K_p, K_c, degree of dissociation α, and Le Chatelier shifts; Ionic Equilibrium covers Ostwald dilution, pH of weak acids/salts/buffers, indicators, and Solubility Product K_sp precipitation.',
    conceptBlocks: [
      {
        heading: '1. Law of Mass Action, K_p vs K_c, Q vs K & Le Chatelier’s Principle',
        points: [
          'Equilibrium Constant K: Depends ONLY on Temperature (Van ’t Hoff equation: ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂); Endothermic ΔH > 0 ⇒ K increases with T; Exothermic ΔH < 0 ⇒ K decreases with T!). Pure solids and pure liquids have active mass = 1 and NEVER enter K_p or K_c!',
          'Reaction Quotient Q vs K: Q < K → shifts FORWARD; Q = K → Equilibrium; Q > K → shifts BACKWARD.',
          'Relation K_p = K_c (R T)^(Δn_g): Take R = 0.0821 L·atm/(mol·K) when P is in atm (0.0831 if bar)! Also K_x (mole fraction): K_p = K_x · P^(Δn_g).',
          'Le Chatelier’s Principle: Adding reactant/removing product pushes forward; Increasing Pressure (decreasing V) shifts toward FEWER GASEOUS MOLES; Adding Inert Gas at constant VOLUME causes NO shift, whereas at constant PRESSURE it acts like dilution and shifts toward MORE GASEOUS MOLES!',
        ],
      },
      {
        heading: '2. Acid–Base Theories, pH Scale & Polyprotic / Water Auto-Ionization',
        points: [
          'Three Theories: Arrhenius (H⁺/OH⁻ in water); Brønsted–Lowry (Proton donor/acceptor: strong acid gives weak conjugate base; conjugate pair differs by ONE H⁺); Lewis (Electron-pair acceptor = Acid like BF₃, AlCl₃, Fe³⁺, CO₂; Electron-pair donor = Base like NH₃, H₂O, OH⁻).',
          'Water Ionic Product K_w = [H⁺][OH⁻] = 10⁻¹⁴ at 25 °C (pH + pOH = 14). Water ionization is ENDOTHERMIC ⇒ as T rises (e.g. 90 °C), K_w increases (e.g. 10⁻¹²), neutral pH drops to 6 (STILL NEUTRAL because [H⁺] = [OH⁻]!).',
          'Very Dilute Strong Acid (e.g. 10⁻⁸ M HCl): NEVER report pH = 8 for an acid! Include water’s [H⁺] contribution using charge balance [H⁺] = 10⁻⁸ + 10⁻¹⁴/[H⁺] ⇒ pH ≈ 6.98!',
          'Weak Monoprotic Acid (HA, K_a): Ostwald Dilution Law α = √(K_a / C) (valid if α < 0.05; otherwise solve quadratic Cα²/(1 − α) = K_a!), [H⁺] = √(K_a C) ⇒ pH = ½(pK_a − log C).',
        ],
      },
      {
        heading: '3. Salt Hydrolysis, Buffer Solutions & Henderson–Hasselbalch',
        points: [
          'Salt Hydrolysis Table (only weak ions hydrolyze!): (1) SA + SB (NaCl): Neutral pH = 7. (2) WA + SB (CH₃COONa): Basic pH > 7, K_h = K_w/K_a, pH = 7 + ½(pK_a + log C). (3) SA + WB (NH₄Cl): Acidic pH < 7, K_h = K_w/K_b, pH = 7 − ½(pK_b + log C). (4) WA + WB (CH₃COONH₄): pH = 7 + ½(pK_a − pK_b) (INDEPENDENT of concentration C!).',
          'Acidic Buffer (WA + Salt with SB, e.g. CH₃COOH + CH₃COONa): Resists pH change on small acid/base addition or dilution! Henderson Equation: pH = pK_a + log([Salt]/[Acid]). Basic Buffer (NH₄OH + NH₄Cl): pOH = pK_b + log([Salt]/[Base]). Max buffer capacity occurs when [Salt] = [Acid] (pH = pK_a)!',
          'Acid–Base Indicators (HIn): Color changes sharply over pH ∈ [pK_In − 1, pK_In + 1]. Phenolphthalein (pH 8.3–10) works for SA+SB and WA+SB; Methyl Orange (pH 3.1–4.4) works for SA+SB and SA+WB!',
        ],
      },
      {
        heading: '4. Solubility Product (K_sp), Common Ion Effect & Selective Precipitation',
        points: [
          'For Sparingly Soluble Salt A_x B_y(s) ⇌ x A^(y+) + y B^(x−): If molar solubility is s (mol/L), then K_sp = (x s)^x (y s)^y = x^x y^y s^(x+y). Examples: AgCl (1:1) → s²; PbCl₂ / CaF₂ (1:2) → 4s³; Al(OH)₃ (1:3) → 27s⁴; Ca₃(PO₄)₂ (3:2) → 108 s⁵!',
          'Precipitation Criterion (Ionic Product Q_sp vs K_sp): Q_sp < K_sp (unsaturated, dissolves); Q_sp = K_sp (saturated equilibrium); Q_sp > K_sp (PRECIPITATION occurs!).',
          'Common Ion Effect: Dissolving AgCl (K_sp = 10⁻¹⁰) in 0.1 M NaCl suppresses solubility from 10⁻⁵ M down to s = K_sp / [Cl⁻] = 10⁻¹⁰ / 0.1 = 10⁻⁹ M!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Equilibrium Constant Conversions & Manipulation',
        equation: 'K_p = K_c (R T)^(Δn_g)   |   Reverse rxn: 1/K   |   Multiply by n: K^n   |   Add rxns: K₁ · K₂',
      },
      {
        name: 'Vapour Density–Degree of Dissociation (A ⇌ n B)',
        equation: 'α = (D − d) / [(n − 1) d]',
        note: 'D = theoretical initial VD = M_initial/2; d = observed equilibrium mixture VD.',
      },
      {
        name: 'Weak Acid / Base & Conjugate Pair',
        equation: 'K_a · K_b = K_w = 10⁻¹⁴   (pK_a + pK_b = 14 at 25 °C)   |   [H⁺] = √(K_a C)',
      },
      {
        name: 'Salt Hydrolysis pH Formulas (25 °C)',
        equation: 'WA+SB: 7 + ½(pK_a + log C)   |   SA+WB: 7 − ½(pK_b + log C)   |   WA+WB: 7 + ½(pK_a − pK_b)',
      },
      {
        name: 'Henderson–Hasselbalch Buffer Equations',
        equation: 'pH = pK_a + log₁₀([Salt]/[Acid])   |   pOH = pK_b + log₁₀([Salt]/[Base])',
      },
      {
        name: 'Solubility Product K_sp for A_x B_y',
        equation: 'K_sp = x^x · y^y · s^(x+y)',
      },
    ],
    conceptsAndTricks: [
      'Buffer Creation Hidden in Neutralization: Adding 1 mol NaOH to 2 mol CH₃COOH leaves 1 mol CH₃COOH + 1 mol CH₃COONa ⇒ exact half-equivalence buffer with pH = pK_a!',
      'Mixture of Two Strong Solutions: Always convert to millimoles (M × V_mL)! Excess H⁺ or OH⁻ divided by TOTAL volume (V₁ + V₂) gives final concentration!',
      'Mixture of Two Weak Acids (K_a1, C₁ and K_a2, C₂): Net [H⁺] = √(K_a1 C₁ + K_a2 C₂)!',
      'In common-ion K_sp calculation (e.g., CaF₂ in 0.1 M NaF), set [F⁻] ≈ 0.1 + 2s ≈ 0.1 directly, solving s(0.1)² = K_sp / 1!',
    ],
    commonTraps: [
      'Reporting pH = 8 for 10⁻⁸ M HCl (acid can NEVER be > 7 at 25 °C; exact pH = 6.98!).',
      'Counting solids/liquids inside Δn_g for K_p = K_c (RT)^(Δn_g) (e.g., CaCO₃(s) ⇌ CaO(s) + CO₂(g) has Δn_g = 1!).',
      'Forgetting that K_w increases with Temperature—at 60–90 °C, pH = 6.5 can be NEUTRAL, not acidic!',
      'Doubling concentration when mixing equal volumes—when equal volumes of two solutions mix, EVERY molarity halves immediately!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), 1 mol PCl₅ in a 2 L flask is 40% dissociated at equilibrium. Find K_c.',
        solution:
          'Initial moles = 1. At equilibrium: n(PCl₅) = 1 − 0.4 = 0.6; n(PCl₃) = 0.4; n(Cl₂) = 0.4. Concentrations (divide by 2 L): [PCl₅] = 0.3 M, [PCl₃] = 0.2 M, [Cl₂] = 0.2 M. K_c = (0.2 × 0.2) / 0.3 = 0.04 / 0.3 = 2/15 ≈ 0.133 mol/L.',
      },
      {
        level: 'JEE Main',
        problem: '100 mL of 0.2 M CH₃COOH (pK_a = 4.76) is mixed with 100 mL of 0.1 M NaOH. Find the resulting pH.',
        solution:
          'Millimoles initially: CH₃COOH = 20 mmol, NaOH = 10 mmol. NaOH is limiting and reacts completely: CH₃COOH + NaOH → CH₃COONa + H₂O. Leftover: 10 mmol CH₃COOH + 10 mmol CH₃COONa (a perfect buffer!). By Henderson equation: pH = pK_a + log(10/10) = 4.76 + 0 = 4.76.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Find the molar solubility of AgCl (K_sp = 1.8 × 10⁻¹⁰) in a 0.1 M AgNO₃ solution.',
        solution:
          'Let solubility of AgCl be s mol/L. Then [Ag⁺] = 0.1 + s ≈ 0.1 M (since s ≪ 0.1), and [Cl⁻] = s. K_sp = [Ag⁺][Cl⁻] ⇒ 1.8 × 10⁻¹⁰ = (0.1) s ⇒ s = 1.8 × 10⁻⁹ mol/L.',
      },
    ],
  },
  {
    id: 'note_c7',
    subject: 'chemistry',
    chapterNo: 'Ch 07',
    title: 'Redox Reactions & Equivalent Concept',
    weightage: 'High ROI · 1–2 Qs in JEE Main & NDA (Fast Titration & Balancing)',
    coreIdea:
      'Redox reactions transfer electrons between Oxidizing Agents (get reduced) and Reducing Agents (get oxidized). Calculating exact oxidation numbers (catching peroxide/structural exceptions), balancing via Ion-Electron/n-factor, and applying the Law of Equivalence (N₁V₁ = N₂V₂) solve volumetric titrations in seconds.',
    conceptBlocks: [
      {
        heading: '1. Oxidation Number Rules & Must-Know Structural Exceptions',
        points: [
          'Core Rules: Free element = 0; F is ALWAYS −1; Group 1 = +1, Group 2 = +2, Al = +3; H = +1 (−1 in metal hydrides like NaH, CaH₂); O = −2 (−1 in peroxides H₂O₂, Na₂O₂, BaO₂; −½ in superoxides KO₂; +2 in OF₂ and +1 in O₂F₂!).',
          'Structural Exceptions (Draw Structure when Formula gives Impossible ON!): CrO₅ (butterfly structure with two −O−O− peroxide links): Cr = +6 (NOT +10!); H₂SO₅ (Caro’s acid) & H₂S₂O₈ (Marshall’s acid): S = +6 (peroxide oxygens at −1!); Br₃O₈: average 16/3 (two +6, one +4); S₄O₆²⁻: average +2.5 (two +5, two 0); Fe₃O₄: mixed FeO·Fe₂O₃ (+2 and +3); Bleaching powder Ca(OCl)Cl: one Cl is +1, one is −1!',
          'Stock Notation: Fe₂O₃ = Iron(III) oxide; KMnO₄ = Potassium manganate(VII).',
        ],
      },
      {
        heading: '2. Types of Redox Reactions & Disproportionation',
        points: [
          'Four Classical Types: Combination, Decomposition, Displacement (metal/non-metal activity series), and Disproportionation.',
          'Disproportionation: Same element in an INTERMEDIATE oxidation state simultaneously oxidizes AND reduces! Examples: Cl₂ + OH⁻ → Cl⁻ + ClO⁻ (cold) or Cl⁻ + ClO₃⁻ (hot); P₄ + OH⁻ → PH₃ + H₂PO₂⁻; H₂O₂ → H₂O + O₂. Elements in their MAX (MnO₄⁻, ClO₄⁻) or MIN (F⁻, NH₃) state CANNOT disproportionate!',
          'Comproportionation: Reverse of disproportionation (e.g., IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O).',
        ],
      },
      {
        heading: '3. n-Factor, Equivalents & Redox Titrations (KMnO₄ / K₂Cr₂O₇ / I₂)',
        points: [
          'Law of Chemical Equivalence: Equivalents of Oxidant = Equivalents of Reductant ⇒ n₁ × (n-factor₁) = n₂ × (n-factor₂) ⇔ N₁ V₁ = N₂ V₂! (No full equation balancing needed!)',
          'KMnO₄ n-Factors (Memorize Cold!): Acidic medium (MnO₄⁻ → Mn²⁺): n-factor = 5! Neutral / Faintly Alkaline (MnO₄⁻ → MnO₂): n-factor = 3! Strongly Alkaline (MnO₄⁻ → MnO₄²⁻): n-factor = 1!',
          'K₂Cr₂O₇ & Reductant n-Factors: K₂Cr₂O₇ → 2 Cr³⁺ (n-factor = 6!). Oxalate C₂O₄²⁻ → 2 CO₂ (n-factor = 2); Fe²⁺ → Fe³⁺ (n-factor = 1); H₂O₂ → O₂ (n-factor = 2); FeC₂O₄ → Fe³⁺ + 2 CO₂ (BOTH Fe²⁺ and C₂O₄²⁻ oxidize ⇒ total n-factor = 1 + 2 = 3!!).',
          'Disproportionation n-Factor Trick: For a substance with oxidation change n_ox in oxidation and n_red in reduction, n_total = (n_ox · n_red) / (n_ox + n_red)! (E.g. 3 Br₂ → 5 Br⁻ + BrO₃⁻: oxidation 0→+5 (n_ox=10/mol Br₂), reduction 0→−1 (n_red=2/mol Br₂) ⇒ n_f = 20/12 = 5/3!).',
        ],
      },
      {
        heading: '4. Electrochemical Cells & Standard Electrode Potentials (E°)',
        points: [
          'AN OX / RED CAT: Oxidation happens at ANODE (−ve in galvanic cell), Reduction happens at CATHODE (+ve). Salt bridge maintains electrical neutrality and prevents liquid junction potential.',
          'Cell Potential: E°_cell = E°_cathode(red) − E°_anode(red). Spontaneous reaction iff E°_cell > 0 (since ΔG° = −n F E°_cell).',
          'Oxidizing/Reducing Power: Higher Standard Reduction Potential (SRP, e.g., F₂ = +2.87 V, MnO₄⁻ = +1.51 V) ⇒ STRONGER OXIDIZING AGENT; Lower/More Negative SRP (Li⁺/Li = −3.05 V) ⇒ STRONGER REDUCING AGENT!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'n-Factor & Equivalent Weight',
        equation: 'Eq. Weight = Molar Mass / n-factor   |   Equivalents = Moles × n-factor = N × V(L)',
      },
      {
        name: 'Law of Equivalence (Redox Titration Master)',
        equation: 'n₁ · (n-factor₁) = n₂ · (n-factor₂)   |   M₁ V₁ (n_f1) = M₂ V₂ (n_f2)',
      },
      {
        name: 'Must-Know Oxidant & Reductant n-Factors',
        equation: 'KMnO₄ (Acidic): 5   |   KMnO₄ (Neutral): 3   |   K₂Cr₂O₇ (Acidic): 6   |   C₂O₄²⁻: 2   |   FeC₂O₄: 3',
      },
      {
        name: 'Disproportionation Effective n-Factor',
        equation: '1 / n_f = 1 / n_ox + 1 / n_red',
      },
      {
        name: 'Galvanic Cell Potential & Free Energy',
        equation: 'E°_cell = E°_cathode − E°_anode   |   ΔG° = −n F E°_cell',
      },
    ],
    conceptsAndTricks: [
      'Half-Reaction Balancing Steps (Acidic): (1) Balance main atom; (2) Balance O with H₂O; (3) Balance H with H⁺; (4) Balance charge with e⁻; (5) Equalize e⁻ and add! For Basic medium, neutralize H⁺ at the end by adding equal OH⁻ to both sides (H⁺ + OH⁻ → H₂O)!',
      'Iodometry vs Iodimetry: Iodimetry uses standard I₂ directly to titrate reductants (S₂O₃²⁻, AsO₃³⁻); Iodometry liberates I₂ from excess KI using an oxidant (Cu²⁺, Cr₂O₇²⁻, ClO⁻) and titrates liberated I₂ with Na₂S₂O₃ (n-factor of S₂O₃²⁻ → S₄O₆²⁻ is ALWAYS 1 per thiosulfate!).',
      'To test if an ion can disproportionate: check whether it sits strictly BETWEEN two accessible oxidation states (e.g. Cu⁺ sits between Cu⁰ and Cu²⁺ ⇒ 2Cu⁺ → Cu + Cu²⁺!).',
    ],
    commonTraps: [
      'Reporting Cr = +10 in CrO₅ or S = +8 in H₂SO₅ instead of +6 (peroxide oxygens are −1, never exceeding group valence!).',
      'Taking n-factor of FeC₂O₄ with KMnO₄ as 2 instead of 3 (both Fe²⁺ → Fe³⁺ (+1) AND C₂O₄²⁻ → 2CO₂ (+2) oxidize!).',
      'Taking n-factor of Na₂S₂O₃ → Na₂S₄O₆ as 2 instead of 1 (each S changes by +0.5, so 2 S atoms give 1 electron per formula unit!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Determine oxidation states of: (a) Cr in CrO₅, (b) both Cl atoms in CaOCl₂, (c) S in H₂SO₅.',
        solution:
          '(a) CrO₅ has one =O (−2) and four peroxide −O− (−1 each): x + (−2) + 4(−1) = 0 ⇒ Cr = +6. (b) Ca(OCl)Cl contains Cl⁻ (−1) and OCl⁻ (O is −2, so Cl = +1). (c) H₂SO₅ has one peroxide −O−O− link (two −1 O’s) and three normal O’s (−2): 2(+1) + x + 3(−2) + 2(−1) = 0 ⇒ S = +6.',
      },
      {
        level: 'JEE Main',
        problem: 'How many moles of KMnO₄ are required to completely oxidize 1 mole of Ferrous Oxalate (FeC₂O₄) in acidic medium?',
        solution:
          'In acidic medium, KMnO₄ n-factor = 5. For FeC₂O₄: Fe²⁺ → Fe³⁺ (+1 e⁻) and C₂O₄²⁻ → 2CO₂ (+2 e⁻) ⇒ total n-factor = 3. By Law of Equivalence: n(KMnO₄) × 5 = 1 × 3 ⇒ n(KMnO₄) = 3/5 = 0.6 moles!',
      },
    ],
  },
  {
    id: 'note_c8',
    subject: 'chemistry',
    chapterNo: 'Ch 08',
    title: 'Organic Chemistry: Basic Principles & GOC',
    weightage: 'Foundation of Entire Organic Chem · 3–5 Qs in JEE & NDA',
    coreIdea:
      'General Organic Chemistry (GOC) governs reactivity, intermediate stability (carbocations, carbanions, radicals), acidity/basicity, and purification/quantitative analysis via four electronic effects (Inductive, Resonance/Mesomeric, Hyperconjugation, Electromeric) plus Aromaticity and Stereoisomerism.',
    conceptBlocks: [
      {
        heading: '1. IUPAC Nomenclature, Functional Priority & Isomerism Overview',
        points: [
          'IUPAC Priority Order (Top → Down): −COOH > −SO₃H > Anhydride > Ester (−COOR) > Acid Halide (−COCl) > Amide (−CONH₂) > Nitrile (−CN) > Aldehyde (−CHO) > Ketone (>C=O) > Alcohol (−OH) > Thiol (−SH) > Amine (−NH₂) > Alkene (=) > Alkyne (≡) > Halo/Nitro/Alkoxy (always prefixes!).',
          'Degree of Unsaturation (DU / IHD): DU = (C + 1) − (H + X − N)/2 (ignore O/S!). DU = 1 ⇒ 1 ring OR 1 π-bond; Benzene has DU = 4 (1 ring + 3 π-bonds)!',
          'Structural Isomers: Chain, Position, Functional (Alcohol–Ether, Aldehyde–Ketone, Acid–Ester, 1°/2°/3° Amines!), Metamerism (different alkyl chains on divalent functional group like ethers/ketones), Tautomerism (keto–enol shift requiring α-H on sp³ carbon!).',
          'Geometrical Isomerism (cis/trans & E/Z): Restricted rotation (C=C, C=N, or ring) with TWO DIFFERENT groups on EACH end carbon (a ≠ b and c ≠ d). E/Z uses CIP atomic number priority (higher atomic number = higher priority!).',
        ],
      },
      {
        heading: '2. Electronic Effects: Inductive (I), Resonance (R/M) & Hyperconjugation (H)',
        points: [
          'Inductive Effect (σ-bond shift, distance-dependent, dies after 3 carbons): −I (electron withdrawing): −NF₃⁺ > −NR₃⁺ > −NO₂ > −SO₃H > −CN > −COOH > −F > −Cl > −Br > −I > −OR > −OH > −Ph > −H. +I (donating): −O⁻ > −COO⁻ > 3° > 2° > 1° > −CH₃ > −T > −D > −H.',
          'Resonance / Mesomeric Effect (π-conjugation, distance-INDEPENDENT!): +M (donating lone pair/charge into ring, ortho/para-directing): −O⁻ > −NH₂ > −NHR > −NR₂ > −OH > −OR > −NHCOR > −Ph > −F > −Cl > −Br > −I. −M (withdrawing, meta-directing): −NO₂ > −CN > −CHO > −COR > −COOH > −COOR.',
          'Hyperconjugation ("No-Bond Resonance"): Delocalization of α-C–H σ-electrons into adjacent empty p-orbital (carbocation), half-filled p (radical), or π* (alkene)! MORE α-Hydrogens = GREATER Stability (e.g., (CH₃)₃C⁺ has 9 α-H > (CH₃)₂CH⁺ 6 α-H > CH₃CH₂⁺ 3 α-H > CH₃⁺ 0 α-H; and more substituted alkenes are MORE stable / have LOWER Heat of Hydrogenation!).',
          'Priority Hierarchy: Aromaticity > Resonance/Mesomeric > Hyperconjugation > Inductive! (Exception: Halogens on benzene ring are −I > +M for REACTIVITY [deactivating], yet +M > −I for ORIENTATION [ortho/para directing]!).',
        ],
      },
      {
        heading: '3. Aromaticity (Hückel), Intermediates, Acidity & Basicity',
        points: [
          'Hückel’s Aromaticity Rules: Molecule must be (1) Cyclic, (2) Planar (sp²/sp), (3) Completely Conjugated across the entire ring, and (4) Have (4n + 2) π electrons (2, 6, 10, 14...)! Anti-aromatic: Cyclic, planar, conjugated with 4n π e⁻ (4, 8, 12 — ultra unstable, e.g., cyclobutadiene, cyclopentadienyl cation)! Non-aromatic: sp³ carbon breaks ring conjugation or non-planar (cyclooctatetraene is tub-shaped non-aromatic!).',
          'Reactive Intermediates Stability: Carbocations (sp², 6 e⁻, planar, rearranges via 1,2-hydride/methyl shift or ring expansion!) & Free Radicals (sp², 7 e⁻): 3° > 2° > 1° > CH₃ (plus Benzyl & Allyl resonance!). Carbanions (sp³, 8 e⁻): CH₃⁻ > 1° > 2° > 3° (stabilized by −M / −I, destabilized by +I!).',
          'Acidity Order (Check Conjugate Base Stability!): Strongest = −SO₃H > −COOH > H₂CO₃ > Phenol > H₂O > ROH > HC≡CH > NH₃ > R–H! Note: Ortho-effect makes ALL ortho-substituted benzoic acids STRONGER than benzoic acid itself (steric inhibition of resonance in acid, stabilized anion)!',
          'Basicity of Amines in Aqueous Solution: Solvation + +I + Sterics combine so Methylamines: 2° > 1° > 3° > NH₃ ((CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ — remember "213"!), whereas Ethylamines: 2° > 3° > 1° > NH₃ ("231"!). In GAS phase, pure +I rules: 3° > 2° > 1° > NH₃! Guanidine is an ultra-strong organic base; Aniline is weak (lone pair delocalized into ring); Pyridine (sp² N lone pair NOT in aromatic sextet) ≫ Pyrrole (lone pair IS in aromatic sextet)!',
        ],
      },
      {
        heading: '4. Purification, Lassaigne’s Test & Quantitative Analysis',
        points: [
          'Purification Methods: Simple Distillation (ΔBP > 25 °C); Fractional Distillation (ΔBP small, e.g., crude oil); Steam Distillation (water-immiscible, steam-volatile like o-nitrophenol vs p-nitrophenol!); Distillation Under Reduced Pressure (decomposes at BP, e.g., glycerol); Crystallization; Chromatography (Rf = distance of solute / distance of solvent).',
          'Lassaigne’s Sodium Fusion Extract (converts covalent N, S, X to ionic NaCN, Na₂S, NaX): Nitrogen gives Prussian Blue Fe₄[Fe(CN)₆]₃; Sulfur gives Violet with sodium nitroprusside or black PbS; Both N + S give Blood-Red [Fe(SCN)]²⁺ (with excess Na, NaSCN splits to NaCN + Na₂S!); Halogens give AgCl (white, NH₄OH soluble), AgBr (pale yellow), AgI (yellow, insoluble).',
          'Quantitative Estimation: C & H by Liebig’s combustion (CO₂ & H₂O); Nitrogen by Dumas (measures N₂ gas) or Kjeldahl (converts N → NH₃ — FAILS for Nitro, Azo, and Ring N like Pyridine!); Halogens by Carius (AgX); Sulfur by Carius (BaSO₄).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Degree of Unsaturation (IHD / Rings + π Bonds)',
        equation: 'DU = (C + 1) − (H + X − N) / 2',
      },
      {
        name: 'Hückel Aromatic vs Anti-Aromatic Rule',
        equation: 'Aromatic: (4n + 2) π e⁻ (2, 6, 10...)   |   Anti-Aromatic: (4n) π e⁻ (4, 8, 12...)',
        note: 'Stability order: Aromatic > Non-Aromatic > Anti-Aromatic.',
      },
      {
        name: 'Aqueous Basicity Orders of Aliphatic Amines (Memorize!)',
        equation: 'Methyl: 2° > 1° > 3° > NH₃ ("213")   |   Ethyl: 2° > 3° > 1° > NH₃ ("231")',
      },
      {
        name: 'Quantitative Estimation Mass % Formulas (Sample mass w)',
        equation: '%C = (12/44)(m_CO2 / w)×100   |   %H = (2/18)(m_H2O / w)×100   |   Kjeldahl %N = (1.4 × N_acid × V_used) / w',
      },
    ],
    conceptsAndTricks: [
      'Ring Expansion Carbocation Trick: Whenever a CH₂⁺ sits directly adjacent to a 3-, 4-, or 5-membered strained ring, expand to 4-, 5-, or 6-membered ring instantly to relieve angle strain (4→5 or 5→6)!',
      'Counting Aromaticity Fast: Remember Cyclopropenyl cation (2 π e⁻) and Tropylium cation C₇H₇⁺ (6 π e⁻) and Cyclopentadienyl anion C₅H₅⁻ (6 π e⁻) are ALL AROMATIC!',
      'SIR Effect (Steric Inhibition of Resonance): Bulky ortho groups force −NO₂ or −NR₂ out of the benzene ring plane, shutting off resonance! Explains why 2,6-dimethyl-N,N-dimethylaniline is MORE basic than N,N-dimethylaniline!',
      'DNP/2,4-DNP, Lucas, Bromine Water & NaHCO₃ Tests: Only acids STRONGER than H₂CO₃ (pK_a < 6.35: −COOH, −SO₃H, picric acid—NOT ordinary phenol!) liberate CO₂ effervescence with NaHCO₃!',
    ],
    commonTraps: [
      'Applying Kjeldahl’s nitrogen estimation method to Nitrobenzene, Azobenzene, or Pyridine (Kjeldahl ONLY works for amino/amide nitrogen!).',
      'Classifying Phenol as stronger than NaHCO₃—phenol (pK_a ≈ 10) reacts with NaOH, NOT NaHCO₃ (unless it has ≥ 2 nitro groups like 2,4-dinitro/picric acid)!',
      'Counting Pyridine’s nitrogen lone pair inside its 6 π aromatic ring (it sits in an external sp² orbital perpendicular to the π ring, so Pyridine is strongly aromatic AND basic!).',
      'Using Hückel’s 4n + 2 rule without checking if an sp³ carbon breaks conjugation (e.g. 1,3-cyclohexadiene has 4 π e⁻ and an sp³ CH₂, so it is NON-aromatic, NOT anti-aromatic!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Arrange the following in decreasing order of acidity: Formic acid (HCOOH), Acetic acid (CH₃COOH), Chloroacetic acid (ClCH₂COOH), and Phenol (C₆H₅OH).',
        solution:
          'Carboxylic acids are far stronger than phenol (pK_a ~4 vs 10). Within carboxylic acids, −I of Cl stabilizes ClCH₂COO⁻, while +I of CH₃ destabilizes CH₃COO⁻ relative to HCOO⁻. Order: ClCH₂COOH > HCOOH > CH₃COOH > C₆H₅OH.',
      },
      {
        level: 'JEE Main',
        problem: 'In Kjeldahl’s estimation, ammonia evolved from 0.5 g of organic compound neutralized 10 mL of 1 M H₂SO₄. Calculate % of Nitrogen.',
        solution:
          'Normality of 1 M H₂SO₄ = 2 N! Thus milliequivalents = 2 × 10 = 20 meq. %N = (1.4 × N × V_mL) / w = (1.4 × 2 × 10) / 0.5 = 28 / 0.5 = 56%.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Compare the stability of: (I) Cyclopentadienyl anion, (II) Cyclopropenyl cation, (III) Cycloheptatrienyl (tropylium) anion, (IV) Cyclobutadiene.',
        solution:
          '(I) 6 π e⁻ (4 π + 2 from lone pair) → Aromatic! (II) 2 π e⁻ → Aromatic! (III) Tropylium ANION has 8 π e⁻ (3 double bonds + 2 from lone pair) → Anti-Aromatic (unlike tropylium CATION which is 6 π aromatic)! (IV) 4 π e⁻ → Anti-Aromatic! Hence (I) and (II) are aromatic and stable; (III) and (IV) are anti-aromatic and highly unstable.',
      },
    ],
  },
  {
    id: 'note_c9',
    subject: 'chemistry',
    chapterNo: 'Ch 09',
    title: 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Benzene)',
    weightage: 'High Yield · Core Reaction Mechanisms & Named Reactions (2–3 Qs)',
    coreIdea:
      'Hydrocarbons establish every fundamental organic reaction mechanism: Free Radical Substitution in Alkanes, Electrophilic Addition & Syn/Anti Stereochemistry in Alkenes/Alkynes, Ozonolysis structure elucidation, and Electrophilic Aromatic Substitution (EAS) directing rules on Benzene.',
    conceptBlocks: [
      {
        heading: '1. Alkanes: Preparations, Conformations & Free Radical Halogenation',
        points: [
          'Preparations: Catalytic hydrogenation (H₂/Ni,Pt,Pd); Wurtz Reaction (2RX + 2Na/dry ether → R–R, symmetric alkanes only, FAILS for 3° RX!); Kolbe’s Electrolysis (2RCOONa → R–R at ANODE + H₂ at cathode); Soda-Lime Decarboxylation (RCOONa + NaOH/CaO → R–H, loses 1 carbon!).',
          'Conformations of Ethane & Butane: Staggered (dihedral 60°) is lowest energy; Eclipsed (0°) highest (torsional strain = 12 kJ/mol). For n-Butane: Anti (180°) > Gauche (60°) > Partially Eclipsed > Fully Eclipsed (Note: Ethylene glycol has Gauche MORE stable than Anti due to intramolecular H-bonding!).',
          'Free Radical Halogenation (Cl₂/hν or Br₂/hν): Reactivity order of H: 3° > 2° > 1°. Bromination is HIGHLY SELECTIVE (~1600 : 82 : 1 for 3°:2°:1°), whereas Chlorination is less selective (~5 : 3.8 : 1)! Rate of F₂ > Cl₂ > Br₂ > I₂ (iodination is reversible—requires HIO₃/HNO₃!).',
        ],
      },
      {
        heading: '2. Alkenes: Preparation, Markovnikov vs Peroxide, Ozonolysis & Hydration',
        points: [
          'Alkene Preparation (E2 / E1 Elimination): Dehydrohalogenation (alc. KOH) and Acid Dehydration of alcohols (conc. H₂SO₄/Δ — proceeds via Carbocation with rearrangement!) obey Saytzeff’s Rule (more substituted, stable alkene is major).',
          'Electrophilic Addition & Carbocation Rearrangement: HX addition goes via Markovnikov’s Rule (H⁺ goes to C with more H’s so MORE STABLE carbocation forms—watch for 1,2-hydride/methyl shifts!). Addition of X₂/CCl₄ proceeds via cyclic halonium ion → pure ANTI-addition!',
          'Anti-Markovnikov (Kharasch Peroxide Effect): HBr + ROOR (peroxide) ONLY (fails for HCl and HI due to thermodynamics!) adds via free radicals so Br goes to the LESS substituted carbon!',
          'Hydration Methods Comparison: (1) H₃O⁺ (Markovnikov + rearrangement); (2) Oxymercuration–Demercuration Hg(OAc)₂, NaBH₄ (Markovnikov, NO rearrangement!); (3) Hydroboration–Oxidation B₂H₆/THF, H₂O₂/OH⁻ (Anti-Markovnikov SYN addition, NO rearrangement!).',
          'Ozonolysis (O₃, Zn/H₂O — Reductive): Cleaves C=C cleanly and attaches "=O" to both doubly bonded carbons! Oxidative (O₃/H₂O₂ or hot KMnO₄/H⁺) turns =CH₂ into CO₂ and =CHR into RCOOH!',
        ],
      },
      {
        heading: '3. Alkynes: Acidity, Lindlar vs Birch Reduction & Kucherov Hydration',
        points: [
          'Terminal Alkyne Acidity (HC≡CH, sp, 50% s-char): Reacts with Na, NaNH₂, and Tollen’s/Ammoniacal Cu₂Cl₂ (gives white Ag₂C₂ or red Cu₂C₂ precipitate — distinguishes terminal 1-alkynes from internal 2-alkynes!).',
          'Partial Reduction of Alkynes to Alkenes: H₂ / Lindlar’s Catalyst (Pd/CaCO₃ + quinoline) gives CIS-alkene (Syn addition); Na / liquid NH₃ (Birch Reduction) gives TRANS-alkene (Anti addition)!',
          'Hydration (Kucherov’s Reaction, Hg²⁺ / H₂SO₄): Alkynes add H₂O via Markovnikov to give unstable Enol, which tautomerizes to Ketone (ONLY Ethyne gives Acetaldehyde CH₃CHO!).',
          'Cyclic Polymerization: 3 HC≡CH passed through red-hot Fe tube (873 K) → Benzene (C₆H₆)!',
        ],
      },
      {
        heading: '4. Benzene & Electrophilic Aromatic Substitution (EAS)',
        points: [
          'Five Standard EAS Reactions: (1) Nitration (conc. HNO₃ + H₂SO₄ → NO₂⁺ electrophile); (2) Halogenation (Cl₂/FeCl₃ → Cl⁺); (3) Sulfonation (fuming H₂SO₄ → SO₃, REVERSIBLE!); (4) Friedel–Crafts Alkylation (RCl/AlCl₃ → R⁺, carbocation rearranges & FAILS on strongly deactivated rings like nitrobenzene or aniline!); (5) Friedel–Crafts Acylation (RCOCl/AlCl₃ → R–C≡O⁺, NO rearrangement!).',
          'Activating & Directing Effects: All +M/+I groups (−OH, −NH₂, −OR, −R) are Ortho/Para directors and ACTIVATE the ring! All −M groups (−NO₂, −CN, −CHO, −COOH, −SO₃H) are Meta directors and DEACTIVATE the ring! Halogens (−F, −Cl, −Br, −I) are DEACTIVATING (−I) yet ORTHO/PARA directing (+M)!',
          'Side-Chain Oxidation: Any alkylbenzene with at least ONE benzylic H oxidizes completely with hot KMnO₄/H⁺ → Benzoic Acid (C₆H₅COOH)! (tert-Butylbenzene has NO benzylic H, so no reaction!).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Alkene Reductive Ozonolysis Rule',
        equation: 'R₁–CH=CH–R₂   +(O₃, Zn/H₂O)→   R₁–CHO + O=CH–R₂',
        note: 'Reverse trick: To reconstruct the parent alkene from carbonyl fragments, erase "=O" from both and weld those two carbons together with "="!',
      },
      {
        name: 'Stereoselective Alkyne Reductions',
        equation: 'R–C≡C–R′  +  H₂/Lindlar → cis-Alkene   |   +  Na/liq. NH₃ → trans-Alkene',
      },
      {
        name: 'Kharasch Peroxide Effect Scope',
        equation: 'R–CH=CH₂ + HBr (Peroxide) → R–CH₂–CH₂–Br (Anti-Markovnikov)',
        note: 'ONLY works with HBr—NEVER with HCl, HI, or HF!',
      },
      {
        name: 'EAS Rate & Orientation Summary',
        equation: 'Rate: Ph–OH > Ph–CH₃ > Ph–H > Ph–Cl > Ph–NO₂',
        note: 'Ortho/Para: −NH₂, −OH, −OR, −R, −X  |  Meta: −NO₂, −CN, −CHO, −COR, −COOH, −SO₃H.',
      },
    ],
    conceptsAndTricks: [
      'Cis/Trans + Syn/Anti Stereochemistry ("CAR / TAS"): Cis-alkene + Anti addition → Racemic (±); Cis + Syn → Meso; Trans + Anti → Meso; Trans + Syn → Racemic ("CAR-TAS")!',
      'Baeyer’s Reagent (cold dilute alkaline KMnO₄): Decolorizes purple color via SYN-dihydroxylation (forms cis-diol) — classic unsaturation test!',
      'Wurtz Reaction with 2 different halides RX + R′X gives 3 products (R–R, R′–R′, and R–R′), making yield poor.',
      'Boiling Points of Isomeric Alkanes: Branching makes molecules spherical, cutting surface area and van der Waals forces ⇒ BP DECREASES with branching (n-pentane > isopentane > neopentane)!',
    ],
    commonTraps: [
      'Applying Peroxide Effect to HCl + ROOR (gives normal Markovnikov product, NOT anti-Markovnikov!).',
      'Performing Friedel–Crafts Alkylation/Acylation on Nitrobenzene or Aniline (Nitrobenzene is too strongly deactivated; Aniline forms salt C₆H₅NH₂⁺AlCl₃⁻ turning meta-deactivating!).',
      'Forgetting carbocation rearrangement in Friedel–Crafts Alkylation: Benzene + n-propyl chloride / AlCl₃ gives ISOPROPYLBENZENE (Cumene) as major product, NOT n-propylbenzene!',
      'Forgetting to count H₂ evolution in Kolbe’s electrolysis: alkane + CO₂ come out at ANODE while NaOH + H₂ form at CATHODE!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'An alkene C₅H₁₀ on reductive ozonolysis gives propanal (CH₃CH₂CHO) and ethanal (CH₃CHO). Identify the alkene.',
        solution:
          'Put the two carbonyls nose-to-nose and remove the two O atoms: CH₃CH₂CH=O + O=CHCH₃ → CH₃–CH₂–CH=CH–CH₃, which is Pent-2-ene!',
      },
      {
        level: 'JEE Main',
        problem: 'What is the major product when 3-methylbut-1-ene reacts with (a) HCl, (b) HBr in presence of benzoyl peroxide, (c) B₂H₆ followed by H₂O₂/OH⁻?',
        solution:
          '(a) H⁺ gives 2° carbocation (CH₃)₂CH–CH⁺–CH₃, which undergoes 1,2-hydride shift to more stable 3° carbocation ⇒ 2-chloro-2-methylbutane! (b) Free radical peroxide effect adds Br to terminal carbon ⇒ 1-bromo-3-methylbutane. (c) Hydroboration–oxidation gives Anti-Markovnikov alcohol with no rearrangement ⇒ 3-methylbutan-1-ol.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Convert Benzene into m-Nitroacetophenone in minimum clean steps (watch order of EAS!).',
        solution:
          'Notice BOTH −COCH₃ and −NO₂ are meta-directing! However, Friedel–Crafts Acylation FAILS on Nitrobenzene (too deactivated). Therefore, acylate FIRST: (1) Benzene + CH₃COCl / AlCl₃ → Acetophenone (C₆H₅COCH₃). (2) Nitrate Acetophenone (conc. HNO₃ + conc. H₂SO₄) → m-Nitroacetophenone!',
      },
    ],
  },
];
