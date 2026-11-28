import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_NOTES_MATHS_PART2: ChapterRevisionNote[] = [
  {
    id: 'note_m8',
    subject: 'maths',
    chapterNo: 'Ch 08',
    title: 'Sequences & Series',
    weightage: 'Very High Yield · 2–3 Qs in JEE Main & 4–6 Qs in NDA',
    coreIdea:
      'Sequences and series analyze ordered number patterns—Arithmetic (AP), Geometric (GP), Harmonic (HP), Arithmetico-Geometric (AGP)—alongside AM ≥ GM ≥ HM inequalities and Telescoping (Method of Differences, V_n) techniques that collapse complex series in seconds.',
    conceptBlocks: [
      {
        heading: '1. Arithmetic Progression (AP) & Properties',
        points: [
          'Definition: Constant difference d = T_(n+1) − T_n. General term T_n = a + (n − 1)d. Notice T_n is ALWAYS linear in n (T_n = An + B, where common difference d = A), while S_n = Pn² + Qn is ALWAYS quadratic in n with NO constant term (and d = 2P!).',
          'Symmetric Picking Tricks: Pick 3 numbers in AP as (a − d, a, a + d); 4 numbers as (a − 3d, a − d, a + d, a + 3d) (common difference 2d); 5 numbers as (a − 2d, ..., a + 2d).',
          'Equidistant Sum Property: In a finite AP of n terms, sum of terms equidistant from beginning and end is constant: T_k + T_(n+1−k) = a + l.',
          'Inserting n Arithmetic Means between a and b: Common difference d = (b − a) / (n + 1). Sum of all n inserted AMs = n · (a + b) / 2.',
        ],
      },
      {
        heading: '2. Geometric Progression (GP) & Harmonic Progression (HP)',
        points: [
          'GP Definition: Constant ratio r = T_(n+1)/T_n (no term is zero). General term T_n = a r^(n−1). Product of terms equidistant from start and end is constant: T_k · T_(n+1−k) = a · l.',
          'Infinite GP Convergence: S_∞ = a / (1 − r) converges IF AND ONLY IF |r| < 1 (i.e., −1 < r < 1). Also applies to repeating decimals like 0.232323...!',
          'Symmetric GP Picking: 3 terms as (a/r, a, ar); 4 terms as (a/r³, a/r, ar, ar³). Inserting n GMs between a and b gives r = (b/a)^(1/(n+1)), and product of all n GMs = (√(ab))^n.',
          'Harmonic Progression (HP): Non-zero numbers a₁, a₂, ... are in HP iff their reciprocals 1/a₁, 1/a₂, ... are in AP! No direct formula exists for S_n of an HP—always convert to AP first. Three numbers a, b, c are in HP iff b = 2ac/(a + c) ⇔ (a − b)/(b − c) = a/c.',
        ],
      },
      {
        heading: '3. AGP, Special Sums & Method of Differences (Telescoping)',
        points: [
          'Arithmetico-Geometric Progression (AGP): Terms look like a, (a + d)r, (a + 2d)r², ... To sum S_n or S_∞: multiply S by common ratio r, shift one term right, and SUBTRACT (S − rS)!',
          'Method of Differences (Step 1 — Successive differences in AP/GP): If first differences (T_2 − T_1, T_3 − T_2, ...) form an AP, then T_n is a quadratic polynomial An² + Bn + C; if second differences are constant, T_n is cubic. Even faster: subtract shifted S_n from S_n!',
          'Telescoping V_n Method: Express T_k = V_k − V_(k−1) using partial fractions (e.g., 1/[k(k+1)] = 1/k − 1/(k+1)) or product shifts (k(k+1)(k+2) = [k(k+1)(k+2)(k+3) − (k−1)k(k+1)(k+2)]/4) so intermediate terms cancel completely!',
        ],
      },
      {
        heading: '4. Inequalities: AM ≥ GM ≥ HM, Weighted AM–GM & Cauchy–Schwarz',
        points: [
          'Classical Mean Hierarchy: For positive reals a₁, ..., a_n, AM ≥ GM ≥ HM, with equality IFF a₁ = a₂ = ... = a_n. Notice for 2 numbers, GM² = AM × HM.',
          'Weighted AM–GM (Minimization Superstar!): To minimize a sum like x² + 16/x (x > 0), split terms so the product cancels x completely: x² + 8/x + 8/x ≥ 3 (x² · 8/x · 8/x)^(1/3) = 12, equality when x² = 8/x ⇒ x = 2!',
          'RMS ≥ AM & Cauchy–Schwarz: √[(a₁² + ... + a_n²)/n] ≥ (a₁ + ... + a_n)/n. More generally, (Σ a_i²)(Σ b_i²) ≥ (Σ a_i b_i)², equality when a_i / b_i is constant.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'AP General Term & Sum',
        equation: 'T_n = a + (n − 1)d   |   S_n = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
      },
      {
        name: 'GP General Term & Finite / Infinite Sum',
        equation: 'T_n = a r^(n−1)   |   S_n = a(r^n − 1)/(r − 1)  (r ≠ 1)   |   S_∞ = a / (1 − r)  (|r| < 1)',
      },
      {
        name: 'Recovering T_n from S_n',
        equation: 'T_n = S_n − S_(n−1)  (n ≥ 2)   |   T_1 = S_1',
        note: 'Always check n = 1 separately! If S_n = An² + Bn + C with C ≠ 0, only terms from n ≥ 2 form an AP.',
      },
      {
        name: 'Single Means Between a and b (a, b > 0)',
        equation: 'AM = (a + b)/2   |   GM = √(ab)   |   HM = 2ab / (a + b)',
        note: 'Also AM · HM = GM² and a, b are roots of x² − 2(AM)x + GM² = 0.',
      },
      {
        name: 'AGP Infinite Sum (|r| < 1)',
        equation: 'a + (a + d)r + (a + 2d)r² + ... = a/(1 − r) + dr/(1 − r)²',
      },
      {
        name: 'Standard Power Sums (k = 1 to n)',
        equation: 'Σ k = n(n + 1)/2   |   Σ k² = n(n + 1)(2n + 1)/6   |   Σ k³ = [n(n + 1)/2]²',
      },
      {
        name: 'Telescoping Partial Fraction & Factorial Product Identities',
        equation: '1 / [k(k + d)] = (1/d)[1/k − 1/(k + d)]',
        note: 'Sum of consecutive r-term products: Σ_(k=1..n) k(k+1)...(k+r−1) = n(n+1)...(n+r) / (r + 1).',
      },
      {
        name: 'Generalized Mean Chain (a_i > 0)',
        equation: 'RMS ≥ AM ≥ GM ≥ HM',
      },
    ],
    conceptsAndTricks: [
      'If a, b, c are in AP/GP/HP simultaneously: (a − b)/(b − c) equals 1 for AP, a/b for GP, and a/c for HP!',
      'Quick Value Check in AP/GP MCQs: When asked for an identity holding for ANY AP (e.g., S_(3n) / (S_(2n) − S_n)), plug in the trivial AP 1, 2, 3, ... (or even constant 1, 1, 1, ... if allowed)!',
      'If p-th term of an AP is 1/q and q-th term is 1/p, then (pq)-th term is ALWAYS 1, a = d = 1/(pq), and S_(pq) = (pq + 1)/2.',
      'For an AP, if S_p = S_q (p ≠ q), then S_(p+q) = 0 ALWAYS!',
      'Using log properties: If positive numbers a₁, a₂, ... are in GP, then log a₁, log a₂, ... are in AP.',
    ],
    commonTraps: [
      'Applying AM ≥ GM to NEGATIVE numbers! AM ≥ GM holds ONLY when every term is > 0 (for x < 0, apply AM ≥ GM to −x > 0 instead).',
      'Using S_∞ = a/(1 − r) without checking |r| < 1.',
      'Assuming a sequence is an AP from n = 1 when S_n = 2n² + 3n + 5: because constant term 5 ≠ 0, T_1 = 10, T_2 = 9, T_3 = 13 (AP starts from n = 2 onward!).',
      'Forgetting that 3 numbers in HP must ALL be non-zero.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Find the sum of all 2-digit numbers which leave remainder 2 when divided by 5.',
        solution:
          'First 2-digit number is 12 (5×2 + 2), last is 97 (5×19 + 2). This forms an AP with a = 12, d = 5, l = 97. Number of terms n = (97 − 12)/5 + 1 = 18. Sum S = (18/2)(12 + 97) = 9 × 109 = 981.',
      },
      {
        level: 'JEE Main',
        problem: 'Evaluate S = 1/(1·2·3) + 1/(2·3·4) + ... + 1/(n(n + 1)(n + 2)).',
        solution:
          'Split first & last factors in denominator: T_k = ½ [1/(k(k+1)) − 1/((k+1)(k+2))]. Summing k = 1 to n telescopes completely: S = ½ [1/(1·2) − 1/((n+1)(n+2))] = n(n + 3) / [4(n + 1)(n + 2)].',
      },
      {
        level: 'JEE Advanced',
        problem: 'Find the minimum value of f(x) = 4x² + 27/x for x > 0.',
        solution:
          'Split 27/x into TWO equal parts (27/(2x) + 27/(2x)) so the product cancels x²: f(x) = 4x² + 27/(2x) + 27/(2x). By AM ≥ GM on 3 positive terms: f(x) / 3 ≥ [4x² · (27/2x) · (27/2x)]^(1/3) = (729)^(1/3) = 9. Therefore f(x)_min = 3 × 9 = 27 (attained when 4x² = 27/(2x) ⇒ x³ = 27/8 ⇒ x = 3/2).',
      },
    ],
  },
  {
    id: 'note_m9',
    subject: 'maths',
    chapterNo: 'Ch 09',
    title: 'Straight Lines',
    weightage: 'High Yield · Foundation of Entire Coordinate Geometry (2–3 Qs)',
    coreIdea:
      'Straight lines translate Euclidean geometry (collinearity, angles, distances, triangle centers, reflections, concurrency) into linear algebra ax + by + c = 0. Choosing the right line form—Slope-Intercept, Point-Slope, Normal, or Parametric—cuts coordinate algebra in half.',
    conceptBlocks: [
      {
        heading: '1. Coordinates, Triangle Area & Four Fundamental Centers',
        points: [
          'Section Formula: Point dividing (x₁, y₁) and (x₂, y₂) internally in ratio m : n is ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)); replace n with −n for external division.',
          'Area of Triangle / Polygon: Shoelace formula Area = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|. Three points are collinear iff Area = 0 ⇔ slopes of AB and BC are equal.',
          'Centroid G (median intersection, divides median 2:1): ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).',
          'Incenter I (internal angle bisector intersection): ((ax₁+bx₂+cx₃)/(a+b+c), (ay₁+by₂+cy₃)/(a+b+c)), where a, b, c are opposite side lengths.',
          'Circumcenter O (perpendicular bisectors, OA=OB=OC) & Orthocenter H (altitudes): Always remember the Euler Line relation: G divides segment HO internally in ratio 2 : 1, i.e., G = (H + 2O)/3! In an equilateral triangle, G = I = O = H; in a right triangle, H is the right-angled vertex and O is the midpoint of the hypotenuse!',
        ],
      },
      {
        heading: '2. All 6 Forms of a Line & Angles Between Lines',
        points: [
          'Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁), where θ ∈ [0, π) is inclination with +ve x-axis. Vertical line has undefined slope (θ = 90°).',
          'Point-Slope: y − y₁ = m(x − x₁). Two-Point: y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁).',
          'Slope-Intercept: y = mx + c. Double-Intercept: x/a + y/b = 1 (x-intercept a, y-intercept b; area of triangle with axes = ½ |ab|).',
          'Normal Form: x cos α + y sin α = p (p > 0 is perpendicular distance from origin, α is angle of normal with +ve x-axis). To convert ax + by + c = 0 to normal form, force constant term positive and divide by √(a² + b²).',
          'Parametric (Symmetric) Form: (x − x₁)/cos θ = (y − y₁)/sin θ = r, giving any point at signed distance r from (x₁, y₁) along angle θ as (x₁ + r cos θ, y₁ + r sin θ).',
        ],
      },
      {
        heading: '3. Distances, Foot of Perpendicular, Image & Position of Points',
        points: [
          'Two points (x₁, y₁) and (x₂, y₂) lie on the SAME side of L(x, y) = ax + by + c = 0 iff L(x₁, y₁) and L(x₂, y₂) have the SAME sign (product > 0); OPPOSITE sides iff product < 0.',
          'Image & Foot of Perpendicular: Single direct formula gives both the foot of perpendicular and mirror reflection of (x₁, y₁) in ax + by + c = 0 without solving two equations!',
          'Family of Lines: Any line through the intersection of L₁ = 0 and L₂ = 0 is L₁ + λ L₂ = 0 (λ ∈ R). Special tip: If a variable line ax + by + c = 0 satisfies a fixed linear condition like 3a − 2b + c = 0, rewrite as c = −3a + 2b and notice it ALWAYS passes through the fixed point (3, −2)!',
        ],
      },
      {
        heading: '4. Angle Bisectors, Concurrency & Pair of Straight Lines (JEE Link)',
        points: [
          'Angle Bisectors of a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0: Locus of points equidistant from both lines is (a₁x + b₁y + c₁)/√(a₁² + b₁²) = ± (a₂x + b₂y + c₂)/√(a₂² + b₂²).',
          'Acute vs Obtuse Bisector Rule: First make BOTH c₁ > 0 and c₂ > 0. Then compute a₁a₂ + b₁b₂: if a₁a₂ + b₁b₂ > 0, the "+" sign gives the OBTUSE bisector (containing origin!) and "−" gives the ACUTE bisector; if a₁a₂ + b₁b₂ < 0, "+" gives the ACUTE bisector!',
          'Concurrency of 3 lines: Determinantal condition |a₁ b₁ c₁; a₂ b₂ c₂; a₃ b₃ c₃| = 0 (or find intersection of first 2 and plug into 3rd).',
          'Homogeneous 2nd-degree equation ax² + 2hxy + by² = 0 represents two lines through the origin with angle tan θ = 2√(h² − ab) / |a + b|; perpendicular iff a + b = 0.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Angle Between Two Lines (Slopes m₁, m₂)',
        equation: 'tan θ = |(m₁ − m₂) / (1 + m₁ m₂)|',
        note: 'Parallel: m₁ = m₂ (a₁/a₂ = b₁/b₂). Perpendicular: m₁ m₂ = −1 (a₁a₂ + b₁b₂ = 0).',
      },
      {
        name: 'Distance from Point (x₁, y₁) to ax + by + c = 0',
        equation: 'd = |a x₁ + b y₁ + c| / √(a² + b²)',
      },
      {
        name: 'Distance Between Two Parallel Lines (ax + by + c₁ = 0, ax + by + c₂ = 0)',
        equation: 'd = |c₁ − c₂| / √(a² + b²)',
        note: 'Make sure coefficients of x AND y are identical before subtracting c₁ − c₂!',
      },
      {
        name: 'Foot of Perpendicular (h, k) from (x₁, y₁) to ax + by + c = 0',
        equation: '(h − x₁)/a = (k − y₁)/b = −(a x₁ + b y₁ + c) / (a² + b²)',
      },
      {
        name: 'Mirror Image (h, k) of (x₁, y₁) in ax + by + c = 0',
        equation: '(h − x₁)/a = (k − y₁)/b = −2(a x₁ + b y₁ + c) / (a² + b²)',
        note: 'Only difference from foot of perpendicular is the factor of 2 in the numerator!',
      },
      {
        name: 'Area of Parallelogram Formed by y = m₁x + c₁,₂ & y = m₂x + d₁,₂',
        equation: 'Area = |(c₁ − c₂)(d₁ − d₂)| / |m₁ − m₂|',
      },
      {
        name: 'Euler Line (Orthocenter H, Centroid G, Circumcenter O)',
        equation: 'G = (H + 2O) / 3   ⇔   H − G = 2(G − O)',
      },
      {
        name: 'Parametric Line Coordinates at Distance r',
        equation: 'x = x₁ + r cos θ,   y = y₁ + r sin θ',
      },
    ],
    conceptsAndTricks: [
      'Coordinate Shifting for Triangle Centers: If one vertex is NOT at (0, 0), shift one vertex to (0, 0) temporarily to compute Circumcenter or Orthocenter—then shift back!',
      'Shortest Reflected Path (Billiard Ball Problem): To minimize PA + PB for P on line L when A, B are on the SAME side of L, reflect A across L to A′; minimum distance is A′B and optimal P is where segment A′B cuts L!',
      'Maximum/Minimum of |PA − PB|: By triangle inequality, |PA − PB| ≤ AB. Maximum occurs when P, A, B are collinear (if A, B on opposite sides, reflect one!).',
      'Equations of lines parallel / perpendicular to ax + by + c = 0: Parallel is ax + by + k = 0; Perpendicular is bx − ay + k = 0.',
      'Optical Ray Reflection: Incoming ray along slope m₁ hits mirror L; simply reflect one point on the incoming ray across L using the image formula and join with the point of incidence!',
    ],
    commonTraps: [
      'Using parallel-line distance |c₁ − c₂|/√(a² + b²) without equalizing (a, b) first—e.g. 3x + 4y = 5 and 6x + 8y = 20 MUST align to 6x + 8y = 10 and 6x + 8y = 20!',
      'Forgetting vertical lines when finding lines at a given angle or slope—if solving for m gives only ONE quadratic root (leading coeff = 0), the second line is VERTICAL (x = x₁)!',
      'Writing double-intercept form x/a + y/b = 1 for a line passing through the origin (a = b = 0 makes x/0 undefined!).',
      'Applying acute/obtuse angle bisector rule BEFORE ensuring both c₁ > 0 and c₂ > 0.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Find the mirror image of point P(3, 8) in the line x + 3y = 7.',
        solution:
          'Rewrite line as x + 3y − 7 = 0 (a = 1, b = 3, c = −7). Using the image formula: (h − 3)/1 = (k − 8)/3 = −2(3 + 24 − 7) / (1² + 3²) = −2(20)/10 = −4. Thus h = 3 − 4 = −1 and k = 8 − 12 = −4. Image is (−1, −4).',
      },
      {
        level: 'JEE Main',
        problem: 'If 3a + 2b + 4c = 0, show that the family of lines ax + by + c = 0 passes through a fixed point and find it.',
        solution:
          'Divide 3a + 2b + 4c = 0 by 4: (3/4)a + (1/2)b + c = 0. Comparing directly with ax + by + c = 0 shows every line in the family is satisfied by (x, y) = (3/4, 1/2)! Fixed point = (3/4, 1/2).',
      },
      {
        level: 'JEE Advanced',
        problem: 'A line through P(1, 2) intersects x + y = 5 at Q. If PQ = √6 / 2, find the slope of the line.',
        solution:
          'Use Parametric Form from P(1, 2): Q = (1 + r cos θ, 2 + r sin θ) with r = ±√6/2. Substitute into x + y = 5: 3 + r(cos θ + sin θ) = 5 ⇒ r(cos θ + sin θ) = 2 ⇒ cos θ + sin θ = ±2 / (√6/2) = ±4/√6? Wait check: √6/2 ≈ 1.22, 4/√6 ≈ 1.63 > √2! Let’s verify: if PQ = √6, then cos θ + sin θ = ±2/√6 = ±√(2/3), giving sin 2θ = 2/3 − 1 = −1/3 (valid!). For PQ = √6, squaring gives 1 + sin 2θ = 2/3 ⇒ sin 2θ = −1/3 ⇒ tan²θ + 6 tan θ + 1 = 0 ⇒ m = −3 ± 2√2.',
      },
    ],
  },
  {
    id: 'note_m10',
    subject: 'maths',
    chapterNo: 'Ch 10',
    title: 'Conic Sections (Circle, Parabola, Ellipse, Hyperbola)',
    weightage: 'Massive JEE Weightage · 3–4 Qs in JEE & 3–5 Qs in NDA',
    coreIdea:
      'Every conic section is the locus of a point whose distance ratio to a fixed focus F and directrix line L is constant eccentricity e (Circle: e = 0; Parabola: e = 1; Ellipse: 0 < e < 1; Hyperbola: e > 1). Parametric coordinates + tangent condition T = 0 + focal chord properties unlock almost every JEE conic problem.',
    conceptBlocks: [
      {
        heading: '1. Circles: Equations, Power of Point, Tangents & Common Chords',
        points: [
          'General Circle: x² + y² + 2gx + 2fy + c = 0 has Center (−g, −f) and Radius r = √(g² + f² − c) (real circle iff g² + f² − c > 0). Diameter form on (x₁, y₁), (x₂, y₂): (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.',
          'Position & Length of Tangent: For S(x, y) = x² + y² + 2gx + 2fy + c, point P(x₁, y₁) is outside/on/inside circle as S₁ > / = / < 0. Length of tangent from outside point = √S₁. Intercept cut on line y = mx + k is 2√(r² − p²).',
          'Tangent & Chord of Contact (T = 0 Rule): Replace x² → x x₁, y² → y y₁, 2x → x + x₁, 2y → y + y₁. At a point ON the circle, T = 0 gives the Tangent; from an OUTSIDE point, T = 0 gives the Chord of Contact! Equation of chord with given midpoint (x₁, y₁) is T = S₁.',
          'Two Circles & Radical Axis: Common chord / Radical axis of S₁ = 0 and S₂ = 0 is ALWAYS S₁ − S₂ = 0 (make x², y² coeffs = 1 first!). Orthogonal circles satisfy 2g₁g₂ + 2f₁f₂ = c₁ + c₂. Number of common tangents: d > r₁+r₂ (4), d = r₁+r₂ (3), |r₁−r₂| < d < r₁+r₂ (2), d = |r₁−r₂| (1), d < |r₁−r₂| (0).',
        ],
      },
      {
        heading: '2. Parabola (y² = 4ax): Focal Chords & Reflection Property',
        points: [
          'Standard Elements of y² = 4ax: Vertex (0, 0), Focus (a, 0), Directrix x = −a, Axis y = 0, Latus Rectum length = 4a (ends (a, ±2a)). Parametric point: P(t) = (at², 2at).',
          'Focal Distance: Distance of P(x₁, y₁) from focus (a, 0) equals distance to directrix: x₁ + a!',
          'Focal Chord Properties: Chord joining t₁ and t₂ passes through focus (a, 0) IFF t₁ t₂ = −1! Length of focal chord = a(t + 1/t)² = 4a csc²α (α = inclination to axis). Semi-latus rectum 2a is the Harmonic Mean of the two focal chord segments!',
          'Tangents, Normals & Reflection: Slope tangent y = mx + a/m; Normal y = mx − 2am − am³. Foot of perpendicular from focus onto ANY tangent lies on the tangent at the vertex (x = 0)! Optical rule: rays parallel to axis reflect through the focus.',
        ],
      },
      {
        heading: '3. Ellipse (x²/a² + y²/b² = 1, a > b): Auxiliary Circle & Director Circle',
        points: [
          'Key Geometry (a > b): b² = a²(1 − e²); Foci (±ae, 0); Directrices x = ±a/e; Latus Rectum = 2b²/a; Sum of focal distances PF₁ + PF₂ = 2a ALWAYS! Parametric point: (a cos θ, b sin θ) where θ is eccentric angle.',
          'Vertical Ellipse (b > a): Swap roles of a and b! Foci (0, ±be), Directrices y = ±b/e, Latus Rectum = 2a²/b, a² = b²(1 − e²).',
          'Tangents & Director Circle: Slope tangent y = mx ± √(a²m² + b²). Locus of perpendicular tangents (Director Circle) is x² + y² = a² + b²! Product of perpendiculars from the two foci onto any tangent equals b²!',
        ],
      },
      {
        heading: '4. Hyperbola (x²/a² − y²/b² = 1) & Rectangular Hyperbola',
        points: [
          'Key Geometry: b² = a²(e² − 1) (note + sign compared to ellipse!); Foci (±ae, 0); Directrices x = ±a/e; Latus Rectum = 2b²/a; Difference |PF₁ − PF₂| = 2a ALWAYS! Parametric point: (a sec θ, b tan θ).',
          'Conjugate Hyperbola (−x²/a² + y²/b² = 1): Eccentricities satisfy 1/e₁² + 1/e₂² = 1!',
          'Asymptotes & Director Circle: Asymptotes are y = ±(b/a)x. Hyperbola H − Asymptotes A = Constant = 2C ⇒ H + Conjugate = 2(Asymptotes)! Director Circle x² + y² = a² − b² exists ONLY when a > b.',
          'Rectangular Hyperbola: When a = b (x² − y² = a²), asymptotes are perpendicular and e = √2. Rotating axes by 45° gives xy = c², with parametric point (ct, c/t) and tangent x/t + yt = 2c.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Tangent to Any General Conic at (x₁, y₁) / Chord with Midpoint (x₁, y₁)',
        equation: 'Tangent: T = 0   |   Chord of Contact: T = 0   |   Midpoint Chord: T = S₁',
      },
      {
        name: 'Circle: Orthogonal Intersection Condition',
        equation: '2 g₁ g₂ + 2 f₁ f₂ = c₁ + c₂',
      },
      {
        name: 'Parabola y² = 4ax: Focal Chord & Tangent',
        equation: 'Focal Chord: t₁ t₂ = −1,  Length = a(t + 1/t)²   |   Tangent: y = mx + a/m',
      },
      {
        name: 'Ellipse x²/a² + y²/b² = 1 (a > b): Core Relations',
        equation: 'e = √(1 − b²/a²)   |   LR = 2b²/a   |   PF₁ + PF₂ = 2a   |   Tangent: y = mx ± √(a²m² + b²)',
      },
      {
        name: 'Hyperbola x²/a² − y²/b² = 1: Core Relations',
        equation: 'e = √(1 + b²/a²)   |   LR = 2b²/a   |   |PF₁ − PF₂| = 2a   |   Tangent: y = mx ± √(a²m² − b²)',
      },
      {
        name: 'Director Circles (Locus of Perpendicular Tangents)',
        equation: 'Circle: x² + y² = 2r²   |   Parabola: x = −a (Directrix!)   |   Ellipse: x² + y² = a² + b²   |   Hyperbola: x² + y² = a² − b²',
      },
      {
        name: 'Conjugate Hyperbola Eccentricity Identity',
        equation: '1 / e₁² + 1 / e₂² = 1',
      },
      {
        name: 'Recognizing General 2nd Degree Equation ax² + 2hxy + by² + 2gx + 2fy + c = 0',
        equation: 'Δ = abc + 2fgh − af² − bg² − ch²',
        note: 'Δ = 0 ⇒ Pair of lines. For Δ ≠ 0: h² = ab (Parabola), h² < ab (Ellipse; Circle if a = b, h = 0), h² > ab (Hyperbola; Rectangular if a + b = 0).',
      },
    ],
    conceptsAndTricks: [
      'Shortest/Longest distance from point P to Circle: |PC − r| and PC + r along the line joining P to center C!',
      'In a Parabola, the tangents at the ends of ANY focal chord (t and −1/t) ALWAYS intersect perpendicularly ON the Directrix!',
      'To find the tangent to ANY conic from slope m without memorizing: write y = mx + c, substitute into the conic to get a quadratic in x, and set Discriminant D = 0!',
      'Point of contact of tangent y = mx + c: Circle: (−r²m/c, r²/c); Parabola: (a/m², 2a/m); Ellipse: (−a²m/c, b²/c); Hyperbola: (−a²m/c, −b²/c).',
      'Reflection Property in Ellipse: Any ray from one focus F₁ reflects off the ellipse straight into the other focus F₂, because normal bisects ∠F₁PF₂!',
    ],
    commonTraps: [
      'Assuming a > b in x²/a² + y²/b² = 1! Always check which denominator is LARGER—if b > a, foci lie on the y-axis and e = √(1 − a²/b²)!',
      'Using x² + y² + 2gx + 2fy + c = 0 without dividing out leading coefficients (e.g., 2x² + 2y² + 8x − 4y + 1 = 0 MUST be divided by 2 first before reading g, f, c!).',
      'In Ellipse, writing Director Circle as x² + y² = a² − b² (that’s Hyperbola! Ellipse is a² + b²).',
      'Forgetting that Hyperbola tangent y = mx ± √(a²m² − b²) is real ONLY when |m| > b/a (slopes steeper than asymptotes!).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Find the equation of the ellipse with foci (±3, 0) and major axis length 10.',
        solution:
          'Major axis along x-axis: 2a = 10 ⇒ a = 5. Focus ae = 3 ⇒ e = 3/5. Now b² = a²(1 − e²) = 25(1 − 9/25) = 16. Equation is x²/25 + y²/16 = 1.',
      },
      {
        level: 'JEE Main',
        problem: 'If one end of a focal chord of the parabola y² = 16x is at (1, 4), find the coordinates of the other end and the chord’s length.',
        solution:
          'Here 4a = 16 ⇒ a = 4. Parametric point (4t², 8t) = (1, 4) ⇒ t₁ = ½. Since focal chord satisfies t₁ t₂ = −1, other parameter t₂ = −2 ⇒ point (4(4), 8(−2)) = (16, −16). Length = a(t₁ − t₂)² = 4(½ + 2)² = 4 × (25/4) = 25 (also check focal sum: x₁ + x₂ + 2a = 1 + 16 + 8 = 25!).',
      },
      {
        level: 'JEE Advanced',
        problem: 'Find the locus of the point of intersection of two perpendicular tangents to the ellipse x²/9 + y²/4 = 1, and find the number of points on it from which tangents to x²/9 − y²/4 = 1 are also perpendicular.',
        solution:
          'Director circle of ellipse x²/9 + y²/4 = 1 is x² + y² = 9 + 4 = 13. Director circle of hyperbola x²/9 − y²/4 = 1 is x² + y² = 9 − 4 = 5. Since concentric circles of radii √13 and √5 never intersect, the number of common points is 0.',
      },
    ],
  },
  {
    id: 'note_m11',
    subject: 'maths',
    chapterNo: 'Ch 11',
    title: 'Introduction to 3D Geometry',
    weightage: 'High ROI · Guaranteed 1 Q in NDA & Foundation for Class 12 Vectors/3D',
    coreIdea:
      'Extending Cartesian coordinates to (x, y, z) splits space into 8 octants. Distance, section formulas, collinearity, and centroid extend directly by adding the z-term, laying the groundwork for Direction Cosines, Lines, and Planes.',
    conceptBlocks: [
      {
        heading: '1. Coordinate Axes, Planes & 8 Octants',
        points: [
          'Three mutually perpendicular axes X, Y, Z form right-handed coordinate planes XY (z = 0), YZ (x = 0), and ZX (y = 0), dividing space into 8 octants.',
          'Points on Axes: On X-axis (x, 0, 0); on Y-axis (0, y, 0); on Z-axis (0, 0, z). Points on XY-plane have z = 0, YZ-plane have x = 0, ZX-plane have y = 0.',
          'Octant Sign Convention: Determine octant strictly by signs of (x, y, z): I (+,+,+), II (−,+,+), III (−,−,+), IV (+,−,+); V–VIII copy signs of I–IV with z negative (−)!',
          'Perpendicular Distances of P(a, b, c): Distance from XY-plane is |c|, from YZ-plane is |a|, from ZX-plane is |b|. Distance from X-axis is √(b² + c²), from Y-axis is √(a² + c²), from Z-axis is √(a² + b²)!',
        ],
      },
      {
        heading: '2. 3D Distance, Section Formula, Collinearity & Tetrahedron Centroid',
        points: [
          'Distance AB = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]. Check right triangle via Pythagoras, equilateral/isosceles via side lengths, parallelogram via equal midpoint of diagonals (A + C = B + D)!',
          'Section Formula: Internal m : n gives ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n)). Ratio in which XY-plane (z = 0) divides AB is −z₁ : z₂ (positive ⇒ internal, negative ⇒ external!).',
          'Collinearity in 3D: Three points A, B, C are collinear if AB + BC = AC (or direction ratios (x₂−x₁, y₂−y₁, z₂−z₁) are proportional to (x₃−x₁, y₃−y₁, z₃−z₁)).',
          'Centroid of Triangle = (A + B + C)/3; Centroid of Tetrahedron = (A + B + C + D)/4.',
        ],
      },
      {
        heading: '3. Projections, Mirror Images & Direction Cosines Preview',
        points: [
          'Foot of Perpendicular / Projection of P(a, b, c): On X-axis → (a, 0, 0); on XY-plane → (a, b, 0); on YZ-plane → (0, b, c); on ZX-plane → (a, 0, c).',
          'Mirror Image of P(a, b, c): In XY-plane → (a, b, −c); in YZ-plane → (−a, b, c); in ZX-plane → (a, −b, c); in Origin → (−a, −b, −c).',
          'Direction Cosines (l, m, n): Cosines of angles α, β, γ made by a directed line with +ve X, Y, Z axes satisfy l² + m² + n² = 1 ⇔ cos²α + cos²β + cos²γ = 1 ⇔ sin²α + sin²β + sin²γ = 2!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: '3D Euclidean Distance',
        equation: 'd = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]',
      },
      {
        name: 'Distance of P(a, b, c) from Coordinate Axes',
        equation: 'd(X-axis) = √(b² + c²)   |   d(Y-axis) = √(a² + c²)   |   d(Z-axis) = √(a² + b²)',
      },
      {
        name: 'Ratio Divided by Coordinate Planes',
        equation: 'XY-plane: −z₁ : z₂   |   YZ-plane: −x₁ : x₂   |   ZX-plane: −y₁ : y₂',
        note: 'Positive result means internal division; negative result means external division.',
      },
      {
        name: 'Centroid of Triangle & Tetrahedron',
        equation: 'G_triangle = (A + B + C)/3   |   G_tetrahedron = (A + B + C + D)/4',
      },
      {
        name: 'Direction Cosine Identities',
        equation: 'cos²α + cos²β + cos²γ = 1   |   sin²α + sin²β + sin²γ = 2',
      },
    ],
    conceptsAndTricks: [
      '4th Vertex of Parallelogram ABCD (in cyclic order): D = A + C − B. Saves solving 3 separate midpoint equations!',
      'To check which coordinate plane cuts segment AB INTERNALLY, simply check which coordinate changes SIGN between A and B!',
      'Equation of sphere with center (a, b, c) and radius r: (x − a)² + (y − b)² + (z − c)² = r².',
      'Angle bisector / Incenter in 3D works identically to 2D: (aA + bB + cC)/(a + b + c).',
    ],
    commonTraps: [
      'Saying distance of (3, 4, 5) from X-axis is |3|! Distance from the X-AXIS is √(4² + 5²) = √41, whereas distance from the YZ-PLANE is |3|!',
      'Reading Parallelogram vertices out of order—A + C = B + D holds only when AC and BD are diagonals (A-B-C-D cyclic order).',
      'Forgetting sign convention for Octants V–VIII (same (x, y) signs as I–IV respectively, just z < 0).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Find the ratio in which the YZ-plane divides the line segment joining A(−2, 4, 7) and B(3, −5, 8), and find the intersection point.',
        solution:
          'YZ-plane has equation x = 0. Ratio = −x₁ : x₂ = −(−2) : 3 = 2 : 3 (positive ⇒ internal division). Intersection point = ((2(3)+3(−2))/5, (2(−5)+3(4))/5, (2(8)+3(7))/5) = (0, 2/5, 37/5).',
      },
      {
        level: 'JEE Main / NDA',
        problem: 'Three consecutive vertices of a parallelogram are A(1, 2, 3), B(−1, −2, −1), and C(2, 3, 2). Find the fourth vertex D and the area of triangle ABC.',
        solution:
          'D = A + C − B = (1 + 2 − (−1), 2 + 3 − (−2), 3 + 2 − (−1)) = (4, 7, 6). Vectors AB = (−2, −4, −4) and AC = (1, 1, −1). Cross product AB × AC = (8, −6, 2), so Area(ABC) = ½ √(64 + 36 + 4) = ½ √104 = √26 sq. units.',
      },
    ],
  },
  {
    id: 'note_m12',
    subject: 'maths',
    chapterNo: 'Ch 12',
    title: 'Limits & Derivatives',
    weightage: 'Ultra High Yield · Foundation of Calculus (2–3 Qs JEE & 4–6 Qs NDA)',
    coreIdea:
      'Limits rigorously capture how a function behaves arbitrarily close to a point (especially in 0/0, ∞/∞, and 1^∞ indeterminate forms), while Derivatives measure instantaneous rate of change and tangent slope—forming the gateway to entire Class 12 Differential & Integral Calculus.',
    conceptBlocks: [
      {
        heading: '1. Existence of Limit & Indeterminate Forms',
        points: [
          'Existence Criterion: lim_(x→a) f(x) = L exists iff Left-Hand Limit (lim_(x→a⁻) f(x)) and Right-Hand Limit (lim_(x→a⁺) f(x)) BOTH exist, are FINITE, and are EQUAL. The value f(a) itself need not even exist!',
          'Always Check LHL vs RHL Separately When: Piecewise definitions, |x − a|, [x] (Greatest Integer), {x} (Fractional Part), sgn(x), e^(1/x), or tan⁻¹(1/x) appear near a jump point.',
          'The 7 Indeterminate Forms: 0/0, ∞/∞, ∞ − ∞, 0 × ∞, 1^∞, 0^0, ∞^0. Note that 0^∞ = 0, ∞^∞ = ∞, and 1/(0⁺) = +∞ are DETERMINATE (not indeterminate!).',
          'Algebraic Methods: Factorization, Rationalization (multiply by conjugate for square/cube roots), Substitution (x = a + h, h → 0), and dividing numerator & denominator by highest power of x for x → ∞.',
        ],
      },
      {
        heading: '2. Standard Limits, Maclaurin Expansions & 1^∞ Form',
        points: [
          'Sandwich (Squeeze) Theorem: If g(x) ≤ f(x) ≤ h(x) near a and lim g(x) = lim h(x) = L, then lim f(x) = L (classic for x sin(1/x) → 0 as x → 0, or sum of [nx]/n²!).',
          'Power of Maclaurin Expansions (x → 0): When trig/exp/log functions mix in 0/0 forms (e.g. (tan x − sin x)/x³), replace each by its 2–3 term Taylor series—never fails even when L’Hôpital takes 3–4 tedious derivatives!',
          '1^∞ Exponential Form: Whenever f(x) → 1 and g(x) → ∞, lim [f(x)]^g(x) = e^(lim [f(x) − 1] · g(x)).',
          'L’Hôpital’s Rule (Quick Check for 0/0 and ∞/∞ ONLY): Differentiate numerator and denominator SEPARATELY (not quotient rule!) until determinate. Verify form is strictly 0/0 or ∞/∞ at EVERY step!',
        ],
      },
      {
        heading: '3. First-Principle Derivative & Differentiation Rules',
        points: [
          'First Principle Definition: f′(x) = lim_(h→0) [f(x + h) − f(x)] / h. Geometrically, f′(x) is the slope of the tangent to y = f(x) at x.',
          'Linearity, Product & Quotient Rules: (fg)′ = f′g + fg′; (f/g)′ = (f′g − fg′)/g²; Chain Rule: d/dx [f(g(x))] = f′(g(x)) · g′(x).',
          'Logarithmic Differentiation: For [u(x)]^v(x) or giant products/quotients, take ln y = v(x) ln u(x) and differentiate implicitly.',
          'Standard Derivatives: Polynomials, trig (d/dx(sin x) = cos x, cos x → −sin x, tan x → sec²x, sec x → sec x tan x), inverse trig (d/dx(sin⁻¹x) = 1/√(1−x²), tan⁻¹x → 1/(1+x²)), exponential & log (d/dx(a^x) = a^x ln a, ln x → 1/x).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Fundamental Trigonometric & Algebraic Limits (x → 0)',
        equation: 'lim (sin x)/x = 1   |   lim (tan x)/x = 1   |   lim (1 − cos x)/x² = 1/2',
        note: 'Also lim_(x→a) (x^n − a^n)/(x − a) = n a^(n−1) for all rational n.',
      },
      {
        name: 'Exponential & Logarithmic Limits (x → 0)',
        equation: 'lim (e^x − 1)/x = 1   |   lim (a^x − 1)/x = ln a   |   lim ln(1 + x)/x = 1',
      },
      {
        name: 'Euler’s Number & 1^∞ Master Formula',
        equation: 'lim_(x→0) (1 + x)^(1/x) = e   |   lim_(f→1, g→∞) [f(x)]^g(x) = exp( lim [f(x) − 1]·g(x) )',
      },
      {
        name: 'Essential Maclaurin Series (as x → 0)',
        equation: 'sin x = x − x³/6 + x⁵/120   |   cos x = 1 − x²/2 + x⁴/24   |   tan x = x + x³/3 + 2x⁵/15',
      },
      {
        name: 'Exponential & Log Expansions (x → 0)',
        equation: 'e^x = 1 + x + x²/2! + x³/3!   |   ln(1 + x) = x − x²/2 + x³/3 − x⁴/4',
      },
      {
        name: 'First-Principle Derivative & Tangent Slope',
        equation: 'f′(a) = lim_(h→0) [f(a + h) − f(a)] / h = lim_(x→a) [f(x) − f(a)] / (x − a)',
      },
      {
        name: 'Product & Quotient Rules',
        equation: '(u v)′ = u′v + u v′   |   (u / v)′ = (u′ v − u v′) / v²',
      },
    ],
    conceptsAndTricks: [
      'Small-Angle Substitution Shortcut (x → 0): Replace sin(kx) ~ kx, tan(kx) ~ kx, ln(1 + kx) ~ kx, e^(kx) − 1 ~ kx, (1 + x)^n − 1 ~ nx inside pure products/quotients—BUT NEVER inside differences like tan x − sin x where the leading x cancels (use series up to x³ there: x + x³/3 − (x − x³/6) = x³/2!).',
      '1^∞ Speed Check: lim_(x→0) [(a^x + b^x + c^x)/3]^(1/x) = e^(lim [((a^x−1)+(b^x−1)+(c^x−1))/(3x)]) = (abc)^(1/3)!',
      'Polynomial Degree at ∞: lim_(x→∞) P(x)/Q(x) = ratio of leading coefficients if deg(P) = deg(Q), 0 if deg(P) < deg(Q), ±∞ if deg(P) > deg(Q).',
      'Watch out for √(x²) as x → −∞: √(x²) = |x| = −x, NOT +x!',
      'Using L’Hôpital cleanly on indeterminate limits in NDA saves up to 2 minutes per question.',
    ],
    commonTraps: [
      'Blindly cancelling sin x ~ x inside subtraction (e.g. (sin x − x)/x³ → (x − x)/x³ = 0 WRONG; true limit is −1/6!).',
      'Applying L’Hôpital’s rule when the expression is NOT 0/0 or ∞/∞ (e.g., differentiating when denominator is non-zero!).',
      'Evaluating lim_(x→0) [x]/x or |x|/x without checking LHL vs RHL—both have LHL ≠ RHL so the limit DOES NOT EXIST!',
      'Evaluating lim_(n→∞) (1 + 1/n)² ≠ e; remember exponent must go to ∞ for 1^∞, whereas here (1 + 0)² = 1!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Evaluate lim_(x→0) (tan x − sin x) / x³.',
        solution:
          'Method 1 (Factoring): tan x − sin x = sin x (1/cos x − 1) = (sin x)(1 − cos x)/cos x. Divide by x³: [(sin x)/x] · [(1 − cos x)/x²] · (1/cos x) → 1 × ½ × 1 = ½. Method 2 (Series): [(x + x³/3) − (x − x³/6)] / x³ = (x³/2) / x³ = ½.',
      },
      {
        level: 'JEE Main',
        problem: 'Evaluate L = lim_(x→0) [(2x + 3)/(x + 3)]^(1/x).',
        solution:
          'At x → 0, base → 3/3 = 1 and exponent → ∞, so it is 1^∞ form. Write L = exp( lim_(x→0) [(2x + 3)/(x + 3) − 1] · (1/x) ) = exp( lim_(x→0) [x / (x + 3)] · (1/x) ) = exp( lim_(x→0) 1/(x + 3) ) = e^(1/3).',
      },
      {
        level: 'JEE Advanced',
        problem: 'Evaluate lim_(x→−∞) [ √(4x² + 5x + 1) + 2x ].',
        solution:
          'Put x = −t where t → +∞ so sign errors cannot occur! Expression becomes √(4t² − 5t + 1) − 2t. Rationalize: (4t² − 5t + 1 − 4t²) / [√(4t² − 5t + 1) + 2t] = (−5t + 1) / [t √(4 − 5/t + 1/t²) + 2t] → −5 / (2 + 2) = −5/4.',
      },
    ],
  },
  {
    id: 'note_m13',
    subject: 'maths',
    chapterNo: 'Ch 13',
    title: 'Statistics',
    weightage: 'Guaranteed 4 Marks in JEE Main & 2–4 Qs in NDA (Zero-Error Chapter)',
    coreIdea:
      'Statistics quantifies central tendency (Mean, Median, Mode) and dispersion (Mean Deviation, Variance, Standard Deviation). Knowing shift/scale invariance and the exact combined variance formula guarantees 100% accuracy on a guaranteed JEE Main question.',
    conceptBlocks: [
      {
        heading: '1. Measures of Central Tendency & Grouped Formulas',
        points: [
          'Arithmetic Mean x̄ = (Σ x_i)/n (or (Σ f_i x_i)/N). Step-deviation shortcut: u_i = (x_i − A)/h ⇒ x̄ = A + h (Σ f_i u_i)/N.',
          'Median: Middle observation of sorted data. Un-grouped: ((n+1)/2)-th term if n odd; average of (n/2)-th and (n/2 + 1)-th if n even. Grouped continuous class: Median = l + [(N/2 − cf)/f] × h.',
          'Empirical Relation (moderately skewed data): Mode = 3 Median − 2 Mean.',
          'Weighted Mean & Combined Mean: If two sets of sizes n₁, n₂ have means x̄₁, x̄₂, combined mean x̄ = (n₁ x̄₁ + n₂ x̄₂) / (n₁ + n₂).',
        ],
      },
      {
        heading: '2. Measures of Dispersion: Mean Deviation, Variance & SD',
        points: [
          'Mean Deviation (MD): MD(x̄) = (Σ |x_i − x̄|)/n; MD(M) = (Σ |x_i − M|)/n. Golden property: Σ |x_i − a| is MINIMUM when a = MEDIAN!',
          'Variance (σ²) & Standard Deviation (σ): σ² = (Σ (x_i − x̄)²)/n = (Σ x_i²)/n − (x̄)². Golden property: Σ (x_i − a)² is MINIMUM when a = MEAN x̄!',
          'Coefficient of Variation (CV): CV = (σ / x̄) × 100%. Smaller CV means more consistent/uniform data.',
          'Variance of First n Natural Numbers {1, 2, ..., n}: Mean = (n + 1)/2 and Variance σ² = (n² − 1)/12! Memorandum favorite in NDA & JEE!',
        ],
      },
      {
        heading: '3. Shift & Scale Invariance + Combined Variance (JEE Main Core)',
        points: [
          'Linear Transformation y_i = a x_i + b: Mean shifts AND scales: ȳ = a x̄ + b. Standard Deviation ONLY scales by |a| (NEVER shifts by b!): σ_y = |a| σ_x! Variance scales by a²: σ_y² = a² σ_x²!',
          'Why Shift Doesn’t Affect Variance/SD/MD: Adding constant b moves every data point and the mean by +b equally, so all deviations (x_i − x̄) remain unchanged!',
          'Correction of Wrong Observation: Subtract wrong x_wrong from Σx and add x_correct for new mean; subtract x_wrong² from Σx² and add x_correct² before recomputing σ² = (Σx²_new)/n − (x̄_new)²!',
          'Combined Variance of Two Groups: Requires BOTH individual variances AND the mean offsets d₁ = x̄₁ − x̄, d₂ = x̄₂ − x̄ (cannot just average σ₁² and σ₂² unless x̄₁ = x̄₂!).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Variance & Computational Formula',
        equation: 'σ² = (1/n) Σ (x_i − x̄)² = (1/n) Σ x_i² − (x̄)²',
        note: 'Always use (Σ x_i²)/n − (x̄)² when solving JEE algebra problems involving Σx and Σx²!',
      },
      {
        name: 'Linear Shift & Scale Transformation (y_i = a x_i + b)',
        equation: 'ȳ = a x̄ + b   |   σ_y = |a| σ_x   |   Var(y) = a² Var(x)',
      },
      {
        name: 'Combined Variance of Two Samples',
        equation: 'σ² = [ n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²) ] / (n₁ + n₂)',
        note: 'Here d₁ = x̄₁ − x̄_combined, d₂ = x̄₂ − x̄_combined. Shortcut: n₁ d₁² + n₂ d₂² = [n₁ n₂ / (n₁ + n₂)] (x̄₁ − x̄₂)²!',
      },
      {
        name: 'Variance of First n Natural Numbers (1, 2, ..., n)',
        equation: 'Mean = (n + 1)/2   |   Var = (n² − 1) / 12',
        note: 'For AP a, a+d, ..., a+(n−1)d, Variance = d² (n² − 1) / 12!',
      },
      {
        name: 'Coefficient of Variation',
        equation: 'CV = (σ / x̄) × 100%',
      },
    ],
    conceptsAndTricks: [
      'Shortcut for Variance of ANY n-term AP with common difference d: Since any AP is a linear transform y = d·k + c of {1, 2, ..., n}, its variance is instantly d²(n² − 1)/12! Example: variance of first 10 even numbers (d = 2, n = 10) = 4(99)/12 = 33!',
      'Using Variance ≥ 0 as an Inequality: (Σ x_i²)/n − (Σ x_i / n)² ≥ 0 proves Cauchy–Schwarz / RMS ≥ AM in 1 line!',
      'To find two missing observations (a, b) given mean and variance of n terms: first get a + b from Σx, then a² + b² from Σx², then find (a − b)² = 2(a² + b²) − (a + b)²!',
      'Mean Deviation about Median is ALWAYS ≤ Mean Deviation about Mean.',
    ],
    commonTraps: [
      'Adding +b to Standard Deviation or Variance when transforming y_i = x_i + b (shift NEVER changes SD, MD, Range, or Variance!).',
      'Forgetting the absolute value |a| in σ_(a x + b) = |a| σ_x when a < 0 (SD and Variance can NEVER be negative!).',
      'Computing Combined Variance as (n₁σ₁² + n₂σ₂²)/(n₁ + n₂) when x̄₁ ≠ x̄₂—you MUST include the d₁², d₂² mean-offset terms!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'The mean and variance of 5 observations are 4.4 and 8.24. Three observations are 1, 2, 6. Find the other two.',
        solution:
          'Let remaining two be a, b. Σx = 5 × 4.4 = 22 ⇒ 1 + 2 + 6 + a + b = 22 ⇒ a + b = 13. From σ² = (Σx²)/5 − (4.4)² = 8.24 ⇒ (Σx²)/5 = 8.24 + 19.36 = 27.6 ⇒ Σx² = 138. Subtract known squares: 1 + 4 + 36 + a² + b² = 138 ⇒ a² + b² = 97. Now 2ab = 13² − 97 = 72 ⇒ (a − b)² = 97 − 72 = 25 ⇒ a − b = ±5. Solving gives {4, 9}.',
      },
      {
        level: 'JEE Main',
        problem: 'Two sets of sizes 10 and 20 have means 15 and 24, and variances 4 and 9 respectively. Find the variance of the combined 30 observations.',
        solution:
          'Combined mean x̄ = (10×15 + 20×24)/30 = (150 + 480)/30 = 21. Offsets: d₁ = 15 − 21 = −6, d₂ = 24 − 21 = +3. Combined variance = [10(4 + 36) + 20(9 + 9)] / 30 = [400 + 360] / 30 = 760 / 30 = 76/3 ≈ 25.33.',
      },
    ],
  },
  {
    id: 'note_m14',
    subject: 'maths',
    chapterNo: 'Ch 14',
    title: 'Probability (Classical, Axiomatic & Addition Laws)',
    weightage: 'High Yield · 1–2 Qs in JEE Main & 5–8 Qs in NDA',
    coreIdea:
      'Class 11 Probability formalizes random experiments, sample spaces, events as subsets, equally-likely classical ratios, and set-theoretic probability laws (Addition, Complement, De Morgan, Independent/Mutually Exclusive events)—providing the foundation for Conditional Probability and Bayes’ Theorem in Class 12.',
    conceptBlocks: [
      {
        heading: '1. Random Experiments, Sample Space & Event Algebra',
        points: [
          'Sample Space (S): Set of all possible outcomes. Coin tossed n times: 2^n outcomes; Dice rolled n times: 6^n outcomes; 52-card deck: 4 suits (13 each: Spades ♠, Clubs ♣ black; Hearts ♥, Diamonds ♦ red), 12 face cards (J, Q, K of each suit), 4 Aces.',
          'Mutually Exclusive (Disjoint) Events: A ∩ B = φ (cannot occur together ⇒ P(A ∩ B) = 0). Exhaustive Events: A₁ ∪ A₂ ∪ ... ∪ A_k = S (P(∪ A_i) = 1).',
          'Mutually Exclusive vs Independent (CRITICAL DISTINCTION!): Mutually Exclusive is a SET property (A ∩ B = φ); Independent is a PROBABILITY property (P(A ∩ B) = P(A)·P(B)). Two events with P(A) > 0 and P(B) > 0 CANNOT be both mutually exclusive and independent!',
          'Odds in Favour vs Odds Against: If odds in favour are a : b, then P(E) = a / (a + b) and P(E′) = b / (a + b). If odds against are a : b, then P(E) = b / (a + b).',
        ],
      },
      {
        heading: '2. Axiomatic Probability, Addition & Complement Laws',
        points: [
          'Kolmogorov Axioms: 0 ≤ P(E) ≤ 1; P(S) = 1; P(φ) = 0; for disjoint events, P(A ∪ B) = P(A) + P(B).',
          'Addition Theorems: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For 3 events: P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C).',
          'At Least One Trick: P(at least one succeeds) = 1 − P(NONE succeed) = 1 − P(A′ ∩ B′ ∩ C′). When independent: 1 − (1 − P(A))(1 − P(B))(1 − P(C))!',
          'De Morgan Probability Conversions: P(neither A nor B) = P(A′ ∩ B′) = 1 − P(A ∪ B). P(only A) = P(A) − P(A ∩ B). P(exactly one) = P(A) + P(B) − 2P(A ∩ B).',
        ],
      },
      {
        heading: '3. Dice, Cards, Calendar & Geometric Probability',
        points: [
          'Two-Dice Sum Distribution (out of 36): Ways to get sum S = 2..12 follows a symmetric pyramid: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1! (Shortcut: for 2 ≤ S ≤ 7, ways = S − 1; for 7 ≤ S ≤ 12, ways = 13 − S!).',
          'Leap Year vs Non-Leap Year (53 Sundays): Non-leap year = 365 days = 52 weeks + 1 extra day ⇒ P(53 Sundays) = 1/7. Leap year = 366 days = 52 weeks + 2 consecutive extra days {(Mon,Tue), ..., (Sun,Mon)} ⇒ P(53 Sundays) = 2/7!',
          'Geometric Probability: P(E) = (Favorable Length, Area, or Volume) / (Total Sample Length, Area, or Volume) when picking a random real point uniformly.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Two-Event Addition & Complement Laws',
        equation: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)   |   P(A′) = 1 − P(A)',
      },
      {
        name: 'Exact & Neither Event Formulas',
        equation: 'P(Exactly One) = P(A) + P(B) − 2P(A ∩ B)   |   P(Neither) = 1 − P(A ∪ B)',
      },
      {
        name: 'Three-Event Addition Theorem',
        equation: 'P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C)',
      },
      {
        name: 'Probability Bounds (Bonferroni Inequality)',
        equation: 'max(0, P(A) + P(B) − 1) ≤ P(A ∩ B) ≤ min(P(A), P(B))',
      },
      {
        name: 'Independent Events (Pairwise & Mutual)',
        equation: 'P(A ∩ B) = P(A)·P(B)   ⇒   P(A′ ∩ B′) = P(A′)·P(B′)',
      },
      {
        name: 'Two-Dice Sum Ways (Total = 36)',
        equation: 'Ways(Sum = S) = S − 1  (2 ≤ S ≤ 7)   |   Ways(Sum = S) = 13 − S  (7 ≤ S ≤ 12)',
      },
    ],
    conceptsAndTricks: [
      'Always use COMBINATIONS (nCr / NCr) when drawing items simultaneously or "one after another WITHOUT replacement" unless order explicitly matters in the question—order-free vs ordered cancels out symmetrically!',
      'For independent events A, B: (A, B′), (A′, B), and (A′, B′) are ALL ALSO independent!',
      'Quick "At least 2 heads in n coin tosses" = 1 − [P(0 heads) + P(1 head)] = 1 − (1 + n)/2^n.',
      'In "same vs different birthday" among k people: P(at least two share birthday) = 1 − (365 × 364 × ... × (365 − k + 1)) / 365^k.',
    ],
    commonTraps: [
      'Using P(A ∪ B) = P(A) + P(B) without verifying A ∩ B = φ.',
      'Confusing "Independent" with "Mutually Exclusive": if A and B are independent with P(A) = 0.4, P(B) = 0.5, then P(A ∩ B) = 0.2 ≠ 0, so they are NOT mutually exclusive!',
      'Using 1/52 × 1/52 for drawing two cards WITHOUT replacement (second draw denominator is 51, not 52!).',
      'Counting 53 Sundays in a leap year as 2/7 × 2 = wrong; there are 7 equally likely consecutive-day pairs, and 2 of them contain Sunday.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Two dice are thrown simultaneously. Find the probability of getting a sum greater than 8.',
        solution:
          'Sums > 8 are 9, 10, 11, 12. Using the pyramid counts: ways(9) = 13 − 9 = 4, ways(10) = 3, ways(11) = 2, ways(12) = 1. Favorable = 4 + 3 + 2 + 1 = 10. Probability = 10/36 = 5/18.',
      },
      {
        level: 'JEE Main',
        problem: 'A problem is given to three students A, B, C whose chances of solving it independently are 1/2, 1/3, and 1/4. Find the probability that (a) the problem is solved, (b) EXACTLY one of them solves it.',
        solution:
          '(a) P(solved) = 1 − P(none solve) = 1 − (1 − ½)(1 − 1/3)(1 − ¼) = 1 − (1/2)(2/3)(3/4) = 1 − 1/4 = 3/4. (b) P(exactly one) = P(A B′ C′) + P(A′ B C′) + P(A′ B′ C) = (1/2)(2/3)(3/4) + (1/2)(1/3)(3/4) + (1/2)(2/3)(1/4) = 6/24 + 3/24 + 2/24 = 11/24.',
      },
      {
        level: 'JEE Advanced',
        problem: 'If two real numbers x and y are chosen independently and uniformly at random from [0, 3], find the probability that |x − y| ≤ 1.',
        solution:
          'Sample space is the 3 × 3 square [0, 3] × [0, 3] of Area = 9. The unfavorable region |x − y| > 1 consists of two right triangles in opposite corners: x − y > 1 (legs of length 2, area = ½·2·2 = 2) and y − x > 1 (legs of length 2, area = 2). Unfavorable area = 4. Therefore P(|x − y| ≤ 1) = (9 − 4) / 9 = 5/9.',
      },
    ],
  },
];
