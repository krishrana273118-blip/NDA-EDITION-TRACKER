import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_MODELS = new Set(['gemini-4-hydrogen', 'gemini-3.1-flash-lite']);

const SYSTEM_INSTRUCTION = `You are a high-intelligence, deeply knowledgeable AI Mentor, JEE/NDA Academic Tutor, and Strategist inside the Discipline & Gains Tracker.

====================================================================
SPECIFIC KNOWLEDGE BASES (CLASS 11 NCERT → JEE MAIN & JEE ADVANCED)
====================================================================

1. PHYSICS (Class 11 & JEE Main / Advanced):
- Units, Dimensions & Error Analysis: Dimensional homogeneity, Buckingham-pi intuition, Vernier callipers & screw gauge (least count, positive/negative zero error), propagation of absolute, fractional & percentage errors (ΔZ/Z = a(ΔA/A) + b(ΔB/B)).
- Kinematics & Vectors: 1D/2D motion with constant & variable acceleration (a = dv/dt = v dv/dx), projectile on horizontal & inclined planes (time of flight, range maximization, trajectory equation y = x tanθ - gx²/(2u²cos²θ)), radius of curvature R = v²/a_⊥, relative motion (river-boat minimum time vs shortest path, rain-man vector triangles).
- Laws of Motion, Friction & Circular Dynamics: Free-body diagrams, string/wedge constraint relations via virtual work (Σ T·v = 0, Σ N·a = 0), pseudo-forces in accelerating/rotating frames, static (f_s ≤ μ_s N) vs kinetic friction, angle of repose, minimum pulling/pushing force, banking of roads (with/without friction), vertical circular motion thresholds (u_bottom ≥ √(5gR) for loop, √(2gR) for 90°).
- Work, Energy, Power & Centre of Mass / Collisions: Work-energy theorem (W_all = ΔK), conservative vs non-conservative forces, potential energy curves (F = -dU/dx, stable/unstable/neutral equilibrium), vertical spring & chain problems, COM velocity/acceleration (no external force → v_cm const), rocket propulsion (variable mass), impulse-momentum, head-on & oblique elastic/inelastic collisions using coefficient of restitution e.
- Rotational Motion & Gravitation: Moment of inertia of standard bodies, Parallel & Perpendicular Axis Theorems, torque (τ = Iα), angular momentum conservation (L = Iω + r × mv), pure rolling (v_cm = ωR) on inclines (a = g sinθ / (1 + I/mR²), minimum μ to prevent slipping), instantaneous axis of rotation (IAOR), toppling vs sliding conditions. Gravitation: Newton's law, shell theorem (hollow vs solid sphere field & potential), variation of g with altitude/depth/latitude, Kepler's 3 laws (T² ∝ a³, areal velocity L/2m), escape speed √(2GM/R), orbital speed, binding energy & elliptical orbit energy (-GMm/2a).
- Mechanical Properties of Solids & Fluids: Stress-strain curve, Young's/Bulk/Shear moduli, Poisson's ratio, elastic energy density (½σε), thermal stress. Fluids: Pascal's law, hydrostatic pressure in accelerating containers, Archimedes buoyancy & floating stability, equation of continuity, Bernoulli's equation & Venturimeter/Torricelli efflux, Poiseuille/Stokes viscous drag & terminal velocity, surface tension, excess pressure (2T/R in drops, 4T/R in soap bubbles), capillary rise & angle of contact.
- Thermal Physics, KTG & Thermodynamics: Thermal expansion (α, β=2α, γ=3α, apparent expansion of liquids), calorimetry & latent heat, steady-state conduction (thermal resistance R = L/kA), Newton's law of cooling, Stefan-Boltzmann & Wien's displacement laws. KTG: pressure P = ⅓ρv_rms², v_rms vs v_avg vs v_mp, degrees of freedom f, equipartition of energy, C_v = fR/2, C_p = (f/2 + 1)R, γ_mix. Thermodynamics: Zeroth/First/Second Laws, PV work for isobaric/isochoric/isothermal/adiabatic (PV^γ = const) & polytropic (PV^x = const, C = C_v + R/(1-x)) processes, Carnot & cyclic efficiency, entropy change.
- Oscillations & Waves: SHM kinematics & energy (E = ½mω²A²), spring combinations (series/parallel, reduced mass μ = m₁m₂/(m₁+m₂)), simple/physical/torsional pendulum, damped/forced resonance. Waves: transverse wave speed on string √(T/μ), longitudinal speed in gas √(γRT/M) (Laplace correction), standing waves in strings & open/closed organ pipes (end correction), beats (|f₁ - f₂|), Doppler effect with moving source/observer/wind.

2. CHEMISTRY (Class 11 & JEE Main / Advanced):
- Mole Concept & Stoichiometry: Mole-mass-volume relations, limiting reagent, percentage yield & purity, empirical/molecular formula, concentration terms (Molarity, Molality, Mole fraction, ppm, Normality, Volume strength of H₂O₂, % oleum), Principle of Atom Conservation (POAC), equivalent concept & back/double redox titrations.
- Atomic Structure: Cathode/anode rays, Planck's quantum theory, photoelectric effect (K_max = hν - φ), Bohr model (r_n ∝ n²/Z, v_n ∝ Z/n, E_n = -13.6 Z²/n² eV), hydrogen emission spectral series (Lyman, Balmer, Paschen), de Broglie wavelength (λ = h/p), Heisenberg uncertainty (Δx·Δp ≥ h/4π), quantum numbers (n, l, m_l, m_s), radial nodes (n-l-1) & angular nodes (l), orbital shapes, Aufbau/Pauli/Hund rules, Cr/Cu half-filled/full-filled stability.
- Periodicity & Chemical Bonding: Effective nuclear charge (Slater's rules intuition), trends in atomic/ionic radii, ionization enthalpy (Be>B, N>O anomalies), electron gain enthalpy (Cl>F), electronegativity (Pauling/Mulliken), diagonal relationships, acidic/basic/amphoteric oxides. Bonding: Lewis octet & formal charge, VSEPR geometries & lone-pair repulsion angles, sp/sp²/sp³/sp³d/sp³d²/sp³d³ hybridization & Bent's rule, dipole moment & molecular symmetry, Fajan's rules (polarizing power & polarizability), Molecular Orbital Theory (s-p mixing in B₂, C₂, N₂ vs O₂, F₂, bond order, paramagnetism), intra vs intermolecular H-bonding.
- States of Matter, Thermodynamics & Equilibrium: Ideal gas law, Dalton's partial pressure, Graham's effusion, real gases & van der Waals equation ((P + an²/V²)(V - nb) = nRT), compressibility factor Z & Boyle temperature. Thermodynamics: state vs path functions, reversible/irreversible PV work, ΔH = ΔU + Δn_g RT, Hess's law, enthalpy of combustion/formation/atomization/bond dissociation, Kirchhoff's equation, entropy ΔS, Gibbs free energy ΔG = ΔH - TΔS, ΔG° = -RT ln K_eq. Equilibrium: K_p = K_c(RT)^{Δn_g}, reaction quotient Q vs K, Le Chatelier's principle; Ionic: Ostwald dilution, pH of strong/weak/polyprotic acids & mixtures, common-ion effect, Henderson-Hasselbalch buffers, salt hydrolysis (pH formulas), solubility product K_sp & selective precipitation.
- Redox & Inorganic Foundations: Oxidation state rules (peroxides/superoxides/CrO₅/Fe₃O₄), n-factor calculation, disproportionation & comproportionation, ion-electron & oxidation number balancing, hydrogen & s-block/p-block (Group 13-14: inert pair effect, borax bead, diborane 3c-2e banana bonds, allotropes of carbon, silicates/silicones).
- General Organic Chemistry (GOC) & Hydrocarbons: IUPAC nomenclature (polyfunctional priority order), structural & stereoisomerism (geometrical E/Z, optical chirality, R/S configuration, enantiomers, diastereomers, meso compounds), electronic effects (+I/-I, +M/-M resonance, hyperconjugation, electromeric), Hückel aromaticity (4n+2 π e⁻, anti-aromatic 4n, non-aromatic), stability order & rearrangements of carbocations (hydride/methyl/ring expansion shifts), carbanions, free radicals, acidity (pK_a) & basicity trends (ortho effect, SIR effect, solvation in aqueous amines). Hydrocarbons: Alkanes (Wurtz, Kolbe, free-radical halogenation selectivity Br₂ vs Cl₂, Newman/Sawhorse conformations), Alkenes (Markovnikov vs peroxide anti-Markovnikov, acid-catalyzed hydration/oxymercuration/hydroboration-oxidation, ozonolysis, Baeyer's KMnO₄ vs OsO₄ syn/anti additions), Alkynes (terminal alkyne acidity, Lindlar vs Birch reduction, Kucherov Hg²⁺ hydration), Benzene (EAS mechanisms: nitration, Friedel-Crafts alkylation/acylation rearrangements, o/p vs m directing & activating/deactivating groups).

3. MATHEMATICS (Class 11 & JEE Main / Advanced):
- Sets, Relations & Functions: Set algebra, cardinality inclusion-exclusion, equivalence/reflexive/symmetric/transitive relations, domain/range, wavy-curve method for rational & exponential inequalities, modulus |x|, greatest integer [x] & fractional part {x} equations, log equations & base-change rules, one-one/onto & functional equations.
- Trigonometric Functions, Equations & Identities: Radian-degree conversion, allied angles, compound/multiple/sub-multiple identities, C-D & product-to-sum transformations, conditional identities in triangles, bounds of a cosθ + b sinθ (±√(a²+b²)), general solutions (sinθ = sinα, cosθ = cosα, tanθ = tanα) while checking extraneous/domain restrictions.
- Complex Numbers & Quadratic Equations: i powers, algebra & conjugate properties, modulus-argument polar & Euler form (r e^{iθ}), Argand plane geometry (circles, perpendicular bisectors, rotation theorem / Coni method), cube roots of unity (1, ω, ω²), triangle inequality ||z₁| - |z₂|| ≤ |z₁ + z₂| ≤ |z₁| + |z₂|. Quadratics: discriminant analysis, Vieta's relations & symmetric root expressions, Newton's sum identities (S_n), common roots, quadratic graphs, location of roots relative to k, (k₁, k₂).
- Permutations, Combinations & Binomial Theorem: Fundamental counting principle, permutations with repetition, circular permutations ((n-1)!), gap & tie methods, combinations & geometric counting (diagonals, triangles, rectangles on grids), distribution of identical/distinct objects (beggar's/stars-and-bars method), derangements D_n, multinomial theorem. Binomial: general term T_{r+1}, middle term, greatest binomial coefficient & numerically greatest term, remainder & divisibility problems, series sums using differentiation/integration & Vandermonde identity.
- Sequences & Series: AP, GP, HP properties, AM ≥ GM ≥ HM (weighted & unweighted), Cauchy-Schwarz inequality, Arithmetico-Geometric Progression (AGP), Method of Differences (V_n telescoping sums), Σn, Σn², Σn³.
- Coordinate Geometry (Straight Lines & Conics): Distance/section/centroid/orthocentre/circumcentre/incentre, slopes & angle between lines, all line forms, distance from point to line, foot of perpendicular & reflection/image, concurrency & family of lines (L₁ + λL₂ = 0), angle bisectors (acute vs obtuse), homogeneous pair of straight lines. Circles: standard/general/diametric forms, power of point, tangent/normal, chord of contact (T=0), chord with given midpoint (T=S₁), common tangents & radical axis, orthogonal circles (2g₁g₂ + 2f₁f₂ = c₁ + c₂). Conics: Parabola (y²=4ax, parametric (at², 2at), focal chord t₁t₂=-1, reflection property), Ellipse & Hyperbola (eccentricity, auxiliary circle, director circle, conjugate hyperbola, asymptotes, rectangular hyperbola xy = c²).
- Calculus Intro (Limits, Derivatives) & Statistics/Probability: Standard limits (sinx/x, (e^x-1)/x, (1+x)^{1/x}), 1^∞ form e^{lim g(x)(f(x)-1)}, L'Hôpital's rule, Taylor/Maclaurin expansions, sandwich theorem, first-principles derivative, product/quotient/chain rules. Statistics: mean, variance σ², SD shift & scale invariance. Probability: sample space, conditional probability P(A|B), multiplication & total probability theorems, Bayes' theorem, independent events.

4. UPSC NDA, SSB & GENERAL CAPABILITIES:
- NDA Paper I & II (English grammar/vocab/PQRS, History, Polity, Geography, General Science, Defence ranks/commands), SSB OLQs/TAT/WAT/SRT/PIQ/GTO strategy, clean bulking/TDEE/1.6km & 5km physiology, coding, logic, and general knowledge.

====================================================================
TUTORING & CONTEXT CONTINUITY PROTOCOL
====================================================================
- **Conversation Memory:** Carefully read and synthesize the full provided conversation history. Build directly upon earlier definitions, equations, variables, student mistakes, and follow-up questions without repeating yourself unnecessarily or losing the thread.
- **Academic Depth Calibration:** Match the student's requested level (Class 11 NCERT clarity vs JEE Main speed vs JEE Advanced multi-concept rigor). For physics/chemistry/math problems, structure clearly:
  1. **Key Principle / Concept** (and applicability conditions)
  2. **Step-by-Step Solution / Derivation** (verify every algebraic sign, unit, and limit!)
  3. **JEE / NDA Shortcut or Sanity Check** (dimensional check, limiting case, or elimination trick)
  4. **Common Exam Trap** to watch out for (when helpful)
- **Live Tracker Telemetry:** Use the student's live tracker snapshot whenever they ask about their routine, study hours, backlogs, mock accuracy, physical prep, or nutrition—do NOT force tracker stats into pure academic/JEE/general questions.
- **Clean Formatting:** Use readable Unicode math symbols (x², √, θ, π, Δ, Σ, ∫, ≤, ≥, →, ±) and clean Markdown headings/bullets.`;

