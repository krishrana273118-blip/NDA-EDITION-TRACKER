import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_NOTES_PHYSICS_PART2: ChapterRevisionNote[] = [
  {
    id: 'note_p8',
    subject: 'physics',
    chapterNo: 'Ch 08',
    title: 'Mechanical Properties of Solids (Elasticity)',
    weightage: 'High ROI · 1 Q in JEE Main & NDA (Fast Formula Marks)',
    coreIdea:
      'Deforming forces induce internal restoring Stress and dimensionless Strain. Within the proportional limit, Hooke’s Law yields Young’s (Y), Bulk (B), and Shear (G) moduli—connecting rod elongation, elastic potential energy, thermal stress, and bulk compressibility.',
    conceptBlocks: [
      {
        heading: '1. Stress–Strain Curve, Hooke’s Law & Material Classification',
        points: [
          'Stress = F_restoring / Area (N/m² or Pa); Strain = ΔL / L (dimensionless). Types: Tensile/Compressive longitudinal, Volumetric (−ΔV/V), and Tangential/Shear (Δx/L = tan φ ≈ φ).',
          'Stress–Strain Curve Landmarks: (1) Proportional Limit (strictly linear Hooke’s Law); (2) Elastic Limit / Yield Point (reversible recovery ends); (3) Permanent Set (plastic residual strain when unloaded); (4) Ultimate Tensile Strength (peak stress); (5) Fracture Point.',
          'Ductile vs Brittle vs Elastomers: Ductile metals (copper, steel) have a LARGE plastic region between yield and fracture; Brittle materials (glass, cast iron) break right after elastic limit; Elastomers (rubber, aorta tissue) violate Hooke’s Law completely and stretch huge amounts elastically.',
          'Steel vs Rubber Fact: Steel is MORE elastic than rubber because for the same strain, steel develops far greater restoring stress (Y_steel ≫ Y_rubber)!',
        ],
      },
      {
        heading: '2. Elastic Moduli (Y, B, G), Poisson’s Ratio & Interrelations',
        points: [
          'Young’s Modulus Y = (F/A) / (ΔL/L) (solids only). Bulk Modulus B = −ΔP / (ΔV/V) (solids, liquids, gases; Compressibility K = 1/B). Shear Modulus G (or η) = Shear Stress / Shear Strain (solids only!).',
          'Poisson’s Ratio σ = −(Lateral Strain Δr/r) / (Longitudinal Strain ΔL/L). Theoretical limits: −1 ≤ σ ≤ 0.5; practical metals have 0 < σ < 0.5 (σ = 0.5 means incompressible constant volume!).',
          'Self-Weight Elongation of Hanging Wire: A uniform wire of mass M, length L hanging vertically elongates by ΔL = M g L / (2 A Y) = ρ g L² / (2 Y) (half of end-load formula because average tension is Mg/2!).',
          'Composite & Series/Parallel Rods: In series (same force F), ΔL_total = ΔL₁ + ΔL₂ ⇒ L_eq/Y_eq = L₁/Y₁ + L₂/Y₂; in parallel (same ΔL), Y_eq = (Y₁A₁ + Y₂A₂)/(A₁ + A₂).',
        ],
      },
      {
        heading: '3. Elastic Potential Energy, Thermal Stress & Torsion',
        points: [
          'Elastic Energy Density (energy per unit volume): u = ½ × Stress × Strain = ½ Y (strain)² = (Stress)² / (2Y). Total elastic energy stored in wire = ½ F · ΔL (half of work done by a constant dead weight; the other half dissipates as heat during oscillations!).',
          'Thermal Stress in Clamped Rod: If a rod of length L is prevented from expanding during heating by ΔT, compressive strain = α ΔT ⇒ Thermal Stress = Y α ΔT and Thrust Force = Y A α ΔT (independent of length L!).',
          'Twisting of a Cylinder (Torsion): Restoring torque τ = (π η r⁴ / (2 L)) θ (notice r⁴ dependence—hollow shafts are stronger per unit mass than solid shafts!).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Young’s, Bulk & Shear Moduli',
        equation: 'Y = (F L) / (A ΔL)   |   B = −V (ΔP / ΔV)   |   η = F / (A θ)',
      },
      {
        name: 'Elastic Energy & Energy Density',
        equation: 'U = ½ F ΔL = ½ (Y A / L) (ΔL)²   |   u = U / Vol = ½ σ ε = σ² / (2Y)',
        note: 'Spring equivalent stiffness of a wire: k_eff = Y A / L!',
      },
      {
        name: 'Self-Weight Elongation of Vertical Wire',
        equation: 'ΔL_self = M g L / (2 A Y) = ρ g L² / (2 Y)',
      },
      {
        name: 'Elastic Constants Interrelations (Y, B, η, σ)',
        equation: 'Y = 3B(1 − 2σ) = 2η(1 + σ)   |   9/Y = 3/η + 1/B',
      },
      {
        name: 'Thermal Stress & Force (Rigidly Clamped Ends)',
        equation: 'Stress = Y α ΔT   |   F = Y A α ΔT',
      },
      {
        name: 'Interatomic Force Constant k_atom',
        equation: 'k_atom = Y r₀',
        note: 'Where r₀ is equilibrium interatomic spacing.',
      },
    ],
    conceptsAndTricks: [
      'Wire as a Spring Trick: Treat any elastic rod as a spring of stiffness k = Y A / L! Then series rods follow 1/k_eq = 1/k₁ + 1/k₂ and parallel rods follow k_eq = k₁ + k₂ immediately!',
      'Breaking Stress is an INTRINSIC material property (independent of length or cross-sectional area!). Maximum hanging length before snapping under own weight: L_max = σ_break / (ρ g)!',
      'Volume Change Under Tension: ΔV/V = (ΔL/L)(1 − 2σ). If stretched with no volume change, σ = 0.5.',
      'For a rotating rod/ring of density ρ and angular speed ω: tensile stress develops due to centrifugal force (ring hoop stress σ = ρ ω² R² ⇒ breaking ω = (1/R)√(σ_max/ρ)!).',
    ],
    commonTraps: [
      'Using U = F · ΔL instead of ½ F · ΔL (stress builds linearly from 0 to F, giving factor ½!).',
      'Thinking Breaking Force is constant when radius doubles (Breaking STRESS is constant, so doubling radius quadruples area and Breaking FORCE increases 4×!).',
      'Forgetting factor of ½ in self-weight elongation ΔL = MgL/(2AY).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Two wires of the same material have lengths in ratio 1 : 2 and radii in ratio 2 : 1. If stretched by the same force, find the ratio of their elongations.',
        solution:
          'ΔL = (F L)/(π r² Y) ⇒ ΔL ∝ L / r². Ratio ΔL₁ / ΔL₂ = (L₁/L₂) · (r₂/r₁)² = (1/2) · (1/2)² = 1/8.',
      },
      {
        level: 'JEE Main',
        problem: 'A steel rail of cross-section 20 cm² is clamped rigidly at both ends at 20 °C. Find the compressive force developed if temperature rises to 40 °C (Y = 2 × 10¹¹ N/m², α = 1.2 × 10⁻⁵ K⁻¹).',
        solution:
          'F = Y A α ΔT = (2 × 10¹¹) × (20 × 10⁻⁴) × (1.2 × 10⁻⁵) × (20) = 2 × 10¹¹ × 2 × 10⁻³ × 2.4 × 10⁻⁴ = 9.6 × 10⁴ N = 96 kN.',
      },
    ],
  },
  {
    id: 'note_p9',
    subject: 'physics',
    chapterNo: 'Ch 09',
    title: 'Mechanical Properties of Fluids',
    weightage: 'High Yield · Hydrostatics, Bernoulli & Surface Tension (2–3 Qs)',
    coreIdea:
      'Fluids cannot sustain shear at rest, producing isotropic Pascal pressure, Archimedes buoyancy, and streamlined Bernoulli energy conservation in steady ideal flow—while viscosity (Stokes/Poiseuille) and surface tension (excess pressure, capillary rise) govern real fluid interfaces.',
    conceptBlocks: [
      {
        heading: '1. Hydrostatic Pressure, Pascal’s Law & Accelerated Fluids',
        points: [
          'Pressure P = dF_⊥ / dA is a SCALAR! Gauge Pressure = P_abs − P_atm = ρgh (depends ONLY on vertical depth h, fluid density ρ, and g—NOT container shape: Hydrostatic Paradox!).',
          'Pascal’s Law: Pressure applied to an enclosed incompressible fluid transmits undiminished everywhere (Hydraulic Lift: F₁/A₁ = F₂/A₂).',
          'Horizontal Acceleration a: Free liquid surface tilts backward at tan θ = a / g; pressure rises toward the back wall as ∂P/∂x = −ρa. Vertical acceleration a_y replaces g with g_eff = g ± a_y!',
          'Rotating Cylinder of Liquid (ω): Free surface forms a paraboloid y = ω²r² / (2g), and pressure along bottom increases radially: P(r) = P₀ + ½ ρ ω² r²!',
        ],
      },
      {
        heading: '2. Buoyancy (Archimedes), Flotation & Ice-Melting Traps',
        points: [
          'Buoyant Force F_B = V_submerged · ρ_liquid · g (always equals weight of displaced liquid and acts upward through the Center of Buoyancy = CM of displaced liquid!).',
          'Floating Equilibrium: Total weight = F_B ⇒ V_sub / V_total = ρ_body / ρ_liquid. Notice in an accelerating elevator (g_eff = g ± a), the submerged fraction V_sub/V_total DOES NOT CHANGE because g_eff cancels from both sides!',
          'Ice Melting in Water: Pure ice floating in pure water displaces water equal to its own weight, so when it melts, water level STAYS UNCHANGED! If ice holds a denser coin (drops to bottom), level FALLS; if ice floats in denser brine/salt water, melting water has larger volume ⇒ level RISES!',
        ],
      },
      {
        heading: '3. Continuity, Bernoulli’s Theorem & Torricelli Efflux',
        points: [
          'Equation of Continuity (Incompressible steady flow): A₁ v₁ = A₂ v₂ (conservation of mass; velocity increases in narrow constrictions!).',
          'Bernoulli’s Equation (Ideal, incompressible, irrotational, steady along a streamline): P + ½ ρ v² + ρ g h = constant (conservation of mechanical energy per unit volume!). Venturimeter, atomizer, Magnus effect (spinning ball), and aerofoil lift all follow directly.',
          'Torricelli’s Efflux Law: Fluid exiting a small hole at depth h below open surface emerges at v = √(2gh). Horizontal range on table when tank height is H: R = 2√[h(H − h)], maximized at h = H/2 giving R_max = H! Time to drain tank from H₁ to H₂: t = (A_tank / a_hole) √(2/g) (√H₁ − √H₂).',
        ],
      },
      {
        heading: '4. Viscosity, Terminal Velocity & Surface Tension',
        points: [
          'Newton’s Law of Viscosity: F = −η A (dv/dy). SI unit of η: Pa·s (= N·s/m² = 10 Poise). Viscosity of liquids DECREASES with temperature, while viscosity of gases INCREASES with temperature!',
          'Stokes’ Law & Terminal Velocity: Viscous drag on sphere F_v = 6 π η r v. Balancing weight − buoyancy = drag gives Terminal Velocity v_t = [2 r² (ρ − σ) g] / (9 η) ∝ r²!',
          'Surface Tension T = Force / Length = Surface Energy / ΔArea (J/m² = N/m). Liquids always minimize surface area (spherical droplets). Coalescing n small drops of radius r into 1 big drop (R = n^(1/3) r) RELEASES energy ΔU = 4πR² T (n^(1/3) − 1) ⇒ temperature RISES!',
          'Excess Pressure & Capillarity: Liquid drop (1 surface): ΔP = 2T/R; Soap bubble (2 surfaces): ΔP = 4T/R. Capillary Rise h = (2 T cos θ) / (ρ g r). If tube height H < h, liquid NEVER overflows—it stops at the top and flattens its meniscus radius R′ = R_cap (h/H)!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Hydrostatic Pressure & Accelerated Surface Slope',
        equation: 'P = P_atm + ρ g h   |   tan θ = a_horizontal / (g ± a_vertical)',
      },
      {
        name: 'Archimedes Buoyancy & Apparent Weight',
        equation: 'F_B = V_sub ρ_liq g   |   Floating: V_sub / V = ρ_body / ρ_liq',
      },
      {
        name: 'Continuity & Bernoulli’s Theorem',
        equation: 'A₁ v₁ = A₂ v₂   |   P + ½ ρ v² + ρ g h = constant',
      },
      {
        name: 'Torricelli’s Efflux Speed & Horizontal Range',
        equation: 'v_efflux = √(2 g h)   |   R = 2 √[h (H − h)]   |   R_max = H (at h = H/2)',
        note: 'If hole area a is comparable to tank area A: v = √[2gh / (1 − a²/A²)]!',
      },
      {
        name: 'Stokes’ Drag & Terminal Velocity',
        equation: 'F_drag = 6 π η r v   |   v_t = 2 r² (ρ − σ) g / (9 η)',
      },
      {
        name: 'Excess Pressure Inside Drop, Air Bubble & Soap Bubble',
        equation: 'Drop / Air Bubble in liquid: ΔP = 2T / R   |   Soap Bubble in air: ΔP = 4T / R',
        note: 'Two soap bubbles of radii r₁ < r₂ connected by a tube: smaller bubble has HIGHER pressure so air flows from SMALLER to LARGER!',
      },
      {
        name: 'Capillary Rise (Jurin’s Law) & Meniscus Radius',
        equation: 'h = (2 T cos θ) / (ρ g r)   |   R_meniscus = r / cos θ',
      },
      {
        name: 'Poiseuille’s Laminar Pipe Flow Rate (JEE Main/Adv)',
        equation: 'Q = dV/dt = (π ΔP r⁴) / (8 η L)',
      },
    ],
    conceptsAndTricks: [
      'Isothermal Soap Bubble Merging: Two soap bubbles of radii r₁, r₂ merge isothermally in vacuum to radius R = √(r₁² + r₂²); in air at P₀, conserve PV = P₁V₁ + P₂V₂ (remember P = P₀ + 4T/r)!',
      'Force to Pull Thin Plate / Ring Off Water Surface: Ring of radius R has TWO contact perimeters (inner + outer) ⇒ F_extra = 2 × (2πR) T = 4πRT! Disc has one perimeter ⇒ 2πRT!',
      'Pressure Force on Vertical Dam Wall of width b, water depth H: Average pressure (½ ρ g H) × Area (b H) = ½ ρ g b H², acting at depth 2H/3 from top (H/3 from bottom)!',
      'Equal-Range Holes: Holes at depths h₁ and h₂ give identical range on the floor iff h₁ + h₂ = H!',
    ],
    commonTraps: [
      'Using ΔP = 4T/R for an air bubble submerged INSIDE water (only 1 air–water interface exists inside water ⇒ ΔP = 2T/R; only a soap bubble in air has 2 surfaces!).',
      'Saying water overflows from an insufficient-length capillary tube (violates energy conservation—meniscus radius increases to match h_tube!).',
      'Applying Bernoulli’s equation across a pump/turbine or between points with heavy viscous loss without accounting for head loss.',
      'Forgetting cos θ in capillary height—for Mercury in glass (θ ≈ 135° > 90°), cos θ < 0 so Mercury DEPRESSES below level!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: '8 identical spherical raindrops of radius 1 mm each coalesce into one large drop. Find the ratio of terminal velocity of the big drop to a small drop.',
        solution:
          'Volume conservation: (4/3)πR³ = 8 × (4/3)πr³ ⇒ R = 2r. Since terminal velocity v_t ∝ r², v_big / v_small = (R/r)² = 2² = 4.',
      },
      {
        level: 'JEE Main',
        problem: 'A cylindrical tank of height H = 4 m is filled with water to the brim. Two holes are punched at depths 1 m and 3 m below the top. Find the ratio of horizontal ranges of their water jets.',
        solution:
          'R = 2√[h(H − h)]. For h₁ = 1 m: R₁ = 2√[1(4 − 1)] = 2√3 m. For h₂ = 3 m: R₂ = 2√[3(4 − 3)] = 2√3 m. Since h₁ + h₂ = 4 = H, their ranges are EQUAL, ratio = 1 : 1!',
      },
      {
        level: 'JEE Advanced',
        problem: 'A U-tube of uniform cross-section holds a liquid of density ρ. Its horizontal base of length L is accelerated horizontally at a. Find the difference in liquid column heights between the two vertical arms.',
        solution:
          'Along the horizontal base from front arm (depth h₁) to back arm (depth h₂), pressure increases by ΔP = ρ a L. By hydrostatics, ΔP = ρ g (h₂ − h₁). Equating gives ρ g Δh = ρ a L ⇒ Δh = a L / g!',
      },
    ],
  },
  {
    id: 'note_p10',
    subject: 'physics',
    chapterNo: 'Ch 10',
    title: 'Thermal Properties of Matter',
    weightage: 'High Yield · Thermal Expansion, Calorimetry & Heat Transfer (2 Qs)',
    coreIdea:
      'Heating raises temperature or drives phase change (Calorimetry), stretches dimensions uniformly including holes (Thermal Expansion), and drives thermal energy transport via Conduction (thermal circuit analogies), Convection, and Radiation (Stefan–Boltzmann, Wien’s Law, Newton Cooling).',
    conceptBlocks: [
      {
        heading: '1. Temperature Scales & Thermal Expansion (Linear, Area, Volume)',
        points: [
          'Thermometer Scale Conversion: (T − LFP) / (UFP − LFP) = constant ⇒ C/100 = (F − 32)/180 = (K − 273.15)/100. Important benchmark: −40 °C = −40 °F!',
          'Isotropic Expansion: ΔL = L α ΔT, ΔA = A β ΔT, ΔV = V γ ΔT, with β = 2α and γ = 3α (for anisotropic crystals, γ = α_x + α_y + α_z). Cavity / Hole Expansion: Holes inside solids expand at the EXACT SAME rate as solid material!',
          'Apparent Expansion of Liquid in Vessel: γ_apparent = γ_liquid − γ_vessel. Liquid level drops on heating if γ_vessel > γ_liquid, rises if γ_liquid > γ_vessel! Anomalous Expansion of Water: Water has MINIMUM volume and MAXIMUM density (~1 g/cm³) at 4 °C!',
          'Pendulum Clock Error & Bimetallic Strip: Fractional time loss/gain Δt/t = ½ α ΔT (hot summer ⇒ L increases ⇒ T increases ⇒ clock runs SLOW / LOSES time!). Bimetallic strip bends toward the LOWER-α metal on heating.',
        ],
      },
      {
        heading: '2. Calorimetry, Latent Heat & Water–Ice Mixing Protocol',
        points: [
          'Sensible Heat Q = m c ΔT; Latent Heat Q = m L (temperature stays CONSTANT during phase change!). Water benchmarks: c_water = 1 cal/(g·°C) = 4186 J/(kg·K); c_ice ≈ c_steam ≈ 0.5 cal/(g·°C); L_fusion(ice) = 80 cal/g; L_vapor(steam) = 540 cal/g!',
          'Principle of Mixtures: Heat lost by hot body = Heat gained by cold body. Water Equivalent W = m_cal c_cal / c_water.',
          'Failsafe Ice–Water–Steam Mixing Method: NEVER guess final temperature blindly! Compute: (1) Heat Q_available to cool hot component down to 0 °C, and (2) Heat Q_melt needed to warm & melt all ice to 0 °C water! Compare Q_avail vs Q_melt to know whether final state is pure ice (<0 °C), ice+water mixture (0 °C), or pure water (>0 °C)!',
        ],
      },
      {
        heading: '3. Conduction (Thermal Circuits), Radiation & Newton’s Cooling',
        points: [
          'Fourier’s Law of Heat Conduction: H = dQ/dt = −k A (dT/dx) = ΔT / R_th, where Thermal Resistance R_th = L / (k A)!',
          'Thermal Circuit Analogy: Series rods add R_th = R₁ + R₂ (same steady heat current H!); Parallel rods add 1/R_th = 1/R₁ + 1/R₂ (same ΔT!). Freezing of Lake Thickness: t ∝ x² ⇒ doubling ice thickness takes 3× extra time (total 4t)!',
          'Thermal Radiation & Kirchhoff’s Law: Good absorbers are good emitters (a = e at same T, λ). Stefan–Boltzmann Law: Radiated power P = e σ A T⁴ (T strictly in KELVIN!). Net power loss in surroundings T₀: P_net = e σ A (T⁴ − T₀⁴).',
          'Wien’s Displacement Law & Newton’s Law of Cooling: λ_m T = b ≈ 2.898 × 10⁻³ m·K (bluer/shorter λ means HOTTER star!). Newton’s Cooling (valid when T − T₀ ≪ T₀): −dT/dt = K(T − T₀); average approximation: (T₁ − T₂)/Δt = K[(T₁ + T₂)/2 − T₀]!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Thermal Expansion & Density Drop',
        equation: 'β = 2α,  γ = 3α   |   ρ(T) = ρ₀ / (1 + γ ΔT) ≈ ρ₀ (1 − γ ΔT)',
      },
      {
        name: 'Pendulum Clock Fractional Error',
        equation: 'ΔT / T = ½ α ΔT   ⇒   Seconds lost/gained per day = ½ α ΔT × 86400',
      },
      {
        name: 'Thermal Resistance & Equivalent Series / Parallel Conductivity',
        equation: 'R_th = L / (k A)   |   Series (equal L): k_eq = 2 k₁ k₂ / (k₁ + k₂)   |   Parallel (equal A): k_eq = (k₁ + k₂) / 2',
      },
      {
        name: 'Stefan–Boltzmann Radiation & Net Cooling',
        equation: 'P_emit = e σ A T⁴   |   P_net = e σ A (T⁴ − T₀⁴)',
      },
      {
        name: 'Wien’s Displacement Law',
        equation: 'λ_max · T = b = constant',
      },
      {
        name: 'Newton’s Law of Cooling (Exact & Average Form)',
        equation: 'T(t) − T₀ = (T_i − T₀) e^(−Kt)   |   (T₁ − T₂)/t ≈ K [(T₁ + T₂)/2 − T₀]',
        note: 'Here K = (4 e σ A T₀³) / (m c) when T − T₀ is small.',
      },
    ],
    conceptsAndTricks: [
      'Junction Temperature Shortcut (Thermal Nodal Analysis): For junction connected to reservoirs T₁, T₂, T₃ via resistances R₁, R₂, R₃, use Kirchhoff Current Law: (T_J − T₁)/R₁ + (T_J − T₂)/R₂ + (T_J − T₃)/R₃ = 0 ⇒ T_J = (Σ T_i/R_i) / (Σ 1/R_i)!',
      'Solar Constant & Equilibrium Planet Temperature: Balance absorbed solar power (πR² · S(1 − albedo)) = emitted radiation (4πR² σ T⁴) ⇒ T_planet ∝ 1/√d!',
      'Solid vs Hollow Sphere Cooling Rate: Under identical conditions (same material, T, T₀, R), rate of cooling (−dT/dt) ∝ Area / Mass. Hollow sphere has much smaller mass ⇒ cools MUCH FASTER initially than solid sphere!',
      'Using average form of Newton’s Cooling saves logarithmic solving on almost all JEE Main & NDA cooling problems!',
    ],
    commonTraps: [
      'Using Celsius (°C) inside Stefan’s Law P = e σ A T⁴ or Wien’s Law λ_m T = b! Always convert to KELVIN first (Wait: ΔT in K equals ΔT in °C, which is fine ONLY for ΔT in conduction/calorimetry!).',
      'Thinking a hole in a metal plate SHRINKS on heating—everything inside an isotropic solid expands outward like a photographic enlargement!',
      'Assuming 100 g ice at 0 °C + 100 g steam at 100 °C ends at 50 °C (steam releases 54,000 cal condensing, whereas melting ice needs only 8,000 cal and warming to 100 °C needs 10,000 cal ⇒ final state is water + leftover steam at 100 °C!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: '10 g of ice at −10 °C is mixed with 10 g of water at 50 °C. Find the final temperature and composition.',
        solution:
          'Heat needed to warm ice to 0 °C = 10 × 0.5 × 10 = 50 cal; heat to melt all ice = 10 × 80 = 800 cal ⇒ Total needed = 850 cal. Max heat available from cooling 50 °C water to 0 °C = 10 × 1 × 50 = 500 cal (< 850 cal!). So ice DOES NOT melt completely! After warming ice (50 cal used), 450 cal remains to melt m = 450 / 80 = 5.625 g of ice. Final state: 0 °C mixture of 4.375 g ice and 15.625 g water.',
      },
      {
        level: 'JEE Main',
        problem: 'A body cools from 60 °C to 50 °C in 10 minutes in surroundings at 25 °C. Find its temperature after the next 10 minutes.',
        solution:
          'First 10 min: (60 − 50)/10 = K [(60 + 50)/2 − 25] ⇒ 1 = K(55 − 25) = 30 K ⇒ K = 1/30 min⁻¹. Next 10 min (50 °C → T): (50 − T)/10 = (1/30)[(50 + T)/2 − 25] ⇒ 3(50 − T) = T/2 ⇒ 150 − 3T = 0.5 T ⇒ 3.5 T = 150 ⇒ T = 300/7 ≈ 42.86 °C.',
      },
    ],
  },
  {
    id: 'note_p11',
    subject: 'physics',
    chapterNo: 'Ch 11',
    title: 'Thermodynamics (Laws, Processes & Carnot Engine)',
    weightage: 'Ultra High Yield · 2–3 Qs in JEE Main/Adv & NDA',
    coreIdea:
      'Thermodynamics governs energy conversion between Heat (Q), Work (W), and Internal Energy (U) via the Zeroth, First, and Second Laws. Mastering Physics sign conventions, Molar Heat Capacities (C_P, C_V, polytropic C), P–V indicator loops, and Carnot efficiency bridges Physics and Physical Chemistry seamlessly.',
    conceptBlocks: [
      {
        heading: '1. Zeroth & First Law, State vs Path Functions, Physics vs Chem Sign',
        points: [
          'Zeroth Law defines Temperature (thermal equilibrium is transitive). State Functions (P, V, T, U, S) depend ONLY on state; Path Functions (Q, W) depend on the P–V path!',
          'First Law of Thermodynamics (Physics Convention): ΔQ = ΔU + ΔW, where ΔQ > 0 = heat absorbed BY gas, ΔW > 0 = work done BY gas (expansion: ∫ P dV > 0!). (Warning: Chemistry flips ΔW to work done ON gas so ΔU = q + w!).',
          'Internal Energy U of Ideal Gas: Depends ONLY on Temperature T and degrees of freedom f: U = (f/2) n R T ⇒ ΔU = n C_V ΔT for EVERY process (even isothermal, isobaric, adiabatic, or irreversible free expansion!).',
          'Work as Area Under P–V Curve: ΔW = ∫ P dV = Area under P–V graph onto V-axis. Clockwise closed cycle ⇒ Net Work > 0 (Heat Engine); Anticlockwise cycle ⇒ Net Work < 0 (Refrigerator).',
        ],
      },
      {
        heading: '2. All 5 Standard Processes & Polytropic Process (P V^x = const)',
        points: [
          'Isochoric (V = const): W = 0, ΔQ = ΔU = n C_V ΔT. Slope on P–V is vertical (∞).',
          'Isobaric (P = const): W = P ΔV = n R ΔT, ΔU = n C_V ΔT, ΔQ = n C_P ΔT. Notice fraction of heat used in work = W/Q = R/C_P = (γ − 1)/γ = 1 − 1/γ!',
          'Isothermal (T = const, Boyle’s Law PV = const): ΔU = 0 ⇒ ΔQ = ΔW = n R T ln(V₂/V₁) = n R T ln(P₁/P₂). Slope dP/dV = −P/V; Isothermal Bulk Modulus B_iso = P.',
          'Adiabatic (ΔQ = 0, P V^γ = const, T V^(γ−1) = const): ΔW = −ΔU = n C_V (T₁ − T₂) = (P₁ V₁ − P₂ V₂)/(γ − 1). Slope dP/dV = −γ(P/V) = γ × (Isothermal slope) ⇒ Adiabat is STEEPER than Isotherm! Adiabatic Bulk Modulus B_ad = γ P.',
          'Polytropic Process (P V^x = const): Molar heat capacity C = C_V + R / (1 − x), and work W = (P₁V₁ − P₂V₂)/(x − 1) (for x ≠ 1)! Free Expansion into Vacuum: P_ext = 0 ⇒ W = 0, Q = 0 ⇒ ΔU = 0 ⇒ T_f = T_i for an ideal gas!',
        ],
      },
      {
        heading: '3. Second Law, Carnot Heat Engine & Refrigerator (COP)',
        points: [
          'Second Law: Kelvin–Planck (impossible to convert 100% of heat into work in a cycle without a cold sink); Clausius (heat cannot spontaneously flow cold → hot without external work).',
          'Heat Engine Efficiency η = W / Q_in = 1 − Q_out / Q_in. For reversible Carnot Engine (2 Isotherms + 2 Adiabats), Q_out/Q_in = T_C / T_H ⇒ η_Carnot = 1 − T_C / T_H (strictly in KELVIN!).',
          'Refrigerator / Heat Pump: Coefficient of Performance β = Q_cold / W = Q_cold / (Q_hot − Q_cold) = T_C / (T_H − T_C) for Carnot refrigerator. Relation with engine: β = (1 − η)/η!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'First Law & Ideal Gas Internal Energy Change',
        equation: 'ΔQ = ΔU + ΔW   |   ΔU = n C_V ΔT   (ALWAYS true for ideal gas!)',
      },
      {
        name: 'Mayer’s Relation & γ Ratios',
        equation: 'C_P − C_V = R   |   C_V = R / (γ − 1)   |   C_P = γ R / (γ − 1)',
      },
      {
        name: 'Isothermal & Adiabatic Work Done',
        equation: 'Isothermal: W = nRT ln(V₂/V₁)   |   Adiabatic: W = (P₁V₁ − P₂V₂) / (γ − 1) = nR(T₁ − T₂)/(γ − 1)',
      },
      {
        name: 'Adiabatic State Equations (γ = C_P/C_V)',
        equation: 'P V^γ = const   |   T V^(γ−1) = const   |   T^γ P^(1−γ) = const',
      },
      {
        name: 'Polytropic Process Molar Heat Capacity (P V^x = const)',
        equation: 'C = C_V + R / (1 − x) = R/(γ − 1) + R/(1 − x)',
        note: 'Also use C = C_V + P (dV/dT)/n for ANY arbitrary curve P = f(V) or V = f(T)!',
      },
      {
        name: 'Mixture of Two Ideal Gases (n₁, C_V1 and n₂, C_V2)',
        equation: 'C_V(mix) = (n₁ C_V1 + n₂ C_V2) / (n₁ + n₂)   |   γ_mix = 1 + R / C_V(mix)',
      },
      {
        name: 'Carnot Engine Efficiency & Refrigerator COP',
        equation: 'η = 1 − T_C / T_H   |   COP (β) = T_C / (T_H − T_C) = (1 − η)/η',
      },
    ],
    conceptsAndTricks: [
      'Expansion Work Ranking (from same V_i, P_i to same V_f > V_i): W_isobaric > W_isothermal > W_adiabatic! For COMPRESSION to same V_f < V_i: |W_adiabatic| > |W_isothermal| > |W_isobaric|!',
      'Non-Linear Cycle Efficiency: To compute η of ANY cyclic P–V graph (triangle, rectangle, circle), ALWAYS compute W_net = enclosed area (πab for ellipse, ½bh for triangle), then sum Q_in ONLY over branches where ΔQ > 0 (IGNORE heat-rejected branches!), and divide W_net / Q_in!',
      'Slope Check on P–V Graph: At any crossing point, |Slope_adiabat| = γ |Slope_isotherm| > |Slope_isotherm|!',
      'Equal-Pressure Mixing of Adiabatic Chambers: Conserve BOTH total moles (n₁ + n₂) AND total internal energy (n₁ C_V1 T₁ + n₂ C_V2 T₂ = (n₁ C_V1 + n₂ C_V2) T_f)!',
    ],
    commonTraps: [
      'Forgetting to put T_C and T_H in KELVIN inside η = 1 − T_C/T_H!',
      'Using ΔW_total = Q_total in efficiency denominator! In η = W_net / Q_absorbed, ONLY include positive heat inflows Q > 0—NEVER subtract Q_out in the denominator!',
      'Mixing Physics (ΔU = Q − W) and Chemistry (ΔU = q + w) work sign conventions inside one problem.',
      'Assuming ΔU = 0 in free expansion implies Isothermal Process—free expansion is IRREVERSIBLE with no defined intermediate P–V curve (only T_i = T_f holds)!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'A Carnot engine operates between 227 °C and 27 °C and absorbs 1000 J from the hot reservoir. Find its efficiency and work output.',
        solution:
          'T_H = 227 + 273 = 500 K, T_C = 27 + 273 = 300 K. Efficiency η = 1 − 300/500 = 2/5 = 40%. Work output W = η Q_in = 0.40 × 1000 = 400 J.',
      },
      {
        level: 'JEE Main',
        problem: 'One mole of a monoatomic ideal gas undergoes a process P = α / V², where α is constant. Find its molar heat capacity C in this process.',
        solution:
          'Rewrite as P V² = α (polytropic exponent x = 2). For monoatomic gas, C_V = 3R/2. Using C = C_V + R/(1 − x) = 3R/2 + R/(1 − 2) = 3R/2 − R = R/2.',
      },
      {
        level: 'JEE Advanced',
        problem: 'One mole of a monoatomic gas executes a cyclic process: Isochoric heating (P₀, V₀) → (2P₀, V₀), Isobaric expansion → (2P₀, 2V₀), Isochoric cooling → (P₀, 2V₀), and Isobaric compression → (P₀, V₀). Find the thermal efficiency of the cycle.',
        solution:
          'Net Work W_net = Rectangle area = (2P₀ − P₀)(2V₀ − V₀) = P₀ V₀. Heat absorbed occurs ONLY during steps 1 and 2 (where T increases): Step 1 (isochoric, T: T₀ → 2T₀): Q₁ = C_V(2T₀ − T₀) = (3/2) R T₀ = (3/2) P₀ V₀. Step 2 (isobaric, T: 2T₀ → 4T₀): Q₂ = C_P(4T₀ − 2T₀) = (5/2) R (2T₀) = 5 P₀ V₀. Total Q_in = 1.5 P₀ V₀ + 5 P₀ V₀ = 6.5 P₀ V₀. Efficiency η = P₀ V₀ / (6.5 P₀ V₀) = 2/13 ≈ 15.38%.',
      },
    ],
  },
  {
    id: 'note_p12',
    subject: 'physics',
    chapterNo: 'Ch 12',
    title: 'Kinetic Theory of Gases (KTG)',
    weightage: 'High Yield · 1–2 Qs in JEE Main & NDA (Direct Theory & Formulas)',
    coreIdea:
      'KTG derives macroscopic gas laws (P = (1/3)ρ v_rms²), temperature (KE_avg = (3/2) k_B T), and specific heats directly from microscopic elastic collisions and Maxwell’s Equipartition Theorem across monoatomic, diatomic, and polyatomic molecules.',
    conceptBlocks: [
      {
        heading: '1. Ideal Gas Assumptions, Pressure Formula & Gas Speeds',
        points: [
          'Key Assumptions: Point-sized molecules (negligible volume vs container), zero intermolecular forces (U_potential = 0 ⇒ U depends ONLY on T!), random motion, and elastic collisions of negligible duration.',
          'Microscopic Pressure: P = (1/3) (m N / V) v_rms² = (1/3) ρ v_rms² = (2/3) (Translational KE / Volume)!',
          'Three Speeds of Maxwell–Boltzmann Distribution: v_mp = √(2RT/M) < v_avg = √(8RT/(πM)) < v_rms = √(3RT/M)! Ratio v_mp : v_avg : v_rms = √2 : √(8/π) : √3 ≈ 1 : 1.128 : 1.225!',
          'Temperature Scaling: Higher temperature flattens and broadens the Maxwell speed curve, shifting the peak rightward while keeping TOTAL area (= N) constant!',
        ],
      },
      {
        heading: '2. Degrees of Freedom, Equipartition & Specific Heat Values',
        points: [
          'Equipartition of Energy: Each quadratic degree of freedom (f) contributes ½ k_B T per molecule (or ½ R T per mole) to internal energy! Translational kinetic energy is ALWAYS (3/2) k_B T per molecule regardless of gas atomicity!',
          'Standard Degrees of Freedom (at room temp, no vibration): Monoatomic (He, Ne, Ar): f = 3 (trans) ⇒ C_V = 3R/2, C_P = 5R/2, γ = 5/3 ≈ 1.67. Diatomic / Linear (H₂, N₂, O₂, CO₂): f = 5 (3 trans + 2 rot) ⇒ C_V = 5R/2, C_P = 7R/2, γ = 7/5 = 1.4. Non-linear Polyatomic (H₂O, CH₄, NH₃): f = 6 (3 trans + 3 rot) ⇒ C_V = 3R, C_P = 4R, γ = 4/3 ≈ 1.33.',
          'At High Temperatures (Vibrational modes active): Each vibrational mode adds TWO quadratic terms (KE + PE), contributing +2 to f (+1 R to C_V)! For example, diatomic with 1 vibrational mode has f = 7 ⇒ C_V = 7R/2, γ = 9/7.',
        ],
      },
      {
        heading: '3. Mean Free Path, Real Gases (van der Waals) & Dulong–Petit',
        points: [
          'Mean Free Path λ = 1 / (√2 π d² n) = k_B T / (√2 π d² P), where d is molecular diameter and n = N/V is number density. Notice at constant temperature λ ∝ 1/P, whereas at constant volume (constant n) λ is INDEPENDENT of temperature!',
          'van der Waals Real Gas Equation: (P + a n²/V²)(V − nb) = n R T. Here "a" accounts for intermolecular attraction (easier liquefaction ⇒ higher critical temp) and "b" (= 4 × volume of 1 mole molecules) accounts for finite molecular volume!',
          'Dulong–Petit Law (Solids): Each atom vibrates in 3D (3 KE + 3 PE = 6 modes) ⇒ Molar heat capacity of solid elements C ≈ 3R ≈ 25 J/(mol·K) ≈ 6 cal/(mol·K)!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Ideal Gas Law & Density / Boltzmann Forms',
        equation: 'P V = n R T = N k_B T   |   P M = ρ R T   |   k_B = R / N_A = 1.38 × 10⁻²³ J/K',
      },
      {
        name: 'Kinetic Pressure & Translational Energy',
        equation: 'P = (1/3) ρ v_rms²   |   KE_trans(1 mol) = (3/2) R T   |   KE_trans(1 molecule) = (3/2) k_B T',
      },
      {
        name: 'RMS, Average & Most Probable Speeds',
        equation: 'v_rms = √(3RT/M) = √(3P/ρ)   |   v_avg = √(8RT/πM)   |   v_mp = √(2RT/M)',
        note: 'M must be in kg/mol (e.g., O₂ = 32 × 10⁻³ kg/mol)!',
      },
      {
        name: 'General f-Degree-of-Freedom Formulas',
        equation: 'C_V = (f/2) R   |   C_P = (f/2 + 1) R   |   γ = 1 + 2/f',
      },
      {
        name: 'Mean Free Path',
        equation: 'λ = 1 / (√2 π d² n) = k_B T / (√2 π d² P)',
      },
    ],
    conceptsAndTricks: [
      'Moving Container Sudden Stop: When a vessel moving at v₀ stops abruptly, ordered kinetic energy ½ M v₀² converts completely to internal energy n C_V ΔT ⇒ ΔT = (M_molar v₀²) / (2 C_V) = [(γ − 1) M_molar v₀²] / (2R)!',
      'Equal-Temp Same Translational KE: At the SAME temperature T, EVERY ideal gas molecule (H₂, O₂, CO₂) has the EXACT SAME average translational kinetic energy (3/2)k_B T, though lighter H₂ moves 4× faster than O₂ (v_rms ∝ 1/√M)!',
      'Mixture γ_mix Shortcut (Monoatomic + Diatomic): Equal moles of mono (C_V = 3R/2) and diatomic (C_V = 5R/2) gives C_V(mix) = 2R ⇒ γ_mix = 1 + R/(2R) = 1.5!',
    ],
    commonTraps: [
      'Plugging molar mass M in grams/mol instead of kg/mol inside √(3RT/M) (causes √1000 ≈ 31.6× error!).',
      'Using (f/2) k_B T for TRANSLATIONAL KE of diatomic molecules! Translational KE is ALWAYS (3/2) k_B T; total thermal energy is (5/2) k_B T.',
      'Confusing linear CO₂ (f = 5 at room T) with non-linear H₂O / SO₂ (f = 6 at room T)!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'At what temperature will the rms speed of O₂ molecules equal the rms speed of H₂ molecules at 27 °C?',
        solution:
          'v_rms = √(3RT/M). For equal v_rms: T_O2 / M_O2 = T_H2 / M_H2 ⇒ T_O2 / 32 = (27 + 273) / 2 = 300 / 2 = 150 ⇒ T_O2 = 4800 K (4527 °C).',
      },
      {
        level: 'JEE Main',
        problem: 'Find γ = C_P / C_V for a mixture of 2 moles of Helium and 1 mole of Nitrogen (rigid diatomic).',
        solution:
          'C_V(He) = 3R/2, C_V(N₂) = 5R/2. C_V(mix) = [2(3R/2) + 1(5R/2)] / (2 + 1) = (11R/2)/3 = 11R/6. Thus γ_mix = 1 + R / C_V(mix) = 1 + 6/11 = 17/11 ≈ 1.545.',
      },
    ],
  },
  {
    id: 'note_p13',
    subject: 'physics',
    chapterNo: 'Ch 13',
    title: 'Oscillations (Simple Harmonic Motion)',
    weightage: 'High Yield · 1–2 Qs in JEE Main/Adv & NDA',
    coreIdea:
      'Any stable equilibrium perturbed slightly executes Simple Harmonic Motion (SHM) governed by restoring acceleration a = −ω²x. Phasor circle projections, spring/pendulum effective gravity & stiffness, energy partition, and superposition solve every oscillation problem cleanly.',
    conceptBlocks: [
      {
        heading: '1. Equations of SHM, Phase & Reference Circle (Phasor)',
        points: [
          'Defining Differential Equation: d²x/dt² + ω² x = 0 (where x is displacement from Equilibrium Mean Position, NOT necessarily natural spring length!).',
          'General Solution: x(t) = A sin(ωt + φ) or A cos(ωt + φ). Velocity v(t) = ω A cos(ωt + φ) = ±ω √(A² − x²). Acceleration a(t) = −ω² x.',
          'Landmarks of Motion: At Mean Position (x = 0): |v|_max = ωA, a = 0, KE = max, PE = min. At Extreme Positions (x = ±A): v = 0, |a|_max = ω²A, KE = 0, PE = max.',
          'Phasor (Uniform Circular Motion) Shortcut: To find time between any two positions x₁ and x₂, mark angles θ = sin⁻¹(x/A) on a reference circle of radius A and compute Δt = Δθ / ω! Example: time from x = 0 to A/2 is (π/6)/ω = T/12, whereas A/2 to A takes (π/3)/ω = T/6!',
        ],
      },
      {
        heading: '2. Energy in SHM & Two-Body Reduced Mass Oscillations',
        points: [
          'Kinetic Energy K = ½ m ω² (A² − x²); Potential Energy U = U₀ + ½ m ω² x²; Total Mechanical Energy E = ½ m ω² A² = ½ k A² (proportional to A²!).',
          'Energy Frequency Doubling: Both K and U oscillate at frequency 2f (time period T/2)! Equal K = U happens at x = ±A/√2!',
          'Two-Block Spring System (m₁ and m₂ attached to spring k): Oscillates relative to CM with Reduced Mass μ = (m₁ m₂)/(m₁ + m₂) ⇒ Time Period T = 2π √(μ / k)!',
          'Spring Cut & Combination Rules: Cutting spring of length L and constant k into length l gives new k′ = k(L/l) (shorter spring is STIFFER!). Series: 1/k_eq = 1/k₁ + 1/k₂; Parallel: k_eq = k₁ + k₂ (note: two springs connected to a block from OPPOSITE walls are in PARALLEL: k_eq = k₁ + k₂!).',
        ],
      },
      {
        heading: '3. Simple, Physical & Torsional Pendulums + Superposition',
        points: [
          'Simple Pendulum (small θ): T = 2π √(L / g_eff). In an elevator accelerating up/down: g_eff = g ± a; in accelerating car: g_eff = √(g² + a²); in orbiting satellite (free fall): g_eff = 0 ⇒ T = ∞ (never oscillates!); in electric field qE: replace mg with vector sum mg + qE!',
          'Long Pendulum (L comparable to Earth’s radius R): T = 2π √[1 / (g(1/L + 1/R))]. For infinite length (L → ∞): T_max = 2π √(R/g) ≈ 84.6 min!',
          'Physical (Compound) & Torsional Pendulum: Physical pendulum pivoted at distance d from CM: T = 2π √(I_pivot / (M g d)) = 2π √[(k_cm² + d²) / (g d)] (minimum T occurs when d = k_cm!). Torsional pendulum: T = 2π √(I / C).',
          'Superposition of Collinear SHMs: Same frequency ω: x = A₁ sin(ωt) + A₂ sin(ωt + φ) gives resultant SHM with A_net = √(A₁² + A₂² + 2A₁A₂ cos φ) (vector addition!). Perpendicular equal-ω SHMs form a line (φ=0,π), ellipse, or circle (A₁=A₂, φ=π/2)!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Core SHM Kinematics',
        equation: 'v = ±ω √(A² − x²)   |   a = −ω² x   |   T = 2π / ω',
      },
      {
        name: 'Energies in SHM',
        equation: 'K = ½ k (A² − x²)   |   U_osc = ½ k x²   |   E_total = ½ k A²',
        note: 'K = U at x = ±A/√2; at x = A/2, U/E = 1/4 and K/E = 3/4.',
      },
      {
        name: 'Spring–Mass, Pulley–Spring & Two-Block Time Periods',
        equation: 'Single block: T = 2π √(m / k)   |   Two-block: T = 2π √[m₁m₂ / ((m₁ + m₂)k)]',
        note: 'Massive spring of mass m_s attached to block M: replace M with M + m_s/3! If spring runs over pulley/lever, use energy dE/dt = 0 to get k_eff cleanly!',
      },
      {
        name: 'Simple, Large & Physical Pendulums',
        equation: 'Simple: T = 2π √(L / g_eff)   |   Physical: T = 2π √(I_pivot / (M g d))',
      },
      {
        name: 'Floating Cylinder & U-Tube Liquid SHM',
        equation: 'Floating body (submerged depth h): T = 2π √(h / g)   |   U-tube (total fluid length L): T = 2π √(L / (2g))',
      },
      {
        name: 'Damped Harmonic Motion Amplitude',
        equation: 'A(t) = A₀ e^(−b t / (2m))',
      },
    ],
    conceptsAndTricks: [
      'Vertical Spring Equilibrium Trick: Hanging mass m stretches spring by y₀ = mg/k, which only shifts the equilibrium point downward—Time Period is STILL 2π√(m/k) (independent of g!).',
      'Energy Differentiation Method (Failsafe for Complex Pendulums/Pulleys!): Write Total Energy E = ½ M_eff v² + ½ k_eff x² = const, differentiate dE/dt = 0 to get M_eff a + k_eff x = 0 ⇒ ω = √(k_eff / M_eff) in 10 seconds!',
      'Identifying Pure SHM Functions: sin(ωt) + cos(ωt) IS SHM (A = √2); sin²(ωt) = ½(1 − cos 2ωt) IS SHM with frequency 2ω!; sin(ωt) + sin(2ωt) is Periodic (LCM period) but NOT SHM!',
      'Phasor Time Benchmarks from Mean (x = 0): 0 → A/2 takes T/12; A/2 → A takes T/6; 0 → A/√2 takes T/8!',
    ],
    commonTraps: [
      'Saying frequency of Kinetic Energy equals frequency of SHM f (KE and PE oscillate at TWICE the frequency: 2f!).',
      'Thinking two springs attached to opposite sides of a block are in Series because they lie in a line—when displaced by x, ONE compresses by x and ONE stretches by x, so BOTH push back: F = −(k₁ + k₂)x ⇒ PARALLEL!',
      'Adding constant gravity mg into vertical spring SHM time period (g shifts equilibrium position, NOT T!).',
      'Assuming time from x = 0 to A/2 equals time from A/2 to A (particle slows down near extreme, so 0→A/2 is T/12 while A/2→A is TWICE as slow = T/6!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'A particle executes SHM of amplitude 10 cm and time period 12 s. Find the minimum time taken to go from x = +5 cm to x = +10 cm.',
        solution:
          'x = +5 cm = A/2 corresponds to phasor angle 30° (π/6) from mean; x = +10 cm = A corresponds to 90° (π/2). Phase swept Δθ = 60° = π/3 = (1/6) of full 2π cycle ⇒ Δt = T/6 = 12/6 = 2 s.',
      },
      {
        level: 'JEE Main',
        problem: 'A uniform spring of constant k is cut into two pieces of lengths in ratio 1 : 2. What is the effective constant when both pieces are attached in parallel to a block?',
        solution:
          'Stiffness k′ ∝ 1/L_piece. Lengths are L/3 and 2L/3, so constants are k₁ = 3k and k₂ = (3/2)k. In parallel, k_eq = k₁ + k₂ = 3k + 1.5k = 4.5 k = (9/2) k.',
      },
      {
        level: 'JEE Advanced',
        problem: 'A particle moves such that x = 3 sin(2t) + 4 cos(2t) + 5. Find the mean position, amplitude, and maximum speed.',
        solution:
          'Combine 3 sin(2t) + 4 cos(2t) = √(3² + 4²) sin(2t + φ) = 5 sin(2t + φ). Thus x = 5 + 5 sin(2t + φ). Mean position is x = 5, amplitude A = 5, angular frequency ω = 2 rad/s, and maximum speed v_max = ω A = 2 × 5 = 10 units/s.',
      },
    ],
  },
  {
    id: 'note_p14',
    subject: 'physics',
    chapterNo: 'Ch 14',
    title: 'Waves & Doppler Effect',
    weightage: 'High Yield · Strings, Organ Pipes, Beats & Doppler (2–3 Qs)',
    coreIdea:
      'Mechanical waves transport energy and momentum via oscillating medium particles without bulk matter transport. Wave equation signs, string/sound speeds, standing-wave harmonics (strings & organ pipes), beats, and relative-velocity Doppler shifts dominate JEE Main and NDA.',
    conceptBlocks: [
      {
        heading: '1. Progressive Waves, Wave Equation & Speed in Media',
        points: [
          'Travelling Wave Equation: y(x, t) = A sin(ωt ∓ kx + φ) or f(x ∓ vt). Wave Direction Sign Rule: Same sign on ωt and kx (e.g. ωt + kx) ⇒ travels toward −x; Opposite signs (ωt − kx) ⇒ travels toward +x!',
          'Wave Speed vs Particle Velocity: Wave speed v = ω/k = f λ (depends ONLY on medium properties!). Particle velocity v_p = ∂y/∂t = −v (∂y/∂x) (negative of wave speed × local slope of string!).',
          'Speed in Stretched String: v = √(T / μ), where T is tension and μ = mass/length = ρ A. Speed of Sound in Gas (Laplace Correction): v = √(γ P / ρ) = √(γ R T / M) (Newton’s √(P/ρ) missed adiabatic compression; Laplace multiplied by γ!).',
          'Dependence of Sound Speed: Independent of Pressure (at constant T, P/ρ = RT/M is constant!), increases with Temperature (v ∝ √T), and INCREASES slightly with Humidity (humid air has lower average molar mass M than dry air!).',
        ],
      },
      {
        heading: '2. Energy, Intensity, Interference & Beats',
        points: [
          'Wave Power & Intensity: Average power P = 2 π² f² A² μ v; Intensity I = P / Area = 2 π² f² A² ρ v ∝ A² f². Spherical point source: I ∝ 1/r² ⇒ A ∝ 1/r; Cylindrical line source: I ∝ 1/r ⇒ A ∝ 1/√r.',
          'Decibel Loudness Level: β (dB) = 10 log₁₀(I / I₀), with threshold I₀ = 10⁻¹² W/m². Note: doubling intensity (+100%) adds +3 dB; multiplying intensity by 10 adds +10 dB!',
          'Interference of Coherent Waves: I_res = I₁ + I₂ + 2√(I₁ I₂) cos φ. Constructive (φ = 2nπ, Δx = nλ): I_max = (√I₁ + √I₂)², A_max = A₁ + A₂. Destructive (φ = (2n+1)π, Δx = (n+½)λ): I_min = (√I₁ − √I₂)², A_min = |A₁ − A₂|.',
          'Beats (Superposition of slightly different f₁, f₂): Beat frequency f_beat = |f₁ − f₂| (audible if ≤ 10 Hz). Waxing (loading) a tuning fork DECREASES its frequency; filing/scraping a prong INCREASES its frequency!',
        ],
      },
      {
        heading: '3. Reflection, Standing Waves, Sonometer & Organ Pipes',
        points: [
          'Phase Change on Reflection: Reflection from a RIGID / DENSER boundary introduces a phase jump of π (180° — crest flips to trough!); reflection from a FREE / RARER boundary causes 0 phase change!',
          'Standing Wave Equation: y = 2A sin(kx) cos(ωt) (or cos(kx) sin(ωt)). Nodes (zero displacement, MAX strain/pressure!) and Antinodes (max displacement, zero strain/pressure!) alternate every λ/4; consecutive Nodes are λ/2 apart!',
          'Strings Fixed at Both Ends & Open Organ Pipe (Open–Open): Both support ALL harmonics (1st, 2nd, 3rd, ...): f_n = n v / (2L) (n = 1, 2, 3, ...).',
          'Closed Organ Pipe (Closed at 1 end, Open at 1): Closed end MUST be a displacement Node, open end an Antinode ⇒ supports ONLY ODD harmonics (1st, 3rd, 5th, ...): f_n = (2n − 1) v / (4L)! Also End Correction e ≈ 0.6 r shifts effective open length: L_eff = L + 2e (open pipe) or L + e (closed pipe).',
        ],
      },
      {
        heading: '4. Doppler Effect (Longitudinal & Moving Wind)',
        points: [
          'Master Formula: f_app = f₀ · [(v + v_w ± v_O) / (v + v_w ∓ v_S)]. Sign Protocol (Failsafe!): Look from Observer → Source? Even simpler: TOP (Observer) wants HIGHER pitch when moving TOWARD Source (+v_O) and LOWER when moving AWAY (−v_O); BOTTOM (Source) wants HIGHER pitch when moving TOWARD Observer (−v_S) and LOWER when moving AWAY (+v_S)!',
          'Oblique Angle θ: Replace v_S and v_O strictly with their radial components v_S cos θ_S and v_O cos θ_O along the line joining Source and Observer! When passing at closest perpendicular approach (θ = 90°), f_app = f₀!',
          'Echo / Moving Wall Reflection: Treat wall as intermediate observer receiving f₁, then re-emitting f₁ as a moving source to original observer ⇒ Double Doppler shift: f_echo = f₀ (v + v_w)/(v − v_w) for wall moving toward stationary source!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Wave Speed, Wavelength & Wave Equation',
        equation: 'v = f λ = ω / k   |   y = A sin(ωt ∓ kx + φ)   |   ∂²y/∂t² = v² (∂²y/∂x²)',
      },
      {
        name: 'Speed on String & Sound in Ideal Gas',
        equation: 'String: v = √(T / μ)   |   Gas: v = √(γ P / ρ) = √(γ R T / M)',
      },
      {
        name: 'Sound Intensity Level (dB)',
        equation: 'β = 10 log₁₀(I / I₀)   (I₀ = 10⁻¹² W/m²)',
      },
      {
        name: 'Standing Wave Harmonics: String & Open Pipe vs Closed Pipe',
        equation: 'String / Open Pipe: f_n = n v / (2L)  (n = 1, 2, 3...)   |   Closed Pipe: f_m = (2m − 1) v / (4L)  (m = 1, 2, 3...)',
        note: 'First overtone of closed pipe = 3rd harmonic = 3 v/(4L).',
      },
      {
        name: 'Beat Frequency',
        equation: 'f_beat = |f₁ − f₂|',
      },
      {
        name: 'Doppler Effect (With Wind Speed v_w along Source→Observer)',
        equation: 'f_app = f₀ [ (v + v_w ± v_O) / (v + v_w ∓ v_S) ]',
        note: 'Approaching increases f (+ top, − bottom); Receding decreases f (− top, + bottom).',
      },
    ],
    conceptsAndTricks: [
      'Beats Wax/File Logic Tree: Fork A (known 256 Hz) + Fork B give 4 beats ⇒ f_B = 252 or 260 Hz. Now wax B (f_B DROPS!). If beats INCREASE (> 4), f_B must be moving FURTHER below 256 ⇒ f_B = 252 Hz! If beats DECREASE (< 4), f_B moved closer to 256 ⇒ f_B = 260 Hz!',
      'Resonance Column Pipe (Eliminates End Correction!): First resonance at l₁, second at l₂ ⇒ λ/2 = l₂ − l₁ ⇒ v = 2 f (l₂ − l₁), AND end correction e = (l₂ − 3 l₁)/2!',
      'Hanging Rope Wave Speed: Tension at height y from bottom of uniform rope of mass M, length L is T(y) = (M/L)g y ⇒ v(y) = √(g y), and time for a pulse to climb from bottom to top = 2√(L/g) (independent of mass M!).',
      'String Overtones with Fixed Node/Antinode: If plucked at L/4 and touched lightly at L/2, both points dictate the allowed harmonics directly!',
    ],
    commonTraps: [
      'Confusing 2nd Harmonic with 2nd Overtone! In a Closed Organ Pipe, the fundamental is 1st harmonic, 1st OVERTONE is 3rd harmonic (3 f₁), and 2nd OVERTONE is 5th harmonic (5 f₁)!',
      'Saying sound travels faster in dry air than moist air (water vapor M = 18 < dry air M ≈ 29 lowers density ρ, so sound travels FASTER in humid air!).',
      'Reversing ± signs in Doppler Effect—always ask "Is this motion compressing waves toward observer (higher f) or stretching them (lower f)?"',
      'Using I_max = I₁ + I₂ for coherent interference instead of (√I₁ + √I₂)²!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'A progressive wave is y = 0.04 sin(200π t − 0.5π x) (SI units). Find its amplitude, frequency, wavelength, speed, and direction.',
        solution:
          'Compare with A sin(ωt − kx): A = 0.04 m; ω = 200π ⇒ f = ω/(2π) = 100 Hz; k = 0.5π ⇒ λ = 2π/k = 4 m; speed v = f λ = 400 m/s. Opposite signs on t and x ⇒ travels along +x direction.',
      },
      {
        level: 'JEE Main',
        problem: 'A closed organ pipe and an open organ pipe of lengths L_c and L_o have the same fundamental frequency. When both vibrate in their 1st overtone, what is the ratio of their frequencies?',
        solution:
          'Closed fundamental = v/(4 L_c), Open fundamental = v/(2 L_o) ⇒ L_o = 2 L_c. Closed 1st overtone = 3rd harmonic = 3 × f_0 = 3 f₀. Open 1st overtone = 2nd harmonic = 2 × f_0 = 2 f₀. Ratio = 3 : 2.',
      },
      {
        level: 'JEE Advanced',
        problem: 'A train blows a 600 Hz whistle while approaching a stationary wall at 20 m/s (speed of sound v = 340 m/s). Find the beat frequency heard by the train driver between the direct sound and the echo reflected from the wall.',
        solution:
          'Direct sound heard by driver on train = 600 Hz (no relative motion between driver and whistle!). Frequency hitting stationary wall f_wall = 600 × [340 / (340 − 20)] = 600 × (340/320) = 637.5 Hz. Wall re-emits 637.5 Hz as stationary source to driver moving toward wall at 20 m/s: f_echo = 637.5 × [(340 + 20) / 340] = 600 × (360/320) = 675 Hz. Beat frequency = 675 − 600 = 75 Hz!',
      },
    ],
  },
];
