import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_NOTES_NDA: ChapterRevisionNote[] = [
  // ==================== ENGLISH (Class 11 & NDA GAT) ====================
  {
    id: 'note_e1',
    subject: 'english',
    chapterNo: 'Mod 01',
    title: 'Core Grammar Rules (Class 11 & NDA Spotting Errors)',
    weightage: '200 Marks in NDA GAT · Highest Scoring & Fast Accuracy Section',
    coreIdea:
      'English Spotting Errors and Sentence Improvement in NDA and Class 11 center on 6 high-frequency grammatical pillars: Subject–Verb Agreement, Tense Sequence & Conditionals, Prepositions, Pronouns/Modifiers, Articles, and Correlative Conjunctions/Inversion.',
    conceptBlocks: [
      {
        heading: '1. Subject–Verb Agreement (Golden Rules)',
        points: [
          'Additive Connectors Rule: When two subjects are joined by "as well as", "with", "along with", "together with", "accompanied by", "besides", or "in addition to", the verb agrees strictly with the FIRST subject (e.g., "The captain, along with his sailors, WAS rescued").',
          'Proximity Rule: With "Neither...nor", "Either...or", and "Not only...but also", the verb agrees with the NEAREST subject (e.g., "Neither the officer nor the cadets WERE late").',
          'Indefinite Pronouns & Distributives: Each, Every, Either, Neither, Someone, Anyone, Everyone, Nobody, Many a + Singular Noun ALWAYS take a SINGULAR verb and singular pronoun ("Each of the boys HAS done HIS work").',
          '"A number of" vs "The number of": "A number of cadets ARE present" (plural), whereas "The number of applicants IS rising" (singular!). Plural-looking singular nouns (Mathematics, Physics, News, Measles, Billiards, Innings, Summons) take SINGULAR verbs; always-plural nouns (Scissors, Trousers, Spectacles, Police, Cattle, Clergy) take PLURAL verbs!',
        ],
      },
      {
        heading: '2. Tenses, Conditionals & Subjunctive Mood',
        points: [
          'Three Standard Conditionals: (1) Real/Likely: If + Present Simple, will + V₁. (2) Hypothetical Present: If + Past Simple ("were" for all subjects!), would + V₁ ("If I WERE a bird, I would fly"). (3) Unreal Past: If + had + V₃, would have + V₃ ("Had he studied, he WOULD HAVE passed").',
          '"It is high time / It is time": Always followed by Past Subjunctive V₂ ("It is high time we STARTED preparing"), OR "to + V₁"!',
          'Since vs For & Past-of-Past: Use "since" for a specific point in time ("since 2022", "since Monday") and "for" for duration ("for two hours"). Notice "since + Simple Past" pairs with Present Perfect in the main clause ("Two years have passed since he LEFT"). When two past actions happen sequentially, the EARLIER action takes Past Perfect (had + V₃)!',
          'Stative Verbs (No -ing form!): Verbs of perception/possession/emotion (know, believe, own, belong, resemble, hate, seem, consist) generally avoid continuous tense.',
        ],
      },
      {
        heading: '3. Fixed Prepositions, Conjunctions & Inversion',
        points: [
          'High-Frequency Fixed Prepositions: Senior / Junior / Superior / Inferior / Prior / Prefer + TO (NEVER "than"!); Acquit OF; Accuse OF; Abide BY; Abstain FROM; Comprise (NO "of" in active voice, vs "consist OF"!); Cope WITH (never "cope up with"!); Discuss / Describe / Order / Attack / Enter (transitive verbs take NO preposition in active voice!).',
          'Between vs Among / Beside vs Besides: Between = two (or distinct reciprocal items); Among = more than two. Beside = next to; Besides = in addition to.',
          'Correlative Conjunction Pairs: Hardly/Scarcely ... WHEN; No sooner ... THAN (never "when"!); Lest ... SHOULD (never "not"!); Although/Though ... YET or comma (never "but"!); Both ... AND (not "as well as").',
          'Negative Inversion Rule: When a sentence begins with Hardly, Scarcely, Seldom, Never, No sooner, Not only, or Little, the auxiliary verb MUST precede the subject ("Seldom HAVE I seen such discipline"; "No sooner DID the bell ring THAN...").',
        ],
      },
      {
        heading: '4. Pronouns, Adjectives, Modifiers & Question Tags',
        points: [
          'Pronoun Order: General polite statements use 2–3–1 ("You, he, and I are ready"); confessing a fault/mistake uses 1–2–3 ("I, you, and he are guilty"). After "Let", "between", or any preposition, always use OBJECTIVE case ("between you and ME", NEVER "I"!).',
          'Who vs Whom / Than Comparisons: "Who" replaces he/she (subject); "Whom" replaces him/her (object). Compare equal cases after "than": "He is taller than I (am)".',
          'Dangling Participle Trap: A participial phrase at the start MUST modify the subject of the main clause ("Walking along the road, I was bitten by a dog" — NOT "Walking along the road, a dog bit me"!).',
          'Few / A few / The few & Little / A little / The little: Few/Little = almost none (negative); A few/A little = some (positive); The few/The little = whatever small amount exists!',
        ],
      },
    ],
    formulaSheet: [
      {
        name: '3 Conditional Formulas',
        equation: '1st: If + V₁ → will + V₁   |   2nd: If + V₂(were) → would + V₁   |   3rd: Had + V₃ → would have + V₃',
      },
      {
        name: 'Inversion Trigger Structures',
        equation: 'No sooner + did/had + Subj + V + THAN   |   Hardly/Scarcely + had + Subj + V₃ + WHEN',
      },
      {
        name: 'Pronoun Case & Person Order',
        equation: 'Polite: 2–3–1 (You, he & I)   |   Guilt: 1–2–3 (I, you & he)   |   After Preposition: Objective (me/him/us)',
      },
      {
        name: 'High-Trap Zero-Preposition Active Verbs',
        equation: 'Discuss, Describe, Explain, Emphasize, Order, Attack, Enter, Resemble, Comprise → NO preposition in Active!',
      },
    ],
    conceptsAndTricks: [
      'Always isolate the core Subject–Verb pair by mentally crossing out prepositional phrases ("of the students", "in the barracks")—errors hide right after plural nouns inside "of..." phrases!',
      '"One of the + Plural Noun + Singular Verb": "One of my friends IS an officer." EXCEPT when a relative pronoun (who/that/which) sits right before the verb: "He is one of the cadets who WORK hard" (verb agrees with plural antecedent "cadets"!).',
      'Superlative Comparison with "all/any other": Comparative takes "than any other + singular noun"; Superlative takes "of all + plural noun" (NEVER mix "any other" into superlative!).',
      'Question Tags: Positive statement → Negative tag ("He runs fast, doesn’t he?"); Negative words (seldom, hardly, scarcely, barely, neither) take POSITIVE tag ("He seldom comes, DOES he?")!',
    ],
    commonTraps: [
      'Writing "Despite of" (correct: "Despite" OR "In spite of" — NEVER "Despite of"!).',
      'Writing "Return back", "Repeat again", "Cousin brother/sister", "Final conclusion" (redundant tautologies tested frequently in NDA!).',
      'Writing "Prefer coffee than tea" instead of "Prefer coffee TO tea" (or "rather than" with infinitives!).',
      'Writing "Unless you do not work hard" (Unless = if not, so adding "not" is a double negative!).',
    ],
    solvedExamples: [
      {
        level: 'NDA Spotting Error',
        problem: 'Identify and fix the error: "No sooner had the parade ended when the cadets marched back."',
        solution:
          'Error in "when". "No sooner" ALWAYS pairs with "than" (while "Hardly/Scarcely" pairs with "when"). Correct sentence: "No sooner had the parade ended THAN the cadets marched back."',
      },
      {
        level: 'Class 11 / NDA',
        problem: 'Spot the error: "She is one of the best officers that has ever served in this regiment."',
        solution:
          'Error in "has". The relative pronoun "that" refers to the plural antecedent "officers", not "one". Therefore use plural verb HAVE: "...best officers that HAVE ever served..."',
      },
    ],
  },
  {
    id: 'note_e2',
    subject: 'english',
    chapterNo: 'Mod 02',
    title: 'High-Frequency Vocabulary, Idioms & Phrasal Verbs',
    weightage: '120+ Marks in NDA GAT (Synonyms, Antonyms & Idioms)',
    coreIdea:
      'Strong NDA vocabulary relies on Greek/Latin root decoding (Etymology), tone-polarity elimination in sentence context, and mastering high-yield Phrasal Verbs and Military/Literary Idioms rather than blind rote memorization.',
    conceptBlocks: [
      {
        heading: '1. High-Yield Greek & Latin Roots (Decode 100s of Words)',
        points: [
          'Bene / Bon (Good) vs Mal (Bad): Benevolent (kind), Benign (harmless), Bona fide (genuine) vs Malevolent (evil-wishing), Malign (harmful/slander), Maladroit (clumsy).',
          'Chron (Time) & Loqu / Loc (Speak): Anachronism (wrong time period), Chronic (long-lasting), Ephemeral (short-lived) vs Eloquent, Loquacious (talkative), Taciturn / Reticent (reserved/silent).',
          'Magn / Mega (Great) & Omni / Pan (All): Magnanimous (generous in victory), Omniscient (all-knowing), Omnipotent (all-powerful), Panacea (universal cure-all).',
          'Ami / Amic (Friend/Love) & Bell / Pug (War/Fight): Amicable (friendly), Amity vs Bellicose / Belligerent / Pugnacious (warlike, quarrelsome), Pacify / Appease (calm down).',
        ],
      },
      {
        heading: '2. Essential NDA Synonyms, Antonyms & Confusable Pairs',
        points: [
          'Must-Know UPSC Synonyms: Sagacious = wise/shrewd; Pragmatic = practical; Audacious = daring/bold; Fastidious = hard to please/meticulous; Mitigate / Alleviate = lessen severity; Exacerbate / Aggravate = worsen; Ubiquitous = present everywhere; Clandestine / Surreptitious = secret.',
          'Confusable Pairs: Stationary (still) vs Stationery (writing supplies); Elicit (draw out) vs Illicit (illegal); Compliment (praise) vs Complement (complete); Affect (verb: influence) vs Effect (noun: result; verb: bring about); Emigrate (leave country) vs Immigrate (enter country); Disinterested (impartial) vs Uninterested (bored).',
        ],
      },
      {
        heading: '3. Phrasal Verbs & Top Idioms Tested in Defence Exams',
        points: [
          'Key Phrasal Verbs: Put off (postpone) vs Put out (extinguish); Call off (cancel) vs Call on (visit) vs Call in (summon); Look down upon (despise) vs Look up to (respect); Give in (surrender) vs Give up (quit); Break out (erupt, e.g., war/epidemic) vs Break down (fail emotionally/mechanically); Carry out (execute orders).',
          'Military & Classic Idioms: "Burn the midnight oil" (study/work late); "Bite the bullet" (face pain bravely); "At the eleventh hour" (at the last moment); "Through thick and thin" (in all hardships); "Sword of Damocles" (imminent constant danger); "Achilles’ heel" (fatal weak spot); "Beat around the bush" (avoid main point); "A bolt from the blue" (sudden unexpected shock).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Prefix Polarity Quick Decoders',
        equation: 'a-/an- (without)   |   anti- (against)   |   eu- (good)   |   dys- (bad)   |   circum- (around)',
      },
      {
        name: 'Tone-Polarity Elimination Strategy (NDA)',
        equation: 'Positive context → eliminate all negative choices   |   Always read the full sentence around target word!',
      },
    ],
    conceptsAndTricks: [
      'In Antonym questions, if 3 options share nearly identical positive/negative meaning, the single option with OPPOSITE polarity is almost always the answer!',
      'Notice subtle positive vs negative differences: "Frugal / Thrifty" is smart saving (+ve), whereas "Parsimonious / Miserly" is extreme stinginess (−ve)!',
      'Practice 10 roots + 10 idioms daily alongside your daily English reading block to compound 600+ active words in 2 months.',
    ],
    commonTraps: [
      'Picking a Synonym when the section heading switched to ANTONYMS (always check the section header!).',
      'Confusing "Disinterested" (unbiased/fair judge) with "Uninterested" (having zero interest).',
      'Confusing "Put off" (postpone) with "Put out" (extinguish/inconvenience) or "Put up with" (tolerate).',
    ],
    solvedExamples: [
      {
        level: 'NDA GAT',
        problem: 'Choose the closest ANTONYM for "MITIGATE" from: (a) Alleviate, (b) Aggravate, (c) Pacify, (d) Assuage.',
        solution:
          '"Mitigate" means to make less severe (soothe/reduce). Options (a) Alleviate, (c) Pacify, and (d) Assuage are all SYNONYMS. The opposite is (b) Aggravate (make worse).',
      },
      {
        level: 'NDA GAT',
        problem: 'Identify the meaning of the idiom: "To keep one’s powder dry".',
        solution:
          'Originating from keeping gunpowder moisture-free before battle, it means to remain prepared and alert for an emergency or action.',
      },
    ],
  },
  {
    id: 'note_e3',
    subject: 'english',
    chapterNo: 'Mod 03',
    title: 'Reading Comprehension, Note-Making & Para-Jumbles',
    weightage: 'Board Marks + 60–80 Marks in NDA (Ordering of Sentences & Passages)',
    coreIdea:
      'High-speed Comprehension and Para-Jumbles (PQRS) are solved structurally rather than word-by-word: track subject–pronoun links, chronological/logical connectors, and central claim sentences; for Class 11 Boards, follow CBSE’s exact indented Note-Making + 80-word Summary format.',
    conceptBlocks: [
      {
        heading: '1. Para-Jumbles (PQRS) Mandatory Pairing Method',
        points: [
          'Find the Opening Sentence (S₁ candidate): Introduces an independent noun/topic/definition; NEVER starts with standalone pronouns ("he, she, it, they, this, these"), nor contrast/conclusion words ("however, therefore, moreover, thus, consequently").',
          'Mandatory Pairs (Linkage Anchors): (1) Noun → Pronoun ("Dr. Kalam... → He..."); (2) Acronym Introduction ("Indian Space Research Organisation (ISRO)... → ISRO..."); (3) Chronology/Cause-Effect ("First... Then... Finally" or "Because... Therefore"); (4) Contrast Flip ("Though / Although / Yet / However").',
          'Eliminate via Options: Once you lock ONE guaranteed 2-sentence pair (e.g., Q–R) or the true opener, eliminate 2–3 NDA options immediately!',
        ],
      },
      {
        heading: '2. Reading Comprehension & Inference Strategy',
        points: [
          'Skim Question Stems First (20 seconds): Knowing whether questions ask for main idea, specific fact, tone, or vocabulary-in-context directs your eyes straight to the target paragraph.',
          'Eliminating Wrong RC Options: Avoid options with EXTREME words ("always, never, completely, only, impossible") unless explicitly stated in the passage, and reject out-of-scope true world facts not supported by the text!',
          'Author’s Tone Categories: Objective/Analytical (neutral facts), Laudatory (praising), Critical/Satirical (mocking/fault-finding), Cautionary (warning).',
        ],
      },
      {
        heading: '3. Class 11 CBSE Note-Making & Summary Format',
        points: [
          'Strict Structure: (1) Concise Title (3–5 words, Title Case); (2) 3–4 Main Headings (1, 2, 3...) with indented Sub-headings (1.1, 1.2) and Sub-sub-headings (1.1.1); (3) Use phrases ONLY—NEVER full sentences or verbs unnecessarily!',
          'Standard Abbreviations Box: Create a neat 4–6 entry Key to Abbreviations box at the bottom using standard contractions (govt., dev., edu., info., &, w/o, ->).',
          'Summary Paragraph: Write one tight cohesive paragraph (~50–80 words) covering ALL main headings in full grammatical sentences without adding outside opinions.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'PQRS Para-Jumble Elimination Protocol',
        equation: '1. Independent Opener  →  2. Noun–Pronoun Pair  →  3. Connector/Time Chain  →  4. Concluding Wrap',
      },
      {
        name: 'CBSE Note-Making Scoring Checklist',
        equation: 'Title (1m) + Indented Numbering 1 / 1.1 / 1.1.1 (2m) + Abbreviations Box ≥4 (1m) + Summary ≤80 words (3m)',
      },
    ],
    conceptsAndTricks: [
      'In "Ordering of Words inside a single sentence (S₁ ... S₆)", identify the CORE VERB and its direct object first—subject + verb + object locks the central skeleton instantly!',
      'In Title questions, pick the option that covers the ENTIRE passage scope—neither too narrow (1 paragraph only) nor too broad (general topic beyond passage).',
    ],
    commonTraps: [
      'Picking an RC option just because it sounds true in real life, even though the author never stated or implied it!',
      'Writing full sentences inside CBSE Note-Making bullets (loses formatting marks!).',
    ],
    solvedExamples: [
      {
        level: 'NDA PQRS',
        problem: 'Arrange P, Q, R, S: (P) Therefore, time management decides final rank. (Q) NDA tests both accuracy and speed under strict clocks. (R) Without pacing, even brilliant students leave easy questions unattempted. (S) Practicing timed mock tests builds this pacing early.',
        solution:
          'Q introduces the central subject (NDA). R explains what happens without pacing ("this pacing" links directly to S!). S introduces practicing timed mocks to build pacing, and P gives the concluding takeaway ("Therefore..."). Order: Q–R–S–P.',
      },
    ],
  },

  // ==================== GAT & DEFENCE GK (NDA Paper 2) ====================
  {
    id: 'note_g1',
    subject: 'gat',
    chapterNo: 'GS 01',
    title: 'Indian History & Freedom Struggle Timeline',
    weightage: 'High Yield NDA GAT · 12–16 Questions Every Attempt',
    coreIdea:
      'NDA History focuses heavily on Ancient Heritage (Indus Valley, Buddhism/Jainism, Mauryan & Gupta Golden Age), Medieval Administration & Bhakti-Sufi Movements, and above all the Modern Indian Freedom Struggle (1857 to 1947) with Viceroys, INC Sessions, Social Reforms, and Gandhian Movements.',
    conceptBlocks: [
      {
        heading: '1. Ancient India: IVC, Vedic, Buddhism/Jainism, Mauryas & Guptas',
        points: [
          'Indus Valley Civilization (~2500–1750 BCE, Bronze Age): Urban grid planning, burnt bricks, Great Bath & Bronze Dancing Girl (Mohenjo-daro), Dockyard & rice husk (Lothal), Ploughed field (Kalibangan), Three-part city & water reservoirs (Dholavira). Iron and Horse were largely absent/unknown to core IVC!',
          'Vedic Age: Rigveda (oldest, 10 Mandalas, Gayatri Mantra in 3rd Mandala, Purusha Sukta in 10th); Samaveda (music); Yajurveda (rituals); Atharvaveda (medicine/charms). Sabha (elders) and Samiti (general assembly).',
          'Buddhism & Jainism: Gautama Buddha (born Lumbini, enlightenment Bodh Gaya, 1st sermon Sarnath "Dharmachakrapravartana", death Kushinagar) — Four Noble Truths, Eightfold Path, Tripitaka (Vinaya, Sutta, Abhidhamma in Pali); 4 Councils (Rajagriha, Vaishali, Pataliputra under Ashoka, Kashmir under Kanishka splitting Hinayana/Mahayana). Mahavira (24th Tirthankara, Triratna: Right Faith, Knowledge, Conduct; Svetambara vs Digambara).',
          'Mauryan & Gupta Empires: Chandragupta Maurya (Megasthenes’ Indica, Kautilya’s Arthashastra); Ashoka (Kalinga War 261 BCE → Dhamma, Lion Capital Sarnath, Rock Edicts in Prakrit/Brahmi). Gupta Golden Age: Samudragupta ("Napoleon of India", Prayag Prashasti by Harisena), Chandragupta II (Vikramaditya, Fa-Hien, Navaratnas like Kalidasa & Aryabhata).',
        ],
      },
      {
        heading: '2. Medieval India: Delhi Sultanate, Mughals, Vijayanagara & Bhakti–Sufi',
        points: [
          'Delhi Sultanate (1206–1526, 5 Dynasties): Slave (Qutb-ud-din Aibak, Iltutmish introduced Iqta system & Tanka/Jital, Razia Sultan, Balban), Khilji (Alauddin Khilji: market price controls, Dagh & Chehra), Tughlaq (Muhammad bin Tughlaq: token currency & capital shift to Daulatabad; Firoz Shah: canals), Sayyid, Lodi (Ibrahim Lodi defeated at 1st Battle of Panipat 1526).',
          'Mughal Empire: Babur (Panipat 1526, Khanwa 1527); Humayun (Sher Shah Suri built Grand Trunk Road & Rupiya); Akbar (Mansabdari system, Din-i-Ilahi, Sulh-i-Kul, Abolition of Jizya 1564, Navaratnas, Fatehpur Sikri); Jahangir (painting zenith, Sir Thomas Roe); Shah Jahan (Taj Mahal, Red Fort); Aurangzeb (1658–1707).',
          'Vijayanagara & Marathas: Krishnadevaraya (Ashtadiggajas, Amuktamalyada, Battle of Talikota 1565). Chhatrapati Shivaji Maharaj (Ashtapradhan council, Chauth & Sardeshmukhi taxes, Coronation at Raigad 1674).',
          'Bhakti & Sufi: Nirguna (Kabir, Guru Nanak), Saguna (Tulsidas, Mirabai, Chaitanya), Alvars (Vishnu) & Nayanars (Shiva). Sufi orders: Chishti (Moinuddin Chishti Ajmer, Nizamuddin Auliya).',
        ],
      },
      {
        heading: '3. Modern India: 1857, Socio-Religious Reforms & Freedom Struggle (1885–1947)',
        points: [
          '1857 Revolt & Socio-Religious Reforms: Mangal Pandey (Barrackpore), Delhi (Bahadur Shah Zafar/Bakht Khan), Kanpur (Nana Saheb), Lucknow (Begum Hazrat Mahal), Jhansi (Rani Lakshmibai), Bihar (Kunwar Singh). Reforms: Raja Ram Mohan Roy (Brahmo Samaj 1828, Sati abolition 1829 under Bentinck), Dayananda Saraswati (Arya Samaj 1875, "Back to Vedas"), Jyotiba Phule (Satyashodhak Samaj 1873), Swami Vivekananda (Ramakrishna Mission 1897).',
          'INC Landmarks: Founded 1885 Bombay (A.O. Hume, 1st President W.C. Bonnerjee). 1905 Partition of Bengal (Curzon) → Swadeshi; 1907 Surat Split (Moderates vs Extremists: Lal-Bal-Pal); 1916 Lucknow Pact (INC–Muslim League unity + Extremists rejoin); 1924 Belgaum (Gandhi’s ONLY INC presidency); 1929 Lahore (J.L. Nehru, Purna Swaraj, 26 Jan 1930 Independence Day); 1931 Karachi (Fundamental Rights).',
          'Gandhian Mass Movements: Champaran 1917 (Indigo, 1st Satyagraha), Ahmedabad Mill & Kheda 1918, Rowlatt Satyagraha & Jallianwala Bagh (13 Apr 1919), Non-Cooperation + Khilafat (1920–22, withdrawn after Chauri Chaura Feb 1922), Civil Disobedience & Dandi Salt March (12 Mar–6 Apr 1930), Gandhi–Irwin Pact 1931, Poona Pact 1932, Quit India Movement (8 Aug 1942, "Do or Die").',
          'Revolutionary & Constitutional Milestones: Hindustan Republican/Socialist Assoc (Bhagat Singh, Azad), INA / Azad Hind Fauj (Subhas Chandra Bose, 1943 Singapore), Cabinet Mission 1946, Indian Independence Act 1947 (Mountbatten Plan).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Golden Modern India Chronology (1885–1947)',
        equation: '1885 INC → 1905 Bengal Partition → 1919 Jallianwala → 1920 NCM → 1930 Dandi → 1942 Quit India → 1947 Freedom',
      },
      {
        name: 'Key Governors-General & Viceroys',
        equation: 'Bentinck (Sati 1829) | Dalhousie (Doctrine of Lapse, Railways 1853) | Canning (1857, 1st Viceroy) | Ripon (Local Self-Govt) | Curzon (1905 Bengal) | Mountbatten (1947)',
      },
    ],
    conceptsAndTricks: [
      'Chronology Anchoring: Always group events around three anchor years: 1905 (Bengal Partition), 1919 (Rowlatt/Jallianwala/GoI Act), and 1930 (Dandi/1st RTC) to answer "Arrange in correct chronological order" in seconds!',
      'Permanent Settlement (1793, Cornwallis, Bengal), Ryotwari (Munro/Read, South/West), Mahalwari (Mackenzie, North/NW) — guaranteed UPSC/NDA revenue question!',
    ],
    commonTraps: [
      'Confusing 1st Battle of Panipat (1526: Babur vs Ibrahim Lodi), 2nd (1556: Akbar/Bairam Khan vs Hemu), and 3rd (1761: Ahmad Shah Abdali vs Marathas)!',
      'Saying Gandhi presided over multiple INC sessions (Belgaum 1924 was the ONLY session presided by Mahatma Gandhi!).',
    ],
    solvedExamples: [
      {
        level: 'NDA GAT',
        problem: 'Arrange in chronological order: (1) Gandhi–Irwin Pact, (2) Chauri Chaura Incident, (3) Simon Commission Arrival, (4) Quit India Resolution.',
        solution:
          'Chauri Chaura = Feb 1922 (2); Simon Commission arrival = Feb 1928 (3); Gandhi–Irwin Pact = March 1931 (1); Quit India = Aug 1942 (4). Correct sequence: 2 – 3 – 1 – 4.',
      },
    ],
  },
  {
    id: 'note_g2',
    subject: 'gat',
    chapterNo: 'GS 02',
    title: 'Indian Polity & Constitution Essentials',
    weightage: 'High Scoring NDA GAT · 8–12 Questions (Predictable & Direct)',
    coreIdea:
      'Indian Polity explains the architecture of India’s Constitution—borrowed features, Preamble, Fundamental Rights (Articles 12–35) vs DPSP vs Fundamental Duties, Union Executive & Parliament, Supreme Court writs, Emergency provisions, and Constitutional Amendments.',
    conceptBlocks: [
      {
        heading: '1. Making of Constitution, Preamble & Borrowed Features',
        points: [
          'Constituent Assembly: Formed under Cabinet Mission 1946; 1st meeting 9 Dec 1946 (Sachchidananda Sinha temporary, Dr. Rajendra Prasad elected permanent President on 11 Dec 1946); Drafting Committee Chairman Dr. B.R. Ambedkar; Adopted 26 Nov 1949; Enforced 26 Jan 1950.',
          'Preamble: Based on Nehru’s Objective Resolution. Amended ONLY ONCE by 42nd Amendment (1976), adding three words: "Socialist, Secular, Integrity".',
          'Key Borrowed Features: UK (Parliamentary govt, Rule of Law, Single Citizenship, Writs); USA (Fundamental Rights, Judicial Review, Impeachment of President); Ireland (DPSP, President election method); Canada (Federation with strong Centre, Residuary powers with Centre); Australia (Concurrent List, Joint Sitting); USSR (Fundamental Duties, Five-Year Plans); Weimar Germany (Suspension of FR during Emergency); South Africa (Constitutional Amendment Art. 368).',
        ],
      },
      {
        heading: '2. Fundamental Rights (Part III), Writs, DPSP & Duties',
        points: [
          'Six Fundamental Rights (Justiciable!): Right to Equality (Art 14–18: 17 = Untouchability abolition, 18 = Titles abolition); Right to Freedom (Art 19–22: 19 gives 6 freedoms, 21 = Life & Liberty, 21A = Free Education 6–14 yrs via 86th Amend); Against Exploitation (Art 23–24); Freedom of Religion (Art 25–28); Cultural & Educational (Art 29–30); Constitutional Remedies (Art 32 — "Heart & Soul" by Ambedkar). Note: Right to Property was moved from FR (Art 31) to Legal Right (Art 300A) by 44th Amendment (1978)!',
          'Five Supreme Court Writs (Art 32; High Court under Art 226): Habeas Corpus (produce detained person); Mandamus (command public official to perform duty); Prohibition (stop lower court exceeding jurisdiction); Certiorari (quash order of lower court); Quo Warranto (challenge legality of holding public office).',
          'DPSP (Part IV, Art 36–51, NON-justiciable) & Fundamental Duties (Part IVA, Art 51A): 10 Duties added by 42nd Amend 1976 (Swaran Singh Committee); 11th Duty (education for 6–14 yrs) added by 86th Amend 2002.',
        ],
      },
      {
        heading: '3. Union Executive, Parliament, Judiciary & Panchayati Raj',
        points: [
          'President (Art 52–62): Min age 35, elected by Electoral College (elected MPs + elected MLAs of States/Delhi/Puducherry). Powers: Ordinance (Art 123), Pardoning (Art 72), Joint Sitting summon (Art 108 — presided by LOK SABHA SPEAKER!), Emergencies: National (Art 352), President’s Rule (Art 356), Financial (Art 360 — never imposed!).',
          'Parliament (Lok Sabha + Rajya Sabha + President): Lok Sabha (max 550, min age 25, Money Bill Art 110 originates ONLY in LS & Speaker certifies it, No-Confidence motion ONLY in LS!); Rajya Sabha (max 250, min age 30, permanent house, 1/3rd retire every 2 years, VP is ex-officio Chairman!). Zero Hour starts at 12 noon right after Question Hour!',
          'Key Amendments & Panchayati Raj: 42nd (1976, Mini Constitution); 44th (1978, Property right moved, "Armed Rebellion" replaced "Internal Disturbance"); 52nd (1985, Anti-Defection 10th Schedule); 61st (1989, Voting age 21 → 18); 73rd (1992, Panchayati Raj 11th Schedule, Art 243); 74th (Municipalities 12th Schedule); 101st (GST).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Minimum Age Thresholds (Memorize!)',
        equation: 'Voting: 18   |   Panchayat: 21   |   Lok Sabha / Vidhan Sabha: 25   |   Rajya Sabha: 30   |   President / Governor: 35',
      },
      {
        name: 'Crucial Constitutional Articles',
        equation: 'Art 17: Untouchability   |   Art 32: Writs   |   Art 40: Panchayats   |   Art 44: UCC   |   Art 110: Money Bill   |   Art 368: Amendments',
      },
      {
        name: 'Emergency Articles & Max Rajya Sabha Delay on Money Bill',
        equation: '352 (National) | 356 (State) | 360 (Financial)   ||   Money Bill RS Limit = 14 Days',
      },
    ],
    conceptsAndTricks: [
      'Fundamental Rights vs Emergency Rule: During National Emergency (Art 352), Art 19 automatically suspends during War/External Aggression (Art 358), while Articles 20 & 21 can NEVER be suspended under any circumstance (44th Amendment)!',
      '12 Schedules Trick ("TEARS OF OLD PM"): Territories, Emoluments, Affirmations, Rajya Sabha seats, Scheduled areas, Other tribal areas (AMTM: Assam, Meghalaya, Tripura, Mizoram), Federal lists (Union/State/Concurrent), Official languages (22), Land reforms (9th), Defection (10th), Panchayats (11th), Municipalities (12th)!',
    ],
    commonTraps: [
      'Saying the President presides over a Joint Sitting of Parliament (President SUMMONS under Art 108, while the LOK SABHA SPEAKER presides!).',
      'Thinking Supreme Court’s Writ power (Art 32) is wider than High Court’s (Art 226) — actually Art 226 is WIDER because HCs issue writs for legal rights too, while SC Art 32 covers Fundamental Rights only!',
    ],
    solvedExamples: [
      {
        level: 'NDA GAT',
        problem: 'Which Fundamental Rights CANNOT be suspended even during a National Emergency under Article 352?',
        solution:
          'Articles 20 (Protection in respect of conviction for offences) and 21 (Protection of life and personal liberty), guaranteed non-suspendable by the 44th Constitutional Amendment Act, 1978.',
      },
    ],
  },
  {
    id: 'note_g3',
    subject: 'gat',
    chapterNo: 'GS 03',
    title: 'Physical & Indian Geography Essentials',
    weightage: 'High Yield NDA GAT · 12–16 Questions (Maps, Climate & Rivers)',
    coreIdea:
      'Geography in NDA tests Earth mechanics (latitudes, longitudes, seasons, atmosphere, pressure belts, ocean currents), Plate Tectonics & Landforms, plus Indian Physiography (Himalayan passes, Peninsular plateaus, Ganga–Indus–Brahmaputra–Deccan rivers, Monsoons, Soils, and Biosphere Reserves).',
    conceptBlocks: [
      {
        heading: '1. Earth Geometry, Atmosphere, Winds & Ocean Currents',
        points: [
          'Latitudes & Longitudes: Tropic of Cancer (23.5° N) passes through 8 Indian states ("Mitra Par Gamchha Jhar": Mizoram, Tripura, WB, Rajasthan, Gujarat, MP, Chhattisgarh, Jharkhand!). Standard Meridian of India is 82.5° E (Mirzapur, UP = GMT + 5:30 hrs; 15° longitude = 1 hour!).',
          'Atmosphere Layers (Bottom → Top): Troposphere (all weather/clouds, temp drops 6.5 °C/km = Normal Lapse Rate); Stratosphere (Ozone layer O₃, ideal for jet planes, temp rises!); Mesosphere (coldest layer, meteors burn here!); Thermosphere/Ionosphere (radio wave reflection, Auroras); Exosphere.',
          'Planetary Winds & Coriolis Force: Coriolis deflects moving air/water RIGHT in Northern Hemisphere and LEFT in Southern Hemisphere (zero at Equator ⇒ NO tropical cyclones right on 0°!). Trade Winds blow NE → SW (NH) and SE → NW (SH) toward ITCZ (Doldrums); Westerlies blow Roaring 40s / Furious 50s in SH!',
          'Ocean Currents: Warm Currents (Gulf Stream, Kuroshio, Brazil, Agulhas) raise coastal warmth/rain; Cold Currents (Labrador, Canary, Benguela, Humboldt/Peru, Oyashio) create coastal deserts (Atacama, Namib) & dense fog/fishing grounds where warm meets cold (Newfoundland/Japan)!',
        ],
      },
      {
        heading: '2. Indian Physiography, Passes & River Systems',
        points: [
          'Himalayan Divisions (North → South): Trans-Himalayas (Karakoram K2, Ladakh, Zaskar), Greater Himalayas / Himadri (Everest 8848 m, Kanchenjunga), Lesser / Himachal (Pir Panjal, Dhauladhar), Outer / Shiwaliks. Key Passes: Zoji La & Banihal (J&K/Ladakh), Rohtang & Baralacha La (HP), Lipulekh (Uttarakhand), Nathu La & Jelep La (Sikkim), Bomdila (Arunachal).',
          'Peninsular Peaks & Ghats: Western Ghats (Sahyadri, continuous, UNESCO hotspot; highest peak Anamudi 2695 m in Kerala, Doddabetta in Nilgiris where Eastern & Western Ghats meet!); Eastern Ghats (discontinuous, eroded by rivers; Mahendragiri/Jindhagada). Aravallis = oldest fold mountains (Guru Shikhar peak!).',
          'Himalayan vs Peninsular Rivers: Indus (Jhelum, Chenab, Ravi, Beas, Sutlej), Ganga (left bank: Ramganga, Gomti, Ghaghara, Gandak, Kosi; right bank: Yamuna, Son), Brahmaputra (Tsangpo in Tibet, Dihang in Arunachal, Jamuna in Bangladesh). West-flowing Peninsula rivers into Arabian Sea forming ESTUARIES (NOT deltas!): Narmada & Tapi (rift valleys!), Mahi (cuts Tropic of Cancer TWICE!), Sabarmati, Luni (inland!). East-flowing into Bay of Bengal forming DELTAS: Mahanadi, Godavari (Dakshin Ganga, longest peninsular), Krishna, Kaveri.',
        ],
      },
      {
        heading: '3. Indian Monsoon, Soils, Forests & Minerals',
        points: [
          'Indian Monsoon Drivers: Differential heating of land/sea, northward shift of ITCZ, Tibetan Plateau heating, Somali Jet, and El Niño (warms Eastern Pacific → weakens Indian Monsoon!) vs La Niña (strengthens Monsoon!). Winter rainfall in NW India (Punjab/Haryana) comes from Western Disturbances (Mediterranean cyclones!), while Tamil Nadu coast gets winter rain from Retreating NE Monsoon!',
          'Major Indian Soils: Alluvial (~43%, most fertile: Khadar = new, Bhangar = old), Black / Regur (Deccan Basalt lava, self-ploughing, ideal for COTTON!), Red & Yellow (iron oxide), Laterite (heavy rain leaching, cashew/tea/coffee).',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Longitude ↔ Time Calculation',
        equation: '15° = 1 hour   |   1° = 4 minutes   (East = Add time, West = Subtract time)',
        note: 'Indian Standard Time (82.5° E) = GMT + 5 hours 30 minutes.',
      },
      {
        name: 'West-Flowing Rift Valley Rivers (Estuaries, Arabian Sea)',
        equation: 'Narmada (between Vindhya & Satpura)   |   Tapi (south of Satpura)',
      },
      {
        name: 'Earth Interior Discontinuities (Top → Down)',
        equation: 'Conrad (Upper/Lower Crust) → Moho (Crust/Mantle) → Repetti → Gutenberg (Mantle/Outer Core) → Lehmann (Outer/Inner Core)',
      },
    ],
    conceptsAndTricks: [
      'Memorize 5 Prayags of Uttarakhand ("D-N-K-R-D"): Vishnuprayag (Alaknanda + Dhauliganga), Nandaprayag (+ Nandakini), Karnaprayag (+ Pindar), Rudraprayag (+ Mandakini), Devprayag (+ Bhagirathi → Ganga!).',
      'Local Pre-Monsoon Showers: Mango Showers (Kerala/Karnataka), Blossom Showers (Coffee in Karnataka), Norwesters / Kalbaishakhi (Bengal/Assam), Loo (hot dry N. India wind).',
    ],
    commonTraps: [
      'Saying Narmada and Tapi form deltas (they flow swiftly through hard-rock rift valleys and form ESTUARIES!).',
      'Saying Coromandel Coast (Tamil Nadu) receives peak rain from SW Monsoon (it lies in rain-shadow of Western Ghats during SW Monsoon and gets peak rain in Oct–Dec from Retreating/NE Monsoon!).',
    ],
    solvedExamples: [
      {
        level: 'NDA GAT',
        problem: 'Which river crosses the Tropic of Cancer twice in India, and which two rivers flow through rift valleys into the Arabian Sea?',
        solution:
          'Mahi River (MP → Rajasthan → Gujarat) crosses the Tropic of Cancer twice. Narmada and Tapi flow westward through rift valleys into the Arabian Sea forming estuaries.',
      },
    ],
  },
  {
    id: 'note_g4',
    subject: 'gat',
    chapterNo: 'GS 04',
    title: 'Indian Armed Forces: Ranks, Academies & Defence GK',
    weightage: 'Essential NDA Written + SSB Interview + Service Awareness',
    coreIdea:
      'Every NDA aspirant must know the exact rank equivalence across Army, Navy, and Air Force, all 19 Command HQs, Officer Training Academies, indigenous DRDO missiles & platforms, and major bilateral/multilateral military exercises.',
    conceptBlocks: [
      {
        heading: '1. Commissioned Rank Equivalence (Army ↔ Navy ↔ Air Force)',
        points: [
          'Junior to Mid-Officer: Lieutenant ↔ Sub-Lieutenant ↔ Flying Officer; Captain ↔ Lieutenant ↔ Flight Lieutenant; Major ↔ Lieutenant Commander ↔ Squadron Leader; Lieutenant Colonel ↔ Commander ↔ Wing Commander.',
          'Senior & Flag Ranks: Colonel ↔ Captain ↔ Group Captain; Brigadier ↔ Commodore ↔ Air Commodore; Major General ↔ Rear Admiral ↔ Air Vice Marshal; Lieutenant General ↔ Vice Admiral ↔ Air Marshal; General (4-Star) ↔ Admiral ↔ Air Chief Marshal; 5-Star Ceremonial: Field Marshal (Sam Manekshaw, K.M. Cariappa) ↔ Admiral of the Fleet (none yet) ↔ Marshal of the Air Force (Arjan Singh).',
        ],
      },
      {
        heading: '2. Commands, Training Academies & Paramilitary Forces',
        points: [
          'Army Commands (7): Northern (Udhampur), Western (Chandimandir), South-Western (Jaipur), Southern (Pune), Eastern (Kolkata), Central (Lucknow), ARTRAC Training (Shimla).',
          'Navy Commands (3): Western (Mumbai), Eastern (Visakhapatnam), Southern Training (Kochi). Air Force Commands (7): Western (New Delhi), Eastern (Shillong), Central (Prayagraj), South-Western (Gandhinagar), Southern (Thiruvananthapuram), Training (Bengaluru), Maintenance (Nagpur).',
          'Tri-Service Command: Andaman & Nicobar Command (Port Blair, 1st integrated command) + Strategic Forces Command.',
          'Key Academies: NDA (Khadakwasla, Pune — "Seva Paramo Dharma"); IMA (Dehradun — "Veerta aur Vivek"); OTA (Chennai & Gaya); INA (Ezhimala, Kerala); AFA (Dundigal, Hyderabad); DSSC (Wellington); CME (Pune); AFMC (Pune).',
        ],
      },
      {
        heading: '3. Indigenous Missiles, Aircraft, Submarines & Exercises',
        points: [
          'IGMDP Missiles ("PATNA"): Prithvi (surface-to-surface short), Agni (I–V ballistic; Agni-V >5000 km ICBM), Trishul (short SAM), Nag (anti-tank fire-and-forget + Helina), Akash (medium-range SAM). Plus BrahMos (supersonic cruise missile, India–Russia Mach 2.8–3.0) and Astra (BVRAAM)!',
          'Naval & Air Platforms: INS Vikrant (1st indigenous aircraft carrier), INS Vikramaditya, INS Arihant (SSBN nuclear ballistic submarine), Kalvari-class Scorpene submarines. Air Force: HAL Tejas (LCA), Rafale, Su-30MKI, Prachand (LCH), Apache, Chinook, C-295.',
          'Major Exercises: Yudh Abhyas & Malabar (USA; Malabar includes Quad: India, USA, Japan, Australia), Garuda & Shakti & Varuna (France), Indra (Russia), Dharma Guardian & Veer Guardian (Japan), Surya Kiran (Nepal), Mitra Shakti (Sri Lanka), Hand-in-Hand (China), Ajeya Warrior & Konkan (UK).',
          'Gallantry Awards: Wartime Highest: Param Vir Chakra → Maha Vir Chakra → Vir Chakra. Peacetime Highest: Ashoka Chakra → Kirti Chakra → Shaurya Chakra.',
        ],
      },
    ],
    formulaSheet: [
      {
        name: 'Equivalent 1-Star, 2-Star, 3-Star, 4-Star Ranks',
        equation: 'Brig ↔ Cdre ↔ Air Cmde   |   Maj Gen ↔ R Adm ↔ AVM   |   Lt Gen ↔ V Adm ↔ Air Mshl   |   Gen ↔ Adm ↔ ACM',
      },
      {
        name: 'Gallantry Medal Hierarchy (Wartime vs Peacetime)',
        equation: 'Wartime: PVC > MVC > VrC   |   Peacetime: AC > KC > SC',
      },
    ],
    conceptsAndTricks: [
      'Remember Navy "Captain" equals Army "Colonel" and IAF "Group Captain" (NOT Army Captain—Navy Lieutenant equals Army Captain!).',
      'Remember France exercises always map cleanly: Varuna (Navy), Garuda (Air Force), Shakti (Army)!',
    ],
    commonTraps: [
      'Equating Navy Lieutenant with Army Lieutenant (Navy Sub-Lieutenant = Army Lieutenant; Navy Lieutenant = Army Captain!).',
      'Confusing Eastern Naval Command (Visakhapatnam) with Southern Training Command (Kochi).',
    ],
    solvedExamples: [
      {
        level: 'NDA GAT / SSB',
        problem: 'What are the equivalent ranks of an Indian Army Colonel and a Major General in the Indian Navy and Indian Air Force?',
        solution:
          'Army Colonel = Navy Captain = Air Force Group Captain. Army Major General = Navy Rear Admiral = Air Force Air Vice Marshal.',
      },
    ],
  },
];