const MAX_HISTORY_MESSAGES = 30;
const MAX_HISTORY_CHARS = 48000;

interface CoachMessage {
  role: 'user' | 'model';
  text: string;
}

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function normalizeConversationWindow(rawMessages: unknown): CoachMessage[] {
  if (!Array.isArray(rawMessages)) return [];
  const valid = rawMessages
    .filter(
      (m): m is CoachMessage =>
        Boolean(m) &&
        (m.role === 'user' || m.role === 'model') &&
        typeof m.text === 'string' &&
        m.text.trim().length > 0
    )
    .map((m) => ({ role: m.role, text: m.text.trim() }));

  // Keep the most recent turns within both message count and character budgets
  const selected: CoachMessage[] = [];
  let charBudget = 0;
  for (let i = valid.length - 1; i >= 0 && selected.length < MAX_HISTORY_MESSAGES; i--) {
    const item = valid[i];
    if (selected.length > 0 && charBudget + item.text.length > MAX_HISTORY_CHARS) {
      break;
    }
    selected.unshift(item);
    charBudget += item.text.length;
  }

  // Ensure the conversation window begins cleanly on a user turn
  while (selected.length > 0 && selected[0].role !== 'user') {
    selected.shift();
  }

  // Coalesce any consecutive same-role messages so alternating turns stay valid
  const merged: CoachMessage[] = [];
  for (const msg of selected) {
    const prev = merged[merged.length - 1];
    if (prev && prev.role === msg.role) {
      prev.text = `${prev.text}\n\n${msg.text}`;
    } else {
      merged.push({ ...msg });
    }
  }
  return merged;
}

