import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_NOTES_MATHS_PART1: ChapterRevisionNote[] = [
  {
    id: 'note_m1',
    subject: 'maths',
    chapterNo: 'Ch 01',
    title: 'Sets',
    weightage: 'Class 11 Foundation · 1–2 Qs in JEE Main & NDA',
    coreIdea:
      'Set theory is the foundational language of modern mathematics. It defines well-defined collections of distinct objects, establishes exact algebraic rules for combining groups (Union, Intersection, Complement, Symmetric Difference), and underpins Domain/Range in Calculus, Sample Spaces in Probability, and Inclusion–Exclusion in Combinatorics.',
    conceptBlocks: [
      {
        heading: '1. Definitions, Representations & Standard Number Sets',
        points: [
          'Well-Defined Collection: A set is a collection of distinct objects where membership is unambiguous (e.g., "prime numbers < 20" is a set; "best cricketers in India" is NOT a set). Order of elements and repetition do NOT change a set: {1, 2, 2, 3} = {3, 1, 2}.',
          'Two Standard Forms: Roster (Tabular) Form lists elements explicitly inside braces {2, 4, 6, ...}; Set-Builder Form states the defining property {x : x = 2n, n ∈ N}. Always inspect the universal domain (N, Z, Q, R, C) inside set-builder notation before listing elements!',
          'Standard Symbols: N (natural numbers {1, 2, 3, ...}), W (whole numbers {0, 1, 2, ...}), Z or I (integers), Q (rationals p/q, q ≠ 0), T or R − Q (irrationals), R (reals), C (complex numbers).',
          'Intervals as Subsets of R: Open (a, b) = {x : a < x < b}; Closed [a, b] = {x : a ≤ x ≤ b}; Half-open [a, b) and (a, b]. Length of each of these intervals is (b − a). Infinite intervals like (a, ∞) and (−∞, b] never use square brackets on ±∞.',
        ],
      },
      {
        heading: '2. Classification of Sets, Subsets & Power Set',
        points: [
          'Empty / Null / Void Set (φ or { }): Contains 0 elements. It is a subset of EVERY set (φ ⊆ A for all A). Crucial distinction: {φ} and {0} are NOT empty—both are singleton sets of cardinality 1.',
          'Finite vs Infinite & Equivalent vs Equal: Cardinality n(A) is the count of distinct elements. Sets A and B are Equivalent if n(A) = n(B), and Equal (A = B) iff they have the exact same elements (A ⊆ B and B ⊆ A).',
          'Subsets & Proper Subsets: A ⊆ B means every element of A lies in B. A ⊂ B (proper subset) means A ⊆ B and A ≠ B. Every set is an improper subset of itself. For n(A) = n: total subsets = 2^n, proper subsets = 2^n − 1, non-empty proper subsets = 2^n − 2.',
          'Power Set P(A): The set of ALL subsets of A. Every member of P(A) is itself a set. Cardinality |P(A)| = 2^n. Nested example: if A = φ (n = 0), |P(A)| = 2⁰ = 1 (namely {φ}), |P(P(A))| = 2¹ = 2, |P(P(P(A)))| = 2² = 4.',
          'Universal Set (U) & Comparable Sets: Two sets A and B are comparable if A ⊆ B or B ⊆ A. Disjoint sets satisfy A ∩ B = φ.',
        ],
      },
      {
        heading: '3. Set Operations & Complete Algebra of Sets',
        points: [
          'Union (A ∪ B): {x : x ∈ A or x ∈ B}. Idempotent (A ∪ A = A), Identity (A ∪ φ = A), Domination (A ∪ U = U), Commutative, and Associative.',
          'Intersection (A ∩ B): {x : x ∈ A and x ∈ B}. Idempotent (A ∩ A = A), Identity (A ∩ U = A), Domination (A ∩ φ = φ), Commutative, and Associative.',
          'Difference (A − B) & Complement (A′): A − B = {x : x ∈ A and x ∉ B} = A ∩ B′. Note A − B, A ∩ B, and B − A are pairwise disjoint and their union equals A ∪ B. Complement A′ = U − A satisfies (A′)′ = A, A ∪ A′ = U, A ∩ A′ = φ.',
          'Symmetric Difference (A Δ B): Defined as (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B) = (A ∩ B′) ∪ (A′ ∩ B). It is commutative, associative, A Δ φ = A, A Δ A = φ, and A Δ U = A′.',
          'Distributive Laws (BOTH ways): A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) and A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).',
          'De Morgan’s Laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′. Also for differences: A − (B ∪ C) = (A − B) ∩ (A − C) and A − (B ∩ C) = (A − B) ∪ (A − C).',
        ],
      },
      {
        heading: '4. Venn Diagrams, Cardinality & Survey Mastery',
        points: [
          'Venn Diagrams: Universal set U is drawn as a rectangle and subsets as closed circles inside it. Shading regions quickly verifies complex identities in exams.',
          '3-Set Venn Method: Label the 8 disjoint regions (outside all, 3 "only one", 3 "exact two without third", and 1 innermost "all three" A ∩ B ∩ C). Always fill numbers starting from the innermost triple intersection outward!',
          'Divisibility & Multiples in [1, N]: Count of integers divisible by k in {1, ..., N} is ⌊N/k⌋. Use Inclusion–Exclusion with LCM(a, b) for "divisible by a or b" or "neither a nor b" — a favorite NDA & JEE Main problem type.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Subset & Power Set Counts (n(A) = n)',
        equation: 'Total Subsets = 2^n',
        note: 'Proper subsets = 2^n − 1; Non-empty proper subsets = 2^n − 2.',
      },
      {
        name: 'Two-Set Inclusion–Exclusion Principle',
        equation: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        note: 'When A and B are disjoint (A ∩ B = φ), n(A ∪ B) = n(A) + n(B).',
      },
      {
        name: 'Three-Set Inclusion–Exclusion Principle',
        equation: 'n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C)',
      },
      {
        name: 'Exact-Count Formulas for 2 Sets',
        equation: 'n(Only A) = n(A − B) = n(A) − n(A ∩ B)',
      },
      {
        name: 'Symmetric Difference Count (Exactly One of A, B)',
        equation: 'n(A Δ B) = n(A) + n(B) − 2·n(A ∩ B)',
      },
      {
        name: 'Exact-Count Formulas for 3 Sets',
        equation: 'n(Exactly Two) = n(A ∩ B) + n(B ∩ C) + n(C ∩ A) − 3·n(A ∩ B ∩ C)',
        note: 'For "At least two", replace −3·n(A ∩ B ∩ C) with −2·n(A ∩ B ∩ C).',
      },
      {
        name: 'Exactly One of Three Sets',
        equation: 'n(Exactly One) = n(A) + n(B) + n(C) − 2·Σn(A ∩ B) + 3·n(A ∩ B ∩ C)',
      },
      {
        name: 'Overlap Bounds (Minimum & Maximum Intersection)',
        equation: 'max(0, n(A) + n(B) − n(U)) ≤ n(A ∩ B) ≤ min(n(A), n(B))',
        note: 'Essential for percentage survey bounds ("if 75% like Tea and 65% like Coffee, at least 40% like both").',
      },
      {
        name: 'De Morgan & Absorption Laws',
        equation: '(A ∪ B)′ = A′ ∩ B′   ;   (A ∩ B)′ = A′ ∪ B′   ;   A ∪ (A ∩ B) = A',
      },
    ],
    conceptsAndTricks: [
      'Subset Equivalence Chain: A ⊆ B ⇔ A ∪ B = B ⇔ A ∩ B = A ⇔ A − B = φ ⇔ B′ ⊆ A′.',
      'Algebraic Verification via Bitmasks / Sample Sets: In tricky MCQs involving A, B, C, let U = {1,2,3,4,5,6,7,8} and assign canonical overlapping subsets A = {1,2,3,4}, B = {2,3,5,6}, C = {3,4,6,7}—all 8 Venn regions are represented!',
      'Symmetric Difference behaves identically to XOR (+ mod 2): if you know A Δ B and A, you recover B = A Δ (A Δ B).',
      'Counting subsets with constraints: Number of pairs (A, B) of subsets of an n-element set such that A ⊆ B is 3^n (each element goes into: neither, B only, or both A & B). Pairs with A ∩ B = φ is also 3^n!',
      'Cartesian Product basics: n(A × B) = n(A) × n(B); A × B = B × A iff A = B or one of them is φ.',
    ],
    commonTraps: [
      'Confusing ∈ (membership) with ⊆ (subset): for S = {1, {2, 3}}, {2, 3} ∈ S is TRUE and {{2, 3}} ⊆ S is TRUE, while {2, 3} ⊆ S is FALSE because 2 ∉ S!',
      'Writing n(neither A nor B) = n(A′ ∪ B′) instead of n(A′ ∩ B′) = n(U) − n(A ∪ B).',
      'Assuming n(U) = n(A ∪ B) when "neither" is unmentioned—always check if some elements lie outside all circles.',
      'Forgetting that "A and B" means A ∩ B whereas "A and B only" means A ∩ B ∩ C′ in a 3-set problem.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem:
          'In a group of 70 cadets, 42 play football, 38 play hockey, and 8 play neither. Find how many play: (a) both, (b) ONLY football, (c) exactly one sport.',
        solution:
          'Total who play at least one sport = n(F ∪ H) = 70 − 8 = 62. (a) n(F ∩ H) = n(F) + n(H) − n(F ∪ H) = 42 + 38 − 62 = 18 cadets. (b) Only football = n(F) − n(F ∩ H) = 42 − 18 = 24 cadets. (c) Exactly one sport = n(F Δ H) = 62 − 18 = 44 cadets.',
      },
      {
        level: 'JEE Main',
        problem:
          'Two finite sets have m and n elements. The total number of subsets of the first set is 56 more than the total number of subsets of the second set. Find m and n.',
        solution:
          'Given 2^m − 2^n = 56. Factor out 2^n: 2^n (2^(m−n) − 1) = 8 × 7 = 2^3 × (2^3 − 1). Since 2^(m−n) − 1 is odd and 2^n is a pure power of 2, unique prime factorization gives n = 3 and m − n = 3 ⇒ m = 6. Verification: 2^6 − 2^3 = 64 − 8 = 56.',
      },
      {
        level: 'JEE Advanced / NDA High-Yield',
        problem:
          'How many integers from 1 to 1000 are divisible by 2 or 3, but NOT by 5?',
        solution:
          'Let A, B, C be multiples of 2, 3, 5 in [1, 1000]. We want n((A ∪ B) − C) = n(A ∪ B) − n((A ∪ B) ∩ C) = [n(A) + n(B) − n(A ∩ B)] − [n(A ∩ C) + n(B ∩ C) − n(A ∩ B ∩ C)]. Here n(A) = ⌊1000/2⌋ = 500, n(B) = ⌊1000/3⌋ = 333, n(A∩B) = ⌊1000/6⌋ = 166 ⇒ n(A∪B) = 500 + 333 − 166 = 667. Next, n(A∩C) = ⌊1000/10⌋ = 100, n(B∩C) = ⌊1000/15⌋ = 66, n(A∩B∩C) = ⌊1000/30⌋ = 33 ⇒ n((A∪B)∩C) = 100 + 66 − 33 = 133. Final answer = 667 − 133 = 534.',
      },
    ],
  },
  {
    id: 'note_m2',
    subject: 'maths',
    chapterNo: 'Ch 02',
    title: 'Relations & Functions',
    weightage: 'Very High Yield · Core Backbone of Entire Calculus & JEE',
    coreIdea:
      'A relation from set A to B is any subset of the Cartesian product A × B. A function is a deterministic rule assigning every element in its Domain to one and only one element in its Codomain. Mastery of standard functions (Modulus, GIF, Fractional Part, Logarithm, Exponential) and domain/range techniques directly governs Limits, Continuity, Derivatives, and Integration.',
    conceptBlocks: [
      {
        heading: '1. Cartesian Product, Relations & Types of Relations',
        points: [
          'Ordered Pair & Cartesian Product: (a, b) = (c, d) iff a = c and b = d. A × B = {(a, b) : a ∈ A, b ∈ B}, with n(A × B) = n(A)·n(B). Note A × (B ∪ C) = (A × B) ∪ (A × C) and A × (B ∩ C) = (A × B) ∩ (A × C).',
          'Relation R from A to B: R ⊆ A × B. Domain(R) = set of all first coordinates; Range(R) = set of all second coordinates; Codomain = B (always Range ⊆ Codomain). Inverse Relation R⁻¹ = {(b, a) : (a, b) ∈ R}.',
          'Key Relation Properties on A (for Class 11–12 & JEE): Reflexive if (a, a) ∈ R ∀ a ∈ A; Symmetric if (a, b) ∈ R ⇒ (b, a) ∈ R; Antisymmetric if (a, b) ∈ R and (b, a) ∈ R ⇒ a = b; Transitive if (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R. Reflexive + Symmetric + Transitive = Equivalence Relation.',
          'Empty relation φ is vacuously Symmetric and Transitive, but NOT Reflexive (unless A = φ). Identity relation I_A = {(a, a) : a ∈ A} is the smallest equivalence relation on A.',
        ],
      },
      {
        heading: '2. Functions, Graphical Tests & Classification',
        points: [
          'Definition of Function f: A → B: Every x ∈ A MUST have an image, and that image must be UNIQUE. A single y ∈ B may have multiple pre-images (many-one is allowed; one-many is NOT a function).',
          'Vertical Line Test: A curve in the xy-plane represents a function y = f(x) iff every vertical line x = c intersects the graph at most ONCE.',
          'Horizontal Line Test & One-One (Injective): f is one-one iff f(x₁) = f(x₂) ⇒ x₁ = x₂ (equivalently, every horizontal line y = k cuts the graph at most once). Every strictly increasing or strictly decreasing continuous function is automatically one-one.',
          'Onto (Surjective) vs Into & Bijective: f is Onto iff Range(f) = Codomain(f). A function that is both One-One and Onto is Bijective (invertible: f⁻¹ exists iff f is bijective).',
        ],
      },
      {
        heading: '3. Toolkit of Standard & Piecewise Functions',
        points: [
          'Polynomial & Rational Functions: Polynomial of odd degree always has Range R (takes all real values); even-degree polynomial has a global min or max, so Range is [m, ∞) or (−∞, M].',
          'Modulus Function |x|: |x| = x (x ≥ 0), −x (x < 0). Geometrically, |x − a| is the distance between x and a on the number line. Graphs of y = |x − a| + |x − b| have corners at x = a, b and attain minimum value |a − b| on the segment between a and b!',
          'Signum Function sgn(x): +1 for x > 0, 0 for x = 0, −1 for x < 0. Equivalent formula: sgn(x) = |x|/x for x ≠ 0, 0 at x = 0. Range = {−1, 0, 1}.',
          'Greatest Integer Function [x] (Floor): Greatest integer ≤ x. Key properties: x − 1 < [x] ≤ x; [x + n] = [x] + n for n ∈ Z; [x] + [−x] = 0 if x ∈ Z and −1 if x ∉ Z; [x] ≥ n ⇔ x ≥ n (n ∈ Z); [x] ≤ n ⇔ x < n + 1.',
          'Fractional Part Function {x} = x − [x]: Always satisfies 0 ≤ {x} < 1, periodic with fundamental period 1. Crucial negative number check: {−3.2} = −3.2 − [−3.2] = −3.2 − (−4) = +0.8!',
          'Exponential a^x & Logarithmic log_a(x): For a > 1 both are strictly increasing; for 0 < a < 1 both are strictly decreasing (taking log or exponent with base ∈ (0, 1) REVERSES inequalities!). Domain of log_a(x) is x > 0, with a > 0 and a ≠ 1.',
        ],
      },
      {
        heading: '4. Systematic Domain, Range, Composition & Symmetry Rules',
        points: [
          'Domain Intersection Checklist: (1) Even root √f(x) ⇒ f(x) ≥ 0; (2) Denominator g(x) ⇒ g(x) ≠ 0; (3) log_b f(x) ⇒ f(x) > 0, b > 0, b ≠ 1; (4) f(x)^g(x) ⇒ f(x) > 0; (5) Intersect domains of all additive/multiplicative terms.',
          'Range Methods: (i) Quadratic completion a(x − h)² + k; (ii) Cross-multiplication for rational quadratics y = (ax²+bx+c)/(px²+qx+r) ⇒ quadratic in x ⇒ Δ ≥ 0 (separately check leading coefficient = 0 and cancel-hole points!); (iii) Monotonicity on bounded intervals; (iv) AM ≥ GM or Cauchy–Schwarz.',
          'Composite Function (f ∘ g)(x) = f(g(x)): Defined only for x ∈ Domain(g) such that g(x) ∈ Domain(f). In general, f ∘ g ≠ g ∘ f.',
          'Even, Odd & Periodic Functions: Even satisfies f(−x) = f(x) (symmetric about y-axis); Odd satisfies f(−x) = −f(x) (symmetric about origin; if defined at 0, f(0) = 0). f(x) = 0 is the ONLY function that is both even and odd. Period of f(ax + b) is T/|a| if T is period of f(x).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Counting Relations & Functions (n(A) = p, n(B) = q)',
        equation: 'Total Relations (A → B) = 2^(pq)',
        note: 'Total Functions (A → B) = q^p; One-One Functions = ^qP_p (if q ≥ p, else 0).',
      },
      {
        name: 'Counting Special Relations on Set A (n(A) = n)',
        equation: 'Reflexive = 2^(n² − n)   |   Symmetric = 2^(n(n+1)/2)',
        note: 'Both Reflexive & Symmetric = 2^(n(n−1)/2). Number of bijections from A to A = n!.',
      },
      {
        name: 'Triangle & Modulus Inequalities',
        equation: '||x| − |y|| ≤ |x ± y| ≤ |x| + |y|',
        note: '|x + y| = |x| + |y| iff xy ≥ 0; |x − y| = |x| + |y| iff xy ≤ 0.',
      },
      {
        name: 'Modulus Interval Equivalences',
        equation: '|x − a| ≤ r ⇔ a − r ≤ x ≤ a + r',
      },
      {
        name: 'Modulus Exterior Equivalence',
        equation: '|x − a| ≥ r ⇔ x ≤ a − r  or  x ≥ a + r',
      },
      {
        name: 'Floor & Fractional Part Coupling',
        equation: 'x = [x] + {x},   0 ≤ {x} < 1',
      },
      {
        name: 'Floor Sum with Negation',
        equation: '[x] + [−x] = 0 (if x ∈ Z)   |   [x] + [−x] = −1 (if x ∉ Z)',
        note: 'Similarly {x} + {−x} = 0 if x ∈ Z, and +1 if x ∉ Z!',
      },
      {
        name: 'Logarithm Core Identities & Base Change',
        equation: 'log_a(b) = ln(b) / ln(a) = 1 / log_b(a)',
      },
      {
        name: 'Logarithmic Power Extraction',
        equation: 'log_(a^k)(b^m) = (m / k) log_a(b)   |   a^(log_a x) = x',
      },
      {
        name: 'Even–Odd Decomposition of Any Function',
        equation: 'f(x) = [f(x) + f(−x)] / 2 + [f(x) − f(−x)] / 2',
        note: 'First part is always even, second part is always odd (requires symmetric domain).',
      },
    ],
    conceptsAndTricks: [
      'Reciprocal Sum Range Trick: For x > 0, x + 1/x ≥ 2; for x < 0, x + 1/x ≤ −2. More generally, ax + b/x (a, b > 0) has range (−∞, −2√(ab)] ∪ [2√(ab), ∞).',
      'Equal Functions Verification: Two functions f and g are equal ONLY if (1) Domain(f) = Domain(g), (2) Codomain(f) = Codomain(g), and (3) f(x) = g(x) ∀ x ∈ Domain. Example: f(x) = ln(x²) and g(x) = 2 ln x are NOT equal because Domain(f) = R − {0} while Domain(g) = (0, ∞)!',
      'Graph Transformations (4 Golden Rules): y = f(x − a) shifts RIGHT by a; y = f(x) + b shifts UP by b; y = |f(x)| reflects negative y-parts above x-axis; y = f(|x|) deletes left of y-axis and mirrors right half across y-axis.',
      'Number of Onto (Surjective) functions from p elements to q elements (p ≥ q): Σ_(r=0..q) (−1)^r ^qC_r (q − r)^p (Inclusion–Exclusion!).',
      'Checking Rational Range Holes: After finding Δ ≥ 0 for y = (x² − 4)/(x − 2), check if common factor (x − 2) cancels! At x = 2, simplified form gives y = 4, which MUST be excluded from Range!',
    ],
    commonTraps: [
      'Writing √(x²) = x instead of |x|. Whenever x can be negative, √(x²) = |x| and √((x − 3)²) = |x − 3|.',
      'Cancelling common factors in rational expressions BEFORE computing domain—holes like x = 2 remain excluded from the domain and often punch a hole in the range too.',
      'Forgetting that 0 < base < 1 flips inequalities in log_a f(x) > k ⇒ 0 < f(x) < a^k.',
      'Treating {−1.4} as −0.4 instead of +0.6 (fractional part can NEVER be negative!).',
      'Assuming a relation cannot be both Symmetric and Antisymmetric—e.g., Identity relation {(1,1), (2,2)} is BOTH!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / JEE Main',
        problem: 'Find the domain of f(x) = √(9 − x²) / log_(10)(x + 2).',
        solution:
          'Step 1 (Square root): 9 − x² ≥ 0 ⇒ x ∈ [−3, 3]. Step 2 (Log argument): x + 2 > 0 ⇒ x > −2. Step 3 (Denominator ≠ 0): log_(10)(x + 2) ≠ 0 ⇒ x + 2 ≠ 1 ⇒ x ≠ −1. Intersecting all three conditions gives Domain = (−2, −1) ∪ (−1, 3].',
      },
      {
        level: 'JEE Main',
        problem: 'Find the range of f(x) = (x² − x + 1) / (x² + x + 1) for real x.',
        solution:
          'Note denominator x² + x + 1 = (x + ½)² + ¾ > 0 for all x ∈ R, so Domain = R. Let y = (x² − x + 1)/(x² + x + 1) ⇒ (y − 1)x² + (y + 1)x + (y − 1) = 0. Case 1: y = 1 ⇒ 2x = 0 ⇒ x = 0 (valid, so y = 1 is in range). Case 2: y ≠ 1 ⇒ real x requires Discriminant Δ ≥ 0 ⇒ (y + 1)² − 4(y − 1)² ≥ 0 ⇒ [(y + 1) − 2(y − 1)][(y + 1) + 2(y − 1)] ≥ 0 ⇒ (3 − y)(3y − 1) ≥ 0 ⇒ (y − 3)(3y − 1) ≤ 0 ⇒ y ∈ [1/3, 3]. Combining both cases, Range = [1/3, 3].',
      },
      {
        level: 'JEE Advanced',
        problem: 'Find the domain and range of f(x) = 1 / √([x]² − [x] − 6).',
        solution:
          'We need [x]² − [x] − 6 > 0 ⇒ ([x] − 3)([x] + 2) > 0. Let n = [x] ∈ Z. Then n > 3 or n < −2. Since n is an integer: n ≤ −3 OR n ≥ 4. Using floor bounds: [x] ≤ −3 ⇔ x < −2, and [x] ≥ 4 ⇔ x ≥ 4. Thus Domain = (−∞, −2) ∪ [4, ∞). For Range: as n ranges over integers {4, 5, 6, ...} and {−3, −4, ...}, n² − n − 6 takes discrete positive integer values {6, 14, 24, ...}, so Range = {1/√(n² − n − 6) : n ∈ Z, n ≥ 4 or n ≤ −3}.',
      },
    ],
  },
  {
    id: 'note_m3',
    subject: 'maths',
    chapterNo: 'Ch 03',
    title: 'Trigonometric Functions',
    weightage: 'Highest Frequency · 2–3 Qs in JEE & 8–12 Qs in NDA',
    coreIdea:
      'Trigonometry extends acute-triangle ratios to all real angles on the unit circle. Every identity—compound, transformation, multiple/submultiple, conditional, and trigonometric equations—stems from sin²θ + cos²θ = 1 and cos(A − B), providing the core algebraic engine for Calculus, Complex Numbers, Coordinate Geometry, and Mechanics.',
    conceptBlocks: [
      {
        heading: '1. Angle Measurement, Unit Circle & ASTC Quadrant System',
        points: [
          'Radian & Degree: π radians = 180° ⇒ 1 rad ≈ 57° 16′ 22″ and 1° ≈ 0.01745 rad. Arc length l = rθ and sector area A = ½ r²θ require θ strictly in RADIANS.',
          'Unit Circle Coordinates: Point P(cos θ, sin θ) lies on x² + y² = 1. Hence |cos θ| ≤ 1, |sin θ| ≤ 1, |sec θ| ≥ 1, |csc θ| ≥ 1, while tan θ, cot θ ∈ R.',
          'ASTC Sign Rule: Quadrant I (0 to π/2): All +ve; Quadrant II (π/2 to π): sin, csc +ve; Quadrant III (π to 3π/2): tan, cot +ve; Quadrant IV (3π/2 to 2π): cos, sec +ve.',
          'Allied Angle Reduction: Expressions with nπ ± θ keep the SAME function; expressions with (2n+1)π/2 ± θ switch co-functions (sin ↔ cos, tan ↔ cot, sec ↔ csc). Sign is decided by the quadrant of the ORIGINAL angle treating θ as acute.',
        ],
      },
      {
        heading: '2. Compound, Transformation & Multiple/Submultiple Identities',
        points: [
          'Master Identity Tree: From cos(A − B) = cos A cos B + sin A sin B, derive cos(A + B), sin(A ± B), tan(A ± B), double angles, half-angles, and product-to-sum/sum-to-product formulas.',
          'Power-Reduction / Half-Angle Identities: 1 − cos 2θ = 2 sin²θ and 1 + cos 2θ = 2 cos²θ. These two appear in almost every Calculus and NDA integral!',
          'Tangent in Terms of Half-Angle (Weierstrass t = tan(θ/2)): sin θ = 2t/(1 + t²), cos θ = (1 − t²)/(1 + t²), tan θ = 2t/(1 − t²) (valid when cos(θ/2) ≠ 0).',
          'Standard Exact Values to Memorize: sin 15° = cos 75° = (√3 − 1)/(2√2); cos 15° = sin 75° = (√3 + 1)/(2√2); tan 15° = 2 − √3; tan 75° = 2 + √3; sin 18° = (√5 − 1)/4; cos 36° = (√5 + 1)/4; tan 22.5° = √2 − 1.',
        ],
      },
      {
        heading: '3. Conditional Identities, Bounds & Series Summation',
        points: [
          'Triangle Identities (A + B + C = π): sin 2A + sin 2B + sin 2C = 4 sin A sin B sin C; cos 2A + cos 2B + cos 2C = −1 − 4 cos A cos B cos C; tan A + tan B + tan C = tan A tan B tan C; cot A cot B + cot B cot C + cot C cot A = 1.',
          'Linear Combination Bounds (a sin θ + b cos θ): Write as √(a² + b²) sin(θ + φ) ⇒ strictly bounded in [−√(a² + b²), +√(a² + b²)].',
          'Telescoping & Product Series: Multiplying and dividing cos θ · cos 2θ · ... · cos(2^(n−1) θ) by 2 sin θ collapses via sin 2α = 2 sin α cos α. Sum of sines/cosines in AP uses 2 sin(d/2) telescoping.',
        ],
      },
      {
        heading: '4. General Solutions of Trigonometric Equations & Triangle Laws',
        points: [
          'Principal Solution lies in [0, 2π). General Solution covers ALL real θ using n ∈ Z.',
          'Domain Check in Equations: Squaring both sides or multiplying by denominators can introduce EXTRANEOUS roots (values where tan/sec/csc are undefined or signs mismatch). ALWAYS verify roots back in the original equation!',
          'Basic Solution of Triangles (NDA/JEE Link): Sine Rule a/sin A = b/sin B = c/sin C = 2R; Cosine Rule cos A = (b² + c² − a²)/(2bc); Projection Rule a = b cos C + c cos B; Hero’s & Half-Angle formulas.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Pythagorean & Sign Identities',
        equation: 'sin²θ + cos²θ = 1   |   sec²θ − tan²θ = 1   |   csc²θ − cot²θ = 1',
        note: 'Also sec θ ± tan θ are reciprocals: (sec θ + tan θ)(sec θ − tan θ) = 1.',
      },
      {
        name: 'Compound Angle Formulas',
        equation: 'sin(A ± B) = sin A cos B ± cos A sin B',
      },
      {
        name: 'Compound Cosine & Tangent',
        equation: 'cos(A ± B) = cos A cos B ∓ sin A sin B   |   tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)',
      },
      {
        name: 'Double & Triple Angle Formulas',
        equation: 'sin 2θ = 2 sin θ cos θ = 2 tan θ / (1 + tan²θ)',
      },
      {
        name: 'Cosine Double Angle & Triple Angles',
        equation: 'cos 2θ = cos²θ − sin²θ = 2 cos²θ − 1 = 1 − 2 sin²θ = (1 − tan²θ)/(1 + tan²θ)',
        note: 'Triple angles: sin 3θ = 3 sin θ − 4 sin³θ; cos 3θ = 4 cos³θ − 3 cos θ; tan 3θ = (3 tan θ − tan³θ)/(1 − 3 tan²θ).',
      },
      {
        name: 'Sum-to-Product (C–D) Formulas',
        equation: 'sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2)   |   sin C − sin D = 2 cos((C+D)/2) sin((C−D)/2)',
      },
      {
        name: 'Cosine C–D Formulas',
        equation: 'cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2)   |   cos C − cos D = −2 sin((C+D)/2) sin((C−D)/2)',
        note: 'Notice the minus sign (or sin((D−C)/2)) in cos C − cos D!',
      },
      {
        name: 'Cosine Doubling Product Series',
        equation: 'cos θ · cos 2θ · cos 4θ · ... · cos(2^(n−1) θ) = sin(2^n θ) / (2^n sin θ)',
        note: 'Valid when θ ≠ kπ. If θ = π/(2^n + 1), alternating signs yield ±1/2^n.',
      },
      {
        name: 'Triple-Angle Product Shortcuts (JEE Favorite)',
        equation: 'sin θ · sin(60° − θ) · sin(60° + θ) = (1/4) sin 3θ',
        note: 'Similarly cos θ · cos(60° − θ) · cos(60° + θ) = (1/4) cos 3θ, and tan θ · tan(60° − θ) · tan(60° + θ) = tan 3θ!',
      },
      {
        name: 'General Solutions (n ∈ Z)',
        equation: 'sin θ = sin α ⇒ θ = nπ + (−1)^n α   |   cos θ = cos α ⇒ θ = 2nπ ± α   |   tan θ = tan α ⇒ θ = nπ + α',
        note: 'Also sin²θ = sin²α (or cos²θ = cos²α or tan²θ = tan²α) ⇒ θ = nπ ± α.',
      },
      {
        name: 'Range of a sin θ + b cos θ + c',
        equation: 'c − √(a² + b²) ≤ a sin θ + b cos θ + c ≤ c + √(a² + b²)',
      },
    ],
    conceptsAndTricks: [
      'A + B = 45° (π/4) Golden Identity: (1 + tan A)(1 + tan B) = 2 and (cot A − 1)(cot B − 1) = 2. Used constantly in JEE telescoping products!',
      'A + B = 90° Complementary Identity: sin²A + sin²B = 1, tan A · tan B = 1, and cos A / sin B = 1.',
      'Series Sum of Sines/Cosines with angles in AP (common difference d): Σ_(k=0..n−1) sin(α + kd) = [sin(n d / 2) / sin(d / 2)] · sin(α + (n − 1)d / 2). Replace final sin with cos for cosine sum!',
      'Solving a cos θ + b sin θ = c: Divide by √(a² + b²). Real solutions exist ONLY when |c| ≤ √(a² + b²).',
      'Always convert sec/csc/tan/cot equations into sin and cos first unless a direct quadratic in tan/sec forms cleanly.',
    ],
    commonTraps: [
      'Writing sin(π/2 + θ) = −cos θ: Check ORIGINAL quadrant! π/2 + θ is in Q-II where sin is POSITIVE, so sin(π/2 + θ) = +cos θ.',
      'Dividing an equation like sin 2x = sin x by sin x and losing all roots of sin x = 0 (x = nπ)! Always factor: sin x(2 cos x − 1) = 0.',
      'Squaring equations like sin x + cos x = 1 introduces extraneous roots satisfying sin x + cos x = −1.',
      'Using Degrees instead of Radians inside arc length l = rθ or calculus limits like (sin θ)/θ → 1.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Evaluate tan 1° · tan 2° · tan 3° · ... · tan 89° and find sin 15°.',
        solution:
          'Pair complementary angles: tan θ · tan(90° − θ) = 1. Pairs (1°, 89°), (2°, 88°), ..., (44°, 46°) each multiply to 1, and the middle term tan 45° = 1. Product = 1. For sin 15° = sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30° = (1/√2)(√3/2) − (1/√2)(1/2) = (√3 − 1)/(2√2).',
      },
      {
        level: 'JEE Main',
        problem: 'Find the maximum and minimum values of f(θ) = 5 cos θ + 3 cos(θ + π/3) + 3.',
        solution:
          'Expand cos(θ + π/3) = ½ cos θ − (√3/2) sin θ. Then 5 cos θ + 3[½ cos θ − (√3/2) sin θ] = (13/2) cos θ − (3√3/2) sin θ. Amplitude R = √[(13/2)² + (3√3/2)²] = √[(169 + 27)/4] = √(196/4) = √49 = 7. Therefore Max = 3 + 7 = 10 and Min = 3 − 7 = −4.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Evaluate the exact product P = cos(π/7) · cos(2π/7) · cos(4π/7).',
        solution:
          'Using cosine doubling product with θ = π/7 and n = 3: P = sin(8π/7) / (8 sin(π/7)). Since 8π/7 = π + π/7, sin(8π/7) = −sin(π/7). Hence P = −sin(π/7) / (8 sin(π/7)) = −1/8.',
      },
    ],
  },
  {
    id: 'note_m4',
    subject: 'maths',
    chapterNo: 'Ch 04',
    title: 'Complex Numbers & Quadratic Equations',
    weightage: 'High Yield · 2–3 Qs in JEE Main/Adv & 3–5 Qs in NDA',
    coreIdea:
      'Complex numbers extend the real line to the 2D Argand plane via i = √(−1), unifying algebra (polynomial roots, cube roots of unity) with geometry (distance, circles, perpendicular bisectors, rotation). Quadratic equations connect discriminant analysis, Vieta’s relations, common roots, and location of roots on the number line.',
    conceptBlocks: [
      {
        heading: '1. Algebra of i, Conjugate, Modulus & Argand Plane',
        points: [
          'Powers of i: i¹ = i, i² = −1, i³ = −i, i⁴ = 1. Sum of any 4 consecutive powers i^n + i^(n+1) + i^(n+2) + i^(n+3) = 0. Remember: √a · √b = −√(ab) when BOTH a < 0 and b < 0!',
          'Complex Number z = x + iy: Real part Re(z) = x, Imaginary part Im(z) = y (note Im(z) is a REAL number, not iy!). Purely real ⇔ z = z̄ ⇔ Im(z) = 0; Purely imaginary ⇔ z + z̄ = 0 (and z ≠ 0).',
          'Inequalities do NOT exist between complex numbers (3 + 4i > 1 + 2i is meaningless), ONLY equality exists: x₁ + iy₁ = x₂ + iy₂ ⇔ x₁ = x₂ and y₁ = y₂.',
          'Modulus |z| = √(x² + y²) gives distance from origin; |z₁ − z₂| gives Euclidean distance between z₁ and z₂. Crucial identity: |z|² = z · z̄.',
          'Conjugate Properties: (z₁ ± z₂)̄ = z̄₁ ± z̄₂; (z₁ z₂)̄ = z̄₁ z̄₂; (z₁/z₂)̄ = z̄₁/z̄₂; Re(z) = (z + z̄)/2; Im(z) = (z − z̄)/(2i).',
        ],
      },
      {
        heading: '2. Polar Form, Euler’s Form, Rotation & Cube Roots of Unity',
        points: [
          'Argument arg(z): Angle θ with +ve x-axis. Principal Argument Arg(z) ∈ (−π, π]. Always compute acute reference angle α = tan⁻¹|y/x| first, then adjust by quadrant: QI: α, QII: π − α, QIII: −(π − α), QIV: −α.',
          'Polar & Euler Forms: z = r(cos θ + i sin θ) = r e^(iθ). Multiplying two complex numbers multiplies their moduli and ADDS their arguments: arg(z₁ z₂) = arg(z₁) + arg(z₂) + 2kπ.',
          'De Moivre’s Theorem: (cos θ + i sin θ)^n = cos(nθ) + i sin(nθ) for all integers n (and one value for rational n).',
          'Rotation (Coni Method): Rotating vector (z₂ − z₁) counterclockwise by angle α and scaling to length |z₃ − z₁| gives (z₃ − z₁)/(z₂ − z₁) = (|z₃ − z₁|/|z₂ − z₁|) e^(iα). Pure rotation by 90° corresponds to multiplying by ±i!',
          'Cube Roots of Unity (1, ω, ω²): ω = (−1 + i√3)/2 = e^(i·2π/3). Golden laws: 1 + ω + ω² = 0 and ω³ = 1. For any n ∈ Z: 1 + ω^n + ω^(2n) = 3 if 3|n, else 0!',
        ],
      },
      {
        heading: '3. Locus Geometry in the Argand Plane',
        points: [
          '|z − z₀| = r: Circle centered at z₀ with radius r.',
          '|z − z₁| = |z − z₂|: Perpendicular bisector (straight line) of segment joining z₁ and z₂.',
          '|z − z₁| + |z − z₂| = 2a: Ellipse with foci z₁, z₂ if 2a > |z₁ − z₂|; line segment joining z₁, z₂ if 2a = |z₁ − z₂|; empty if 2a < |z₁ − z₂|.',
          '||z − z₁| − |z − z₂|| = 2a: Hyperbola with foci z₁, z₂ if 2a < |z₁ − z₂|.',
          'arg((z − z₁)/(z − z₂)) = ±π/2: Circle with z₁ z₂ as diameter (excluding z₁, z₂). More generally, constant angle θ gives a circular arc.',
        ],
      },
      {
        heading: '4. Quadratic Equations, Common Roots & Location of Roots',
        points: [
          'For ax² + bx + c = 0 (a ≠ 0): Discriminant D = b² − 4ac. For real a, b, c: D < 0 gives conjugate imaginary roots p ± iq; for rational a, b, c and D > 0 not a perfect square, irrational roots occur in conjugate pairs p ± √q.',
          'Identity vs Equation: An equation ax² + bx + c = 0 having MORE than 2 roots MUST be an identity, forcing a = b = c = 0.',
          'Common Roots: Two quadratics a₁x² + b₁x + c₁ = 0 and a₂x² + b₂x + c₂ = 0 share ONE common root α when (b₁c₂ − b₂c₁)(a₁b₂ − a₂b₁) = (c₁a₂ − c₂a₁)²; BOTH roots common iff a₁/a₂ = b₁/b₂ = c₁/c₂.',
          'Location of Roots (for f(x) = ax² + bx + c, let a > 0): (i) Both roots > k iff D ≥ 0, −b/(2a) > k, f(k) > 0; (ii) k lies strictly between roots iff f(k) < 0 (when a > 0, or a·f(k) < 0 in general!); (iii) Exactly one root in (k₁, k₂) iff f(k₁)·f(k₂) < 0.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Modulus–Conjugate Fundamental Identity',
        equation: '|z|² = z · z̄',
      },
      {
        name: 'Parallelogram Law (JEE Geometry Staple)',
        equation: '|z₁ + z₂|² + |z₁ − z₂|² = 2(|z₁|² + |z₂|²)',
      },
      {
        name: 'Complex Triangle Inequality',
        equation: '||z₁| − |z₂|| ≤ |z₁ ± z₂| ≤ |z₁| + |z₂|',
        note: 'Also used for max/min of |z − a| given |z − b| = r: bounds are ||a − b| ± r|.',
      },
      {
        name: 'Cube Roots of Unity (ω)',
        equation: '1 + ω + ω² = 0   |   ω³ = 1   |   ω̄ = ω² = 1/ω',
        note: 'Factorizations: a² + ab + b² = (a − bω)(a − bω²); a³ + b³ + c³ − 3abc = (a + b + c)(a + bω + cω²)(a + bω² + cω).',
      },
      {
        name: 'Square Root of Complex Number z = a + ib',
        equation: '√(a + ib) = ±[ √((|z| + a)/2) + i · sgn(b) · √((|z| − a)/2) ]',
      },
      {
        name: 'Quadratic Vieta’s Formulas & Root Difference',
        equation: 'α + β = −b/a   |   αβ = c/a   |   |α − β| = √D / |a|',
      },
      {
        name: 'Newton’s Recurrence for Power Sums S_n = α^n + β^n',
        equation: 'a S_n + b S_(n−1) + c S_(n−2) = 0',
        note: 'Compute α^10 + β^10 or expressions like (aα + b)⁻¹ cleanly in 3 steps!',
      },
      {
        name: 'Extreme Value of Quadratic f(x) = ax² + bx + c',
        equation: 'Vertex at x = −b/(2a),   y_vertex = −D/(4a)',
        note: 'Minimum when a > 0, Maximum when a < 0.',
      },
    ],
    conceptsAndTricks: [
      'Equilateral Triangle Condition: Complex vertices z₁, z₂, z₃ form an equilateral triangle iff z₁² + z₂² + z₃² = z₁z₂ + z₂z₃ + z₃z₁ ⇔ 1/(z₁−z₂) + 1/(z₂−z₃) + 1/(z₃−z₁) = 0.',
      'Golden Trig–Complex Substitution: If z + 1/z = 2 cos θ, then z = cos θ ± i sin θ, so z^n + 1/z^n = 2 cos(nθ) and z^n − 1/z^n = ±2i sin(nθ)!',
      'Purely Real / Imaginary Quick Check: (z − 1)/(z + 1) is purely imaginary iff |z| = 1 (with z ≠ −1)!',
      'To test sign of quadratic ax² + bx + c for ALL real x: ax² + bx + c > 0 ∀ x ∈ R ⇔ a > 0 and D < 0.',
      'Symmetric Root Expressions: α² + β² = (α + β)² − 2αβ; α³ + β³ = (α + β)³ − 3αβ(α + β).',
    ],
    commonTraps: [
      'Writing √(−4) · √(−9) = √36 = +6! Correct value is (2i)(3i) = 6i² = −6.',
      'Taking principal argument of −1 − i as tan⁻¹(1) = π/4 instead of −3π/4 (Q-III has negative angle!).',
      'Assuming complex coefficients still give conjugate roots: if coefficients are NOT real (e.g., x² − (2 + i)x + 2i = 0), roots need NOT be conjugates!',
      'Applying location-of-roots inequalities without forcing leading coefficient a > 0 first.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'If |z − 2i| = 1, find the maximum and minimum values of |z|.',
        solution:
          'Geometrically, z lies on a circle centered at (0, 2) with radius 1. Distance of center from origin is |2i| = 2. By triangle inequality, ||z − 2i| − |2i|| ≤ |z| ≤ |z − 2i| + |2i| ⇒ |z|_min = 2 − 1 = 1 and |z|_max = 2 + 1 = 3.',
      },
      {
        level: 'JEE Main',
        problem: 'If α, β are roots of x² − 6x − 2 = 0 and a_n = α^n − β^n for n ≥ 1, find (a_(10) − 2a_8) / (2a_9).',
        solution:
          'Since α and β satisfy x² − 6x − 2 = 0, Newton’s recurrence gives a_n − 6a_(n−1) − 2a_(n−2) = 0. Setting n = 10: a_(10) − 6a_9 − 2a_8 = 0 ⇒ a_(10) − 2a_8 = 6a_9. Therefore (a_(10) − 2a_8)/(2a_9) = 6a_9/(2a_9) = 3.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Find all real values of k for which both roots of x² − 2kx + k² − 1 = 0 are strictly greater than −2 and strictly less than 4.',
        solution:
          'Notice f(x) = (x − k)² − 1 ⇒ roots are directly x = k − 1 and x = k + 1! Requiring −2 < k − 1 and k + 1 < 4 gives k > −1 and k < 3 ⇒ k ∈ (−1, 3). (Equivalently via location of roots: D = 4 > 0, vertex k ∈ (−2, 4), f(−2) = k² + 4k + 3 > 0 ⇒ k ∉ [−3, −1], and f(4) = k² − 8k + 15 > 0 ⇒ k ∉ [3, 5], yielding (−1, 3).)',
      },
    ],
  },
  {
    id: 'note_m5',
    subject: 'maths',
    chapterNo: 'Ch 05',
    title: 'Linear Inequalities & Wavy Curve Method',
    weightage: 'Essential Tool · Used in Domain, Calculus & LPP',
    coreIdea:
      'Inequalities determine solution intervals on the real line and feasible half-planes in 2D. While Class 11 NCERT covers 1D linear inequalities and 2D graphical systems, JEE problems rely heavily on the Wavy Curve (Sign Scheme) method, modulus inequalities, and rational inequalities.',
    conceptBlocks: [
      {
        heading: '1. Fundamental Rules & Sign-Reversal Traps',
        points: [
          'Adding or subtracting any real expression to both sides preserves the inequality sign.',
          'Multiplying or dividing by a POSITIVE number preserves the sign; multiplying or dividing by a NEGATIVE number REVERSES (< ↔ >) the inequality sign!',
          'NEVER cross-multiply an unknown expression (like x − 2) whose sign is unknown—bring everything to one side and take a common denominator instead!',
          'Reciprocal Rule: If a and b have the SAME sign and 0 < a < b (or a < b < 0), then 1/a > 1/b. If a < 0 < b (opposite signs), then 1/a < 0 < 1/b (sign does NOT flip!).',
        ],
      },
      {
        heading: '2. Wavy Curve Method (General Rational Inequalities)',
        points: [
          'Step 1 (Standardize): Move everything to LHS so RHS is 0, factorize numerator and denominator completely into linear factors (x − a)^m, and ensure EVERY coefficient of x is +1 (factor out −1 and flip sign if odd count of negative coefficients).',
          'Step 2 (Critical Points): Find zeros of numerator (included if ≤ or ≥, excluded if < or >) and zeros of denominator (ALWAYS excluded with open circles!).',
          'Step 3 (Sign Alternation): Mark all critical points on the real line. Start from the rightmost interval with "+" (positive). Moving left, FLIP sign across any root with ODD multiplicity, and KEEP the SAME sign across any root with EVEN multiplicity!',
          'Step 4 (Check Isolated Points): If the inequality is ≤ 0 or ≥ 0, double-check that all EVEN-multiplicity numerator zeros are STILL included in your final set (even if neighboring regions have the opposite sign!).',
        ],
      },
      {
        heading: '3. Modulus, Irrational & 2D Graphical Inequalities',
        points: [
          'Modulus Splitting: |f(x)| < a (a > 0) ⇔ −a < f(x) < a. |f(x)| > a ⇔ f(x) < −a or f(x) > a. For sums like |x − 1| + |x − 3| ≤ 6, break the real line at critical points x = 1, 3 into 3 intervals and solve.',
          'Square Root Inequalities: √f(x) < g(x) requires THREE conditions: f(x) ≥ 0, g(x) > 0, AND f(x) < [g(x)]². On the other hand, √f(x) > g(x) splits into TWO cases: (i) f(x) ≥ 0 and g(x) < 0, OR (ii) g(x) ≥ 0 and f(x) > [g(x)]².',
          '2D Linear Half-Planes: Graph boundary ax + by = c as SOLID line (for ≤ or ≥) or DASHED line (for < or >). Test origin (0, 0) if it is not on the line to shade the true half-plane; feasible region is the intersection of all shaded half-planes.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Double-Sided Modulus Equivalence (0 ≤ a < b)',
        equation: 'a ≤ |x| ≤ b   ⇔   x ∈ [−b, −a] ∪ [a, b]',
      },
      {
        name: 'Squaring Both Sides with Modulus',
        equation: '|f(x)| < |g(x)|   ⇔   [f(x)]² < [g(x)]²   ⇔   (f(x) − g(x))(f(x) + g(x)) < 0',
        note: 'Works cleanly because both sides are guaranteed non-negative!',
      },
      {
        name: 'Always-Positive Quadratic Factor Removal',
        equation: 'If ax² + bx + c has a > 0 and D < 0, then ax² + bx + c > 0 ∀ x ∈ R',
        note: 'Such factors can be safely divided out without changing the inequality sign.',
      },
      {
        name: 'Triangle Equality Conditions',
        equation: '|a + b| = |a| + |b| ⇔ ab ≥ 0   |   |a − b| = |a| + |b| ⇔ ab ≤ 0',
      },
      {
        name: 'Symmetric Distance Sum Bounds',
        equation: 'min_(x ∈ R) (|x − a| + |x − b|) = |a − b|,  attained ∀ x between a and b',
      },
    ],
    conceptsAndTricks: [
      'Always eliminate strictly positive factors like (x² + 1), e^x, or (x² + x + 1) first—they never change the sign of the expression.',
      'Even-power trap shortcut: For (x − 2)² (x − 5) ≤ 0, (x − 2)² ≥ 0 everywhere, so check x ≤ 5 directly and make sure x = 2 is included (it is already in (−∞, 5]). What about (x − 2)² (x + 1) ≥ 0? Here x ≥ −1 already includes x = 2, whereas for (x − 2)² (x − 5) ≥ 0, answer is [5, ∞) ∪ {2}!',
      'In √f(x) > −3, since √f(x) ≥ 0 wherever defined, it automatically holds for the ENTIRE domain f(x) ≥ 0!',
      'Graphical 2D Trick: ax + by ≤ c contains the origin iff 0 ≤ c (i.e., c ≥ 0).',
    ],
    commonTraps: [
      'Cross-multiplying x/(x − 1) > 2 as x > 2(x − 1)—this misses the flip when x − 1 < 0! Correct way: x/(x−1) − 2 > 0 ⇒ (2 − x)/(x − 1) > 0 ⇒ (x − 2)/(x − 1) < 0 ⇒ x ∈ (1, 2).',
      'Forgetting to exclude denominator roots when the inequality is ≤ or ≥.',
      'Missing isolated point solutions from even-powered numerator factors (e.g., forgetting {2} in (x − 2)² (x − 5) ≥ 0).',
      'Squaring √(x − 1) > x − 3 without splitting cases for x − 3 < 0 vs x − 3 ≥ 0.',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Solve |3x − 2| ≤ ½ and represent on the number line.',
        solution:
          '−½ ≤ 3x − 2 ≤ ½. Add 2 throughout: 3/2 ≤ 3x ≤ 5/2. Divide by 3: ½ ≤ x ≤ 5/6 ⇒ x ∈ [1/2, 5/6].',
      },
      {
        level: 'JEE Main',
        problem: 'Solve using Wavy Curve: [(x − 1)² (x + 3)] / [(x − 4)(x² + x + 1)] ≤ 0.',
        solution:
          'Note x² + x + 1 > 0 for all x ∈ R (D = −3 < 0, a = 1 > 0), so drop it cleanly. Remaining expression: (x − 1)² (x + 3) / (x − 4) ≤ 0. Critical points: −3 (odd, included), 1 (even, included), 4 (odd, denominator so EXCLUDED). Sign from right of 4: (+), across 4: (−), across 1 (even): (−), across −3: (+). Regions ≤ 0: [−3, 4) (notice x = 1 is already inside [−3, 4)). Final solution: x ∈ [−3, 4).',
      },
      {
        level: 'JEE Advanced',
        problem: 'Solve the irrational inequality: √(x + 6) > x.',
        solution:
          'Domain: x + 6 ≥ 0 ⇒ x ≥ −6. Split by sign of RHS x: Case 1 (−6 ≤ x < 0): LHS ≥ 0 > RHS automatically holds ⇒ [−6, 0) is completely valid. Case 2 (x ≥ 0): Both sides ≥ 0, so square safely ⇒ x + 6 > x² ⇒ x² − x − 6 < 0 ⇒ (x − 3)(x + 2) < 0 ⇒ x ∈ (−2, 3). Intersect with x ≥ 0 gives [0, 3). Union of both cases = [−6, 3).',
      },
    ],
  },
  {
    id: 'note_m6',
    subject: 'maths',
    chapterNo: 'Ch 06',
    title: 'Permutations & Combinations',
    weightage: 'High Yield · 2 Qs in JEE & 5–7 Qs in NDA',
    coreIdea:
      'Permutations & Combinations is the art of systematic counting without listing. Multiplication (AND) vs Addition (OR), Selection before Arrangement, Gaps & Tie-ups, Circular symmetry, Beggar’s Method (stars & bars), and Derangements solve complex discrete counting problems in JEE and Probability.',
    conceptBlocks: [
      {
        heading: '1. Fundamental Counting Principles & Linear Permutations',
        points: [
          'Addition Principle (OR — mutually exclusive tasks): m + n ways. Multiplication Principle (AND — sequential dependent tasks): m × n ways.',
          'Permutations of n distinct objects taken r at a time: ^nP_r = n! / (n − r)!. Note 0! = 1 and ^nP_n = n!.',
          'Permutations WITH Identical Objects: Total arrangements of n objects where p are of one kind, q of another, r of third = n! / (p! q! r!).',
          'Permutations WITH Repetition Allowed: Forming an r-letter code from n symbols = n^r.',
          'Gap Method ("never together") vs Tie-Up Method ("always together"): To keep k items together, bundle them as 1 super-item, arrange, and multiply by internal permutations k!. To keep k items separated, place the remaining (n − k) items first creating (n − k + 1) gaps, then pick k gaps via ^(n−k+1)C_k × k!.',
        ],
      },
      {
        heading: '2. Combinations, Group Division & Distribution',
        points: [
          'Combination (Selection only): ^nC_r = n! / [r!(n − r)!] = ^nC_(n−r). Important identity: ^nC_x = ^nC_y ⇒ x = y OR x + y = n.',
          'Pascal’s Identity: ^nC_r + ^nC_(r−1) = ^(n+1)C_r. Used heavily in telescoping binomial/combinatorial sums!',
          'Selection from Distinct & Identical Items: Choosing ≥ 1 from n distinct items = 2^n − 1. Choosing ≥ 0 from p identical A’s, q identical B’s, r identical C’s = (p + 1)(q + 1)(r + 1) ways (subtract 1 if at least one item must be picked).',
          'Division into Groups vs Distribution: Dividing (m + n) distinct items into two unequal groups of sizes m, n = (m+n)!/(m!n!). Dividing 2m items into two EQUAL UNNAMED groups = (2m)! / [(m!)² · 2!]; if distributed to 2 named persons, multiply back by 2!.',
        ],
      },
      {
        heading: '3. Circular Permutations, Geometry Counting & Dictionary Rank',
        points: [
          'Circular Permutations: Arranging n distinct objects in a circle (clockwise ≠ anticlockwise, like people around a table) = (n − 1)!. If clockwise and anticlockwise look identical (beads in a necklace/garland), divide by 2: (n − 1)!/2 (for n ≥ 3).',
          'Geometrical Counting (n points, k collinear): Straight lines = ^nC_2 − ^kC_2 + 1; Triangles = ^nC_3 − ^kC_3; Diagonals of an n-sided convex polygon = ^nC_2 − n = n(n − 3)/2.',
          'Grid Paths: Shortest paths on an m × n grid from (0, 0) to (m, n) = (m + n)! / (m! n!).',
          'Dictionary Rank Shortcut: Write the word’s letters in alphabetical order, and count how many unused letters smaller than the current letter sit to its right (accounting for repeated letter factorials in denominator!). Sum × (remaining positions)! + 1.',
        ],
      },
      {
        heading: '4. Stars & Bars (Multinomial Solutions), Derangements & Inclusion–Exclusion',
        points: [
          'Non-negative Integer Solutions of x₁ + x₂ + ... + x_r = n (identical balls into distinct boxes, empty boxes allowed): ^(n + r − 1)C_(r − 1).',
          'Positive Integer Solutions (each x_i ≥ 1, no box empty): ^(n − 1)C_(r − 1) (first give 1 ball to each box, then distribute remaining n − r!).',
          'Upper Bound Constraints (e.g., x_i ≤ k): Solve via Inclusion–Exclusion: Total − Σ(at least one x_i ≥ k+1) + Σ(at least two ≥ k+1) − ...',
          'Derangements D_n: Number of ways n letters go into n addressed envelopes so NO letter enters its correct envelope. D_1 = 0, D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Permutation & Combination Core Formulas',
        equation: '^nP_r = n! / (n − r)!   |   ^nC_r = n! / [r!(n − r)!]',
      },
      {
        name: 'Pascal’s & Ratio Identities',
        equation: '^nC_r + ^nC_(r−1) = ^(n+1)C_r   |   ^nC_r / ^nC_(r−1) = (n − r + 1) / r',
      },
      {
        name: 'Factorization & Divisors of N = p₁^(a₁) p₂^(a₂) ... p_k^(a_k)',
        equation: 'Total Divisors = (a₁ + 1)(a₂ + 1)...(a_k + 1)',
        note: 'Sum of all divisors = Π [(p_i^(a_i+1) − 1)/(p_i − 1)]. Product of all divisors = N^(Total Divisors / 2).',
      },
      {
        name: 'Stars & Bars (Identical Objects into Distinct Bins)',
        equation: 'x₁ + ... + x_r = n  (x_i ≥ 0) ⇒ ^(n + r − 1)C_(r − 1)',
        note: 'With x_i ≥ 1 (every bin gets ≥ 1): ^(n − 1)C_(r − 1).',
      },
      {
        name: 'Circular & Necklace Permutations',
        equation: 'Circular = (n − 1)!   |   Necklace / Garland = (n − 1)! / 2',
      },
      {
        name: 'Derangement Formula D_n',
        equation: 'D_n = n! [1 − 1/1! + 1/2! − 1/3! + ... + (−1)^n / n!]',
        note: 'Recurrence: D_n = (n − 1)(D_(n−1) + D_(n−2)), with D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44.',
      },
      {
        name: 'Number of Onto Functions (n items → r distinct boxes, none empty)',
        equation: 'Onto(n, r) = r^n − ^rC_1(r − 1)^n + ^rC_2(r − 2)^n − ...',
        note: 'Use when BOTH objects and boxes are distinct and every box must receive at least 1 object!',
      },
      {
        name: 'Exponent of Prime p in n! (Legendre’s Formula)',
        equation: 'E_p(n!) = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + ...',
        note: 'Trailing zeros in n! equals E_5(n!).',
      },
    ],
    conceptsAndTricks: [
      'Always distinguish the 4 Distribution Models: (1) Distinct balls → Distinct boxes (none empty = Onto formula); (2) Identical balls → Distinct boxes (Stars & Bars); (3) Distinct balls → Identical boxes (Group division); (4) Identical balls → Identical boxes (Integer partitions, manual listing).',
      'Rank of a word with NO repeats (example: MOTHER): Alphabetical order E, H, M, O, R, T. Count smaller letters to the right at each step and multiply by remaining factorial.',
      'To find number of solutions of x₁ + x₂ + x₃ ≤ n (inequality instead of equality!), introduce a dummy slack variable x₄ ≥ 0 so x₁ + x₂ + x₃ + x₄ = n ⇒ ^(n + 3)C_3!',
      'Maximum value of ^nC_r occurs at r = n/2 (if n even) or r = (n ± 1)/2 (if n odd).',
      'In "at least one" or "no two adjacent" problems, complement counting (Total − Bad) or Gap Method is almost always faster than casework.',
    ],
    commonTraps: [
      'Forgetting to divide by k! when splitting into k EQUAL UNLABELED groups (e.g., dividing 6 distinct books into 3 equal unlabeled bundles is 6!/[(2!)³ · 3!], NOT 6!/(2!)³).',
      'Using (Total − All Together) for "NONE together" when ≥ 3 objects are involved! When 3 objects are separated, you MUST use the Gap Method, because "not all 3 together" still allows 2 of them to sit together!',
      'Using Stars & Bars for DISTINCT objects! Stars & Bars ONLY works for IDENTICAL objects.',
      'In 5-digit numbers divisible by 4 or starting with digits, forgetting that 0 CANNOT occupy the leading thousands/ten-thousands digit!',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Find the dictionary rank of the word "SMALL".',
        solution:
          'Letters of SMALL sorted alphabetically: A, L, L, M, S. (1) Starting with A: 4!/2! = 12 words. (2) Starting with L: 4! = 24 words (remaining A,L,M,S are distinct!). (3) Starting with M: 4!/2! = 12 words. (4) Words starting with S: next letter is M; before M come SA__ (3!/2! = 3) and SL__ (3! = 6). Now we are at SM__: remaining A, L, L; first word is SMALL itself! Rank = 12 + 24 + 12 + 3 + 6 + 1 = 58.',
      },
      {
        level: 'JEE Main',
        problem: 'Find the number of non-negative integer solutions of x + y + z ≤ 10.',
        solution:
          'Introduce slack variable w ≥ 0 such that x + y + z + w = 10. By Stars & Bars with n = 10 and r = 4 variables, total solutions = ^(10 + 4 − 1)C_(4 − 1) = ^13C_3 = (13 × 12 × 11) / 6 = 286.',
      },
      {
        level: 'JEE Advanced',
        problem: 'In how many ways can 5 distinct balls be distributed into 3 distinct boxes such that NO box remains empty?',
        solution:
          'Method 1 (Inclusion–Exclusion / Onto): 3^5 − ^3C_1(2^5) + ^3C_2(1^5) = 243 − 3(32) + 3(1) = 243 − 96 + 3 = 150. Method 2 (Group Division + Permutation): Split 5 into positive sizes: (3, 1, 1) gives [5!/(3!1!1!2!)] × 3! = 60, and (2, 2, 1) gives [5!/(2!2!1!2!)] × 3! = 90. Total = 60 + 90 = 150.',
      },
    ],
  },
  {
    id: 'note_m7',
    subject: 'maths',
    chapterNo: 'Ch 07',
    title: 'Binomial Theorem',
    weightage: 'High Yield · Guaranteed 1–2 Qs in JEE Main & NDA',
    coreIdea:
      'Binomial Theorem gives an exact polynomial expansion of (x + a)^n, enabling instant extraction of specific terms, coefficients, middle terms, numerically greatest terms, divisibility remainders, and powerful combinatorial identities via differentiation, integration, and Vandermonde convolution.',
    conceptBlocks: [
      {
        heading: '1. Binomial Expansion, General Term & Middle Term(s)',
        points: [
          'Expansion for n ∈ N: (x + a)^n = Σ_(r=0..n) ^nC_r x^(n−r) a^r. Total number of terms = n + 1. Notice (x + a)^n + (x − a)^n doubles even-r terms (2[C₀ + C₂ + ...]), while (x + a)^n − (x − a)^n doubles odd-r terms.',
          'General Term T_(r+1) = ^nC_r x^(n−r) a^r: Notice the index is r + 1! Thus the 5th term uses r = 4. For term independent of x, equate the net exponent of x in T_(r+1) to 0 and verify r is an integer in [0, n].',
          'Middle Term(s): If n is EVEN, there is 1 middle term: T_(n/2 + 1). If n is ODD, there are 2 middle terms: T_((n+1)/2) and T_((n+3)/2).',
          'Term from the End: The k-th term from the end in (x + a)^n equals the (n − k + 2)-th term from the beginning (or simply k-th term from beginning of (a + x)^n!).',
        ],
      },
      {
        heading: '2. Properties of Binomial Coefficients & Identities',
        points: [
          'Standard Sums: C₀ + C₁ + ... + C_n = 2^n; C₀ − C₁ + C₂ − ... = 0; Sum of even-indexed = Sum of odd-indexed = 2^(n−1).',
          'Derivative Sums (put x = 1 after d/dx of (1 + x)^n): C₁ + 2C₂ + 3C₃ + ... + n C_n = n · 2^(n−1). Differentiate twice for Σ r² C_r = n(n + 1)2^(n−2).',
          'Integral Sums (integrate (1 + x)^n from 0 to 1): C₀/1 + C₁/2 + C₂/3 + ... + C_n/(n+1) = (2^(n+1) − 1)/(n + 1). Alternating signs give 1/(n + 1).',
          'Vandermonde Product Identity: Comparing coefficient of x^k in (1 + x)^m (1 + x)^n = (1 + x)^(m+n) gives Σ_(r=0..k) ^mC_r · ^nC_(k−r) = ^(m+n)C_k. Special case m = n, k = n gives C₀² + C₁² + ... + C_n² = ^(2n)C_n!',
        ],
      },
      {
        heading: '3. Greatest Coefficient, Numerically Greatest Term & Multinomials',
        points: [
          'Greatest Binomial Coefficient: ^nC_r is maximum at r = n/2 (when n even) or at r = (n − 1)/2 and (n + 1)/2 (when n odd).',
          'Numerically Greatest Term (NGT) in (x + a)^n: Compute p = (n + 1) / (1 + |x/a|). If p is an integer, BOTH T_p and T_(p+1) are equally greatest; otherwise T_(⌊p⌋ + 1) is the unique greatest term.',
          'Multinomial Expansion: (x₁ + x₂ + ... + x_k)^n has total number of distinct terms = ^(n + k − 1)C_(k − 1). General term has coefficient n! / (r₁! r₂! ... r_k!) with Σ r_i = n.',
          'Binomial Theorem for Any Index n (|x| < 1): (1 + x)^n = 1 + nx + n(n−1)x²/2! + ... Especially useful for approximations: (1 + x)^n ≈ 1 + nx when |x| ≪ 1, and (1 − x)⁻¹ = 1 + x + x² + ...; (1 − x)⁻² = 1 + 2x + 3x² + ... (coefficient of x^r in (1 − x)^(−n) is ^(n+r−1)C_r!).',
        ],
      },
      {
        heading: '4. Remainders, Divisibility & Integral/Fractional Parts',
        points: [
          'Remainder Trick: Express a^m as (k·d ± 1)^p or (k·d ± r)^p so every term except the last is divisible by divisor d.',
          'Last Digits: To find last 2 digits of N^m, expand modulo 100 (e.g., 7^(2024) = 49^(1012) = (50 − 1)^(1012) = multiple of 100 − 1012×50 + 1 ≡ 01 mod 100!).',
          'Integral & Fractional Part Trick (e.g. (√3 + 1)^(2n)): Let I + f = (A + √B)^n and f′ = (A − √B)^n where 0 < A − √B < 1. Since (A + √B)^n + (A − √B)^n = Even Integer (all odd √B terms cancel!), f + f′ = 1! Used to find I(I + 1) or fractional part!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'General Term of (x + a)^n',
        equation: 'T_(r+1) = ^nC_r x^(n−r) a^r',
      },
      {
        name: 'Core Binomial Coefficient Sums',
        equation: 'Σ C_r = 2^n   |   C₀ + C₂ + C₄ + ... = C₁ + C₃ + C₅ + ... = 2^(n−1)',
      },
      {
        name: 'Weighted Binomial Sums (Derivative Trick)',
        equation: 'Σ r C_r = n · 2^(n−1)   |   Σ r² C_r = n(n + 1) 2^(n−2)',
      },
      {
        name: 'Sum of Squares of Binomial Coefficients',
        equation: 'C₀² + C₁² + C₂² + ... + C_n² = ^(2n)C_n = (2n)! / (n!)²',
      },
      {
        name: 'Numerically Greatest Term Index p in (1 + x)^n',
        equation: 'p = [(n + 1)|x|] / (1 + |x|)',
        note: 'If p ∈ Z, T_p and T_(p+1) tie; if p ∉ Z, T_(⌊p⌋ + 1) is the unique greatest term.',
      },
      {
        name: 'Multinomial General Term & Term Count',
        equation: 'Coeff of x₁^(r₁)...x_k^(r_k) = n! / (r₁! r₂! ... r_k!)   |   Total terms = ^(n + k − 1)C_(k − 1)',
      },
      {
        name: 'Negative Index Generating Function (|x| < 1)',
        equation: '(1 − x)^(−n) = Σ_(r=0..∞) ^(n + r − 1)C_r x^r',
        note: 'Equivalently, coefficient of x^r in (1 − x)^(−n) is ^(n + r − 1)C_r!',
      },
    ],
    conceptsAndTricks: [
      'Coefficient Replacement Trick: If asked for the sum of ALL coefficients of a giant polynomial P(x) = (1 − 2x + 3x²)^(10), simply evaluate P(1) = (1 − 2 + 3)^(10) = 2^(10) = 1024! Sum of even-power coefficients = [P(1) + P(−1)] / 2.',
      'Series with Arithmetic Progression multipliers (a + br) C_r: Split into a Σ C_r + b Σ r C_r = a·2^n + b·n·2^(n−1) in 5 seconds!',
      'Always check sign carefully when finding coefficient of x^k in (x − 2/x)^n—keep the minus sign attached to (−2/x)^r!',
      'Using (1 + x)^n − 1 − nx ≥ 0 for x > −1, n ≥ 1 (Bernoulli’s Inequality) instantly settles comparison questions like 99^(50) + 100^(50) vs 101^(50)!',
    ],
    commonTraps: [
      'Using r instead of r + 1 when asked for the "5th term" (5th term is T_5, so r = 4!).',
      'Applying greatest-coefficient logic (just ^nC_r) when coefficients inside the binomial are NOT 1 (e.g., (2 + 3x)^9 requires the Numerically Greatest Term formula!).',
      'Forgetting that multinomial terms like (1 + x + x²)^n have FEWER distinct powers of x than ^(n+2)C_2 because x · x and 1 · x² merge into x² (distinct powers = 2n + 1, NOT ^(n+2)C_2!).',
      'Assigning a negative remainder in divisibility problems—always adjust remainders into [0, divisor − 1] (e.g., −1 mod 7 = 6).',
    ],
    solvedExamples: [
      {
        level: 'Class 11 NCERT / NDA',
        problem: 'Find the term independent of x in the expansion of (3x²/2 − 1/(3x))^9.',
        solution:
          'General term T_(r+1) = ^9C_r (3x²/2)^(9−r) (−1/(3x))^r = ^9C_r (3/2)^(9−r) (−1/3)^r · x^(18 − 2r − r). Set exponent of x to zero: 18 − 3r = 0 ⇒ r = 6. Term is T_7 = ^9C_6 (3/2)³ (−1/3)⁶ = 84 × (27/8) × (1/729) = 7/18.',
      },
      {
        level: 'JEE Main',
        problem: 'Find the remainder when 3^(2025) is divided by 8.',
        solution:
          'Pair powers of 3 into 3² = 9 = 8 + 1: 3^(2025) = 3 · (3²)^(1012) = 3 · (8 + 1)^(1012). Expanding (8 + 1)^(1012) = 8k + 1. Multiplying by 3 gives 3(8k + 1) = 24k + 3. Therefore remainder is 3.',
      },
      {
        level: 'JEE Advanced',
        problem: 'Find the coefficient of x^7 in the expansion of (1 − x − x² + x³)^6.',
        solution:
          'Factor the base cleanly: 1 − x − x² + x³ = (1 − x) − x²(1 − x) = (1 − x)(1 − x²). Thus the expression becomes (1 − x)^6 (1 − x²)^6. Expand the second factor only up to x⁶: (1 − 6x² + 15x⁴ − 20x⁶ + ...). We need coeff of x^7 from multiplying with (1 − x)^6 = Σ ^6C_r (−x)^r: pick x⁰·(−x)^7 (impossible, degree 6!), x²·(−x)^5 ⇒ (−6)(−^6C_5) = +36, x⁴·(−x)^3 ⇒ (+15)(−^6C_3) = 15(−20) = −300, and x⁶·(−x)^1 ⇒ (−20)(−^6C_1) = +120. Total coefficient = 36 − 300 + 120 = −144.',
      },
    ],
  },
];
