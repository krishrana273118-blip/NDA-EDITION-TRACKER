import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_NOTES_PHYSICS_PART1: ChapterRevisionNote[] = [
  {
    id: 'note_p1',
    subject: 'physics',
    chapterNo: 'Ch 01',
    title: 'Units, Measurements & Error Analysis',
    weightage: 'Guaranteed 1–2 Qs in JEE Main & NDA (Zero-Mistake ROI)',
    coreIdea:
      'Every physical measurement carries units, dimensional structure, and experimental uncertainty. Dimensional analysis validates equations, derives scaling laws, and switches unit systems in seconds, while error propagation, significant figures, Vernier Callipers, and Screw Gauge reading rules secure fast, reliable exam marks.',
    conceptBlocks: [
      {
        heading: '1. SI Units, Supplementary Quantities & Dimensional Homogeneity',
        points: [
          '7 Base SI Quantities: Length [L] (m), Mass [M] (kg), Time [T] (s), Electric Current [A] (A), Thermodynamic Temperature [K] (K), Amount of Substance [mol] (mol), Luminous Intensity [cd] (cd).',
          '2 Supplementary Dimensionless Quantities (have units, NO dimensions!): Plane Angle in radian (rad = arc/radius) and Solid Angle in steradian (sr = area/r²). Similarly strain, relative density, refractive index, and Poisson’s ratio are dimensionless.',
          'Principle of Homogeneity: Every additive/subtractive term in a physically valid equation MUST share the exact same dimensions. Arguments of transcendental functions (sin, cos, tan, log, ln, e^x) MUST be purely dimensionless [M⁰ L⁰ T⁰].',
          'Limitations of Dimensional Analysis: (1) Cannot determine dimensionless constants (like ½, 2π, or e); (2) Fails if a formula contains sums/differences of different functional forms (e.g. s = ut + ½at²) or trig/log/exponential functions; (3) Cannot distinguish scalar vs vector (Work vs Torque); (4) Breaks down if a quantity depends on more than 3 independent base variables in mechanics.',
        ],
      },
      {
        heading: '2. Unit Conversion & Alternative Base Systems (JEE Favorite)',
        points: [
          'System Conversion n₁ u₁ = n₂ u₂: If a quantity has dimension [M^a L^b T^c], then n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c. Example: 1 N = 10⁵ dyne, 1 J = 10⁷ erg.',
          'Custom Base Units Trick: When Energy E, Velocity V, Time T (or Force F, Velocity V, Time T) are treated as fundamental units instead of M, L, T, avoid solving 3×3 simultaneous equations! Instead invert physical identities directly: L = V·T, F = E/(V·T), M = E/V² (or M = F·T/V).',
          'Identical-Dimension Pairs to Memorize: Work = Torque = Energy [M L² T⁻²]; Angular Momentum = Planck’s Constant h [M L² T⁻¹]; Pressure = Stress = Young’s Modulus = Energy Density [M L⁻¹ T⁻²]; Frequency = Angular Velocity = Velocity Gradient [T⁻¹]; Surface Tension = Spring Constant [M T⁻²].',
        ],
      },
      {
        heading: '3. Types of Errors, Significant Figures & Rounding',
        points: [
          'Systematic vs Random Errors: Systematic errors (instrumental zero error, parallax, personal bias) act in ONE direction and can be eliminated by calibration; Random errors fluctuate unpredictably and are reduced by taking N observations (error scales down by 1/√N).',
          'Absolute, Mean Absolute, Relative & % Error: Mean a_mean = (Σ a_i)/n; Absolute error Δa_i = |a_mean − a_i|; Mean absolute error Δa_mean = (Σ |Δa_i|)/n; Relative error = Δa_mean / a_mean; Percentage error = (Δa_mean / a_mean) × 100%.',
          'Significant Figures Rules: (1) All non-zero digits and zeros between non-zero digits are significant (2004 → 4 SF). (2) Leading zeros are NEVER significant (0.0045 → 2 SF). (3) Trailing zeros AFTER a decimal ARE significant (2.300 → 4 SF), while trailing zeros in a whole number without decimal (2300) are ambiguous/not counted unless written in scientific notation (2.30 × 10³ → 3 SF).',
          'Arithmetic SF Rounding: In Addition/Subtraction, keep LEAST number of DECIMAL PLACES. In Multiplication/Division, keep LEAST number of SIGNIFICANT FIGURES!',
        ],
      },
      {
        heading: '4. Vernier Callipers, Screw Gauge & Zero Error Conventions',
        points: [
          'Vernier Callipers: Least Count LC = 1 MSD − 1 VSD. Standard case: N VSD = (N − 1) MSD ⇒ LC = (1 MSD)/N. Total Reading = MSR + (VSR × LC) − Zero Error. Note: if N VSD = (N + 1) MSD (negative Vernier), compute LC carefully or use direct scale shift!',
          'Vernier Zero Error Sign: When jaws touch, if 0 of Vernier is RIGHT of 0 of Main Scale → Positive Zero Error = +(coinciding VSD × LC). If 0 of Vernier is LEFT of 0 of Main Scale → Negative Zero Error = −[(N − coinciding VSD) × LC].',
          'Screw Gauge (Micrometer): Pitch = Distance moved per complete revolution. Least Count LC = Pitch / Number of Circular Scale Divisions (CSD). Total Reading = PSR + (CSR × LC) − Zero Error.',
          'Screw Gauge Zero Error & Backlash: Zero of circular scale BELOW reference line = Positive Zero Error; ABOVE reference line = Negative Zero Error. Rotating screw in only one direction prevents Backlash Error.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Error Propagation: Sum & Difference (Z = A ± B)',
        equation: 'ΔZ_max = ΔA + ΔB',
        note: 'Absolute errors ALWAYS add—even for subtraction A − B!',
      },
      {
        name: 'Error Propagation: Product, Quotient & Powers (X = A^a B^b / C^c)',
        equation: 'ΔX / X = a (ΔA / A) + b (ΔB / B) + c (ΔC / C)',
        note: 'Exponents weight fractional errors, and denominator power c STILL ADDS!',
      },
      {
        name: 'Vernier Callipers Reading & Least Count',
        equation: 'LC = 1 MSD − 1 VSD   |   True Reading = MSR + (VSR × LC) − Zero Error',
      },
      {
        name: 'Screw Gauge Reading & Least Count',
        equation: 'LC = Pitch / Total CSD   |   True Reading = PSR + (CSR × LC) − Zero Error',
      },
      {
        name: 'High-Frequency Mechanics & Fluids Dimensions',
        equation: 'G: [M⁻¹ L³ T⁻²]   |   η (Viscosity): [M L⁻¹ T⁻¹]   |   Surface Tension: [M T⁻²]',
      },
      {
        name: 'High-Frequency Thermal & EM Dimensions (JEE Main Staple)',
        equation: 'Thermal Conductivity k: [M L T⁻³ K⁻¹]   |   Stefan’s σ: [M T⁻³ K⁻⁴]   |   ε₀: [M⁻¹ L⁻³ T⁴ A²]',
        note: 'Also Resistance R: [M L² T⁻³ A⁻²], Capacitance C: [M⁻¹ L⁻² T⁴ A²], Inductance L: [M L² T⁻² A⁻²]. Note √(LC) and RC both have dimension [T]!',
      },
    ],
    conceptsAndTricks: [
      'Large Percentage Change (> 5%) Rule: NEVER use differential ΔX/X for changes like 20% or 50%! If momentum p increases by 50%, p_new = 1.5 p ⇒ K_new = (1.5)² K = 2.25 K ⇒ +125% (differential would falsely give 2 × 50% = 100%!).',
      '1/√(μ₀ ε₀) = c (speed of light [L T⁻¹]) and √(μ₀ / ε₀) = Impedance of free space (Ohms) solve almost all EM dimensional questions instantly without deriving ε₀ and μ₀ separately!',
      'Using E = hν ⇒ [h] = [Energy × Time] = [M L² T⁻¹], and Boltzmann’s k_B via E = (3/2) k_B T ⇒ [k_B] = [M L² T⁻² K⁻¹].',
      'For least-count error of a single direct measurement with a ruler/instrument, take Δx = 1 LC (unless ±½ LC is explicitly stated).',
    ],
    commonTraps: [
      'Subtracting ΔC/C in X = A/C (errors NEVER cancel—always add!).',
      'Counting trailing zeros in "2.300 cm" as 2 SF instead of 4 SF, or counting leading zeros in "0.0023" as 4 SF instead of 2 SF.',
      'Adding a Positive Zero Error instead of subtracting it from the observed instrument reading.',
      'Forgetting that radian/steradian have UNITS (rad, sr) even though they are DIMENSIONLESS.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'In an experiment, percentage errors in measuring a, b, c, d in P = (a³ b²) / (√c · d) are 1%, 2%, 4%, and 2% respectively. Find the maximum percentage error in P.',
        solution:
          'ΔP/P × 100% = 3(Δa/a%) + 2(Δb/b%) + ½(Δc/c%) + 1(Δd/d%) = 3(1%) + 2(2%) + ½(4%) + 2% = 3% + 4% + 2% + 2% = 11%.',
      },
      {
        level: 'JEE Main',
        problem: 'A screw gauge has pitch 0.5 mm and 50 divisions on its circular scale. When jaws touch, zero of circular scale lies 4 divisions ABOVE the reference line. While measuring a wire, PSR = 2.5 mm and CSR = 32. Find the diameter.',
        solution:
          'LC = 0.5 mm / 50 = 0.01 mm. Since circular zero is 4 divisions ABOVE reference line, Zero Error is NEGATIVE: −4 × 0.01 = −0.04 mm. Observed reading = 2.5 + 32(0.01) = 2.82 mm. True reading = 2.82 − (−0.04) = 2.86 mm.',
      },
      {
        level: 'JEE Advanced',
        problem: 'If Planck’s constant h, speed of light c, and universal gravitational constant G are chosen as fundamental units, find the dimensional formula for Mass (Planck mass).',
        solution:
          'Write [M] = [h^a c^b G^c]. Using [h] = M L² T⁻¹, [c] = L T⁻¹, [G] = M⁻¹ L³ T⁻²: Equate M: a − c = 1; Equate L: 2a + b + 3c = 0; Equate T: −a − b − 2c = 0. Add L and T equations: a + c = 0 ⇒ c = −a. Put in M: a − (−a) = 1 ⇒ a = 1/2, c = −1/2, and b = −a − 2c = 1/2. Thus [M] = √(hc/G) = [h^(1/2) c^(1/2) G^(−1/2)].',
      },
    ],
  },
  {
    id: 'note_p2',
    subject: 'physics',
    chapterNo: 'Ch 02',
    title: 'Motion in a Straight Line (1D Kinematics)',
    weightage: 'High Yield Foundation · Calculus & Graph Kinematics (2 Qs JEE/NDA)',
    coreIdea:
      '1D Kinematics relates position x(t), velocity v(t), and acceleration a(t) along a line. Differential and integral calculus govern ALL variable accelerations, while the three SUVAT equations apply exclusively when acceleration is strictly constant. Graphical slopes and areas convert algebra into instant visual solutions.',
    conceptBlocks: [
      {
        heading: '1. Reference Frame, Path Length (Distance) vs Displacement',
        points: [
          'Rest and Motion are Relative: Always specify the reference frame. Position x is signed coordinate relative to origin.',
          'Distance (Path Length) vs Displacement (Δx = x_f − x_i): Distance is scalar (always ≥ 0, non-decreasing with time); Displacement is vector. Always Distance ≥ |Displacement|, with equality ONLY when the particle moves in ONE direction without reversing!',
          'Turning Point Rule (JEE Favorite!): Whenever asked for DISTANCE travelled in [t₁, t₂] from x(t) or v(t), FIRST solve v(t) = 0 to locate turning instants t* inside (t₁, t₂), split the interval at t*, and sum |x(t*) − x(t₁)| + |x(t₂) − x(t*)|!',
          'Average Velocity = Δx / Δt; Average Speed = Total Distance / Δt. Instantaneous velocity v = dx/dt always points along the direction of motion.',
        ],
      },
      {
        heading: '2. Differential Kinematics & Non-Uniform Acceleration',
        points: [
          'Three Core Calculus Links: v = dx/dt, a = dv/dt = d²x/dt², AND the chain-rule identity a = v (dv/dx). Use a = v(dv/dx) whenever acceleration is given as a function of position x (e.g., a = −kx) or velocity v (e.g., drag a = −bv)!',
          'Integration Recovery: Δx = ∫ v dt; Δv = ∫ a dt. Never blindly apply s = ut + ½at² when a depends on t, x, or v!',
          'Jerk & Concavity: Positive acceleration means v is becoming MORE positive (could mean speeding up in + direction OR slowing down in − direction!). Speed increases iff v and a have the SAME sign (v·a > 0); speed decreases iff v·a < 0.',
        ],
      },
      {
        heading: '3. Kinematic Graphs Mastery (x–t, v–t, a–t, v–x, v²–x)',
        points: [
          'x–t Graph: Slope = instantaneous velocity; straight line = zero acceleration; upward concave (∪) = +ve a, downward concave (∩) = −ve a. A single x–t graph can NEVER have a vertical slope or two x-values at the same t!',
          'v–t Graph: Slope = instantaneous acceleration; Signed Area between curve and t-axis = Displacement (area above − area below); Sum of |Areas| = Distance! Sharp corner = abrupt jump in acceleration.',
          'a–t Graph: Area under a–t curve = CHANGE in velocity (v_f − v_i), NOT v_f directly (don’t forget to add initial velocity u!).',
          'v²–x Graph: Since v² = u² + 2ax, a straight-line v² vs x plot has slope = 2a! And on a v–x graph, acceleration a = v · (slope of v–x)!',
        ],
      },
      {
        heading: '4. Motion Under Gravity, Free Fall & 1D Relative Motion',
        points: [
          'Vertical Throw Symmetry (neglecting air drag): Time of ascent = Time of descent = u/g; Maximum height H = u²/(2g); Total flight time = 2u/g. At any fixed height h < H, upward speed equals downward speed (√(u² − 2gh)), and times of passing height h satisfy t₁ + t₂ = 2u/g and t₁ t₂ = 2h/g (so H = ½ g t₁ t₂ and u = ½ g(t₁ + t₂))!',
          'Galileo’s Law of Odd Numbers: Body starting from rest (u = 0) with constant acceleration covers distances in equal consecutive time intervals in ratio 1 : 3 : 5 : 7 : ... (and cumulative distances in ratio 1 : 4 : 9 : 16 : ...).',
          'Air Resistance Asymmetry: With constant upward/opposing drag, deceleration going UP is g + a_drag while acceleration coming DOWN is g − a_drag ⇒ Time of ascent < Time of descent!',
          '1D Relative Motion: v_AB = v_A − v_B, a_AB = a_A − a_B. Collision/catching condition: x_A(t) = x_B(t); closest approach without collision occurs when v_rel = 0!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Calculus Definitions & Chain Rule',
        equation: 'v = dx/dt   |   a = dv/dt = d²x/dt² = v (dv/dx)',
      },
      {
        name: 'Constant Acceleration (SUVAT) Equations',
        equation: 'v = u + at   |   s = ut + ½ a t²   |   v² = u² + 2as   |   s = ((u + v)/2) t',
        note: 'Valid ONLY when acceleration a is strictly constant.',
      },
      {
        name: 'Displacement in the n-th Second',
        equation: 's_n = u + (a / 2)(2n − 1)',
      },
      {
        name: 'Average Speed Special Cases',
        equation: 'Equal distances: v_avg = 2 v₁ v₂ / (v₁ + v₂)   |   Equal times: v_avg = (v₁ + v₂) / 2',
        note: 'For k equal distances: Harmonic Mean k / (1/v₁ + 1/v₂ + ... + 1/v_k).',
      },
      {
        name: 'Free Fall & Vertical Throw Heights / Times',
        equation: 'H_max = u² / (2g)   |   T_flight = 2u / g   |   h(t₁) = h(t₂) ⇒ H_max = ½ g t₁ t₂?',
        note: 'Wait—check height h passed at t₁ and t₂: h = ½ g t₁ t₂ and u = ½ g(t₁ + t₂), while H_max = g(t₁ + t₂)² / 8!',
      },
      {
        name: 'Stopping Distance & Reaction Time',
        equation: 'd_stop = u t_react + u² / (2a)',
        note: 'Braking distance scales as u² (doubling speed quadruples stopping distance!).',
      },
      {
        name: 'α–β Triangular Velocity Profile (Rest → Acc α → Dec β → Rest in Time T)',
        equation: 'v_max = α β T / (α + β)   |   Total Distance = ½ v_max T = α β T² / [2(α + β)]',
        note: 'Direct v–t triangle area formula—saves 2 minutes in JEE & NDA!',
      },
    ],
    conceptsAndTricks: [
      'Speeding Up vs Slowing Down: Compute v · a. If v and a have SAME sign, speed is INCREASING; if opposite signs, speed is DECREASING—even if a > 0 while moving left (v < 0)!',
      'Dropped Ball Interval Trick: If total fall takes time T, in the first T/2 seconds the ball covers ONLY H/4, and in the second T/2 seconds it covers 3H/4!',
      'Water Drops from Tap at Regular Intervals: When the 1st drop hits the ground just as the 4th (or n-th) detaches, heights below the tap follow ratios (n−1)² : (n−2)² : ... : 1²!',
      'For variable acceleration a = −kv: Integrate dv/v = −k dt ⇒ v(t) = v₀ e^(−kt), and via v dv/dx = −kv ⇒ dv/dx = −k ⇒ v(x) = v₀ − kx (stops in finite distance v₀/k even though t → ∞!).',
    ],
    commonTraps: [
      'Using s_n = u + (a/2)(2n − 1) as DISTANCE in the n-th second when the particle turns around (v = 0) inside (n − 1, n)! Always split at v = 0!',
      'Confusing negative acceleration with deceleration: a = −4 m/s² on a particle moving at v = −10 m/s SPEEDS IT UP!',
      'Reading area under a–t graph as final velocity v instead of CHANGE in velocity Δv = v − u.',
      'Assuming a ball dropped from a rising balloon starts with u = 0! It inherits the balloon’s UPWARD velocity at release!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'A car travels the first half of a journey’s distance at 40 km/h and the second half at 60 km/h. Find its average speed.',
        solution:
          'Equal distances ⇒ Harmonic Mean: v_avg = (2 × 40 × 60) / (40 + 60) = 4800 / 100 = 48 km/h.',
      },
      {
        level: 'JEE Main',
        problem: 'A particle starts from rest at x = 0 and moves along +x with acceleration a(x) = (4 − 2x) m/s². Find its maximum speed and the position where it momentarily stops again.',
        solution:
          'Use v(dv/dx) = a = 4 − 2x ⇒ ∫₀^v v dv = ∫₀^x (4 − 2x) dx ⇒ v²/2 = 4x − x² ⇒ v² = 8x − 2x². Maximum speed occurs where a = dv/dt = 0 ⇒ 4 − 2x = 0 ⇒ x = 2 m, giving v_max = √(16 − 8) = √8 = 2√2 m/s. It stops again when v² = 0 ⇒ 2x(4 − x) = 0 ⇒ x = 4 m.',
      },
      {
        level: 'JEE Advanced',
        problem: 'A ball is projected vertically upward with speed 25 m/s (g = 10 m/s²). Find the DISTANCE travelled during the 3rd second (between t = 2 s and t = 3 s).',
        solution:
          'First find turning time where v = 0: 25 − 10t = 0 ⇒ t = 2.5 s, which lies INSIDE (2, 3)! Split [2, 3] at t = 2.5 s: At t = 2 s, v(2) = 5 m/s upward; distance from t = 2 to 2.5 s is d₁ = ½ g (0.5)² = 5(0.25) = 1.25 m. From t = 2.5 to 3 s, it falls from rest for 0.5 s: d₂ = ½ g (0.5)² = 1.25 m. Total distance in 3rd second = 1.25 + 1.25 = 2.5 m (whereas displacement s_3 = 25 − 5(5) = 0 m!).',
      },
    ],
  },
  {
    id: 'note_p3',
    subject: 'physics',
    chapterNo: 'Ch 03',
    title: 'Motion in a Plane (Vectors, Projectiles & Relative Motion)',
    weightage: 'High Yield · 2–3 Qs in JEE Main/Adv & NDA',
    coreIdea:
      '2D Motion decomposes curved trajectories into completely independent orthogonal axes (x and y). Mastery of vector algebra (dot/cross products), ground & inclined-plane projectiles, river–boat/rain–man relative velocity, and uniform/non-uniform circular kinematics makes 2D mechanics effortless.',
    conceptBlocks: [
      {
        heading: '1. Vector Algebra, Resolution, Dot & Cross Products',
        points: [
          'Triangle / Parallelogram Law: Resultant of A and B at angle θ has magnitude R = √(A² + B² + 2AB cos θ) and angle α from A given by tan α = (B sin θ)/(A + B cos θ). Resultant always lies closer to the LARGER vector!',
          'Special Symmetric Results: When |A| = |B| = a: |A + B| = 2a cos(θ/2) and |A − B| = 2a sin(θ/2). Two vectors of equal magnitude at 120° sum to the same magnitude a!',
          'Dot (Scalar) Product A · B = AB cos θ = A_x B_x + A_y B_y + A_z B_z: Gives angle between vectors, scalar projection of A onto B (= A · B̂), and perpendicularity test (A · B = 0).',
          'Cross (Vector) Product A × B = (AB sin θ) n̂: Direction via Right-Hand Thumb Rule; anti-commutative (A × B = −B × A). |A × B| = area of parallelogram with sides A, B (½ |A × B| = triangle area). Collinear/parallel test: A × B = 0.',
        ],
      },
      {
        heading: '2. Ground-to-Ground & Elevated Projectile Motion',
        points: [
          'Independence of Axes: Horizontal motion has ZERO acceleration (a_x = 0 ⇒ v_x = u cos θ constant); vertical motion has constant downward acceleration a_y = −g.',
          'Highest Point Facts: Vertical velocity v_y = 0, speed is MINIMUM = u cos θ (horizontal), KE_top = K₀ cos²θ, and acceleration is STILL g downward (NOT zero!).',
          'Trajectory Equation (Eliminate t): y = x tan θ − [g x² / (2 u² cos²θ)] = x tan θ (1 − x/R). Using tan²θ + 1 = sec²θ gives a quadratic in tan θ to find TWO launch angles hitting target (x₀, y₀)!',
          'Complementary Angles (θ and 90° − θ): Have IDENTICAL horizontal Range R (for same speed u), while T₁/T₂ = tan θ, H₁/H₂ = tan²θ, and R = 4√(H₁ H₂)!',
          'Horizontal Projection from Tower Height H: Time to hit ground T = √(2H/g) (independent of horizontal throw u!), Range = u√(2H/g), impact angle tan α = √(2gH)/u.',
        ],
      },
      {
        heading: '3. Projectile on an Inclined Plane (JEE Staple)',
        points: [
          'Rotate Axes Along & Perpendicular to Incline (angle β): For throw at angle α with incline (so α + β with horizontal), g_x = −g sin β (up incline) or +g sin β (down incline), and g_y = −g cos β ALWAYS.',
          'Time of Flight on Incline: Set perpendicular displacement y′ = 0 ⇒ T = (2 u sin α) / (g cos β) (exact same formula as ground, just replace g with g cos β!).',
          'Max Range Up Incline: Occurs when launch bisects the angle between incline and vertical (angle with incline α = π/4 − β/2): R_max(up) = u² / [g(1 + sin β)]. Max Range Down Incline: R_max(down) = u² / [g(1 − sin β)]!',
          'Hitting Incline Perpendicularly: Velocity along incline v_x′ = 0 at t = T ⇒ cot β = 2 tan α (up incline)!',
        ],
      },
      {
        heading: '4. Relative Motion (Rain–Man, River–Boat, Closest Approach) & Circular Kinematics',
        points: [
          'Relative Velocity: v_AB = v_A − v_B. In Rain–Man: v_rain,man = v_rain − v_man (tilt umbrella opposite to v_rain,man!).',
          'River–Boat (river width d, flow v_r, boat still-water speed v_b): Shortest TIME = d/v_b (steer perpendicular to bank, drift = v_r · d/v_b). Shortest PATH (zero drift, requires v_b > v_r): steer upstream at sin θ = v_r/v_b, crossing speed = √(v_b² − v_r²), time = d/√(v_b² − v_r²)! If v_b < v_r, zero drift is IMPOSSIBLE; min drift occurs when sin θ = v_b/v_r!',
          'Minimum Distance Between Two Moving Particles: Shift to frame of B (B becomes stationary at origin, A moves along straight line with v_rel = v_A − v_B). Closest distance d_min = perpendicular distance from B to line of v_rel (equivalently set d(r²)/dt = 0 ⇒ r_rel · v_rel = 0)!',
          'Circular Motion Kinematics: v = ω r, ω = dθ/dt, α = dω/dt. Centripetal acceleration a_c = v²/r = ω²r (changes direction); Tangential acceleration a_t = dv/dt = α r (changes speed). Net acceleration a_net = √(a_c² + a_t²).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Resultant of Two Vectors & Difference',
        equation: 'R = √(A² + B² + 2AB cos θ)   |   |A − B| = √(A² + B² − 2AB cos θ)',
      },
      {
        name: 'Ground Projectile (Launch u at angle θ)',
        equation: 'T = 2u sin θ / g   |   H = u² sin²θ / (2g)   |   R = u² sin 2θ / g',
        note: 'Max range at θ = 45° is R_max = u²/g; when R = n H, tan θ = 4/n (so R = 4H at θ = 45°!).',
      },
      {
        name: 'Equation of Trajectory (Range Form)',
        equation: 'y = x tan θ − [g x² / (2 u² cos²θ)] = x tan θ (1 − x/R)',
      },
      {
        name: 'Inclined Plane Projectile (Incline β, Angle α to Incline)',
        equation: 'T = 2u sin α / (g cos β)   |   R_max(up) = u² / [g(1 + sin β)]   |   R_max(down) = u² / [g(1 − sin β)]',
      },
      {
        name: 'River–Boat Crossing Formulas',
        equation: 't_min = d / v_b  (drift = v_r d / v_b)   |   Zero drift (v_b > v_r): sin θ = v_r / v_b,  t = d / √(v_b² − v_r²)',
      },
      {
        name: 'Radius of Curvature at Any Point (Projectile / Curve)',
        equation: 'R_c = v² / a_⊥',
        note: 'At projectile top point: v = u cos θ, a_⊥ = g ⇒ R_c = (u² cos²θ)/g! At launch: R_c = u²/(g cos θ).',
      },
      {
        name: 'Circular Motion Kinematic Accelerations',
        equation: 'a_c = v²/r = ω²r   |   a_t = dv/dt = αr   |   a_net = √(a_c² + a_t²)',
      },
    ],
    conceptsAndTricks: [
      'Triangle Inequality for 3 Vectors: Three forces/vectors F₁, F₂, F₃ can sum to zero (form a closed triangle) ONLY if the largest is ≤ sum of the other two!',
      'Velocity Change in Projectile: Between launch and landing, Δv = 2u sin θ vertically downward; at any time t, change in momentum Δp = m g t vertically downward!',
      'Simultaneous Collision of Two Projectiles: In the relative frame between two projectiles thrown under gravity, a_rel = g − g = 0! Thus relative motion is a STRAIGHT LINE at constant velocity—they collide iff v_rel points straight along r_rel!',
      'Relative Angular Velocity of A wrt B: ω_AB = v_⊥(relative) / r_AB = (v_A⊥ − v_B⊥) / r!',
    ],
    commonTraps: [
      'Saying acceleration at the highest point of a projectile is zero (velocity_y = 0, but acceleration is ALWAYS g downward!).',
      'Applying R = u² sin 2θ / g when launch and landing heights are DIFFERENT (e.g., cliff throws MUST solve y = u_y t − ½gt²!).',
      'Writing relative velocity v_A/B = v_A + v_B instead of v_A − v_B.',
      'Confusing angle with river bank vs angle with normal to bank in sin θ = v_r/v_b (θ is measured upstream from the PERPENDICULAR normal line!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Find the angle of projection for which the horizontal range equals 3 times the maximum height attained.',
        solution:
          'Use R = 4H / tan θ (since R/H = (u² sin 2θ / g) / (u² sin²θ / 2g) = 4 cot θ). Given R = 3H ⇒ 4 cot θ = 3 ⇒ tan θ = 4/3 ⇒ θ = 53°.',
      },
      {
        level: 'JEE Main',
        problem: 'A river 400 m wide flows at 3 m/s. A boat moves at 5 m/s in still water. Find (a) minimum crossing time & drift, (b) time to cross straight across with zero drift.',
        solution:
          '(a) For minimum time, steer perpendicular to bank: t_min = 400 / 5 = 80 s; drift = v_r × t_min = 3 × 80 = 240 m. (b) For zero drift (v_b = 5 > 3), steer upstream at sin θ = 3/5 (θ = 37° to normal); net crossing speed = √(5² − 3²) = 4 m/s ⇒ time = 400 / 4 = 100 s.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Ship A is at (0, 0) moving East at 30 km/h; Ship B is 10 km North of A moving South at 40 km/h. Find the minimum distance between them and time taken.',
        solution:
          'Write vectors: v_A = 30 î, v_B = −40 ĵ, initial r_BA = r_B − r_A = 10 ĵ. Relative velocity of B wrt A: v_BA = v_B − v_A = −30 î − 40 ĵ (speed |v_BA| = 50 km/h). Time of closest approach: t_min = −(r_BA · v_BA) / |v_BA|² = −(−400) / 2500 = 4/25 h = 9.6 min. Closest distance: d_min = |r_BA × v_BA| / |v_BA| = |10 ĵ × (−30 î − 40 ĵ)| / 50 = 300 / 50 = 6 km.',
      },
    ],
  },
  {
    id: 'note_p4',
    subject: 'physics',
    chapterNo: 'Ch 04',
    title: 'Laws of Motion & Friction',
    weightage: 'High Yield · Core Mechanics Engine (2–3 Qs JEE & NDA)',
    coreIdea:
      'Newton’s Laws govern how forces change momentum. Combining clean Free Body Diagrams (FBDs), string/wedge constraint relations, non-inertial pseudo-forces, self-adjusting static vs kinetic friction, and circular banking dynamics unlocks every dynamics problem.',
    conceptBlocks: [
      {
        heading: '1. Newton’s Three Laws, Impulse & Equilibrium (Lami’s Theorem)',
        points: [
          'First Law (Inertia): Defines inertial frames—net external force is zero iff acceleration is zero (body continues uniform straight-line motion or rest).',
          'Second Law: F_ext = dp/dt = m a (for constant mass). For variable mass (rocket thrust / conveyor belt / sand falling): F_thrust = v_rel (dm/dt)! Impulse J = ∫ F dt = Δp = Area under F–t graph.',
          'Third Law: Action and reaction are equal, opposite, simultaneous, of the SAME physical nature, and ALWAYS act on TWO DIFFERENT bodies (so they NEVER cancel on a single FBD!).',
          'Lami’s Theorem: If 3 coplanar concurrent forces F₁, F₂, F₃ keep a particle in equilibrium, F₁/sin α = F₂/sin β = F₃/sin γ (where α is angle between F₂ and F₃).',
        ],
      },
      {
        heading: '2. FBDs, Pulley Systems, Springs & Constraint Relations',
        points: [
          'FBD Protocol: Isolate the body, draw ONLY external forces acting ON it (Gravity mg, Normal ⊥ to surface, Tension away along taut string, Spring kx, Friction). Choose axes along & perpendicular to acceleration!',
          'Virtual Work Constraint Method (Failsafe for Complex Pulleys!): Σ (T · a) = 0 OR Σ (T · x) = constant! Count string tensions acting on each block with sign (+ if T aligns with displacement, − if opposite) and equate sum to zero!',
          'Wedge Constraint: Two rigid bodies staying in contact MUST have EQUAL velocity and acceleration components perpendicular to the common contact surface!',
          'Spring vs Ideal String Immediately After Cutting: Ideal string tension drops to ZERO instantaneously; Spring force F = kx CANNOT jump instantaneously (mass cannot teleport instantaneously!), so initial spring force stays unchanged right after a cut!',
        ],
      },
      {
        heading: '3. Non-Inertial Frames & Pseudo-Force',
        points: [
          'When analyzing from an accelerating frame (acceleration a_frame relative to ground), apply a fictitious Pseudo-Force F_pseudo = −m a_frame ON the object (opposite to frame acceleration), then apply Σ F = m a_rel!',
          'Elevator Apparent Weight: Accelerating UP at a ⇒ N = m(g + a); Accelerating DOWN at a ⇒ N = m(g − a); Free fall (a = g) ⇒ N = 0 (weightlessness).',
          'Pendulum in Accelerating Car (horizontal a): Equilibrium tilt tan θ = a/g, Tension T = m√(g² + a²), effective gravity g_eff = √(g² + a²)!',
          'Accelerating Wedge: To prevent a block from sliding on a smooth incline of angle θ, push wedge horizontally with a = g tan θ (since pseudo ma cos θ balances mg sin θ!).',
        ],
      },
      {
        heading: '4. Static Friction, Kinetic Friction & Two-Block Problems',
        points: [
          'Static Friction f_s is SELF-ADJUSTING: It equals whatever force is needed to prevent slipping, up to a cap f_s(max) = μ_s N! NEVER set f_s = μ_s N unless the body is on the VERGE of slipping!',
          'Kinetic Friction f_k = μ_k N (usually μ_k < μ_s) acts opposite to RELATIVE velocity between surfaces in contact.',
          'Angle of Friction (tan λ = μ_s) & Angle of Repose (tan θ_r = μ_s): Maximum incline angle where a block stays at rest without slipping satisfies tan θ_r = μ_s. Minimum force to pull a block on rough flat ground is (μ mg)/√(1 + μ²) applied at angle θ = tan⁻¹(μ) above horizontal!',
          'Two-Block Protocol (Block on Block): Step 1: Assume both move TOGETHER and find common acceleration a_c = F_ext / (m₁ + m₂). Step 2: Find friction f_req needed to accelerate the passive block at a_c. Step 3: Compare f_req vs f_max = μ_s N_between! If f_req ≤ f_max → move together with f = f_req; if f_req > f_max → slip occurs with f = μ_k N_between!',
        ],
      },
      {
        heading: '5. Dynamics of Circular Motion & Banking of Roads',
        points: [
          'Centripetal Force is NOT a new force—it is simply the net inward radial force: Σ F_inward = m v²/r = m ω² r. Never draw BOTH centrifugal force and centripetal acceleration in the same inertial frame!',
          'Conical Pendulum: T cos θ = mg, T sin θ = m ω² (L sin θ) ⇒ cos θ = g/(ω²L), Time period T_p = 2π √(L cos θ / g).',
          'Flat Rough Turn: Max safe speed without skidding v_max = √(μ_s g r).',
          'Banked Road (angle θ, friction μ): Ideal speed (zero friction needed) v₀ = √(r g tan θ). With friction: v_max = √[r g (tan θ + μ)/(1 − μ tan θ)] and v_min = √[r g (tan θ − μ)/(1 + μ tan θ)]!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Newton’s Second Law & Rocket / Variable-Mass Thrust',
        equation: 'F_net = ma = dp/dt   |   F_thrust = v_rel (dm/dt)',
      },
      {
        name: 'Atwood Machine (Masses m₁ > m₂ on Smooth Pulley)',
        equation: 'a = (m₁ − m₂)g / (m₁ + m₂)   |   T = 2 m₁ m₂ g / (m₁ + m₂)',
      },
      {
        name: 'Virtual Work String Constraint',
        equation: 'Σ (T · a) = 0',
      },
      {
        name: 'Static & Kinetic Friction Bounds',
        equation: '0 ≤ f_s ≤ μ_s N   |   f_k = μ_k N',
      },
      {
        name: 'Minimum Force to Pull Block on Rough Horizontal Surface',
        equation: 'F_min = μ mg / √(1 + μ²)   at angle θ = tan⁻¹(μ) above horizontal',
      },
      {
        name: 'Safe Speed on Flat & Banked Circular Curves',
        equation: 'Flat: v_max = √(μ g r)   |   Banked (smooth): v = √(r g tan θ)',
      },
      {
        name: 'Banked Road WITH Friction (Max & Min Safe Speeds)',
        equation: 'v_max = √[r g (tan θ + μ)/(1 − μ tan θ)]   |   v_min = √[r g (tan θ − μ)/(1 + μ tan θ)]',
      },
      {
        name: 'Death Well / Rotor Vertical Cylinder (Minimum Speed to Stick)',
        equation: 'v_min = √(r g / μ)',
        note: 'Normal force provides mv²/r, and upward friction μN ≥ mg!',
      },
    ],
    conceptsAndTricks: [
      'System Acceleration Shortcut: For blocks moving together in a chain, a = (Net driving force − Net opposing force) / Total mass in seconds!',
      'Spring Cut Trick: First compute ALL forces (including kx) in equilibrium BEFORE cutting. Immediately after the cut, delete the cut string’s tension, KEEP kx unchanged, and find acceleration a = F_net / m!',
      'When friction acts on a rolling/walking body or bicycle: During acceleration, friction on a driven rear wheel points FORWARD (driving the bike!), while on a non-driven front wheel it points BACKWARD!',
      'Minimum acceleration a_max of a block on an accelerating truck bed before slipping = μ_s g (independent of mass!).',
    ],
    commonTraps: [
      'Automatically plugging f = μ_s N on a stationary block! Example: 5 kg block with μ_s = 0.5 (f_max = 25 N) pulled by 10 N experiences friction = 10 N (NOT 25 N!).',
      'Drawing Normal force as N = mg on an inclined plane or when pushing/pulling at an angle! Always solve ΣF_⊥ = 0 (e.g., N = mg cos θ, or N = mg − F sin θ when pulling up at θ).',
      'Drawing Centrifugal Force in a ground (inertial) frame—only use centrifugal force when solving in the rotating frame where a_rel = 0!',
      'Forgetting that two-block maximum force F_max depends on WHICH block is pulled! Pull lower block vs upper block give DIFFERENT F_max thresholds!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'Blocks of 4 kg and 6 kg rest on a smooth table connected by a light string. A horizontal force of 30 N pulls the 6 kg block. Find acceleration and string tension.',
        solution:
          'System acceleration a = 30 / (4 + 6) = 3 m/s². On the trailing 4 kg block, the only horizontal force is Tension T: T = m₁ a = 4 × 3 = 12 N.',
      },
      {
        level: 'JEE Main',
        problem: 'A 2 kg block rests on top of a 4 kg block on a smooth floor. Friction between blocks has μ = 0.5 (g = 10 m/s²). Find the maximum horizontal force F on the LOWER 4 kg block so both move together.',
        solution:
          'Max friction between blocks f_max = μ m_top g = 0.5 × 2 × 10 = 10 N. Since F pulls the lower block, ONLY friction drives the upper 2 kg block ⇒ max possible acceleration of upper block is a_max = f_max / m_top = 10 / 2 = 5 m/s². For both to move together at 5 m/s², F_max = (m_top + m_bot) a_max = (2 + 4) × 5 = 30 N.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Two equal masses m are suspended: mass A hangs from a ceiling via a spring of constant k, and mass B hangs below A via an inextensible string. In equilibrium, the string between A and B is suddenly cut. Find immediate accelerations of A and B.',
        solution:
          'Before cutting (equilibrium): Tension in string T = mg (supports B). Spring force F_sp = 2mg (supports A + B). Immediately after string is cut: T jumps to 0 instantaneously, while spring force stays F_sp = 2mg! For B: only mg downward ⇒ a_B = g downward. For A: 2mg upward (spring) and mg downward (gravity) ⇒ a_A = (2mg − mg)/m = g UPWARD!',
      },
    ],
  },
  {
    id: 'note_p5',
    subject: 'physics',
    chapterNo: 'Ch 05',
    title: 'Work, Energy, Power & Collisions',
    weightage: 'Very High Yield · 2–3 Qs in JEE Main/Adv & NDA',
    coreIdea:
      'Energy methods bypass intermediate forces and path details via the Work–Energy Theorem (W_all = ΔK) and Mechanical Energy Conservation. Coupled with Potential Energy stability analysis, Vertical Circular Motion, and 1D/2D Collisions (momentum + restitution e), this chapter solves multi-stage mechanics effortlessly.',
    conceptBlocks: [
      {
        heading: '1. Work Done by Constant/Variable Forces & Work–Energy Theorem',
        points: [
          'Constant Force: W = F · s = Fs cos θ. Variable Force: W = ∫ F · dr = ∫ (F_x dx + F_y dy + F_z dz) = Area under F–x graph. Note work depends on REFERENCE FRAME because displacement depends on observer!',
          'Work–Energy Theorem (UNIVERSAL—valid in ALL frames if pseudo-work is included, and for ALL forces conservative or non-conservative!): W_gravity + W_normal + W_friction + W_spring + W_external + W_pseudo = K_f − K_i.',
          'Zero-Work Forces: Normal reaction on stationary surface, centripetal force in circular motion, and static friction on a stationary surface/pure rolling (when contact point has zero displacement!).',
          'Spring Work: W_spring = −½ k (x_f² − x_i²) (always depends ONLY on initial & final extensions/compressions from natural length!).',
        ],
      },
      {
        heading: '2. Conservative Forces, Potential Energy U(x) & Equilibrium Stability',
        points: [
          'Conservative Force Criteria: Work is path-independent and zero over any closed loop (∮ F · dr = 0). Equivalently in 3D, ∂F_x/∂y = ∂F_y/∂x (curl = 0). Gravity, spring, and electrostatic forces are conservative; friction and viscous drag are non-conservative.',
          'Potential Energy Relation: ΔU = −W_conservative ⇒ F = −dU/dx (in 3D: F = −(∂U/∂x î + ∂U/∂y ĵ + ∂U/∂z k̂)). Force ALWAYS points toward LOWER potential energy!',
          'Equilibrium & Stability (from U(x) curve): Equilibrium occurs where F = −dU/dx = 0. Stable Equilibrium: U is MINIMUM (d²U/dx² > 0, bowl shape). Unstable Equilibrium: U is MAXIMUM (d²U/dx² < 0, hill peak). Neutral Equilibrium: d²U/dx² = 0 and flat U.',
          'Mechanical Energy Conservation (K + U = const): Valid ONLY when W_non-conservative + W_external = 0. With friction/external work: Δ(K + U) = W_nc + W_ext.',
        ],
      },
      {
        heading: '3. Power & Vertical Circular Motion',
        points: [
          'Instantaneous Power P = dW/dt = F · v = Fv cos θ. Average power P_avg = ΔW / Δt. Notice P = dK/dt! Constant-power vehicle acceleration gives v ∝ √t and x ∝ t^(3/2)!',
          'Vertical Circular Motion (String / Smooth Track of radius R): At bottom, minimum speed to complete full vertical loop is u_min = √(5gR) (where T_top = 0, v_top = √(gR), and T_bottom = 6mg!).',
          'Critical Regimes for String Pendulum (launch speed u from bottom): (1) u ≤ √(2gR): oscillates below horizontal (v = 0 before 90°); (2) √(2gR) < u < √(5gR): string goes SLACK between 90° and 180° (where T = 0, cos θ = (2gR − u²)/(3gR)), then particle flies as a parabola!; (3) u ≥ √(5gR): completes full loop!',
          'Light Rigid Rod / Tube Loop: Since a rigid rod cannot go slack, v_top only needs to be ≥ 0 ⇒ u_min = √(4gR) = 2√(gR)!',
        ],
      },
      {
        heading: '4. Center of Mass Momentum Conservation & Collisions (1D and Oblique)',
        points: [
          'In ANY collision, net external impulse during the brief impact is negligible ⇒ TOTAL LINEAR MOMENTUM is ALWAYS conserved (p_i = p_f)! Kinetic energy is conserved ONLY in Elastic collisions (e = 1).',
          'Coefficient of Restitution e = (Velocity of separation along line of impact) / (Velocity of approach along line of impact) = (v₂ − v₁)/(u₁ − u₂). Elastic: e = 1; Inelastic: 0 < e < 1; Perfectly Inelastic (stick together): e = 0 (MAXIMUM KE loss!).',
          'Equal-Mass Elastic Collision Miracle: Two identical masses colliding elastically in 1D simply SWAP their velocities! In a 2D elastic collision with a stationary equal mass (glancing impact), the two particles ALWAYS scatter at 90° to each other!',
          'Oblique (2D) Collision on Smooth Floor/Wall: Component PARALLEL to common tangent stays UNCHANGED; component ALONG common normal (line of impact) reverses/scales by e: v_⊥ = e u_⊥ (angle of reflection: tan β = tan α / e)!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Universal Work–Energy Theorem',
        equation: 'W_all = ΔK = ½ m v_f² − ½ m v_i²',
      },
      {
        name: 'Spring Potential Energy & Work',
        equation: 'U_spring = ½ k x²   |   W_spring = −½ k (x_f² − x_i²)',
      },
      {
        name: 'Force from Potential Energy',
        equation: 'F_x = −∂U / ∂x   |   Equilibrium: dU/dx = 0   (Stable if d²U/dx² > 0)',
      },
      {
        name: 'Instantaneous & Constant-Power Scaling',
        equation: 'P = F · v = dK/dt   |   Constant P from rest: v = √(2Pt/m),  x = √(8P/(9m)) t^(3/2)',
      },
      {
        name: 'Vertical Circle Critical Bottom Speeds (Radius R)',
        equation: 'String / Track: u_min = √(5gR)   |   Massless Rod / Pipe: u_min = √(4gR)   |   T_bottom − T_top = 6mg (always!)',
      },
      {
        name: '1D Collision Post-Impact Velocities (m₁, u₁ hitting m₂, u₂)',
        equation: 'v₁ = [(m₁ − e m₂)u₁ + (1 + e)m₂ u₂] / (m₁ + m₂)   |   v₂ = [(m₂ − e m₁)u₂ + (1 + e)m₁ u₁] / (m₁ + m₂)',
      },
      {
        name: 'KE Loss in Any 1D Collision',
        equation: 'ΔK_loss = ½ [ m₁ m₂ / (m₁ + m₂) ] (1 − e²) (u₁ − u₂)²',
        note: 'Notice μ = m₁ m₂/(m₁ + m₂) is the reduced mass! Max loss happens at e = 0.',
      },
      {
        name: 'Bouncing Ball Drop from Height H (Floor Restitution e)',
        equation: 'H_n = e^(2n) H   |   Total Distance = H [(1 + e²)/(1 − e²)]   |   Total Time = √(2H/g) [(1 + e)/(1 − e)]',
      },
    ],
    conceptsAndTricks: [
      'Chain Sliding Off a Smooth Table: Fraction 1/n hangs initially; work done by gravity pulling the hanging mass up or sliding it off uses CM drop of the hanging/sliding segments cleanly: W_g = −m_hang g (L_hang / 2)!',
      'Equal-Mass Collision Shortcut: Write CM velocity v_cm = (m₁ u₁ + m₂ u₂)/(m₁ + m₂) first. Each particle’s post-collision velocity relative to CM simply flips and scales by −e: v_i = v_cm − e(u_i − v_cm) = (1 + e)v_cm − e u_i! Works in ONE line for ANY masses!',
      'Maximum Compression of Spring Between Two Moving Blocks: Happens when BOTH blocks reach the SAME velocity v_cm! Energy lost from KE goes 100% into spring ½ k x_max² = ½ μ (u₁ − u₂)²!',
      'In Vertical Circle with string, particle leaves circle above horizontal where v² = g R cos θ ⇒ height above center h = R cos θ = u²/(3g) − 2R/3!',
    ],
    commonTraps: [
      'Writing W_spring = ½ k (x₂ − x₁)² instead of −½ k (x₂² − x₁²)! Always square x₂ and x₁ SEPARATELY!',
      'Saying Friction ALWAYS does negative work (false—for the top block in a two-block system dragged by the bottom block, static friction accelerates the top block and does POSITIVE work!).',
      'Using conservation of mechanical energy during an inelastic collision (e < 1 loses KE to heat/sound!).',
      'Applying string condition u_min = √(5gR) to a bead on a wire or mass on a rigid rod (rod needs only √(4gR)!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'A body of mass 2 kg moves under force F = (3x² − 2x + 5) N along the x-axis from x = 0 to x = 2 m. If initial speed was 2 m/s, find its final speed.',
        solution:
          'Work W = ∫₀² (3x² − 2x + 5) dx = [x³ − x² + 5x]₀² = 8 − 4 + 10 = 14 J. By Work–Energy Theorem: ½(2)v² − ½(2)(2²) = 14 ⇒ v² − 4 = 14 ⇒ v = √18 = 3√2 m/s.',
      },
      {
        level: 'JEE Main',
        problem: 'A ball of mass m moving at speed v collides head-on with a stationary ball of mass 2m with e = ½. Find the velocities after collision and fraction of KE lost.',
        solution:
          'v_cm = (mv + 0)/(3m) = v/3. Using v_i = (1 + e)v_cm − e u_i: v₁ = (1.5)(v/3) − 0.5(v) = v/2 − v/2 = 0 (first ball stops dead!). v₂ = (1.5)(v/3) − 0 = v/2. ΔK_loss = ½ [m·2m/(3m)] (1 − ¼) v² = ½ (2m/3)(3/4) v² = (1/4)mv². Initial KE = ½ mv², so fraction lost = (1/4)/(1/2) = 50%!',
      },
      {
        level: 'JEE Advanced',
        problem: 'A block of mass m slides down a rough curved track from height H, crosses a rough flat floor of length d (friction μ), and compresses a spring of constant k by x_max. Find x_max if the curved part is smooth.',
        solution:
          'Apply Work–Energy Theorem from start (v=0) to max compression (v=0): ΔK = 0 = W_gravity + W_friction + W_spring = mgH − μmgd − ½ k x_max² ⇒ ½ k x_max² = mg(H − μd) ⇒ x_max = √[2mg(H − μd) / k].',
      },
    ],
  },
  {
    id: 'note_p6',
    subject: 'physics',
    chapterNo: 'Ch 06',
    title: 'System of Particles & Rotational Motion',
    weightage: 'Highest JEE Weightage · 3–4 Qs in JEE Main/Adv & NDA',
    coreIdea:
      'Rotational mechanics extends linear motion to extended rigid bodies by mapping mass → Moment of Inertia I, force → Torque τ, linear momentum → Angular Momentum L, and adding pure rolling kinematics (v_cm = ωR) plus Instantaneous Axis of Rotation (IAOR).',
    conceptBlocks: [
      {
        heading: '1. Center of Mass (CM) & CM Motion Laws',
        points: [
          'Position of CM: r_cm = (Σ m_i r_i) / (Σ m_i) or ∫ r dm / ∫ dm. Cavity / Cut-Out Trick: Treat remaining body as Full Mass (+M) superposed with Removed Piece (−m_removed) at its own CM!',
          'Standard CM Distances: Semicircular wire (ring): 2R/π; Semicircular disc: 4R/(3π); Hollow hemisphere: R/2; Solid hemisphere: 3R/8; Hollow cone (from base): h/3; Solid cone (from base): h/4.',
          'Motion of CM: M a_cm = Σ F_ext (internal forces NEVER move the CM!). If Σ F_ext = 0 and system starts from rest, CM stays FIXED (m₁ Δx₁ + m₂ Δx₂ = 0 — solves plank–man and wedge–block shift problems in 2 lines!).',
        ],
      },
      {
        heading: '2. Moment of Inertia (MI) & Parallel/Perpendicular Axes Theorems',
        points: [
          'Moment of Inertia I = Σ m_i r_i² = ∫ r² dm (depends on mass distribution AND choice of axis!). Radius of gyration k satisfies I = M k².',
          'Parallel Axis Theorem (Valid for ALL bodies—2D & 3D!): I = I_cm + M d², where axis is parallel to the CM axis at distance d (I_cm is ALWAYS the minimum MI among parallel axes!).',
          'Perpendicular Axis Theorem (Valid ONLY for 2D PLANAR lamina!): I_z = I_x + I_y, where x, y lie IN the plane of the lamina and z is perpendicular to it through their intersection!',
          'Scaling & Cavity MI: Always compute I_rem = I_whole − I_removed BOTH about the SAME target axis (apply Parallel Axis Theorem to I_removed if its center is offset from target axis!).',
        ],
      },
      {
        heading: '3. Torque, Rigid-Body Dynamics & Angular Momentum Conservation',
        points: [
          'Torque τ = r × F (magnitude r F sin θ = F · r_⊥). Rotational Newton’s 2nd Law: τ_ext(about fixed axis OR CM!) = I α.',
          'Wait—Caution on Accelerating Points! You may write τ = I α ONLY about: (a) a fixed axis, (b) the Center of Mass (even if CM accelerates!), or (c) an accelerating point if you include pseudo-torque from −m a_pivot!',
          'Angular Momentum L: For particle: L = r × p = m (r × v). For rigid body rotating + translating: L_about_O = L_cm + (r_cm × M v_cm) = I_cm ω + M v_cm r_⊥!',
          'Conservation of Angular Momentum: Whenever net external torque about a chosen point/axis O is ZERO (τ_ext,O = 0), L_O stays CONSTANT—even when linear momentum is NOT conserved (e.g., hinged rod collisions, ice skater pulling arms in, bullet hitting pivoted rod)!',
        ],
      },
      {
        heading: '4. Combined Translation + Rotation, Pure Rolling & Toppling',
        points: [
          'Pure Rolling Condition (on stationary floor): Bottom contact point has zero velocity relative to floor ⇒ v_cm = ω R and (if no slip starts) a_cm = α R! If floor itself moves at v_0, then v_cm − ω R = v_0.',
          'Instantaneous Axis of Rotation (IAOR): In pure rolling on stationary ground, bottom contact P has v = 0, so EVERY point on the rigid body instantaneously performs pure rotation around P with angular velocity ω! Top point speed = 2 v_cm; point at horizontal radius = √2 v_cm!',
          'Total Kinetic Energy in Rolling: K = ½ M v_cm² + ½ I_cm ω² = ½ M v_cm² (1 + k²/R²) = ½ I_contact ω²! Rolling Down an Incline (θ): a = g sin θ / (1 + k²/R²); minimum friction needed μ_min = tan θ / (1 + R²/k²)!',
          'Toppling vs Sliding on Rough Ground: Push block of width b, height H at height h. Equilibrium demands Normal N shifts forward within base width b/2. Block topples before sliding if F·h > mg(b/2) happens before F > μ mg (i.e., if μ > b/(2h))!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Standard Moments of Inertia (About Symmetry CM Axis)',
        equation: 'Ring: M R²   |   Disc / Solid Cylinder: ½ M R²   |   Hollow Sphere: (2/3) M R²   |   Solid Sphere: (2/5) M R²',
        note: 'Thin Rod (length L): ML²/12 about center, ML²/3 about one end. Rectangular plate (a×b): M(a² + b²)/12.',
      },
      {
        name: 'Parallel & Perpendicular Axis Theorems',
        equation: 'I = I_cm + M d²  (All bodies)   |   I_z = I_x + I_y  (Planar 2D lamina ONLY)',
      },
      {
        name: 'Total Angular Momentum of Moving Rigid Body',
        equation: 'L_O = I_cm ω + r_cm × (M v_cm)',
      },
      {
        name: 'Total Rolling Kinetic Energy & Beta Factor (β = 1 + k²/R²)',
        equation: 'K = ½ M v_cm² (1 + k²/R²)   |   K_rot / K_total = (k²/R²) / (1 + k²/R²)',
        note: 'Remember β = 1 + k²/R² values: Ring = 2, Disc = 3/2, Hollow Sphere = 5/3, Solid Sphere = 7/5!',
      },
      {
        name: 'Pure Rolling Down an Incline of Angle θ',
        equation: 'a = g sin θ / (1 + k²/R²)   |   f_static = M g sin θ / (1 + R²/k²)   |   μ_min = tan θ / (1 + R²/k²)',
        note: 'Solid Sphere wins the race down an incline (smallest k²/R² = 2/5), Ring comes last!',
      },
      {
        name: 'Angular Impulse & Rolling Transition Time (Throw without spin v₀ on μ floor)',
        equation: '∫ τ dt = ΔL   |   Rolling starts at t = v₀ / [μ g (1 + R²/k²)],  v_final = v₀ / (1 + k²/R²)',
      },
    ],
    conceptsAndTricks: [
      'CM Shift Zero-External-Force Trick: When a man of mass m walks length L across a boat/plank of mass M on smooth water, plank moves back by Δx = mL / (M + m) regardless of speed profile!',
      'Rolling Direction of Friction Trap: On an incline, friction ALWAYS acts UP the incline (whether rolling up OR down under gravity alone!). Only if an external torque/force pulls at the axle or rim does friction adjust to preserve a_cm = αR.',
      'IAOR Torque Shortcut: In pure rolling (or right after an impulse), writing τ_contact = I_contact α avoids introducing unknown static friction f into your equation!',
      'Using I_solid_sphere = (2/5)MR² along with Parallel Axis Theorem instantly gives I about tangent = (7/5)MR².',
    ],
    commonTraps: [
      'Applying Perpendicular Axis Theorem I_z = I_x + I_y to a 3D sphere or cylinder (ONLY valid for flat 2D plates!).',
      'Setting friction f_s = μ mg on a rolling body on an incline! Static friction during pure rolling is LESS than μN—it equals M g sin θ / (1 + R²/k²).',
      'Using conservation of angular momentum about a point where external torque is NON-ZERO (e.g., pivot hinge impulse DOES NOT vanish unless you take torque ABOUT the hinge!).',
      'Treating rolling KE as just ½ M v² and forgetting ½ I ω² (a solid sphere rolling at v has K = (7/10)mv², NOT (1/2)mv²!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'A solid sphere and a solid cylinder of the same mass and radius roll down an incline from rest without slipping. Which reaches the bottom first, and what is the ratio of their speeds?',
        solution:
          'Using a = g sin θ / (1 + k²/R²): For solid sphere, k²/R² = 2/5 ⇒ a_s = (5/7) g sin θ. For solid cylinder (disc), k²/R² = 1/2 ⇒ a_c = (2/3) g sin θ. Since 5/7 ≈ 0.714 > 2/3 ≈ 0.667, the SOLID SPHERE reaches first! By energy conservation, v² = 2gH / (1 + k²/R²), so v_sphere / v_cyl = √[(3/2) / (7/5)] = √(15/14).',
      },
      {
        level: 'JEE Main',
        problem: 'From a uniform circular disc of radius R, a circular hole of diameter R is cut out touching its rim. Find the distance of the new CM from the original center.',
        solution:
          'Hole radius r = R/2 ⇒ Area ratio = (R/2)² / R² = 1/4. Take original center as origin (0, 0) and hole center at (+R/2, 0). Assign M_full = 4m at x = 0 and M_hole = −m at x = R/2. x_cm = [4m(0) − m(R/2)] / (4m − m) = −(R/2)/3 = −R/6 (distance R/6 opposite the hole!).',
      },
      {
        level: 'JEE Advanced',
        problem: 'A uniform rod of mass M and length L lies on a smooth horizontal table. A particle of mass m moving at speed v perpendicular to the rod strikes one end and sticks. Find angular velocity ω just after collision.',
        solution:
          'No external force or torque acts on the (rod + particle) system about the new CM. Conserve linear momentum: v_cm = mv/(M + m). Distance of new CM from rod’s center is x = [m/(M+m)](L/2). Conserve angular momentum about the impact end OR about new CM: about new CM, L_i = mv(L/2 − x) and I_newCM = ML²/12 + Mx² + m(L/2 − x)². Simplifying yields ω = 6mv / [(M + 4m)L].',
      },
    ],
  },
  {
    id: 'note_p7',
    subject: 'physics',
    chapterNo: 'Ch 07',
    title: 'Gravitation',
    weightage: 'High Yield · Guaranteed 1–2 Qs in JEE Main & NDA',
    coreIdea:
      'Newton’s Universal Law of Gravitation governs planetary orbits, escape/orbital speeds, shell theorem fields inside spheres, and Kepler’s laws. Almost every problem combines Inverse-Square Force, Gravitational Potential Energy U = −GMm/r, and Angular Momentum conservation in orbits.',
    conceptBlocks: [
      {
        heading: '1. Newton’s Law, Shell Theorem & Variation of g',
        points: [
          'Gravitational Force F = G M m / r² (always attractive, central, conservative, acts along line joining centers, independent of intervening medium!).',
          'Shell Theorem: Inside a uniform hollow spherical shell, E_g = 0 and V = −GM/R (constant!). Outside any spherically symmetric mass, it behaves as a point mass at its center.',
          'Solid Sphere Field & Potential: Outside (r ≥ R): E = GM/r², V = −GM/r. Inside (r < R): E = GMr/R³ (linear in r!) and V = −(GM/2R³)(3R² − r²). Thus potential at the CENTER of a solid sphere is 1.5 times surface potential: V_center = −(3/2) GM/R!',
          'Variation of g: At height h: g(h) = g/(1 + h/R)² ≈ g(1 − 2h/R) for h ≪ R. At depth d: g(d) = g(1 − d/R) (exact!). Due to Earth’s rotation at latitude λ: g′ = g − ω²R cos²λ (zero effect at poles λ = 90°, max reduction at equator λ = 0°!).',
        ],
      },
      {
        heading: '2. Gravitational Potential, Energy & Escape Velocity',
        points: [
          'Gravitational Potential V = U/m = work done per unit mass in bringing test mass slowly from ∞ to r (always ≤ 0, zero at ∞). Relationship: E = −dV/dr.',
          'System Potential Energy: Pairwise sum over all pairs: U = −G Σ_(i<j) m_i m_j / r_ij. Raising mass m from Earth’s surface to height h increases U by ΔU = mgh / (1 + h/R) (Notice: use mgh ONLY when h ≪ R!).',
          'Escape Velocity v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s on Earth (independent of mass of projectile AND launch angle!). Launch speed > v_e ⇒ hyperbolic escape with residual v_∞ = √(v_launch² − v_e²)!',
          'Tunnel Through Earth: Mass sliding through ANY smooth straight chord tunnel through uniform Earth experiences F = −(GMm/R³)x ⇒ Simple Harmonic Motion with Time Period T = 2π √(R/g) ≈ 84.6 min (same as grazing surface satellite!).',
        ],
      },
      {
        heading: '3. Satellites, Binding Energy & Kepler’s Laws',
        points: [
          'Circular Orbit (radius r): Orbital speed v_o = √(GM/r). Note v_e = √2 v_o (for grazing orbit r ≈ R, v_o ≈ 7.9 km/s). Total Mechanical Energy E = −GMm/(2r) = −K = U/2!',
          'Negative Heat Capacity of Orbits: If atmospheric drag causes a satellite to lose mechanical energy (E becomes MORE negative), orbital radius r DECREASES, Potential Energy drops twice as fast, and Orbital Speed INCREASES!',
          'Geostationary Satellite: Equatorial plane, West-to-East, T = 24 hours, height ≈ 35,800 km (r ≈ 6.6 R_E). Polar satellites orbit N–S at low altitudes (~500–800 km) for weather/mapping.',
          'Kepler’s 3 Laws: (1) Elliptical orbits with Sun at one focus; (2) Equal areas in equal times (dA/dt = L/(2m) = constant because central torque = 0 ⇒ r_p v_p = r_a v_a!); (3) T² ∝ a³ (semi-major axis a = (r_min + r_max)/2)!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Acceleration Due to Gravity g & Variations',
        equation: 'g_surface = GM/R²   |   g(h) = g / (1 + h/R)² ≈ g(1 − 2h/R)   |   g(d) = g(1 − d/R)',
      },
      {
        name: 'Solid Sphere Potential (Center vs Surface)',
        equation: 'V_center = −(3/2) GM/R   |   V_surface = −GM/R',
      },
      {
        name: 'Exact Energy to Lift Mass m to Height h',
        equation: 'ΔU = m g h / (1 + h/R)',
        note: 'At h = R: ΔU = ½ mgR; at h → ∞: ΔU = mgR (Binding Energy at rest on surface!).',
      },
      {
        name: 'Orbital & Escape Speeds',
        equation: 'v_o = √(GM/r)   |   v_e = √(2GM/R) = √(2gR) = √2 · v_o (at surface)',
      },
      {
        name: 'Satellite Energies in Circular Orbit (radius r)',
        equation: 'K = +GMm / (2r)   |   U = −GMm / r   |   E_total = −GMm / (2r)   |   Binding Energy = +GMm / (2r)',
      },
      {
        name: 'Elliptical Orbit Energy & Kepler’s Laws',
        equation: 'E = −GMm / (2a)   |   r_p v_p = r_a v_a   |   T² = (4π² / GM) a³',
        note: 'In an ellipse, perihelion r_p = a(1 − e), aphelion r_a = a(1 + e), and v_p / v_a = (1 + e)/(1 − e)!',
      },
      {
        name: 'Binary Star System (Masses M₁, M₂ separated by d)',
        equation: 'ω = √[G(M₁ + M₂) / d³]   |   T = 2π √[d³ / G(M₁ + M₂)]',
      },
    ],
    conceptsAndTricks: [
      'Cavity Inside Solid Sphere Field: Field inside a spherical cavity carved out of a uniform sphere of density ρ is UNIFORM everywhere inside the cavity: E_cavity = (4/3) π G ρ d (pointing parallel to vector from sphere center to cavity center d)!',
      'Equal g at Height h and Depth d: Exact g(h) = g(d) gives d = 2h ONLY when h ≪ R; in general solve 1/(1 + h/R)² = 1 − d/R!',
      'Same-Density Planet Scaling: Since M = (4/3)πR³ρ, g ∝ ρ R and v_e ∝ √(ρ) R!',
      'Speed at Infinity for Over-Escape Launch: Simply equate ½ m v_launch² − ½ m v_e² = ½ m v_∞² ⇒ v_∞ = √(v_launch² − v_e²)!',
    ],
    commonTraps: [
      'Using ΔU = mgh for satellite heights comparable to Earth’s radius (e.g., h = R gives ½ mgR, NOT mgR!).',
      'Using g(h) = g(1 − 2h/R) when h = R/2 or h = R (approximate formula ONLY holds for h ≪ R; use g/(1 + h/R)² for large h!).',
      'Saying Escape Velocity depends on launch angle θ (v_e = √(2GM/R) is an energy scalar—independent of throw direction as long as it doesn’t hit Earth!).',
      'Assuming gravitational potential inside a hollow shell is ZERO (Field is 0, Potential is constant −GM/R ≠ 0!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 / NDA',
        problem: 'At what depth below Earth’s surface does g drop to 25% of its surface value? At what height does it drop to 25%?',
        solution:
          'Depth: g(1 − d/R) = g/4 ⇒ d/R = 3/4 ⇒ d = 0.75 R. Height: g/(1 + h/R)² = g/4 ⇒ 1 + h/R = 2 ⇒ h = R.',
      },
      {
        level: 'JEE Main',
        problem: 'A body is projected vertically upward from Earth’s surface with speed v_e / 2. Find the maximum height reached in terms of Earth’s radius R.',
        solution:
          'Conserve mechanical energy: ½ m (v_e/2)² − GMm/R = 0 − GMm/(R + h). Since ½ m v_e² = GMm/R, the initial KE is (1/4)(GMm/R). Thus (1/4 − 1)(GMm/R) = −GMm/(R + h) ⇒ −3/(4R) = −1/(R + h) ⇒ R + h = 4R/3 ⇒ h = R/3.',
      },
      {
        level: 'JEE Advanced',
        problem: 'A planet orbits a star in an ellipse with eccentricity e = 0.5. Find the ratio of its kinetic energy at perihelion to its kinetic energy at aphelion.',
        solution:
          'By angular momentum conservation, r_p v_p = r_a v_a ⇒ v_p / v_a = r_a / r_p = (1 + e)/(1 − e) = 1.5 / 0.5 = 3. Therefore K_p / K_a = (v_p / v_a)² = 3² = 9.',
      },
    ],
  },
];