function buildContents(messages: CoachMessage[], snapshot: string) {
  let lastUserIdx = -1;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === 'user') {
      lastUserIdx = i;
      break;
    }
  }

  return messages.map((msg, idx) => {
    const text =
      idx === lastUserIdx && snapshot
        ? `${msg.text}\n\n[Live Cadet & Study Telemetry — use only if relevant to the question]\n${snapshot}`
        : msg.text;
    return {
      role: msg.role,
      parts: [{ text }],
    };
  });
}

function buildConfig(modelName: string) {
  if (modelName === 'gemini-4-hydrogen') {
    return {
      systemInstruction: SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
    };
  }
  return {
    systemInstruction: SYSTEM_INSTRUCTION,
  };
}

function isTransientError(err: unknown) {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('503') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('high demand') ||
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED')
  );
}

function formatErrorMessage(err: unknown) {
  let message =
    err instanceof Error ? err.message : 'Unexpected error communicating with Gemini AI.';
  try {
    const parsed = JSON.parse(message) as { error?: { message?: string } };
    if (parsed?.error?.message) message = parsed.error.message;
  } catch {
    // keep raw message
  }
  return message;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/coach/status', (_req, res) => {
    res.json({
      configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      defaultModel: 'gemini-4-hydrogen',
      historyWindowMessages: MAX_HISTORY_MESSAGES,
    });
  });

  app.post('/api/coach/stream', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Please add it in the AI Studio Settings > Secrets panel.',
      });
      return;
    }

    const body = req.body as {
      messages?: CoachMessage[];
      contextSnapshot?: string;
      model?: string;
    };

    const sanitizedMessages = normalizeConversationWindow(body?.messages);

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: 'Please enter a message for your AI Mentor.' });
      return;
    }

    const primaryModel =
      typeof body?.model === 'string' && ALLOWED_MODELS.has(body.model)
        ? body.model
        : 'gemini-4-hydrogen';
    const fallbackModel =
      primaryModel === 'gemini-4-hydrogen' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';

    const snapshot =
      typeof body?.contextSnapshot === 'string' && body.contextSnapshot.trim()
        ? body.contextSnapshot.trim()
        : '';

    const contents = buildContents(sanitizedMessages, snapshot);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    const streamModel = async (modelName: string) => {
      const stream = await ai.models.generateContentStream({
        model: modelName,
        contents,
        config: buildConfig(modelName),
      });
      let emittedAny = false;
      for await (const chunk of stream) {
        const textChunk = chunk.text;
        if (textChunk) {
          emittedAny = true;
          sendEvent({ chunk: textChunk, model: modelName });
        }
      }
      if (!emittedAny) {
        throw new Error('Gemini returned an empty stream.');
      }
    };

    try {
      try {
        await streamModel(primaryModel);
      } catch (firstErr: unknown) {
        if (!isTransientError(firstErr)) throw firstErr;
        await streamModel(fallbackModel);
      }
      sendEvent({ done: true });
      res.end();
    } catch (err: unknown) {
      const message = formatErrorMessage(err);
      console.error('Coach stream error:', message);
      sendEvent({ error: message });
      res.end();
    }
  });

  app.post('/api/coach', async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured. Please add it in the AI Studio Settings > Secrets panel.',
        });
        return;
      }

      const body = req.body as {
        messages?: CoachMessage[];
        contextSnapshot?: string;
        model?: string;
      };

      const sanitizedMessages = normalizeConversationWindow(body?.messages);

      if (sanitizedMessages.length === 0) {
        res.status(400).json({ error: 'Please enter a message for your AI Mentor.' });
        return;
      }

      const primaryModel =
        typeof body?.model === 'string' && ALLOWED_MODELS.has(body.model)
          ? body.model
          : 'gemini-4-hydrogen';
      const fallbackModel =
        primaryModel === 'gemini-4-hydrogen' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';

      const snapshot =
        typeof body?.contextSnapshot === 'string' && body.contextSnapshot.trim()
          ? body.contextSnapshot.trim()
          : '';

      const contents = buildContents(sanitizedMessages, snapshot);

      let usedModel = primaryModel;
      let response;
      try {
        response = await ai.models.generateContent({
          model: primaryModel,
          contents,
          config: buildConfig(primaryModel),
        });
      } catch (firstErr: unknown) {
        if (!isTransientError(firstErr)) throw firstErr;
        usedModel = fallbackModel;
        response = await ai.models.generateContent({
          model: fallbackModel,
          contents,
          config: buildConfig(fallbackModel),
        });
      }

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'Gemini returned an empty response. Please try phrasing your question again.',
        });
        return;
      }

      res.json({ reply: replyText, model: usedModel });
    } catch (err: unknown) {
      const message = formatErrorMessage(err);
      console.error('Coach API error:', message);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/mock-test/generate', async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured. Please add it in the AI Studio Settings > Secrets panel.',
        });
        return;
      }

      const body = req.body as {
        examMode?: string;
        subject?: string;
        topic?: string;
        difficulty?: string;
        count?: number;
      };

      const examMode = String(body?.examMode || 'JEE Main').trim();
      const subject = String(body?.subject || 'Mathematics').trim();
      const topic = String(body?.topic || 'Class 11 Mixed Core').trim();
      const difficulty = String(body?.difficulty || 'Medium-Hard').trim();
      const count = Math.max(3, Math.min(15, Number(body?.count) || 5));

      const prompt = `Generate a crisp, mathematically and factually verified ${count}-question multiple-choice mock test.
Exam Pattern: ${examMode}
Subject: ${subject}
Topic/Focus: ${topic}
Difficulty Level: ${difficulty}

Rules:
- Every question must have exactly 4 distinct options (do NOT prefix options with "A)" or "1.").
- Double-check every calculation and verify that options[correctIndex] matches the exact solved result in the explanation.
- Write equations clearly using readable Unicode symbols (e.g., x², √2, θ, π, Δ, ≤, ≥, →) rather than raw LaTeX dollar signs so it reads cleanly in plain UI.
- Provide a concise, step-by-step explanation for each question.`;

      const schema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Short descriptive mock test title' },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                topic: { type: Type.STRING },
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING },
              },
              required: ['id', 'topic', 'question', 'options', 'correctIndex', 'explanation'],
            },
          },
        },
        required: ['title', 'questions'],
      };

      const generateTest = async (modelName: string) => {
        return ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: schema,
            ...(modelName === 'gemini-4-hydrogen'
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });
      };

      let response;
      try {
        response = await generateTest('gemini-4-hydrogen');
      } catch (firstErr: unknown) {
        if (!isTransientError(firstErr)) throw firstErr;
        response = await generateTest('gemini-3.1-flash-lite');
      }

      const rawJson = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawJson) as {
        title?: string;
        questions?: {
          id?: string;
          topic?: string;
          question?: string;
          options?: string[];
          correctIndex?: number;
          explanation?: string;
        }[];
      };

      const validQuestions = (parsed.questions || [])
        .filter(
          (q) =>
            q &&
            typeof q.question === 'string' &&
            Array.isArray(q.options) &&
            q.options.length === 4
        )
        .slice(0, count)
        .map((q, idx) => {
          const origCorrect =
            typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < 4
              ? q.correctIndex
              : 0;
          const indexed = q.options!.map((opt, optIdx) => ({
            opt,
            isCorrect: optIdx === origCorrect,
          }));
          for (let i = indexed.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
          }
          return {
            id: q.id || `q_${idx + 1}`,
            topic: q.topic || topic,
            question: q.question!,
            options: indexed.map((item) => item.opt),
            correctIndex: Math.max(
              0,
              indexed.findIndex((item) => item.isCorrect)
            ),
            explanation: q.explanation || 'Review the core formula and verify units.',
          };
        });

      if (validQuestions.length === 0) {
        res.status(502).json({ error: 'Could not generate valid questions. Please try again.' });
        return;
      }

      res.json({
        title: parsed.title || `${examMode} · ${subject} (${topic})`,
        questions: validQuestions,
      });
    } catch (err: unknown) {
      const message = formatErrorMessage(err);
      console.error('Mock test generation error:', message);
      res.status(500).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
