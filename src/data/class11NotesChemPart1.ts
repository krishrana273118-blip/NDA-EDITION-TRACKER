import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_NOTES_CHEM_PART1: ChapterRevisionNote[] = [
  {
    id: 'note_c1',
    subject: 'chemistry',
    chapterNo: 'Ch 01',
    title: 'Some Basic Concepts of Chemistry (Mole Concept)',
    weightage: 'Foundation of All Physical Chemistry · 1–2 Qs in JEE & NDA',
    coreIdea:
      'Mole Concept bridges atomic particle counts (N_A = 6.022 × 10²³) to macroscopic mass, gas volume, and solution concentrations—powering stoichiometry, Limiting Reagent logic, POAC (atom conservation), Eudiometry gas analysis, and Oleum/H₂O₂ concentration conversions.',
    conceptBlocks: [
      {
        heading: '1. Laws of Chemical Combination, Atomic Mass & Mole Conversions',
        points: [
          'Five Fundamental Laws: Conservation of Mass (Lavoisier); Definite Proportions (Proust); Multiple Proportions (Dalton: CO & CO₂); Gay-Lussac’s Gaseous Volumes; Avogadro’s Law (equal V at same T, P contains equal N).',
          'Atomic Mass Unit (1 u or amu): Exactly (1/12)th mass of one ¹²C atom = 1.6605 × 10⁻²⁴ g = 1/N_A g. Average Atomic Mass = Σ(% abundance × isotopic mass) / 100.',
          '1 Mole = 6.022 × 10²³ entities = Gram Atomic/Molecular Mass = 22.4 L ideal gas at 1 atm, 273.15 K (old STP) or 22.71 L at 1 bar, 273.15 K (new IUPAC STP).',
          'Empirical vs Molecular Formula: Vapour Density (VD) = Molar Mass / 2 (relative to H₂). Compute simplest integer mole ratio for Empirical Formula, then multiply subscripts by integer n = Molecular Mass / Empirical Mass.',
        ],
      },
      {
        heading: '2. Stoichiometry, Limiting Reagent, % Yield & POAC',
        points: [
          'Limiting Reagent (LR) Rule: Always balance the chemical equation first! Compute (given moles / stoichiometric coefficient) for EACH reactant. The reactant with the SMALLEST ratio is the Limiting Reagent—it gets 100% consumed and determines all product yields and leftover excess reactants!',
          '% Purity & % Yield: Raw sample mass × (% Purity / 100) = pure reactant mass (apply BEFORE finding moles!). Actual Product = Theoretical Product × (% Yield / 100).',
          'Principle of Atom Conservation (POAC): Atoms are conserved even across multi-step or unbalanced reactions: Moles of Element X in Reactant = Moles of Element X in Product (e.g., for KClO₃ → KCl + O₂, 1·n(KClO₃) = 1·n(KCl) and 3·n(KClO₃) = 2·n(O₂))!',
          'Eudiometry (Gas Combustion): Burn hydrocarbon C_x H_y in excess O₂: C_x H_y + (x + y/4) O₂ → x CO₂ + (y/2) H₂O(l). At room T, H₂O condenses to negligible liquid volume; passing remaining gas through KOH/NaOH absorbs CO₂ (gives x!), and alkaline pyrogallol absorbs residual O₂!',
        ],
      },
      {
        heading: '3. Solution Concentration Terms, Interconversions & Special Strengths',
        points: [
          'Temperature-Dependent (involve Volume): Molarity M (mol/L), Normality N (eq/L = M × n-factor), Formality, % w/V, % V/V. Since V expands with heat, Molarity drops slightly when heated!',
          'Temperature-Independent (pure Mass/Mole ratios): Molality m (mol/kg solvent), Mole Fraction χ (Σ χ_i = 1), % w/w, ppm ((mass solute/mass solution) × 10⁶).',
          'Hardness of Water (CaCO₃ equivalents): ppm of CaCO₃ = (mass of CaCO₃ equivalent / mass of water) × 10⁶.',
          '% Labelling of Oleum (H₂S₂O₇ = H₂SO₄ + SO₃): "109% Oleum" means 100 g oleum reacts with 9 g H₂O (0.5 mol H₂O) to give 109 g pure H₂SO₄. Since 1 mol SO₃ (80 g) consumes 1 mol H₂O (18 g), % free SO₃ = (80/18) × (% label − 100)!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Mole Conversion Triangle & Vapour Density',
        equation: 'n = w(g) / M = N / N_A = V_gas(L at 1 atm, 273 K) / 22.4   |   Molar Mass = 2 × Vapour Density',
      },
      {
        name: 'Molarity, Molality & Dilution / Mixing',
        equation: 'M = n_solute / V_sol(L)   |   m = n_solute / W_solvent(kg)   |   M_mix = (M₁V₁ + M₂V₂)/(V₁ + V₂)',
      },
      {
        name: 'Exact Density–Molarity–Molality Conversions (d in g/mL)',
        equation: 'M = (10 · %w/w · d) / M_solute   |   m = (1000 · M) / (1000·d − M·M_solute)',
      },
      {
        name: 'Mole Fraction ↔ Molality Shortcut (Aqueous Solution, M_H2O = 18)',
        equation: 'm = (1000 · χ_solute) / [(1 − χ_solute) · M_solvent]',
      },
      {
        name: 'Volume Strength of H₂O₂ & % Oleum Free SO₃',
        equation: 'Vol Strength (H₂O₂) = 11.2 × M = 5.6 × N   |   % Free SO₃ in x% Oleum = (80/18)(x − 100)',
      },
    ],
    conceptsAndTricks: [
      'Aqueous Dilute Benchmarks: Pure water Molarity = 1000/18 = 55.55 M! A 1 M aqueous solution has slightly LESS than 1 kg water per liter if solute adds volume, so typically m > M when d ≈ 1 (Wait: M < m whenever d < 1 + M·M_s/1000! Test with formula m = 1000M/(1000d − M·M_s)!).',
      'Mixture Combustion Algebra: For a mixture of CH₄ (a mol) and C₂H₄ (b mol), total CO₂ = a + 2b and O₂ used = 2a + 3b—two linear equations solve the exact mole%!',
      'Using POAC avoids writing messy redox coefficients in problems like Fe₃O₄ → Fe₂O₃ or C_x H_y O_z combustion!',
    ],
    commonTraps: [
      'Dividing by Volume of SOLUTION instead of Mass of SOLVENT (in kg) inside Molality!',
      'Using 22.4 L/mol for liquid H₂O or solid CaCO₃ at STP (22.4 L holds ONLY for ideal GASES!).',
      'Picking the smaller GRAM mass as Limiting Reagent instead of the smallest (moles / stoichiometric coefficient) ratio!',
      'Writing Molarity of 1 m aqueous solution = 1 M (always check density!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Calculate the molality of a 20% (w/w) aqueous NaOH solution (NaOH = 40 g/mol).',
        solution:
          'Take 100 g solution: mass of NaOH = 20 g (20/40 = 0.5 mol); mass of solvent (water) = 100 − 20 = 80 g = 0.08 kg. Molality m = 0.5 / 0.08 = 6.25 mol/kg.',
      },
      {
        level: 'JEE Main',
        problem: 'Find the molarity and % free SO₃ of a sample labelled "118% Oleum". What volume strength does 2 M H₂O₂ have?',
        solution:
          'Excess H₂O consumed = 118 − 100 = 18 g = 1 mol H₂O, which reacts with 1 mol SO₃ (80 g) per 100 g oleum! Thus % free SO₃ = 80% (and H₂SO₄ = 20%). For 2 M H₂O₂: Volume strength = 11.2 × 2 = 22.4 V.',
      },
      {
        level: 'JEE Advanced',
        problem: '10 mL of a gaseous hydrocarbon is exploded with 80 mL O₂. After cooling to room temp, gas volume shrinks to 60 mL, and after passing through KOH it drops further to 30 mL. Identify the hydrocarbon.',
        solution:
          'CO₂ absorbed by KOH = 60 − 30 = 30 mL ⇒ x = V(CO₂)/V(HC) = 30/10 = 3! Unused O₂ left = 30 mL ⇒ O₂ consumed = 80 − 30 = 50 mL ⇒ x + y/4 = 50/10 = 5 ⇒ 3 + y/4 = 5 ⇒ y/4 = 2 ⇒ y = 8. Hydrocarbon is C₃H₈ (Propane)!',
      },
    ],
  },
  {
    id: 'note_c2',
    subject: 'chemistry',
    chapterNo: 'Ch 02',
    title: 'Structure of Atom',
    weightage: 'Very High Yield · 2–3 Qs in JEE Main/Adv & NDA',
    coreIdea:
      'Atomic structure traces the journey from subatomic discovery (e/m, Millikan, Rutherford α-scattering) and electromagnetic quantization (Planck, Photoelectric Effect, Bohr’s 1-electron atom) to wave-particle duality (de Broglie, Heisenberg) and Schrödinger’s 3D quantum orbitals (n, l, m_l, m_s, nodes, radial probability curves).',
    conceptBlocks: [
      {
        heading: '1. Subatomic Models, EM Waves, Planck & Photoelectric Effect',
        points: [
          'Fundamental Constants & Isotopes/Isobars/Isotones: Isotopes = same Z (protons); Isobars = same A (nucleons); Isotones = same N (neutrons = A − Z); Isoelectronic = same total electron count.',
          'Planck’s Quantum Theory: Energy of photon E = hν = hc/λ ≈ 12400 / λ(Å) eV (or 1240 / λ(nm) eV). Number of photons emitted per second = Power / E_photon.',
          'Photoelectric Effect (Einstein): hν = Φ (work function hν₀ = hc/λ₀) + KE_max = Φ + e V_s (stopping potential V_s). Key rules: (1) Zero emission if ν < ν₀ (or λ > λ₀), regardless of intensity; (2) Increasing INTENSITY increases photocurrent (# electrons), while KE_max & V_s stay UNCHANGED; (3) Increasing FREQUENCY increases KE_max & V_s linearly (slope of KE_max vs ν graph = h!).',
        ],
      },
      {
        heading: '2. Bohr’s Model & Hydrogen Atomic Spectrum (1-Electron ONLY!)',
        points: [
          'Valid ONLY for single-electron species: H, He⁺ (Z=2), Li²⁺ (Z=3), Be³⁺ (Z=4). Postulates: electrostatic pull provides centripetal mv²/r, angular momentum quantized mvr = n h/(2π), radiation emitted ONLY during transitions ΔE = hν.',
          'Scaling Rules to Memorize: r_n ∝ n²/Z; v_n ∝ Z/n; E_n ∝ −Z²/n²; Orbital Frequency f ∝ Z²/n³; Time Period T ∝ n³/Z²; Magnetic Moment μ ∝ n (independent of Z!). Note Kinetic Energy = −E_total and Potential Energy U = 2 E_total!',
          'Hydrogen Spectrum Series: Lyman (n₁ = 1, UV), Balmer (n₁ = 2, Visible!), Paschen (n₁ = 3, IR), Brackett (n₁ = 4, IR), Pfund (n₁ = 5, IR), Humphrey (n₁ = 6, Far IR).',
          'Spectral Line Counts: From n₂ → n₁ in a large sample: Max distinct lines = (n₂ − n₁)(n₂ − n₁ + 1)/2. For ONE single atom de-exciting from n₂ → n₁: max lines emitted = (n₂ − n₁)!',
        ],
      },
      {
        heading: '3. de Broglie Waves, Heisenberg Uncertainty & Schrödinger Model',
        points: [
          'de Broglie Wavelength: λ = h/p = h/(mv) = h/√(2mK) = h/√(2mqV). For electron accelerated across V volts: λ(Å) ≈ 12.27 / √V. Standing-wave quantization in Bohr orbit: 2π r_n = n λ (number of de Broglie waves in n-th orbit = n!).',
          'Heisenberg Uncertainty Principle: Δx · Δp ≥ h/(4π) ⇔ Δx · Δv ≥ h/(4π m). Rules out fixed Bohr trajectories for microscopic particles.',
          'Schrödinger Wave Equation (Ĥψ = Eψ): ψ is probability amplitude (can be ±); |ψ|² is probability density; Radial Probability Distribution Function (4π r² R² dr) gives probability of finding electron in spherical shell [r, r + dr]! Radial nodes are radii where R(r) = 0 (curve touches r-axis between peaks!).',
        ],
      },
      {
        heading: '4. Quantum Numbers, Orbital Shapes, Nodes & Aufbau Rules',
        points: [
          '4 Quantum Numbers: Principal n = 1, 2, 3... (shell size/energy; max orbitals = n², max e⁻ = 2n²); Azimuthal l = 0..n−1 (subshell: s=0, p=1, d=2, f=3; orbital angular momentum = √(l(l+1)) ħ); Magnetic m_l = −l..+l (2l + 1 orbitals per subshell); Spin m_s = ±½ (spin angular momentum = √(s(s+1)) ħ = √3/2 ħ).',
          'Nodes (Zero Electron Probability Surfaces): Radial/Spherical Nodes = n − l − 1; Angular/Planar Nodes = l; Total Nodes = n − 1! Note: d_(z²) has l = 2 angular nodes shaped as 2 CONICAL surfaces instead of flat planes!',
          'Aufbau (n + l) Rule, Pauli & Hund: Lower (n + l) fills first; ties broken by LOWER n. Pauli: no two e⁻ share all 4 quantum numbers. Hund: pair electrons in degenerate orbitals ONLY after each gets 1 parallel-spin electron (exchange energy stabilization!).',
          'Half/Full-Filled Stability Exceptions: Cr (Z=24): [Ar] 3d⁵ 4s¹; Cu (Z=29): [Ar] 3d¹⁰ 4s¹ (also Mo, Pd [Kr]4d¹⁰5s⁰, Ag, Pt, Au). Remember: when transition metals ionize (Fe → Fe²⁺), electrons ALWAYS leave 4s BEFORE 3d!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Photon Energy & Photoelectric Equation',
        equation: 'E(eV) = 12400 / λ(Å)   |   hν = Φ + KE_max = hν₀ + e V_s',
      },
      {
        name: 'Bohr Orbit Radius, Speed & Energy (1-Electron Species)',
        equation: 'r_n = 0.529 (n²/Z) Å   |   v_n = 2.18 × 10⁶ (Z/n) m/s   |   E_n = −13.6 (Z²/n²) eV',
        note: 'Hydrogen energy ladder: n=1: −13.6 eV, n=2: −3.4 eV, n=3: −1.51 eV, n=4: −0.85 eV, n=∞: 0 eV.',
      },
      {
        name: 'Bohr Energy Partition (Virial Relation)',
        equation: 'KE = −E_total = +13.6 Z²/n² eV   |   PE (U) = 2 E_total = −27.2 Z²/n² eV',
      },
      {
        name: 'Rydberg Formula for Spectral Wavelengths',
        equation: '1 / λ = ν̄ = R_H Z² (1/n₁² − 1/n₂²)   (R_H = 1.097 × 10⁷ m⁻¹ ≈ 1/(912 Å))',
      },
      {
        name: 'de Broglie Wavelength & Electron Volt Shortcut',
        equation: 'λ = h / √(2 m q V)   |   λ_electron(Å) ≈ 12.27 / √V',
      },
      {
        name: 'Heisenberg Uncertainty & Orbital Angular Momentum',
        equation: 'Δx · Δp ≥ h / (4π)   |   L_orbital = √(l(l + 1)) · (h / 2π)',
      },
      {
        name: 'Orbital Nodes & Spin-Only Magnetic Moment',
        equation: 'Radial = n − l − 1   |   Angular = l   |   Total = n − 1   |   μ = √(n_unpaired (n_unpaired + 2)) BM',
      },
    ],
    conceptsAndTricks: [
      'Hydrogen Visible Transitions Shortcut: Balmer H_α (3→2) = 1.89 eV (656 nm, red); H_β (4→2) = 2.55 eV (486 nm); H_γ (5→2) = 2.86 eV; Series Limit (∞→2) = 3.40 eV (365 nm)!',
      'Counting Peaks in Radial Probability Graph (4πr²R² vs r): Number of radial nodes = n − l − 1, so total peaks/maxima = (n − l − 1) + 1 = n − l! (Example: 3s has 3 peaks and 2 nodes; 3p has 2 peaks and 1 node; 3d has 1 peak and 0 nodes!)',
      'Series Limit Shortcut: Shortest wavelength (max ΔE) in any series occurs for n₂ = ∞; Longest wavelength (first line) occurs for n₂ = n₁ + 1!',
      'Using 1/R_H ≈ 911.6 Å: Minimum wavelength of Lyman (∞→1) in H is immediately 912 Å, and Balmer limit (∞→2) is 4 × 912 = 3648 Å!',
    ],
    commonTraps: [
      'Applying Bohr formulas to Helium atom (He has 2 e⁻; ONLY works for He⁺, Li²⁺, Be³⁺!).',
      'Confusing Bohr Angular Momentum (mvr = nh/2π, which gives 1 ħ for ground state) with Schrödinger Orbital Angular Momentum (√(l(l+1))ħ, which is ZERO for 1s since l = 0!).',
      'Saying 3d electrons are removed before 4s during ionization (4s is outermost n=4, so Fe²⁺ is [Ar] 3d⁶ 4s⁰!).',
      'Confusing Radial Nodes (n − l − 1) with Total Nodes (n − 1).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Find the number of radial nodes, angular nodes, and orbital angular momentum of a 4d electron.',
        solution:
          'For 4d: n = 4, l = 2. Radial nodes = n − l − 1 = 4 − 2 − 1 = 1. Angular nodes = l = 2. Total nodes = 3. Orbital angular momentum = √(2(2+1)) ħ = √6 h/(2π).',
      },
      {
        level: 'JEE Main',
        problem: 'In a Hydrogen-like sample, electrons de-excite from n = 4 to n = 1. How many total distinct spectral lines are observed, and how many lie in the UV vs Visible region?',
        solution:
          'Total distinct lines = (4 − 1)(4 − 1 + 1)/2 = 3×4/2 = 6 lines. Lines ending at n₁ = 1 (Lyman: 4→1, 3→1, 2→1) = 3 UV lines; lines ending at n₁ = 2 (Balmer: 4→2, 3→2) = 2 Visible lines; line ending at n₁ = 3 (Paschen: 4→3) = 1 IR line.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Light of wavelength 4000 Å falls on a metal of work function 2.1 eV. Find the stopping potential and the de Broglie wavelength of the fastest emitted photoelectron.',
        solution:
          'Photon energy E = 12400 / 4000 = 3.1 eV. Maximum KE = 3.1 − 2.1 = 1.0 eV ⇒ Stopping potential V_s = 1.0 V! Fastest photoelectron accelerated/carrying K = 1.0 eV has de Broglie wavelength λ ≈ 12.27 / √1.0 = 12.27 Å.',
      },
    ],
  },
  {
    id: 'note_c3',
    subject: 'chemistry',
    chapterNo: 'Ch 03',
    title: 'Classification of Elements & Periodicity',
    weightage: 'High ROI · Direct Conceptual Questions & Exceptions (1–2 Qs)',
    coreIdea:
      'Modern Periodic Law makes properties periodic functions of atomic number Z via recurring valence configurations and Effective Nuclear Charge (Z_eff = Z − σ). Mastering Slater’s screening + half/full-filled subshells explains EVERY periodic trend and critical exception in Atomic Radius, IE, Δ_eg H, Electronegativity, and Oxide Nature.',
    conceptBlocks: [
      {
        heading: '1. Modern Periodic Table, IUPAC Naming & Block Identification',
        points: [
          'Blocks: s-block (Groups 1–2, ns¹⁻²), p-block (Groups 13–18, ns² np¹⁻⁶), d-block (Groups 3–12, (n−1)d¹⁻¹⁰ ns⁰⁻² — note Zn, Cd, Hg are d-block but NOT transition elements because d¹⁰ in ground & common oxidation states!), f-block (Lanthanoids 4f, Actinoids 5f, all sit in Group 3!).',
          'IUPAC > 100 Naming Digits: 0 = nil (n), 1 = un (u), 2 = bi (b), 3 = tri (t), 4 = quad (q), 5 = pent (p), 6 = hex (h), 7 = sept (s), 8 = oct (o), 9 = enn (e) + suffix "-ium". E.g. Z = 119 → Ununennium (Uue).',
          'Effective Nuclear Charge (Z_eff = Z − σ): Shielding strength order is s > p > d > f. Across a period (L → R), Z_eff INCREASES steadily because new valence e⁻ shield poorly; down a group, new shell + shielding keeps valence pull lower.',
        ],
      },
      {
        heading: '2. Atomic & Ionic Radii + Critical Period/Group Exceptions',
        points: [
          'Radius Hierarchy: van der Waals Radius (Noble Gases!) > Metallic Radius > Covalent Radius. For any atom/ions: Anion > Parent Neutral Atom > Cation (e.g. H⁻ > H > H⁺).',
          'Isoelectronic Series (same e⁻ count, e.g. N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺): Higher nuclear charge Z pulls electrons closer ⇒ Radius ∝ 1/Z: N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺!',
          'Group 13 Anomaly: Ga has SMALLER (or ~equal) radius than Al (Al 143 pm > Ga 135 pm) due to poor shielding of intervening 10 d-electrons in Ga!',
          'Lanthanoid Contraction (4f poor shielding!): 4d and 5d series elements in the same group have nearly IDENTICAL atomic radii (Zr ≈ Hf, Nb ≈ Ta, Mo ≈ W)!',
        ],
      },
      {
        heading: '3. Ionization Enthalpy (IE) & Electron Gain Enthalpy (Δ_eg H) + Exceptions',
        points: [
          'Ionization Enthalpy (Endothermic, +ve): Increases L → R, decreases Top → Bottom. Period 2 EXACT IE₁ order: Li < B < Be < C < O < N < F < Ne! Why? Be (2s²) > B (2s²2p¹) because 2s penetrates closer; N (2p³ half-filled) > O (2p⁴) due to pairing repulsion in O!',
          'Period 3 & Group 13 IE Exceptions: Mg > Al and P > S (same subshell reasons). In Group 13: B > Tl > Ga > Al > In (poor 3d/4f shielding makes Tl > Ga > Al)! In Group 14: Pb > Sn!',
          'Successive IE Jump: A massive jump between IE_k and IE_(k+1) proves the atom has exactly k valence electrons (reaching stable noble-gas core)!',
          'Electron Gain Enthalpy (Δ_eg H): Period 3 > Period 2 for halogens & chalcogens! Because compact 2p orbitals in F and O suffer strong e⁻–e⁻ repulsion, Cl is MORE negative than F (Cl > F > Br > I), and S > Se > Te > Po > O (Oxygen is LEAST negative in Group 16!). Positive Δ_eg H (endothermic): Noble gases, Be, Mg, and N!',
        ],
      },
      {
        heading: '4. Electronegativity (EN), Diagonal Relation & Oxide Acidity',
        points: [
          'Electronegativity Scales: Pauling (most common: F = 4.0, O = 3.5, Cl ≈ N = 3.0, Br = 2.8, C ≈ S ≈ I = 2.5, H = 2.1); Mulliken EN_M = (IE + EA)/2, and EN_Pauling ≈ EN_Mulliken / 2.8 (in eV). Remember: EN increases with s-character (sp > sp² > sp³) and higher positive oxidation state (Fe³⁺ > Fe²⁺)!',
          'Diagonal Relationships (similar charge/radius ratio = polarizing power): Li ↔ Mg, Be ↔ Al, B ↔ Si.',
          'Oxides & Hydroxides Nature: Non-metal higher oxides = Acidic (SO₃, N₂O₅, Cl₂O₇); Metal lower oxides = Basic (Na₂O, CaO, MgO); Neutral Oxides (memorize all 3!): CO, NO, N₂O; Amphoteric Oxides ("Zanabe Ali Be-Gaya Punjabi Song"): ZnO, Al₂O₃, BeO, Ga₂O₃, PbO/PbO₂, SnO/SnO₂, As₂O₃, Sb₂O₃, Cr₂O₃!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Slater’s Effective Nuclear Charge',
        equation: 'Z_eff = Z − σ',
        note: 'For ns/np valence electron: other same-shell (ns/np) e⁻ contribute 0.35 (0.30 for 1s), (n−1) shell gives 0.85, (n−2) or inner gives 1.00.',
      },
      {
        name: 'Mulliken to Pauling Electronegativity Conversion',
        equation: 'χ_Pauling ≈ (IE + EA) / 5.6   (IE, EA in eV)   |   = (IE + EA) / 540   (in kJ/mol)',
      },
      {
        name: 'Hannay–Smith % Ionic Character',
        equation: '% Ionic Character = 16 |Δχ| + 3.5 (Δχ)²',
      },
      {
        name: 'Exact Period-2 Ionization Enthalpy Order',
        equation: 'IE₁:  Li < B < Be < C < O < N < F < Ne',
        note: 'IE₂ shifts by 1 electron right! Highest IE₂ in Period 2 is O⁺ (2p³ half-filled > N⁺ 2p²)!',
      },
      {
        name: 'Exact Halogen & Chalcogen Electron Affinity Order',
        equation: 'Cl > F > Br > I   |   S > Se > Te > Po > O',
      },
    ],
    conceptsAndTricks: [
      'Finding Period, Group & Block from Any Z ≤ 118: Compare Z against Noble Gas magic numbers: 2 (P1), 10 (P2), 18 (P3), 36 (P4), 54 (P5), 86 (P6), 118 (P7)! Period = next noble gas period. Group = 18 − (Next Noble Gas − Z) (unless it lands in Lanthanoids 57–71 or Actinoids 89–103, which are Group 3)!',
      'IE₂ Comparison Shortcut: Simply remove 1 electron mentally and compare IE₁ of the resulting ions! E.g. O⁺ (2p³) > N⁺ (2p²) because O⁺ now has the stable half-filled 2p³ core!',
      'Oxide Acidic Strength Rule: For same element in different oxidation states (MnO < Mn₂O₃ < MnO₂ < Mn₂O₇; HClO < HClO₂ < HClO₃ < HClO₄), higher positive oxidation state = STRONGER ACID!',
    ],
    commonTraps: [
      'Ranking F > Cl in Electron Affinity (Cl has the MOST negative Δ_eg H in the ENTIRE Periodic Table, while F has the highest Electronegativity!).',
      'Ranking N > O in SECOND Ionization Enthalpy IE₂ (IE₁ has N > O, but IE₂ has O⁺ > N⁺!).',
      'Forgetting CO, NO, N₂O are NEUTRAL oxides (not acidic!) and Al₂O₃, ZnO, BeO, PbO, SnO are AMPHOTERIC.',
      'Listing Noble gas covalent radii directly below Fluorine without noting Noble gases are measured as VAN DER WAALS radii (hence look artificially huge!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Arrange N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ in increasing order of ionic radius, and explain why.',
        solution:
          'All six ions are isoelectronic (10 electrons each). Higher nuclear charge Z pulls the 10 electrons closer ⇒ radius decreases monotonically as Z increases: Al³⁺ (Z=13) < Mg²⁺ (12) < Na⁺ (11) < F⁻ (9) < O²⁻ (8) < N³⁻ (7).',
      },
      {
        level: 'JEE Main',
        problem: 'Identify the Group, Period, and Block of element with Z = 114, and give its IUPAC temporary name.',
        solution:
          'Next noble gas is Z = 118 (Period 7, Group 18). Group = 18 − (118 − 114) = 14! Period = 7, p-block (below Pb: [Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²). IUPAC name for 1-1-4: Ununquadium (Uuq; modern name Flerovium).',
      },
    ],
  },
  {
    id: 'note_c4',
    subject: 'chemistry',
    chapterNo: 'Ch 04',
    title: 'Chemical Bonding & Molecular Structure',
    weightage: 'Highest Yield Inorganic Chapter · 2–4 Qs in JEE & NDA',
    coreIdea:
      'Chemical Bonding predicts 3D molecular geometry, bond polarity, and magnetic behavior using three complementary frameworks: VSEPR + Hybridization (shapes & lone-pair repulsions), Fajans’ Rules (covalent character in ionic bonds), and Molecular Orbital Theory (O₂ paramagnetism, N₂ vs O₂ orbital inversion, bond order).',
    conceptBlocks: [
      {
        heading: '1. Ionic Bonding, Lattice Energy & Fajans’ Rules',
        points: [
          'Lattice Energy (U ∝ q₁ q₂ / (r₊ + r₋)): Energy released when 1 mol ionic crystal forms from gaseous ions. Higher charge and smaller radii increase U and melting point (e.g., MgO ≫ NaCl).',
          'Fajans’ Rules (Polarization = Covalent Character in Ionic Compounds): Small, high-charge CATION (high polarizing power) + Large, high-charge ANION (high polarizability) + Pseudo-noble gas core (18 e⁻ like Cu⁺, Ag⁺, Zn²⁺ > 8 e⁻ Na⁺) ⇒ MORE COVALENT character ⇒ LOWER melting point, LOWER water solubility, MORE colour (e.g., AgF colourless & soluble, AgI yellow & insoluble)!',
          'Hydration Energy vs Lattice Energy: Compound dissolves in water when Hydration Energy ≥ Lattice Energy. Down Group 2 sulfates (BeSO₄ → BaSO₄), both decrease, hydration drops faster ⇒ solubility DECREASES; for hydroxides (Be(OH)₂ → Ba(OH)₂), lattice drops faster ⇒ solubility INCREASES!',
        ],
      },
      {
        heading: '2. VSEPR Theory, Steric Number & Exact Hybridization Geometries',
        points: [
          'Steric Number (SN) Formula: SN = ½ [Valence e⁻ of central atom + # Monovalent attached atoms (H, F, Cl, Br, I) − Cation charge + Anion charge]! Note: divalent O/S count as 0 monovalent atoms!',
          'Geometry (e⁻ pairs) vs Shape (atoms ONLY): SN=2 (sp): Linear 180° (BeCl₂, CO₂). SN=3 (sp²): Trigonal Planar 120° (BF₃) or Bent (SO₂, SnCl₂). SN=4 (sp³): Tetrahedral 109.5° (CH₄), Pyramidal 107° (NH₃), Bent 104.5° (H₂O). SN=5 (sp³d): Trigonal Bipyramidal (PCl₅), See-Saw (SF₄), T-shape (ClF₃), Linear (I₃⁻, XeF₂)! SN=6 (sp³d²): Octahedral (SF₆), Square Pyramidal (BrF₅), Square Planar (XeF₄)! SN=7 (sp³d³): Pentagonal Bipyramidal (IF₇) or Distorted Octahedral (XeF₆)!',
          'Bent’s Rule (CRITICAL JEE Rule!): More electronegative substituents (like F) prefer hybrid orbitals with LESS s-character (specifically AXIAL positions in sp³d TBP!), while lone pairs & less EN groups occupy EQUATORIAL positions with MORE s-character!',
          'Drago’s Rule: Heavy p-block hydrides (PH₃, AsH₃, H₂S, H₂Se) do NOT hybridize significantly—bond angles stay close to ~90°–94°!',
        ],
      },
      {
        heading: '3. Bond Angle Comparisons, Dipole Moment & Resonance',
        points: [
          'Bond Angle Order Protocol: (1) Check Hybridization (sp 180° > sp² 120° > sp³ 109.5°); (2) Same SN → count Lone Pairs (CH₄ 109.5° > NH₃ 107° > H₂O 104.5°, since LP–LP > LP–BP > BP–BP); (3) Same SN & LP → Central Atom EN ↑ ⇒ Bond Angle ↑ (H₂O > H₂S; NH₃ > PH₃); Surrounding Atom EN ↑ ⇒ Bond Angle ↓ (NF₃ 102° < NH₃ 107°; PF₃ < PCl₃ < PBr₃, EXCEPT when backbonding/sterics intervene like OF₂ < H₂O < Cl₂O)!',
          'Dipole Moment (μ = q × d, 1 Debye = 3.33 × 10⁻³⁰ C·m): Vector sum! Symmetric zero-dipole molecules: CO₂, BF₃, CH₄, CCl₄, PCl₅, SF₆, XeF₄, trans-1,2-dichloroethene. Crucial trap: NF₃ (0.24 D) has MUCH SMALLER dipole than NH₃ (1.47 D) because N–F bond dipoles oppose the N lone-pair dipole!',
          'Formal Charge = Valence e⁻ − Non-bonding e⁻ − ½(Bonding e⁻). Resonance averages bond order (e.g., CO₃²⁻ has C–O bond order = 4/3 = 1.33; SO₄²⁻ has 6/4 = 1.5; ClO₄⁻ has 7/4 = 1.75).',
        ],
      },
      {
        heading: '4. Molecular Orbital Theory (MOT) & Hydrogen Bonding',
        points: [
          '14 or Fewer Electrons (B₂, C₂, N₂ — s–p mixing!): Filling order σ1s, σ*1s, σ2s, σ*2s, [π2p_x = π2p_y], σ2p_z, [π*2p_x = π*2p_y], σ*2p_z! Notice B₂ (2 unpaired in π2p) is PARAMAGNETIC, and C₂ (BO=2) consists purely of TWO π-bonds (no σ bond!)!',
          'More than 14 Electrons (O₂, F₂, Ne₂ — NO mixing!): σ2p_z drops BELOW [π2p_x = π2p_y]! O₂ (16 e⁻) has Bond Order = 2 and TWO unpaired e⁻ in π*2p ⇒ PARAMAGNETIC!',
          'Bond Order & Stability: BO = ½ (N_b − N_a). Higher BO ⇒ HIGHER Bond Energy & SHORTER Bond Length! Note: removing an antibonding e⁻ from O₂ → O₂⁺ INCREASES BO (2.0 → 2.5) and strengthens the bond; removing a bonding e⁻ from N₂ → N₂⁺ DECREASES BO (3.0 → 2.5)!',
          'Hydrogen Bonding (H attached to F, O, N): Intermolecular H-bonding (H₂O, HF, NH₃, p-nitrophenol) RAISES boiling point & viscosity (why H₂O is liquid while H₂S is gas!); Intramolecular H-bonding (o-nitrophenol, salicylaldehyde) LOWERS boiling point & increases steam volatility!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Steric Number (SN) for Central Atom',
        equation: 'SN = ½ (V + M − C + A)',
        note: 'V = valence e⁻ of central atom, M = monovalent atoms (H, F, Cl, Br, I), C = +ve charge, A = −ve charge.',
      },
      {
        name: 'MOT Bond Order & Magnetic Moment',
        equation: 'BO = ½ (N_b − N_a)   |   μ = √(n(n + 2)) BM',
      },
      {
        name: 'MOT Quick Electron Count → Bond Order Shortcut (10 to 20 e⁻)',
        equation: '14 e⁻ (N₂, CO, NO⁺, CN⁻): BO = 3.0   |   ±1 e⁻ drops BO by 0.5!',
        note: '10→1, 11→1.5, 12→2, 13→2.5, 14→3, 15→2.5, 16→2 (O₂), 17→1.5, 18→1, 19→0.5, 20→0.',
      },
      {
        name: 'Percentage Ionic Character from Dipole Moment',
        equation: '% Ionic = (μ_observed / μ_calculated) × 100%',
      },
      {
        name: 'Solid-State Hybridization Traps (Memorize!)',
        equation: 'PCl₅(s) = [PCl₄]⁺(sp³) [PCl₆]⁻(sp³d²)   |   PBr₅(s) = [PBr₄]⁺ Br⁻   |   N₂O₅(s) = [NO₂]⁺(sp) [NO₃]⁻(sp²)',
      },
    ],
    conceptsAndTricks: [
      'Isoelectronic = Isostructural Shortcut: CO₂, N₃⁻, N₂O, NO₂⁺ (16 valence e⁻? Wait: 16/22 total e⁻) are all sp Linear; CO₃²⁻, NO₃⁻, BF₃, SO₃ are all sp² Trigonal Planar; NH₄⁺, CH₄, BH₄⁻, SO₄²⁻, ClO₄⁻ are all sp³ Tetrahedral!',
      'Count σ and π bonds quickly: Every single link = 1 σ; double = 1 σ + 1 π; triple = 1 σ + 2 π. Benzene C₆H₆ has 12 σ and 3 π bonds!',
      'Why Ice Floats on Water: Open tetrahedral cage structure via 4 H-bonds per H₂O creates empty voids, making ice density lower than liquid water (max density at 4 °C)!',
      'Backbonding & Banana Bonds: BF₃ is weaker Lewis acid than BCl₃ < BBr₃ because compact 2p–2p π backbonding fills Boron’s empty 2p orbital! Diborane B₂H₆ has 4 terminal 2c–2e B–H bonds and 2 bridged 3c–2e B–H–B "banana" bonds (sp³ Boron!).',
    ],
    commonTraps: [
      'Saying PCl₅ has all 5 equal bonds (2 axial bonds are LONGER and weaker than 3 equatorial bonds due to 90° bp–bp repulsion!).',
      'Predicting CO (14 e⁻) and NO⁺ (14 e⁻) have different bond orders—both follow the 14 e⁻ BO = 3 pattern!',
      'Using NH₃ > NF₃ mistake backwards—NH₃ has MUCH LARGER dipole moment (1.47 D) than NF₃ (0.24 D)!',
      'Applying sp³ hybridization to H₂S or PH₃ (Drago’s rule keeps bond angles near 92°–93°!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Predict hybridization, shape, and bond angle of XeF₄, SF₄, and I₃⁻.',
        solution:
          'XeF₄: SN = ½(8 + 4) = 6 (sp³d²), 4 BP + 2 LP → Square Planar (90°). SF₄: SN = ½(6 + 4) = 5 (sp³d), 4 BP + 1 LP (equatorial) → See-Saw (<102°, <173°). I₃⁻: SN = ½(7 + 2 + 1) = 5 (sp³d), 2 BP + 3 LP (all equatorial) → Linear (180°).',
      },
      {
        level: 'JEE Main',
        problem: 'Arrange O₂⁺, O₂, O₂⁻, O₂²⁻ in increasing order of bond length and state magnetic nature of each.',
        solution:
          'Electron counts: O₂⁺ (15 e⁻, BO = 2.5, 1 unpaired → paramagnetic), O₂ (16 e⁻, BO = 2.0, 2 unpaired → paramagnetic), O₂⁻ (17 e⁻, BO = 1.5, 1 unpaired → paramagnetic), O₂²⁻ (18 e⁻, BO = 1.0, 0 unpaired → DIAMAGNETIC). Since Bond Length ∝ 1 / Bond Order: O₂⁺ < O₂ < O₂⁻ < O₂²⁻.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Explain why o-nitrophenol is steam-volatile while p-nitrophenol has a much higher boiling point, and why PCl₅(s) conducts electricity in molten/solid ionic lattice form.',
        solution:
          'o-Nitrophenol forms INTRAMOLECULAR H-bonding (chelation within one molecule), preventing association between separate molecules ⇒ low boiling point & steam volatile. p-Nitrophenol forms INTERMOLECULAR H-bonding chains ⇒ strong association ⇒ high boiling point. Solid PCl₅ disproportionates into [PCl₄]⁺ (tetrahedral, sp³) and [PCl₆]⁻ (octahedral, sp³d²) ions to pack efficiently!',
      },
    ],
  },
  {
    id: 'note_c5',
    subject: 'chemistry',
    chapterNo: 'Ch 05',
    title: 'Chemical Thermodynamics & Thermochemistry',
    weightage: 'Very High Yield · 2–3 Qs in JEE & NDA',
    coreIdea:
      'Chemical Thermodynamics uses Chemistry’s sign convention (ΔU = q + w, work done ON system positive) to connect Enthalpy (ΔH = ΔU + Δn_g RT), Hess’s Law, Bond Dissociation Enthalpies, Entropy (ΔS), and Gibbs Free Energy (ΔG = ΔH − TΔS) for spontaneity and equilibrium.',
    conceptBlocks: [
      {
        heading: '1. System, Properties, First Law (Chemistry Sign) & Work Formulas',
        points: [
          'Intensive vs Extensive Properties: Extensive depend on mass/size (U, H, S, G, V, n, C); Intensive are size-independent (T, P, ρ, concentration M/m, E°_cell, specific heat, molar heat capacity C_m). Ratio of two extensive properties = INTENSIVE!',
          'First Law (IUPAC / Chemistry Convention): ΔU = q + w, where q > 0 = heat absorbed BY system, and w > 0 = work done ON system (compression: w = −∫ P_ext dV)!',
          'Reversible vs Irreversible Work: Reversible isothermal expansion: w_rev = −n R T ln(V₂/V₁) = −2.303 n R T log₁₀(V₂/V₁). Irreversible expansion against constant P_ext: w_irrev = −P_ext (V₂ − V₁). Note: |w_rev| > |w_irrev| for expansion, while |w_rev| < |w_irrev| for compression!',
          'Free Expansion (P_ext = 0): w = 0. If isothermal (ideal gas), ΔU = 0 ⇒ q = 0 as well. If adiabatic, q = 0 ⇒ ΔU = 0 ⇒ ΔT = 0!',
        ],
      },
      {
        heading: '2. Enthalpy (ΔH), Hess’s Law & Standard Enthalpies',
        points: [
          'Enthalpy H = U + PV. For chemical reactions with ideal gases: ΔH = ΔU + Δn_g R T, where Δn_g = (moles of GASEOUS products) − (moles of GASEOUS reactants) ONLY (ignore solids & liquids!).',
          'Hess’s Law: ΔH of a reaction depends ONLY on initial & final states (add/subtract/reverse thermochemical equations linearly!).',
          'Standard Enthalpy of Formation (Δ_f H°): Enthalpy change when 1 MOLE of compound forms from its elements in their MOST STABLE reference states (O₂(g), H₂(g), C(graphite), S₈(rhombic), Br₂(l), I₂(s) all have Δ_f H° = 0!). Caution: C(diamond) and P(white/red) are NOT zero—C(graphite) is 0!',
          'Enthalpy of Combustion (Δ_c H°, always exothermic < 0) & Neutralization: Strong Acid + Strong Base always releases −57.3 kJ/mol (= −13.7 kcal/mol) per mole H₂O formed (exception: HF + NaOH gives MORE negative −68.6 kJ/mol due to high hydration energy of tiny F⁻!). Weak acids/bases release LESS because part of heat goes into ionizing the weak electrolyte!',
        ],
      },
      {
        heading: '3. Entropy (ΔS), Second/Third Laws & Gibbs Free Energy (ΔG)',
        points: [
          'Entropy S (disorder / microstates): S_gas ≫ S_liquid > S_solid; ΔS_univ = ΔS_sys + ΔS_surr > 0 for spontaneous processes. Reversible isothermal/phase-change entropy: ΔS = q_rev / T (e.g., ΔS_vap = ΔH_vap / T_bp; Trouton’s rule ≈ 88 J/(mol·K)).',
          'Ideal Gas General Entropy Change: ΔS = n C_V ln(T₂/T₁) + n R ln(V₂/V₁) = n C_P ln(T₂/T₁) + n R ln(P₁/P₂). Third Law: Entropy of a perfectly crystalline pure substance at 0 K is ZERO!',
          'Gibbs Free Energy (G = H − TS): At constant T and P, ΔG_sys = ΔH_sys − T ΔS_sys = −T ΔS_univ! Spontaneous: ΔG < 0; Equilibrium: ΔG = 0; Non-spontaneous: ΔG > 0. Temperature crossover where reaction switches spontaneity: T_eq = ΔH / ΔS.',
          'Gibbs–Equilibrium Link: ΔG = ΔG° + RT ln Q. At equilibrium (ΔG = 0, Q = K_eq): ΔG° = −R T ln K_eq = −2.303 R T log₁₀ K_eq!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'First Law (Chemistry) & Pressure–Volume Work',
        equation: 'ΔU = q + w   |   w_irrev = −P_ext ΔV   |   w_rev(iso) = −2.303 nRT log₁₀(V₂/V₁)',
      },
      {
        name: 'Enthalpy–Internal Energy Link & Kirchhoff’s Law',
        equation: 'ΔH = ΔU + Δn_g R T   |   ΔH(T₂) − ΔH(T₁) = ΔC_P (T₂ − T₁)',
        note: 'Use R = 8.314 J/(mol·K) or 2 cal/(mol·K) matching ΔH units (don’t mix J and kJ!).',
      },
      {
        name: 'Reaction Enthalpy via Formation, Combustion & Bond Energies',
        equation: 'Δ_r H° = Σ Δ_f H°(Prod) − Σ Δ_f H°(React)',
        note: 'With Combustion OR Bond Enthalpies, order FLIPS: Δ_r H° = Σ(Reactants) − Σ(Products) (strictly gaseous atoms for Bond Enthalpy!).',
      },
      {
        name: 'Ideal Gas Entropy Change',
        equation: 'ΔS = n C_V ln(T₂/T₁) + n R ln(V₂/V₁) = n C_P ln(T₂/T₁) − n R ln(P₂/P₁)',
      },
      {
        name: 'Gibbs Free Energy & Equilibrium Constant',
        equation: 'ΔG = ΔH − T ΔS   |   ΔG° = −2.303 R T log₁₀ K_eq',
      },
      {
        name: 'Four Spontaneity Regimes of ΔG = ΔH − TΔS',
        equation: 'ΔH<0, ΔS>0: Always Spont   |   ΔH>0, ΔS<0: Never Spont   |   ΔH<0, ΔS<0: Low T   |   ΔH>0, ΔS>0: High T',
      },
    ],
    conceptsAndTricks: [
      'Sign Flip Memory for Δ_r H°: ONLY Formation uses (Products − Reactants); BOTH Bond Enthalpies and Enthalpies of Combustion use (Reactants − Products)! Why? Because combustion is negative of formation of products from burned states, and bond breaking (reactants) is endothermic (+) while bond making (products) is exothermic (−)!',
      'Resonance Energy from Combustion/Hydrogenation: Resonance Energy = |ΔH_experimental| − |ΔH_calculated(Kekulé)| (magnitude difference—actual benzene is MORE stable so releases LESS heat than 3 × cyclohexene!).',
      'For adiabatic irreversible compression/expansion against constant P_ext: set q = 0 ⇒ ΔU = w ⇒ n C_V (T₂ − T₁) = −P_ext (nRT₂/P₂ − nRT₁/P₁) to solve T₂ directly!',
      'At phase transition (e.g., H₂O(l) ⇌ H₂O(g) at 100 °C, 1 atm), system is in equilibrium ⇒ ΔG = 0, so ΔS = ΔH / T!',
    ],
    commonTraps: [
      'Adding J and kJ in ΔH = ΔU + Δn_g RT (R = 8.314 J, so divide by 1000 to convert to kJ!).',
      'Counting solid/liquid moles inside Δn_g (e.g., C(s) + O₂(g) → CO₂(g) has Δn_g = 1 − 1 = 0, NOT 1 − 2!).',
      'Using Products − Reactants with Bond Enthalpies (always Bonds Broken(Reactants) − Bonds Formed(Products)!).',
      'Thinking ΔG° < 0 means a reaction happens fast (Thermodynamics tells feasibility/direction, Kinetics tells speed!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'For the combustion of liquid benzene at 298 K: C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), ΔH = −3267 kJ/mol. Find ΔU (R = 8.314 J/mol·K).',
        solution:
          'Count gaseous moles ONLY: Δn_g = 6 − 15/2 = −1.5 mol (ignore C₆H₆(l) and H₂O(l)). Δn_g R T = (−1.5)(8.314 × 10⁻³)(298) = −3.716 kJ. Thus ΔU = ΔH − Δn_g RT = −3267 − (−3.716) = −3263.3 kJ/mol.',
      },
      {
        level: 'JEE Main',
        problem: 'For a reaction, ΔH = +40 kJ/mol and ΔS = +100 J/(mol·K). Above what temperature does the reaction become spontaneous?',
        solution:
          'Here ΔH > 0 and ΔS > 0, so spontaneity (ΔG < 0) requires T > ΔH / ΔS. Convert ΔH = 40,000 J/mol ⇒ T_eq = 40,000 / 100 = 400 K (127 °C). Above 400 K, ΔG < 0!',
      },
      {
        level: 'JEE Advanced',
        problem: '2 moles of an ideal gas at 300 K expand isothermally from 2 L to 20 L: (a) reversibly, (b) irreversibly against a constant external pressure of 1 atm. Find w in Joules for both (R = 8.314 J/mol·K, 1 L·atm = 101.3 J).',
        solution:
          '(a) Reversible: w_rev = −2.303 × 2 × 8.314 × 300 × log₁₀(20/2) = −2.303 × 4988.4 × 1 = −11,488 J ≈ −11.49 kJ. (b) Irreversible: w_irrev = −P_ext ΔV = −1 × (20 − 2) L·atm = −18 × 101.3 J = −1,823.4 J ≈ −1.82 kJ. Notice |w_rev| ≫ |w_irrev|!',
      },
    ],
  },
];
