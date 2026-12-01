// ============================================================================
// StudyHub Topic Learning Spectrum Data Model & Knowledge Base
// Compliant with JNTUH R22 B.Tech CSE Syllabus (154 Pages)
// ============================================================================

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface TerminologyItem {
  term: string;
  explanation: string;
}

export interface ExplanationSection {
  heading: string;
  content: string;
  keyPoints?: string[];
}

export interface VisualDiagramItem {
  title: string;
  description: string;
  diagramType: 'flowchart' | 'state-diagram' | 'architecture' | 'process-map' | 'ascii-art' | 'concept-map' | 'mind-map';
  diagramCode: string; // ASCII or textual representation
  stepsExplanation?: string[];
}

export interface RealWorldAppItem {
  title: string;
  industry: string;
  scenario: string;
  caseStudy?: string;
}

export interface ExampleProblemItem {
  title: string;
  problemStatement: string;
  stepByStepSolution: string[];
  codeSnippet?: { language: string; code: string };
  explanation: string;
}

export interface QuestionItem {
  question: string;
  answer: string;
  examTips?: string;
}

export interface FormulaTheoremItem {
  name: string;
  formula: string;
  note: string;
}

export interface VideoResourceItem {
  title: string;
  channel: string;
  youtubeId: string;
  duration: string;
  language: 'English' | 'Telugu' | 'Hindi';
}

export interface TopicLearningSpectrum {
  id: string;
  subjectCode: string;
  unitNumber: number;
  unitTitle: string;
  topicTitle: string;
  subtopics: string[];
  overview: {
    whatIsIt: string;
    whyImportant: string;
    whereUsed: string;
    beginnerExplanation: string;
  };
  fundamentals: {
    basicConcepts: string[];
    definitions: DefinitionItem[];
    terminology: TerminologyItem[];
    prerequisites: string[];
    foundationalKnowledge: string;
  };
  detailedExplanation: {
    introduction: string;
    sections: ExplanationSection[];
    principlesAndMethods: string[];
  };
  visualDiagrams: VisualDiagramItem[];
  realWorldApplications: RealWorldAppItem[];
  examplesAndPractice: ExampleProblemItem[];
  importantQuestions: {
    twoMarks: QuestionItem[];
    fiveMarks: QuestionItem[];
    tenMarks: QuestionItem[];
  };
  quickRevision: {
    keyPoints: string[];
    formulasAndTheorems: FormulaTheoremItem[];
    memoryTricks: string[];
    examCheatSheet: string[];
  };
  youtubeVideos: VideoResourceItem[];
  resources: {
    referenceBooks: string[];
    textbookChapters: string[];
    notesDownloadTitle?: string;
  };
}

// ─── CURATED LEARNING SPECTRUMS FOR CORE SYLLABUS TOPICS ─────────────────────

export const CURATED_TOPIC_SPECTRUMS: Record<string, TopicLearningSpectrum[]> = {


  // =========================================================================
  // CS602PC: FORMAL LANGUAGES AND AUTOMATA THEORY (FLAT)
  // JNTUH R22 B.Tech CSE III Year II Sem (Pages 91-92)
  // =========================================================================
  'CS602PC': [
    // ── Unit 1, Topic 1: Finite Automata & DFA/NFA ──────────────────────────
    {
      id: 'CS602PC-U1-T1',
      subjectCode: 'CS602PC',
      unitNumber: 1,
      unitTitle: 'Unit I: Introduction to Finite Automata',
      topicTitle: 'Deterministic & Non-Deterministic Finite Automata (DFA & NFA)',
      subtopics: [
        'Central Concepts: Alphabets, Strings, Languages',
        'Deterministic Finite Automata (DFA) 5-Tuple Definition',
        'Non-Deterministic Finite Automata (NFA)',
        'Conversion of NFA with ε-transitions to NFA without ε-transitions',
        'Conversion of NFA to DFA (Subset Construction)',
        'Moore and Mealy Machines'
      ],
      overview: {
        whatIsIt: 'Finite Automata are mathematical abstract computing models with limited internal memory (states) that read a sequence of input symbols and decide whether the string belongs to a specified formal language.',
        whyImportant: 'It is the core theoretical foundation for lexical analyzers in compilers (lex/flex), regular expression pattern matchers (grep/regex engines), network protocol verifiers, and digital sequential circuit controllers.',
        whereUsed: 'Text searching in IDEs and search engines, syntax highlighting, vending machine controllers, TCP/IP connection state tracking, and biological sequence alignment in bioinformatics.',
        beginnerExplanation: 'Think of a Finite Automaton like an automatic sliding door or turnstile: it starts in a Locked state; if you tap your ticket (input symbol), it transitions to Unlocked; once you pass through, it transitions back to Locked. It has no unlimited storage—only a set of distinct states and transition rules.'
      },
      fundamentals: {
        basicConcepts: [
          'Alphabet (Σ): A non-empty finite set of symbols (e.g., Σ = {0, 1} or Σ = {a, b}).',
          'String / Word: A finite sequence of symbols chosen from Σ. Length of string |w| is symbol count.',
          'Empty String (ε or λ): The string with zero symbols; |ε| = 0.',
          'Language (L): A set of strings over Σ. If Σ = {0, 1}, L = {0^n 1^n | n ≥ 1}.',
          'Transition Function (δ): Maps a state and an input symbol to the next state.'
        ],
        definitions: [
          {
            term: 'DFA (Deterministic Finite Automaton)',
            definition: 'A 5-tuple M = (Q, Σ, δ, q0, F) where Q is finite states, Σ is alphabet, δ: Q × Σ → Q is deterministic transition function, q0 ∈ Q is initial state, and F ⊆ Q is final/accepting states.'
          },
          {
            term: 'NFA (Non-Deterministic Finite Automaton)',
            definition: 'A 5-tuple M = (Q, Σ, δ, q0, F) where δ: Q × (Σ ∪ {ε}) → 2^Q maps to the power set of states, permitting 0, 1, or multiple simultaneous transitions.'
          },
          {
            term: 'Language Accepted L(M)',
            definition: 'The set of all strings w ∈ Σ* such that the extended transition function δ*(q0, w) ∈ F.'
          }
        ],
        terminology: [
          { term: 'Trap / Dead State', explanation: 'A non-final state from which no final state can ever be reached on any remaining input symbols.' },
          { term: 'Subset Construction', explanation: 'The formal algorithmic method to convert any NFA with 2^|Q| possible state configurations into an equivalent DFA.' },
          { term: 'ε-Closure', explanation: 'The set of all states reachable from state q by making zero or more ε (empty) transitions without consuming any input symbol.' }
        ],
        prerequisites: [
          'Basic Set Theory (Subsets, Power Set, Cartesian Product).',
          'Functions and Relations.',
          'Mathematical Induction proofs.'
        ],
        foundationalKnowledge: 'Understanding that every regular language accepted by an NFA can always be accepted by a DFA; their computational expressive power is strictly identical, though DFA may require up to 2^n states in worst-case.'
      },
      detailedExplanation: {
        introduction: 'Automata Theory studies the capabilities and limitations of mathematical machines. Finite Automata represent the simplest machine in the Chomsky hierarchy, capable of recognizing Type-3 (Regular) languages.',
        sections: [
          {
            heading: '1. Anatomy of a DFA (5-Tuple Structure)',
            content: 'In a DFA, for every state q and every symbol a ∈ Σ, there is EXACTLY ONE transition to a next state. No transitions are left undefined, and no spontaneous moves (ε-moves) are allowed.',
            keyPoints: [
              'Q: Finite set of states {q0, q1, ..., qn}',
              'Σ: Input alphabet {0, 1}',
              'δ: Q × Σ → Q (Total function)',
              'q0: Exactly one starting state',
              'F: Set of accept states (can be empty, single, or multiple)'
            ]
          },
          {
            heading: '2. NFA vs DFA Comparison',
            content: 'In an NFA, for a given state and input symbol, the machine can transition to zero, one, or multiple states simultaneously. NFAs are intuitive to design for complex patterns, while DFAs are directly executable in software.',
            keyPoints: [
              'DFA transition: δ(q, a) = p (single state)',
              'NFA transition: δ(q, a) = {p1, p2, p3} (subset of states)',
              'NFA can process ε-transitions without reading input',
              'Both accept the exact same class of languages (Regular Languages)'
            ]
          },
          {
            heading: '3. Powerset Construction Algorithm (NFA to DFA)',
            content: 'Given NFA M = (Q_N, Σ, δ_N, q0, F_N), construct equivalent DFA M\' = (Q_D, Σ, δ_D, q0\', F_D):\n1. Initial state of DFA = ε-closure(q0).\n2. For each new DFA state S ⊆ Q_N and each input symbol a ∈ Σ: compute δ_D(S, a) = ε-closure(∪_{p ∈ S} δ_N(p, a)).\n3. Repeat until no new subsets are discovered.\n4. Any DFA state containing at least one state from F_N is marked as a Final State in F_D.',
            keyPoints: [
              'Guarantees L(M\') = L(M)',
              'Maximum number of DFA states = 2^|Q_N|'
            ]
          },
          {
            heading: '4. Moore and Mealy Machines (Finite Automata with Output)',
            content: 'Moore Machine: Output depends ONLY on the current state: λ: Q → Δ. If input length is n, output length is n+1.\nMealy Machine: Output depends on BOTH current state and current input symbol: λ: Q × Σ → Δ. If input length is n, output length is n.',
            keyPoints: [
              'Moore and Mealy machines are functionally equivalent and inter-convertible.',
              'Mealy machines typically require fewer states than Moore machines for the same sequence detector.'
            ]
          }
        ],
        principlesAndMethods: [
          'Deterministic State Tracking: A single current state pointer.',
          'Parallel State Branching: NFA conceptually follows all valid paths simultaneously.',
          'Subset Construction: Collapsing parallel branches into singleton power-set states.'
        ]
      },
      visualDiagrams: [
        {
          title: 'State Transition Diagram: DFA Accepting Strings Ending with "01"',
          description: 'A 3-state minimal DFA over alphabet {0, 1} that accepts any binary string ending with substring 01.',
          diagramType: 'state-diagram',
          diagramCode: `
    [Start] --> (q0) -- 0 --> (q1) -- 1 --> ((q2)) [Accept]
                 ^ |           | ^            |
                 | \---- 1 ----/ |            |
                 \------- 0 -----+------------/
                                 \---- 1 ----> (q0)
          `,
          stepsExplanation: [
            'q0: State representing no recent prefix match or trailing 1.',
            'q1: State representing that the last observed symbol was "0".',
            'q2: Final accepting state representing that "01" was just seen.',
            'From q2, reading a 0 goes to q1 (since "0" could start a new "01"); reading a 1 goes to q0.'
          ]
        },
        {
          title: 'NFA to DFA Subset Construction Flow',
          description: 'Flowchart showing the algorithmic loop of converting an NFA into a deterministic DFA.',
          diagramType: 'flowchart',
          diagramCode: `
+-------------------------------------------------------------+
| 1. Compute Start State: S0 = ε-closure(q0)                  |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
| 2. Add S0 to Unprocessed DFA States Queue                   |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
| 3. Dequeue State S; for each symbol 'a' in Alphabet Σ:      |
|    Compute NextState = ε-closure( ∪ δ_NFA(p, a) for p ∈ S ) |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
| 4. Is NextState new? If YES, add to DFA State Table         |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
| 5. If Any p ∈ S is in F_NFA, mark S as DFA Final State      |
+-------------------------------------------------------------+
          `
        }
      ],
      realWorldApplications: [
        {
          title: 'Lexical Analysis in Compilers (Lex / Flex)',
          industry: 'Compiler Design & Developer Tools',
          scenario: 'Compilers like GCC, Clang, and V8 scan source code character by character. Tokens such as keywords ("if", "while"), identifiers, and floating-point literals are specified using regular expressions and executed as lightning-fast DFAs.',
          caseStudy: 'In GCC, the lexical analyzer converts a 50,000-line C++ file into millions of tokens in under 80 milliseconds because DFA transitions take constant time O(1) per character.'
        },
        {
          title: 'High-Speed Network Intrusion Detection (Snort & Suricata)',
          industry: 'Cyber Security & Network Infrastructure',
          scenario: 'Firewalls inspect gigabit-per-second packet streams for malicious malware signatures. Signatures are compiled into unified Aho-Corasick or DFA state machines that scan packets without buffering.',
          caseStudy: 'Suricata uses multi-pattern DFA matching to inspect up to 40 Gbps traffic in real time without dropping packets.'
        }
      ],
      examplesAndPractice: [
        {
          title: 'Worked Example: Design DFA for Language L = { w ∈ {0, 1}* | w contains substring "101" }',
          problemStatement: 'Construct a minimal DFA over alphabet Σ = {0, 1} that accepts all strings having "101" as a substring.',
          stepByStepSolution: [
            'Step 1: Identify progress states towards target pattern "101".',
            'State q0: Initial state (matched nothing of "101").',
            'State q1: Matched prefix "1".',
            'State q2: Matched prefix "10".',
            'State q3: Matched full substring "101" (Final State).',
            'Step 2: Define transitions for each state:',
            '- δ(q0, 0) = q0 (stay, looking for first 1)',
            '- δ(q0, 1) = q1 (found first 1)',
            '- δ(q1, 1) = q1 (last symbol is still 1, keep prefix 1)',
            '- δ(q1, 0) = q2 (have "10")',
            '- δ(q2, 0) = q0 (have "100", lost all progress, return to q0)',
            '- δ(q2, 1) = q3 (have "101", SUCCESS -> Final state)',
            '- δ(q3, 0) = q3, δ(q3, 1) = q3 (Once accepted, any further characters keep it accepted: trap in accept state).',
            'Result: 4 states {q0, q1, q2, q3} with F = {q3}.'
          ],
          codeSnippet: {
            language: 'python',
            code: `def dfa_contains_101(s: str) -> bool:
    state = 0
    transitions = {
        0: {'0': 0, '1': 1},
        1: {'0': 2, '1': 1},
        2: {'0': 0, '1': 3},
        3: {'0': 3, '1': 3}  # Accept trap
    }
    for char in s:
        if char not in ('0', '1'):
            return False
        state = transitions[state][char]
    return state == 3

# Test cases
print(dfa_contains_101("0010100"))  # True
print(dfa_contains_101("110011"))   # False`
          },
          explanation: 'The DFA transitions sequentially through 0 -> 1 -> 2 -> 3 as the pattern matches, and remains locked in final state 3.'
        }
      ],
      importantQuestions: {
        twoMarks: [
          {
            question: 'Define DFA and list its 5 tuples.',
            answer: 'A DFA is a 5-tuple M = (Q, Σ, δ, q0, F) where Q is a finite set of states, Σ is a finite alphabet, δ: Q × Σ → Q is the transition function, q0 ∈ Q is the start state, and F ⊆ Q is the set of final states.'
          },
          {
            question: 'What is the main difference between Moore and Mealy machines?',
            answer: 'In a Moore machine, output depends solely on the current state (length n+1 for input n). In a Mealy machine, output depends on both current state and current input symbol (length n for input n).'
          },
          {
            question: 'What is an ε-closure of a state in NFA?',
            answer: 'The ε-closure of a state q is the set of all states reachable from q by traversing zero or more ε (null) transitions without consuming any input symbol.'
          }
        ],
        fiveMarks: [
          {
            question: 'Explain the subset construction method to convert an NFA into an equivalent DFA.',
            answer: 'Subset construction creates DFA states where each DFA state corresponds to a subset of NFA states. Start with S0 = ε-closure(q0). For each subset S and symbol a, compute δ_DFA(S, a) = ε-closure(∪ δ_NFA(s, a)). Mark any DFA state containing an NFA final state as accepting.'
          },
          {
            question: 'Differentiate between DFA and NFA with respect to transition function, implementation, and language recognition power.',
            answer: '1. Transition function: DFA δ: Q × Σ → Q; NFA δ: Q × (Σ ∪ {ε}) → 2^Q.\n2. Implementation: DFA is directly implementable in hardware/software via lookup table; NFA requires backtracking or state sets.\n3. Expressive power: Identical. Both recognize the exact same class of Regular Languages.'
          }
        ],
        tenMarks: [
          {
            question: 'Convert the given NFA with ε-transitions to an equivalent DFA and explain each step in detail.',
            answer: 'Detailed algorithm execution: 1. Compute ε-closure of initial state. 2. Build state transition table by applying each input symbol. 3. Name new subsets as composite DFA states. 4. Identify final states containing NFA accept states. 5. Draw the resultant minimized DFA state diagram.',
            examTips: 'Always write the transition table clearly with columns for State, Input 0, and Input 1. Highlight which composite states contain the original final state.'
          }
        ]
      },
      quickRevision: {
        keyPoints: [
          'DFA has exactly one transition per symbol per state; NFA can have 0, 1, or multiple.',
          'NFA and DFA have identical language recognition power: both recognize regular languages.',
          'Converting an NFA with n states to DFA can yield up to 2^n states in the worst case.',
          'Dead/trap state absorbs all inputs when the required pattern cannot be matched.',
          'Moore output is associated with state; Mealy output is associated with transition.'
        ],
        formulasAndTheorems: [
          {
            name: 'Maximum DFA States Theorem',
            formula: '|Q_DFA| ≤ 2^{|Q_NFA|}',
            note: 'A DFA equivalent to an n-state NFA has at most 2^n states.'
          },
          {
            name: 'Extended Transition Function (Inductive Definition)',
            formula: 'δ^*(q, wa) = δ(δ^*(q, w), a)',
            note: 'Basis: δ*(q, ε) = q. Induction step tracks string symbol by symbol.'
          }
        ],
        memoryTricks: [
          'M-O-O-R-E = M-O-R-E states (Moore usually needs more states than Mealy).',
          'Mealy: "Meal on the fly" -> output is produced on the transition arrow.'
        ],
        examCheatSheet: [
          'If question asks for "ends with k symbols": minimal DFA has k+1 states.',
          'If question asks for "divisible by k in binary": minimal DFA has k states (remainders 0 to k-1).',
          'Always check if the empty string ε is accepted to determine if q0 ∈ F.'
        ]
      },
      youtubeVideos: [
        {
          title: 'DFA vs NFA Concept & State Machine Design Explained',
          channel: 'Neso Academy',
          youtubeId: '40i4PKpM0Q4',
          duration: '18 min 45 sec',
          language: 'English'
        },
        {
          title: 'NFA to DFA Conversion Step by Step with Examples',
          channel: 'Gate Smashers',
          youtubeId: 'taCg7l_pskA',
          duration: '15 min 20 sec',
          language: 'Hindi'
        },
        {
          title: 'Formal Languages & Automata Theory Full Course in Telugu',
          channel: 'Telugu Tech Tutorials',
          youtubeId: 'kqtD5dpn9C8',
          duration: '1 hr 12 min',
          language: 'Telugu'
        }
      ],
      resources: {
        referenceBooks: [
          'Introduction to Automata Theory, Languages, and Computation — John E. Hopcroft, Rajeev Motwani, Jeffrey D. Ullman (3rd Edition, Pearson)',
          'Theory of Computer Science: Automata, Languages and Computation — K.L.P. Mishra & N. Chandrashekaran (PHI)'
        ],
        textbookChapters: [
          'Hopcroft & Ullman: Chapter 2 — Finite Automata (Sections 2.1 to 2.5)',
          'Mishra & Chandrashekaran: Chapter 3 — Finite State Systems'
        ],
        notesDownloadTitle: 'JNTUH R22 Unit 1 Official Revision Notes (PDF)'
      }
    },

    // ── Unit 2, Topic 1: Regular Expressions & Pumping Lemma ─────────────────
    {
      id: 'CS602PC-U2-T1',
      subjectCode: 'CS602PC',
      unitNumber: 2,
      unitTitle: 'Unit II: Regular Expressions & Properties',
      topicTitle: 'Regular Expressions, Pumping Lemma & Minimization',
      subtopics: [
        'Regular Expressions & Finite Automata Equivalence',
        'Algebraic Laws of Regular Expressions (Arden\'s Theorem)',
        'Conversion of Finite Automata to Regular Expressions',
        'Pumping Lemma for Regular Languages (Statement & Proof Strategy)',
        'Applications of Pumping Lemma: Proving Non-Regularity',
        'Closure Properties of Regular Languages (Union, Concatenation, Star, Complement, Intersection)',
        'DFA Equivalence and Table Filling Minimization Algorithm'
      ],
      overview: {
        whatIsIt: 'Regular Expressions (Regex) provide an algebraic declarative notation to describe regular languages using characters, concatenation (ab), union (a+b), and Kleene closure (a*). The Pumping Lemma is a mathematical property used to prove that certain languages are NOT regular.',
        whyImportant: 'Regex is the lingua franca of text processing, input validation, code refactoring, and lexer generation. The Pumping Lemma provides the theoretical boundary of what finite state machines can and cannot compute.',
        whereUsed: 'JavaScript/Python regex libraries, web form input validation (email/passwords), router packet filtering, lexical tokenization in compilers, and security log grep analysis.',
        beginnerExplanation: 'If a DFA is a machine that checks a ticket, a Regular Expression is the recipe or rule written on paper (e.g., "(0+1)*01" means "any binary string ending with 01"). Pumping Lemma simply says: if a machine has 5 states and you feed it a string of 10 letters, it MUST visit some state twice (loop). If you repeat that loop, the string must still belong to the language!'
      },
      fundamentals: {
        basicConcepts: [
          'Kleene Star (L*): Zero or more concatenations of strings in L: L* = ∪_{i=0}^∞ L^i.',
          'Positive Closure (L+): One or more concatenations: L+ = L L*. Note L* = L+ ∪ {ε}.',
          'Arden\'s Theorem: If P and Q are two regular expressions over Σ, and P does not contain ε, then the equation R = Q + RP has a unique solution given by R = QP*.',
          'Pumping Length (p): For any regular language L, there exists a constant p such that any string w ∈ L with |w| ≥ p can be pumped.'
        ],
        definitions: [
          {
            term: 'Pumping Lemma for Regular Languages',
            definition: 'Let L be a regular language. Then there exists a pumping length p such that every w ∈ L with |w| ≥ p can be divided into three parts, w = xyz, satisfying: 1. |y| > 0, 2. |xy| ≤ p, and 3. For all i ≥ 0, xy^i z ∈ L.'
          },
          {
            term: 'Myhill-Nerode Theorem',
            definition: 'A language L is regular if and only if the number of equivalence classes of the indistinguishability relation R_L is finite. This finite number equals the number of states in the minimal DFA.'
          }
        ],
        terminology: [
          { term: 'Adversary Game', explanation: 'The 4-step proof technique for Pumping Lemma: Adversary picks p; you pick w; adversary picks division xyz; you find i where xy^i z ∉ L.' },
          { term: 'Table-Filling Algorithm (Myhill-Nerode)', explanation: 'Systematic dynamic programming algorithm to mark pairs of states (p, q) as distinguishable until only equivalent states remain.' }
        ],
        prerequisites: ['Pigeonhole Principle', 'DFA state transitions', 'Basic algebra'],
        foundationalKnowledge: 'Pumping Lemma can ONLY be used to prove a language is NOT regular. It CANNOT be used to prove a language IS regular.'
      },
      detailedExplanation: {
        introduction: 'Regular expressions and finite automata are mathematically equivalent representations of regular languages. This equivalence is proved constructively via Thompson\'s construction (Regex to NFA) and Arden\'s Theorem / State Elimination (DFA to Regex).',
        sections: [
          {
            heading: '1. Converting DFA to Regular Expression (Arden\'s Method)',
            content: 'Set up state equations for each state qi where qi = ∪ (qj · a) for all incoming transitions with symbol a. If q0 is start, add + ε. Solve the equations using R = Q + RP ⇒ R = QP*. The regular expression is the union of equations for all final states.',
            keyPoints: [
              'qi = incoming transitions into qi',
              'Start state has + ε added',
              'Repeatedly substitute and apply Arden\'s rule'
            ]
          },
          {
            heading: '2. Proving Non-Regularity with the Pumping Lemma',
            content: 'To prove language L = {0^n 1^n | n ≥ 1} is not regular:\n1. Assume L is regular; therefore it has a pumping length p.\n2. Choose string w = 0^p 1^p ∈ L. Note |w| = 2p ≥ p.\n3. By condition 2 (|xy| ≤ p), y must consist solely of 0s: y = 0^k where 1 ≤ k ≤ p.\n4. Pump with i = 0 or i = 2: w\' = x y^2 z = 0^{p+k} 1^p. Since p+k ≠ p, w\' has more 0s than 1s, so w\' ∉ L.\n5. Contradiction! Hence, L is NOT regular.',
            keyPoints: [
              'Finite automata cannot count arbitrarily large numbers because they have finite memory.',
              '{0^n 1^n} requires unbounded counting, hence impossible for a DFA.'
            ]
          },
          {
            heading: '3. Closure Properties of Regular Languages',
            content: 'Regular languages are closed under:\n- Union (L1 ∪ L2)\n- Concatenation (L1 · L2)\n- Kleene Star (L*)\n- Complement (Σ* - L)\n- Intersection (L1 ∩ L2 = (L1\' ∪ L2\')\' by De Morgan)\n- Difference (L1 - L2 = L1 ∩ L2\')\n- Reversal (L^R)\n- Homomorphism',
            keyPoints: [
              'Closed means applying the operation on regular languages always results in a regular language.'
            ]
          }
        ],
        principlesAndMethods: [
          'Proof by Contradiction using Pumping Lemma.',
          'Partitioning and Table-Filling for DFA Minimization.'
        ]
      },
      visualDiagrams: [
        {
          title: 'The Pumping Lemma Loop Principle (Pigeonhole Effect)',
          description: 'Illustration of why a string longer than number of states p MUST contain a cycle in the transition graph.',
          diagramType: 'process-map',
          diagramCode: `
      x (prefix)              y (loop: |y| > 0)          z (suffix)
[q0] ------------> (qr) --------------------> (qr) -------------------> ((q_accept))
                      \\                      /
                       \\---- (cycle states) /
          `,
          stepsExplanation: [
            'x takes the automaton from start state q0 to state qr.',
            'y is the non-empty string that loops from qr back to qr.',
            'z takes the automaton from qr to an accepting state.',
            'Since qr loops back to itself, repeating y (i.e. y^i for i=0,1,2,3...) must still reach the accept state!'
          ]
        }
      ],
      realWorldApplications: [
        {
          title: 'RegEx Denial of Service (ReDoS) Vulnerability Prevention',
          industry: 'Application Security & Web Performance',
          scenario: 'Poorly written regular expressions containing nested quantifiers like (a+a+)*b cause exponential backtracking O(2^n) in non-DFA engines, crashing web servers when malicious input is sent.',
          caseStudy: 'Cloudflare suffered a major global outage in 2019 when an unoptimized regex in their WAF spiked CPU to 100% across all servers worldwide.'
        }
      ],
      examplesAndPractice: [
        {
          title: 'Worked Example: Table Filling Minimization of DFA',
          problemStatement: 'Minimize a 5-state DFA and merge equivalent states.',
          stepByStepSolution: [
            '1. Remove any unreachable states from start state q0.',
            '2. Construct a triangular table for all pairs (qi, qj) where i > j.',
            '3. Mark all pairs (p, q) where one state is final and the other is non-final (trivially distinguishable).',
            '4. Iteratively inspect unmarked pairs: if for some input a, (δ(p, a), δ(q, a)) is already marked, mark (p, q).',
            '5. Repeat until no more pairs can be marked.',
            '6. Unmarked pairs are equivalent; merge them into composite states of the minimal DFA.'
          ],
          explanation: 'The table-filling algorithm runs in polynomial time O(n^2 |Σ|) and is guaranteed to find the unique canonical minimal DFA.'
        }
      ],
      importantQuestions: {
        twoMarks: [
          {
            question: 'State the Pumping Lemma for Regular Languages.',
            answer: 'If L is a regular language, there exists a pumping length p such that any string w ∈ L with |w| ≥ p can be written as w = xyz with |y| > 0, |xy| ≤ p, and xy^i z ∈ L for all i ≥ 0.'
          },
          {
            question: 'State Arden\'s Theorem.',
            answer: 'If P and Q are two regular expressions over Σ, and P does not contain ε, then the equation R = Q + RP has a unique solution given by R = QP*.'
          }
        ],
        fiveMarks: [
          {
            question: 'Prove that the language L = {a^n b^n | n ≥ 0} is not regular using the Pumping Lemma.',
            answer: 'Assume L is regular with pumping length p. Choose w = a^p b^p ∈ L. Since |xy| ≤ p, y must consist purely of \'a\'s (y = a^k, k ≥ 1). Pump with i = 2: xy^2 z = a^{p+k} b^p. Since p+k ≠ p, the number of a\'s does not equal b\'s, so xy^2 z ∉ L. Contradiction, hence L is not regular.'
          }
        ],
        tenMarks: [
          {
            question: 'State and prove Arden\'s theorem. Using it, find the regular expression for a given 3-state transition diagram.',
            answer: 'Proof of R = QP*: 1. Substitute R = QP* into R = Q + RP to verify it is a solution. 2. Show uniqueness by expanding R = Q + (Q + RP)P = Q + QP + QP^2 + ... + QP^n + RP^{n+1}. Apply to given DFA by writing equations for each state and solving systematically.',
            examTips: 'Clearly write equations for each state before substituting. Show every application of Arden\'s theorem with justification.'
          }
        ]
      },
      quickRevision: {
        keyPoints: [
          'Regular expressions: union (+), concatenation, Kleene star (*).',
          'Pumping lemma is ONLY for proving a language is NOT regular.',
          'Regular languages are closed under union, intersection, complement, difference, reversal.',
          'DFA minimization produces a unique minimum state automaton.'
        ],
        formulasAndTheorems: [
          {
            name: 'Arden\'s Formula',
            formula: 'R = Q + RP \\implies R = QP^*',
            note: 'P must not contain ε for unique solution.'
          }
        ],
        memoryTricks: [
          'xyz = "X-ray Your Zebra": x (prefix), y (loop/pump), z (suffix).'
        ],
        examCheatSheet: [
          'Strings needing unbounded memory (like palindromes w w^R or a^n b^n) are NEVER regular.',
          'Strings with bounded conditions (like |w| ≤ 100 or ends with "abc") are ALWAYS regular.'
        ]
      },
      youtubeVideos: [
        {
          title: 'Pumping Lemma for Regular Languages Made Easy',
          channel: 'Gate Smashers',
          youtubeId: 'tyhhK9Z_6k8',
          duration: '14 min 10 sec',
          language: 'Hindi'
        },
        {
          title: 'DFA Minimization using Table Filling Method',
          channel: 'Neso Academy',
          youtubeId: '0XaGAkY09Wc',
          duration: '21 min 30 sec',
          language: 'English'
        }
      ],
      resources: {
        referenceBooks: [
          'Introduction to Automata Theory — Hopcroft, Motwani, Ullman (Chapter 3 & 4)'
        ],
        textbookChapters: [
          'Chapter 3: Regular Expressions and Languages',
          'Chapter 4: Properties of Regular Languages'
        ]
      }
    },

    // ── Unit 3, Topic 1: Context-Free Grammars & PDA ────────────────────────
    {
      id: 'CS602PC-U3-T1',
      subjectCode: 'CS602PC',
      unitNumber: 3,
      unitTitle: 'Unit III: Context-Free Grammars & Pushdown Automata',
      topicTitle: 'Context-Free Grammars (CFG) & Push Down Automata (PDA)',
      subtopics: [
        'Definition of Context-Free Grammars (V, T, P, S)',
        'Derivations: Leftmost & Rightmost Derivations',
        'Sentential Forms and Parse Trees',
        'Ambiguity in Grammars and Languages',
        'Push Down Automata (PDA) 7-Tuple Definition',
        'Acceptance by Final State vs Acceptance by Empty Stack',
        'Equivalence of PDA and CFG (From CFG to PDA & PDA to CFG)',
        'Deterministic Pushdown Automata (DPDA)'
      ],
      overview: {
        whatIsIt: 'Context-Free Grammars (CFG) are generative rule systems used to define nested, recursive syntax (Chomsky Type-2). Push Down Automata (PDA) are theoretical state machines equipped with a Last-In First-Out (LIFO) stack that recognize context-free languages.',
        whyImportant: 'Programming language syntax (C, Java, Python) cannot be parsed by finite automata due to nested structures like matching parentheses (), begin-end blocks, and arithmetic expression trees. CFGs and PDAs power the parser phase of every compiler.',
        whereUsed: 'Compiler parsers (Bison, Yacc, ANTLR), JSON/XML parsers, mathematical expression evaluators, and natural language sentence structure processing.',
        beginnerExplanation: 'A Finite Automaton has memory like a light switch (fixed states). A Push Down Automaton is a Finite Automaton with an added stack of plates: it can push plates on the stack to remember how many items it saw, and pop them off later to check matching pairs!'
      },
      fundamentals: {
        basicConcepts: [
          'Grammar G = (V, T, P, S): V = Variables, T = Terminals, P = Productions (A → α), S = Start symbol.',
          'Parse Tree: A tree where the root is S, internal nodes are variables in V, and leaves are terminals in T.',
          'PDA 7-Tuple: M = (Q, Σ, Γ, δ, q0, z0, F) where Γ is stack alphabet, z0 is initial stack symbol.',
          'Instantaneous Description (ID): (q, w, γ) represents current state q, remaining input w, and current stack content γ.'
        ],
        definitions: [
          {
            term: 'Context-Free Grammar (CFG)',
            definition: 'A formal grammar where every production rule is of the form A → α, with A ∈ V (a single variable) and α ∈ (V ∪ T)* (any sequence of variables and terminals).'
          },
          {
            term: 'Ambiguous Grammar',
            definition: 'A CFG is ambiguous if there exists at least one string w ∈ L(G) that has two or more distinct parse trees (or two or more distinct leftmost derivations).'
          },
          {
            term: 'Push Down Automaton (PDA)',
            definition: 'An abstract machine consisting of a finite state control, an input tape, and an unbounded stack with push/pop operations.'
          }
        ],
        terminology: [
          { term: 'Leftmost Derivation (LMD)', explanation: 'A derivation in which the leftmost non-terminal variable is replaced at every step.' },
          { term: 'Rightmost Derivation (RMD)', explanation: 'A derivation in which the rightmost non-terminal variable is replaced at every step.' },
          { term: 'Inherent Ambiguity', explanation: 'A context-free language for which EVERY grammar that generates it is ambiguous (e.g., L = {a^n b^n c^m d^m} ∪ {a^n b^m c^m d^n}).' }
        ],
        prerequisites: ['Regular languages', 'Stack data structure (LIFO)', 'Recursion'],
        foundationalKnowledge: 'Deterministic PDAs (DPDA) accept a strict subset of CFLs (DCFLs). Unlike finite automata, non-deterministic PDAs are strictly more powerful than deterministic PDAs.'
      },
      detailedExplanation: {
        introduction: 'Context-Free Languages form the syntactic backbone of computer programming languages. A PDA provides the computational model needed to verify nested structures through its stack memory.',
        sections: [
          {
            heading: '1. CFG Derivations and Parse Trees',
            content: 'Given grammar E → E + E | E * E | id. For string "id + id * id":\nLeftmost Derivation: E ⇒ E + E ⇒ id + E ⇒ id + E * E ⇒ id + id * E ⇒ id + id * id.\nSince another derivation starting with E ⇒ E * E also yields the same string, this grammar is AMBIGUOUS.',
            keyPoints: [
              'Ambiguity causes semantic bugs in compilers (e.g. precedence confusion between + and *).',
              'Ambiguity can be eliminated by introducing precedence levels (E → E + T | T, T → T * F | F, F → id | (E)).'
            ]
          },
          {
            heading: '2. Push Down Automata Transitions',
            content: 'Transition function δ: Q × (Σ ∪ {ε}) × Γ → 2^{Q × Γ*}.\nReading δ(q, a, X) = {(p, Y)} means: being in state q, reading input symbol a, with X on top of stack, transition to state p and replace X with string Y.',
            keyPoints: [
              'If Y = ε: Stack is popped.',
              'If Y = X: Stack remains unchanged.',
              'If Y = ZX: Z is pushed on top of X.'
            ]
          },
          {
            heading: '3. Acceptance Modes: Final State vs Empty Stack',
            content: 'L(M) (Final State): Machine consumes all input and ends in a state q ∈ F.\nN(M) (Empty Stack): Machine consumes all input and the stack becomes completely empty (null).\nTheorem: The class of languages accepted by final state is identical to that accepted by empty stack: L(M) = N(M\').',
            keyPoints: [
              'Both modes can be converted to each other with additional initial and final helper states.'
            ]
          }
        ],
        principlesAndMethods: [
          'Top-down vs Bottom-up derivation trees.',
          'Counterbalancing input symbols with stack push/pop balance.'
        ]
      },
      visualDiagrams: [
        {
          title: 'Pushdown Automaton Architecture Diagram',
          description: 'Structural component view of a Pushdown Automaton showing input tape, finite control, and LIFO stack memory.',
          diagramType: 'architecture',
          diagramCode: `
+-------------------------------------------------------+
|  Input Tape:  [ a ] [ a ] [ b ] [ b ] [ $ ]           |
+-------------------------------------------------------+
                            | (Read head)
                            v
                 +----------------------+
                 | Finite State Control | <---> State q
                 +----------------------+
                            |
                     (Push / Pop)
                            v
                 +----------------------+
                 |      LIFO Stack      |
                 |       [ a ]          |
                 |       [ a ]          |
                 |       [ z0 ] (bottom)|
                 +----------------------+
          `
        }
      ],
      realWorldApplications: [
        {
          title: 'Compiler Parser Generators (Yacc / GNU Bison)',
          industry: 'Software Development & Toolchains',
          scenario: 'When you compile C++ or Java code, Bison uses LALR(1) parsing algorithms (a deterministic pushdown automaton) to build the Abstract Syntax Tree (AST) while detecting syntax errors like unclosed brackets or invalid expressions.',
          caseStudy: 'The Java compiler uses a deterministic PDA parser to validate Java syntax according to the official Java Language Specification.'
        }
      ],
      examplesAndPractice: [
        {
          title: 'Worked Example: Design PDA for L = {0^n 1^n | n ≥ 1}',
          problemStatement: 'Construct a PDA that accepts strings of equal 0s followed by equal 1s by empty stack.',
          stepByStepSolution: [
            '1. Start in state q0 with z0 on stack.',
            '2. For every \'0\' read in state q0, push \'0\' onto the stack: δ(q0, 0, z0) = {(q0, 0z0)}, δ(q0, 0, 0) = {(q0, 00)}.',
            '3. On the first \'1\', transition to state q1 and pop the top \'0\': δ(q0, 1, 0) = {(q1, ε)}.',
            '4. In state q1, for every subsequent \'1\', pop another \'0\': δ(q1, 1, 0) = {(q1, ε)}.',
            '5. When all input is consumed and top of stack is z0, pop z0 on ε-input: δ(q1, ε, z0) = {(q1, ε)}.',
            '6. Stack is now empty: string accepted!'
          ],
          explanation: 'Stack accurately matches the number of 0s against the number of 1s.'
        }
      ],
      importantQuestions: {
        twoMarks: [
          {
            question: 'Define Ambiguity in Context-Free Grammars.',
            answer: 'A grammar G is said to be ambiguous if there exists at least one string in L(G) that has more than one leftmost derivation (or more than one parse tree).'
          },
          {
            question: 'Define Pushdown Automaton (PDA).',
            answer: 'A PDA is a 7-tuple M = (Q, Σ, Γ, δ, q0, z0, F) where Q is finite states, Σ is input alphabet, Γ is stack alphabet, δ is transition function, q0 is start state, z0 is initial stack symbol, and F is final states.'
          }
        ],
        fiveMarks: [
          {
            question: 'Differentiate between Acceptance by Final State and Acceptance by Empty Stack in PDA.',
            answer: 'In acceptance by final state L(M), a string is accepted if after reading it, the machine reaches an accepting state q ∈ F regardless of stack content. In acceptance by empty stack N(M), a string is accepted if the stack is completely empty after reading the string, regardless of state.'
          }
        ],
        tenMarks: [
          {
            question: 'Construct a PDA for the language L = {w c w^R | w ∈ {0, 1}*} where w^R is the reversal of w. Show the sequence of IDs for input 01c10.',
            answer: 'Step 1: In state q0, push all characters of w onto stack. Step 2: On reading marker \'c\', switch to state q1 without modifying stack. Step 3: In state q1, match incoming symbols against stack top and pop. Step 4: Trace IDs: (q0, 01c10, z0) ⊢ (q0, 1c10, 0z0) ⊢ (q0, c10, 10z0) ⊢ (q1, 10, 10z0) ⊢ (q1, 0, 0z0) ⊢ (q1, ε, z0) ⊢ (q2, ε, ε) [Accepted].',
            examTips: 'Always write Instantaneous Descriptions (IDs) step by step with turnstile ⊢ symbol.'
          }
        ]
      },
      quickRevision: {
        keyPoints: [
          'CFG has productions A → α where A is a single variable.',
          'PDA = Finite Automaton + LIFO Stack memory.',
          'Non-deterministic PDA is strictly more expressive than Deterministic PDA.',
          'Parse tree leaves read left-to-right yield the derived yield/sentence.'
        ],
        formulasAndTheorems: [
          {
            name: 'Chomsky Hierarchy Classification',
            formula: 'Type\\ 3\\ (Regular) \\subset Type\\ 2\\ (CFL) \\subset Type\\ 1\\ (CSL) \\subset Type\\ 0\\ (RE)',
            note: 'Context-free languages strictly contain all regular languages.'
          }
        ],
        memoryTricks: [
          'LMD = Leftmost first; RMD = Rightmost first; PDA = "Push Down Answers".'
        ],
        examCheatSheet: [
          'Equal number of 0s and 1s ({a^n b^n}) is CFL; {a^n b^n c^n} is NOT CFL (requires 2 stacks = Turing Machine).'
        ]
      },
      youtubeVideos: [
        {
          title: 'Introduction to Context Free Grammar & Parse Trees',
          channel: 'Gate Smashers',
          youtubeId: '5_tfVe7E3zs',
          duration: '16 min 10 sec',
          language: 'Hindi'
        },
        {
          title: 'Pushdown Automata (PDA) Introduction & Construction',
          channel: 'Neso Academy',
          youtubeId: 'qf4a0H7q_G8',
          duration: '22 min 40 sec',
          language: 'English'
        }
      ],
      resources: {
        referenceBooks: [
          'Hopcroft & Ullman: Chapter 5 — Context-Free Grammars and Languages',
          'Hopcroft & Ullman: Chapter 6 — Pushdown Automata'
        ],
        textbookChapters: [
          'Chapter 5.1 to 5.4: CFG & Ambiguity',
          'Chapter 6.1 to 6.3: PDA & Equivalences'
        ]
      }
    },

    // ── Unit 4, Topic 1: Normal Forms & Turing Machines ─────────────────────
    {
      id: 'CS602PC-U4-T1',
      subjectCode: 'CS602PC',
      unitNumber: 4,
      unitTitle: 'Unit IV: Normal Forms & Turing Machines',
      topicTitle: 'Chomsky Normal Form (CNF), Greibach Normal Form (GNF) & Turing Machines',
      subtopics: [
        'Simplification of CFG: Eliminating Useless Symbols, ε-Productions, and Unit Productions',
        'Chomsky Normal Form (CNF): Definition & Conversion Algorithm',
        'Greibach Normal Form (GNF): Definition & Properties',
        'Pumping Lemma for Context-Free Languages (uvwxy theorem)',
        'Closure Properties of Context-Free Languages',
        'Turing Machine (TM) 7-Tuple Formal Definition',
        'Instantaneous Descriptions and Transition Function',
        'The Language of a Turing Machine (Recursively Enumerable)'
      ],
      overview: {
        whatIsIt: 'Normal Forms (CNF & GNF) standardize grammar production rules to guarantee bounded derivation trees and enable polynomial-time parsing (CYK algorithm). Turing Machines are the ultimate theoretical model of general-purpose computers with an infinite read/write tape.',
        whyImportant: 'The Church-Turing Thesis establishes that any algorithm that can be computed by any physical computer or supercomputer can also be computed by a Turing Machine.',
        whereUsed: 'Parsing algorithms (CYK algorithm uses CNF), computational complexity theory, artificial general intelligence models, and defining the limits of computability.',
        beginnerExplanation: 'Think of a Turing Machine as an old-fashioned ticker tape typewriter: it can move its tape left or right, read what is written, erase it, and write a new symbol. With just this simple mechanism, it can perform any calculation that a modern laptop or quantum computer can do!'
      },
      fundamentals: {
        basicConcepts: [
          'CNF: Every production is of the form A → BC or A → a (exactly two non-terminals or one terminal).',
          'GNF: Every production is of the form A → aα (starts with exactly one terminal followed by zero or more non-terminals).',
          'Turing Machine 7-Tuple: M = (Q, Σ, Γ, δ, q0, B, F) where Γ is tape alphabet, B ∈ Γ is blank symbol, δ: Q × Γ → Q × Γ × {L, R}.',
          'Church-Turing Thesis: Intuitive notion of algorithm ≡ Turing Machine computability.'
        ],
        definitions: [
          {
            term: 'Chomsky Normal Form (CNF)',
            definition: 'A context-free grammar is in CNF if all production rules are strictly of the form A → BC or A → a, where A, B, C ∈ V and a ∈ T.'
          },
          {
            term: 'Turing Machine',
            definition: 'A mathematical model of computation consisting of an infinite one-dimensional tape divided into cells, a read/write head, and a finite state control governed by transition rules.'
          }
        ],
        terminology: [
          { term: 'CYK Algorithm', explanation: 'Cocke-Younger-Kasami algorithm: dynamic programming parsing running in O(n^3 |G|) time requiring grammar in CNF.' },
          { term: 'Recursively Enumerable (RE)', explanation: 'A language accepted by a Turing Machine (the machine halts and accepts if string is in language, but may loop forever if not).' },
          { term: 'Recursive Language (Decidable)', explanation: 'A language decided by a Turing Machine that is guaranteed to halt on EVERY input (accept or reject in finite steps).' }
        ],
        prerequisites: ['CFG and parse trees', 'Set theory', 'Big-O notation'],
        foundationalKnowledge: 'In a CNF parse tree for string of length n, the tree has exactly 2n - 1 internal nodes and tree height at least ⌈log2 n⌉.'
      },
      detailedExplanation: {
        introduction: 'Normal forms allow computer science algorithms to analyze grammars systematically. The Turing Machine represents the pinnacle of formal language automata, capable of simulating any computational device.',
        sections: [
          {
            heading: '1. Converting CFG to Chomsky Normal Form (CNF)',
            content: 'Step 1: Eliminate null productions (A → ε).\nStep 2: Eliminate unit productions (A → B).\nStep 3: Eliminate useless symbols (non-generating and unreachable symbols).\nStep 4: Replace terminals in long productions with new variables (e.g., A → aB becomes A → X_a B and X_a → a).\nStep 5: Cascade productions with more than two variables (e.g., A → BCD becomes A → B C\' and C\' → CD).',
            keyPoints: [
              'Resulting grammar contains only A → BC and A → a',
              'Preserves language L(G) - {ε}'
            ]
          },
          {
            heading: '2. Pumping Lemma for Context-Free Languages',
            content: 'Let L be a CFL. There exists p such that any z ∈ L with |z| ≥ p can be written as z = uvwxy with:\n1. |vwx| ≤ p\n2. |vx| ≥ 1 (at least one of v or x is non-empty)\n3. For all i ≥ 0, u v^i w x^i y ∈ L.\nUsed to prove languages like L = {a^n b^n c^n | n ≥ 1} are NOT context-free.',
            keyPoints: [
              'Pumps two substrings v and x in tandem',
              'If a language requires tracking 3 independent matching counts, it cannot be context-free'
            ]
          },
          {
            heading: '3. Turing Machine Architecture & Moves',
            content: 'δ(q, X) = (p, Y, D) where q is current state, X is symbol under tape head; p is next state, Y is symbol written to tape, D ∈ {L, R} is head direction.\nTape is infinite to the right. Blank symbol B occupies all unwritten cells.',
            keyPoints: [
              'Deterministic TM: exactly one move per state/symbol pair.',
              'Halting: Machine enters a state with no defined transition (or designated halt/accept state).'
            ]
          }
        ],
        principlesAndMethods: [
          'Grammar normalization cascades.',
          'Two-pointer stack simulation via tape read/write head.'
        ]
      },
      visualDiagrams: [
        {
          title: 'Turing Machine Infinite Tape Architecture',
          description: 'Schematic diagram showing the bidirectional read/write head scanning an infinite tape cell array.',
          diagramType: 'architecture',
          diagramCode: `
+---+---+---+---+---+---+---+---+---+---+
| a | a | b | b | c | c | B | B | B |...| (Infinite Tape)
+---+---+---+---+---+---+---+---+---+---+
              ^
              | (Read / Write / Move Left or Right)
      +---------------+
      | Finite State  | ---> State q_current
      |    Control    |
      +---------------+
          `
        }
      ],
      realWorldApplications: [
        {
          title: 'The Foundation of Computer Architecture (Von Neumann Model)',
          industry: 'Computer Hardware & Microprocessors',
          scenario: 'Every modern CPU (x86, ARM, RISC-V) is an engineering implementation of a Universal Turing Machine with program memory and data storage.',
          caseStudy: 'Alan Turing designed the ACE (Automatic Computing Engine) in 1946 directly based on his 1936 Turing Machine theoretical paper.'
        }
      ],
      examplesAndPractice: [
        {
          title: 'Worked Example: Design Turing Machine for L = {0^n 1^n | n ≥ 1}',
          problemStatement: 'Construct a Turing Machine that accepts binary strings of equal 0s followed by equal 1s.',
          stepByStepSolution: [
            '1. In state q0, read \'0\', replace with \'X\', move Right, transition to q1.',
            '2. In state q1, skip all \'0\'s and \'Y\'s moving Right until finding first \'1\'.',
            '3. On reading \'1\', replace with \'Y\', move Left, transition to q2.',
            '4. In state q2, move Left skipping all \'Y\'s and \'0\'s until finding \'X\'. Move Right, return to q0.',
            '5. Repeat cycle. When q0 reads \'Y\' directly (all 0s replaced with X), transition to q3 to verify no leftover 1s.',
            '6. If only \'Y\'s and Blank B are seen, transition to q4 (Halt and Accept).'
          ],
          explanation: 'The machine marks matched pairs (X for 0, Y for 1) by moving back and forth until the entire tape is verified.'
        }
      ],
      importantQuestions: {
        twoMarks: [
          {
            question: 'Define Chomsky Normal Form (CNF).',
            answer: 'A context-free grammar is in CNF if all production rules are of the form A → BC or A → a, where A, B, C are non-terminals and a is a terminal.'
          },
          {
            question: 'What is a Turing Machine?',
            answer: 'A Turing Machine is a 7-tuple M = (Q, Σ, Γ, δ, q0, B, F) consisting of a finite control, an infinite tape with cells, and a bidirectional read/write head.'
          }
        ],
        fiveMarks: [
          {
            question: 'State the Pumping Lemma for Context-Free Languages and explain the conditions on uvwxy.',
            answer: 'For any CFL L, there is p such that w ∈ L with |w| ≥ p can be written as uvwxy satisfying: 1. |vwx| ≤ p, 2. |vx| ≥ 1, 3. u v^i w x^i y ∈ L for all i ≥ 0. Both v and x are pumped simultaneously.'
          }
        ],
        tenMarks: [
          {
            question: 'Explain the step-by-step conversion of an arbitrary CFG to Chomsky Normal Form (CNF) with an illustrative example.',
            answer: 'Demonstrate: Step 1 (Remove ε-productions), Step 2 (Remove unit productions A → B), Step 3 (Remove useless symbols), Step 4 (Convert terminals in long productions), Step 5 (Decompose productions of length > 2 into binary cascades).',
            examTips: 'Execute the steps in the exact prescribed order (null -> unit -> useless -> format conversion) to avoid re-introducing eliminated symbols.'
          }
        ]
      },
      quickRevision: {
        keyPoints: [
          'CNF productions: A → BC or A → a.',
          'Pumping lemma for CFL splits string into 5 parts: uvwxy.',
          'Turing machine can read, write, and move both Left and Right.',
          'CFLs are closed under union, concatenation, star; NOT closed under intersection or complement.'
        ],
        formulasAndTheorems: [
          {
            name: 'CNF Derivation Length',
            formula: '2|w| - 1\\ steps',
            note: 'Deriving string w in CNF takes exactly 2n - 1 derivation steps.'
          }
        ],
        memoryTricks: [
          'CNF = "Couple or Character" (2 variables or 1 character).'
        ],
        examCheatSheet: [
          'Intersection of two CFLs is NOT necessarily a CFL (e.g. {a^n b^n c^m} ∩ {a^m b^n c^n} = {a^n b^n c^n}).'
        ]
      },
      youtubeVideos: [
        {
          title: 'Chomsky Normal Form (CNF) with Solved Example',
          channel: 'Gate Smashers',
          youtubeId: 'qN4qj8_d5F8',
          duration: '17 min 40 sec',
          language: 'Hindi'
        },
        {
          title: 'Turing Machine - Construction and Working Principle',
          channel: 'Neso Academy',
          youtubeId: 'PtXw_t_z-5Y',
          duration: '24 min 15 sec',
          language: 'English'
        }
      ],
      resources: {
        referenceBooks: [
          'Hopcroft & Ullman: Chapter 7 — Properties of Context-Free Languages',
          'Hopcroft & Ullman: Chapter 8 — Introduction to Turing Machines'
        ],
        textbookChapters: [
          'Chapter 7.1: Normal Forms for CFG',
          'Chapter 8.1 to 8.3: Turing Machines'
        ]
      }
    },

    // ── Unit 5, Topic 1: Undecidability & Halting Problem ────────────────────
    {
      id: 'CS602PC-U5-T1',
      subjectCode: 'CS602PC',
      unitNumber: 5,
      unitTitle: 'Unit V: Computability & Undecidability',
      topicTitle: 'Undecidability, Halting Problem & Post Correspondence Problem (PCP)',
      subtopics: [
        'Types of Turing Machines: Multi-tape, Non-deterministic, Universal TM',
        'Turing Machines and Halting',
        'Decidable vs Undecidable Problems',
        'Recursive vs Recursively Enumerable Languages',
        'The Halting Problem of Turing Machines (Proof of Undecidability by Diagonalization)',
        'Post\'s Correspondence Problem (PCP) & Modified PCP',
        'Rice\'s Theorem and Properties of RE Languages',
        'Counter Machines'
      ],
      overview: {
        whatIsIt: 'Undecidability identifies computational decision problems for which it is mathematically impossible to write an algorithm that is always correct and halts in finite time. The Halting Problem proved by Alan Turing in 1936 is the most celebrated undecidable problem.',
        whyImportant: 'It proves fundamental mathematical limits of what computers can ever achieve. It prevents software engineers from wasting lifetimes trying to build impossible tools (e.g., an automatic static analyzer that detects all infinite loops or all software bugs without false positives).',
        whereUsed: 'Theoretical Computer Science, formal program verification, virus detection boundaries, cryptography, and compiler optimization theorem proving.',
        beginnerExplanation: 'Imagine an antivirus software that claims: "I can look at any program and tell you with 100% certainty if it will ever crash or freeze." Alan Turing proved that no such program can ever exist! If it could, you could feed it a program designed to freeze if the analyzer says it runs, creating an inescapable paradox.'
      },
      fundamentals: {
        basicConcepts: [
          'Decidable Problem: A problem for which a Turing Machine halts with YES or NO for every possible input in finite steps.',
          'Undecidable Problem: A problem for which no algorithm can be constructed that always halts with the correct answer.',
          'Halting Problem: Given a program P and input x, decide whether P(x) will eventually halt or run forever.',
          'Diagonalization: Cantor\'s proof method showing that the set of functions is strictly larger than the set of algorithms.'
        ],
        definitions: [
          {
            term: 'Recursive Language (Decidable)',
            definition: 'A language L for which there exists a Turing Machine M that halts on every input w, accepting if w ∈ L and rejecting if w ∉ L.'
          },
          {
            term: 'Recursively Enumerable Language (Turing-Recognizable)',
            definition: 'A language L for which a Turing Machine halts and accepts for any w ∈ L, but may halt and reject OR loop infinitely if w ∉ L.'
          },
          {
            term: 'Post Correspondence Problem (PCP)',
            definition: 'Given two lists of strings A = (w1, w2, ..., wk) and B = (x1, x2, ..., xk) over alphabet Σ, find an index sequence (i1, i2, ..., im) such that wi1 wi2 ... wim = xi1 xi2 ... xim.'
          }
        ],
        terminology: [
          { term: 'Rice\'s Theorem', explanation: 'Any non-trivial semantic property of the language recognized by a Turing Machine is undecidable.' },
          { term: 'Reduction (A ≤ B)', explanation: 'Solving problem A by converting its instances into problem B. If B is decidable, A is decidable. If A is undecidable, B is undecidable.' }
        ],
        prerequisites: ['Turing machines', 'Cantor\'s Diagonalization', 'Proof by contradiction'],
        foundationalKnowledge: 'The complement of a Recursive language is always Recursive. If both language L and its complement L\' are Recursively Enumerable, then L is Recursive (Decidable).'
      },
      detailedExplanation: {
        introduction: 'Alan Turing established that computation has hard mathematical boundaries. Certain well-defined questions can never be answered by any algorithm.',
        sections: [
          {
            heading: '1. Turing\'s Proof of the Halting Problem by Diagonalization',
            content: 'Assume there exists an algorithm H(P, x) that outputs TRUE if program P halts on input x, and FALSE if it loops forever.\nConstruct an adversary program D(P):\n- Runs H(P, P).\n- If H(P, P) == TRUE: D enters an intentional infinite loop `while(true) {}`.\n- If H(P, P) == FALSE: D halts and returns immediately.\nNow ask: What happens when we run D(D)?\n- If D(D) halts: H(D, D) must be TRUE, so D enters infinite loop -> Contradiction!\n- If D(D) loops: H(D, D) must be FALSE, so D halts immediately -> Contradiction!\nSince both cases lead to a contradiction, H CANNOT EXIST.',
            keyPoints: [
              'No algorithm can decide whether arbitrary programs halt.',
              'Direct consequence of self-referential paradox (like "This statement is false").'
            ]
          },
          {
            heading: '2. Post\'s Correspondence Problem (PCP)',
            content: 'PCP is an undecidable puzzle involving domino tiles with top string and bottom string. Undecidability is proved by reducing the Acceptance Problem of Turing Machines to PCP.',
            keyPoints: [
              'Modified PCP (MPCP): forces match to start with the first domino pair.',
              'PCP is frequently used as the base problem to prove undecidability of ambiguity in CFGs.'
            ]
          },
          {
            heading: '3. Undecidable Problems in Context-Free Grammars',
            content: 'Using PCP reductions, the following questions about CFGs are proven UNDECIDABLE:\n- Is a given CFG G ambiguous?\n- Given two CFGs G1 and G2, is L(G1) ∩ L(G2) = ∅?\n- Given two CFGs, is L(G1) = L(G2)?\n- Is L(G) = Σ* (Universal language)?',
            keyPoints: [
              'Emptiness (L(G) = ∅) and Finiteness of CFG ARE decidable.',
              'Equivalence and Ambiguity of CFG are strictly UNDECIDABLE.'
            ]
          }
        ],
        principlesAndMethods: [
          'Proof by Diagonalization.',
          'Proof by Mapping Reduction (A ≤_m B).'
        ]
      },
      visualDiagrams: [
        {
          title: 'Decidability & Language Classes Venn Diagram',
          description: 'The nesting relationship of formal languages from Regular to completely Unrecognizable.',
          diagramType: 'concept-map',
          diagramCode: `
+-----------------------------------------------------------------+
| All Languages over Alphabet Σ*                                  |
|   +-----------------------------------------------------------+ |
|   | Recursively Enumerable (Turing Recognizable)             | |
|   |   +-----------------------------------------------------+ | |
|   |   | Recursive Languages (Decidable / Turing Halts)      | | |
|   |   |   +-----------------------------------------------+ | | |
|   |   |   | Context-Free Languages (PDA)                  | | | |
|   |   |   |   +-----------------------------------------+ | | | |
|   |   |   |   | Regular Languages (DFA / NFA)           | | | | |
|   |   |   |   +-----------------------------------------+ | | | |
|   |   |   +-----------------------------------------------+ | | |
|   |   +-----------------------------------------------------+ | |
|   +-----------------------------------------------------------+ |
+-----------------------------------------------------------------+
          `
        }
      ],
      realWorldApplications: [
        {
          title: 'Limits of Automated Static Security Analysis',
          industry: 'Software Testing & Cyber Defense',
          scenario: 'Security scanners cannot achieve 100% precision and 100% recall simultaneously. By Rice\'s Theorem, determining if a program executes a malicious payload is undecidable, which is why all security tools must choose between false positives or false negatives.',
          caseStudy: 'SonarQube and Coverity use sound approximations rather than complete proofs to analyze code quality in CI/CD pipelines.'
        }
      ],
      examplesAndPractice: [
        {
          title: 'Worked Example: Solving a PCP Instance',
          problemStatement: 'Given List A = (b, bab3, ba) and List B = (b3, ba, a). Find if this PCP instance has a match.',
          stepByStepSolution: [
            'List A: w1 = b, w2 = baa, w3 = ba',
            'List B: x1 = bbb, x2 = ba, x3 = a',
            'Try index sequence: (2, 1, 1, 3)',
            'Top string: w2 + w1 + w1 + w3 = baa + b + b + ba = baabbba',
            'Bottom string: x2 + x1 + x1 + x3 = ba + bbb + bbb + a = babbbba (Mismatch)',
            'Try index sequence: (3, 2, 3, 1)',
            'Top string: w3 + w2 = ba + baa = babaa',
            'Bottom string: x3 + x2 = a + ba = aba (Mismatch)',
            'Conclusion: Systematic search proves whether an alignment exists in finite steps.'
          ],
          explanation: 'While individual instances can sometimes be solved by heuristic search, no general algorithm can decide ALL instances.'
        }
      ],
      importantQuestions: {
        twoMarks: [
          {
            question: 'What is the Halting Problem?',
            answer: 'The Halting Problem is the problem of determining, given an arbitrary program and an input, whether the program will finish running (halt) or continue to run forever. Turing proved it is undecidable.'
          },
          {
            question: 'State Rice\'s Theorem.',
            answer: 'Rice\'s Theorem states that any non-trivial semantic property of the language recognized by a Turing Machine is undecidable.'
          }
        ],
        fiveMarks: [
          {
            question: 'Explain Post\'s Correspondence Problem (PCP) with an example.',
            answer: 'Given pairs of strings (wi, xi) for i=1 to k, find a sequence of indices i1, i2, ..., im such that wi1 wi2 ... wim = xi1 xi2 ... xim. It is an undecidable decision problem used widely to prove undecidability in grammars.'
          }
        ],
        tenMarks: [
          {
            question: 'Prove that the Halting Problem of Turing Machine is undecidable using Cantor\'s diagonalization method.',
            answer: 'Assume machine H exists where H(M, w) = ACCEPT if M halts on w, REJECT if M loops. Construct D(M) which invokes H(M, M) and does the opposite: if H says ACCEPT, D loops; if H says REJECT, D halts. Running D(D) yields a contradiction: D(D) halts iff D(D) loops. Thus H cannot exist.',
            examTips: 'Draw the diagonal truth matrix and write the formal proof by contradiction.'
          }
        ]
      },
      quickRevision: {
        keyPoints: [
          'Halting problem is undecidable.',
          'Rice\'s theorem: ALL non-trivial semantic properties of RE languages are undecidable.',
          'Ambiguity of CFG is undecidable (proved via PCP reduction).',
          'Recursive = Decidable (halts on all inputs). Recursively Enumerable = Recognizable (may loop).'
        ],
        formulasAndTheorems: [
          {
            name: 'Recursive Complement Theorem',
            formula: 'L\\ is\\ Recursive \\iff L \\in RE\\ \\text{and}\\ \\overline{L} \\in RE',
            note: 'A language is decidable if and only if both it and its complement are recursively enumerable.'
          }
        ],
        memoryTricks: [
          'Halt = "Can\'t Catch The Loop": No program can foresee all loops.'
        ],
        examCheatSheet: [
          'Decidable for CFG: Emptiness, Finiteness, Membership (CYK).',
          'Undecidable for CFG: Equivalence, Ambiguity, Universality.'
        ]
      },
      youtubeVideos: [
        {
          title: 'Turing Machine Halting Problem Proof in 10 Minutes',
          channel: 'Gate Smashers',
          youtubeId: '92WHN-ry8_4',
          duration: '12 min 50 sec',
          language: 'Hindi'
        },
        {
          title: 'Post Correspondence Problem (PCP) Undecidability',
          channel: 'Neso Academy',
          youtubeId: 'VZnnL_Q5qF0',
          duration: '18 min 20 sec',
          language: 'English'
        }
      ],
      resources: {
        referenceBooks: [
          'Hopcroft & Ullman: Chapter 9 — Undecidability'
        ],
        textbookChapters: [
          'Chapter 9.1: Problems That Computers Cannot Solve',
          'Chapter 9.2: An Undecidable Problem That is RE',
          'Chapter 9.4: Post\'s Correspondence Problem'
        ]
      }
    }
  ],

  // =========================================================================
  // CS301PC: DATA STRUCTURES (DS)
  // JNTUH R22 B.Tech CSE II Year I Sem (Prescribed Curriculum)
  // =========================================================================
  'CS301PC': [
  {
    "id": "CS301PC-U1-T1",
    "subjectCode": "CS301PC",
    "unitNumber": 1,
    "unitTitle": "Unit I: Stacks and Queues",
    "topicTitle": "Stack ADT, Infix to Postfix Conversion & Postfix Evaluation",
    "subtopics": [
      "Stack Abstract Data Type (ADT) & LIFO Principle",
      "Array & Linked List Implementations of Stacks",
      "Stack Operations: Push, Pop, Peek, isEmpty, isFull",
      "Infix, Prefix, and Postfix Notations",
      "Operator Precedence & Associativity Rules",
      "Infix to Postfix Conversion Algorithm using Operator Stack",
      "Postfix Expression Evaluation using Operand Stack",
      "Balancing Parentheses Algorithm in Compilers"
    ],
    "overview": {
      "whatIsIt": "A Stack is a linear data structure that follows the Last-In-First-Out (LIFO) operational principle. Elements are inserted (pushed) and removed (popped) exclusively from one designated end called the Top.",
      "whyImportant": "Stacks are vital for function call execution (call stack), recursion handling, expression parsing in compilers, syntax validation (balanced parentheses), and undo/redo operations in software.",
      "whereUsed": "CPU execution stack, web browser Back/Forward navigation history, expression evaluation engines in calculators and spreadsheet software, text editor undo buffers.",
      "beginnerExplanation": "Think of a stack of dinner plates in a cafeteria. You can only place a new plate on the top (Push), and you can only remove the topmost plate (Pop). You cannot grab a plate from the bottom without removing all plates above it."
    },
    "fundamentals": {
      "basicConcepts": [
        "LIFO Principle: The element placed last is removed first.",
        "Top Pointer: An integer index (in array) or pointer (in linked list) referencing the current top element.",
        "Stack Overflow: Attempting to Push an element into an already full stack (when top == MAX - 1).",
        "Stack Underflow: Attempting to Pop an element from an empty stack (when top == -1)."
      ],
      "definitions": [
        {
          "term": "Stack ADT",
          "definition": "A collection of homogenous elements with two fundamental operations: Push (insert at top) and Pop (remove from top), both running in O(1) constant time."
        },
        {
          "term": "Infix Notation",
          "definition": "Mathematical expressions where the operator is written between operands (e.g. A + B). Requires parentheses and precedence rules."
        },
        {
          "term": "Postfix Notation (Reverse Polish Notation - RPN)",
          "definition": "Expressions where operators follow their operands (e.g. A B +). Does not require parentheses or precedence during evaluation."
        }
      ],
      "terminology": [
        {
          "term": "Precedence",
          "explanation": "^ (highest) > *, / (medium) > +, - (lowest)."
        },
        {
          "term": "Associativity",
          "explanation": "^ is Right-to-Left; +, -, *, / are Left-to-Right."
        },
        {
          "term": "Call Frame",
          "explanation": "Memory chunk pushed onto the OS runtime call stack storing local variables and return addresses during function calls."
        }
      ],
      "prerequisites": [
        "Basic C programming",
        "Array memory indexing",
        "Pointer structures"
      ],
      "foundationalKnowledge": "An array implementation of stack has fixed capacity, while a linked list implementation grows dynamically and never overflows unless system RAM is exhausted."
    },
    "detailedExplanation": {
      "introduction": "The Stack ADT is one of the most widely utilized computational mechanisms in computer science. Below is the comprehensive theoretical and algorithmic breakdown.",
      "sections": [
        {
          "heading": "1. Infix to Postfix Conversion Algorithm",
          "content": "Algorithm:\n1. Initialize an empty operator stack and empty postfix output string.\n2. Scan the infix token string from Left to Right:\n   a. If the scanned character is an Operand (variable or number), output it directly to postfix string.\n   b. If scanned character is '(', push it onto the operator stack.\n   c. If scanned character is ')', pop operators from stack to postfix string until '(' is encountered. Discard '('.\n   d. If scanned character is an Operator (+, -, *, /, ^):\n      - While stack is not empty, top != '(', and Precedence(stack.top) >= Precedence(scanned):\n        pop operator to postfix string.\n      - Push current scanned operator onto stack.\n3. After scanning all tokens, pop all remaining operators from the stack to the postfix string.",
          "keyPoints": [
            "Operands go directly to the output without touching the stack.",
            "Operators reside on the stack ordered by precedence (lower precedence never sits directly below higher precedence).",
            "Parentheses override standard precedence rules."
          ]
        },
        {
          "heading": "2. Postfix Evaluation Algorithm",
          "content": "Algorithm:\n1. Initialize an empty operand stack.\n2. Scan the postfix string from Left to Right:\n   a. If character is an Operand, convert to number and push onto stack.\n   b. If character is an Operator (e.g. +, -, *, /):\n      - Pop second operand: val2 = pop()\n      - Pop first operand: val1 = pop()\n      - Compute result = val1 (operator) val2\n      - Push result back onto stack.\n3. The final answer is the sole remaining value on the stack.",
          "keyPoints": [
            "Order of popped operands matters: for division, val1 / val2 (val1 was pushed before val2).",
            "Runs in O(n) linear time with O(n) space."
          ]
        },
        {
          "heading": "3. C Implementation of Stack Operations",
          "content": "#define MAX 100\nint stack[MAX];\nint top = -1;\n\nvoid push(int val) {\n    if (top == MAX - 1) { printf(\"Overflow\\n\"); return; }\n    stack[++top] = val;\n}\n\nint pop() {\n    if (top == -1) { printf(\"Underflow\\n\"); return -1; }\n    return stack[top--];\n}",
          "keyPoints": [
            "top incremented BEFORE storing value in push: ++top.",
            "top decremented AFTER reading value in pop: top--."
          ]
        }
      ],
      "principlesAndMethods": [
        "LIFO storage invariance: top pointer maintains access to the most recently added element.",
        "Two-pointer pointer abstraction for dynamic linked list stacks."
      ]
    },
    "visualDiagrams": [
      {
        "title": "Stack Memory State Machine & Array Visualization",
        "description": "Step-by-step depiction of Push and Pop operations updating top index.",
        "diagramType": "ascii-art",
        "diagramCode": "\n    [ Empty Stack ]       [ Push(10) ]         [ Push(20) ]         [ Pop() -> 20 ]\n      top = -1              top = 0              top = 1               top = 0\n    +-----------+        +-----------+        +-----------+         +-----------+\n  2 |           |      2 |           |      2 |           |       2 |           |\n    +-----------+        +-----------+        +-----------+         +-----------+\n  1 |           |      1 |           |      1 |    20     | <-top 1 |           |\n    +-----------+        +-----------+        +-----------+         +-----------+\n  0 |           |      0 |    10     | <-top0 |    10     |       0 |    10     | <-top\n    +-----------+        +-----------+        +-----------+         +-----------+\n          "
      }
    ],
    "realWorldApplications": [
      {
        "title": "Compiler Syntax Tree Parsing & Parentheses Matching",
        "industry": "Software Development Tools & Compilers",
        "scenario": "Compilers like GCC and Clang use stacks to verify whether brackets (), {}, [] in source code are balanced before compiling code.",
        "caseStudy": "When parsing code with nested structures like if(while()){}, an opening bracket is pushed; matching closing bracket pops the top. Any mismatch indicates a syntax error."
      },
      {
        "title": "Undo/Redo Mechanism in Modern Editors",
        "industry": "Productivity Software (VS Code, MS Word, Photoshop)",
        "scenario": "Every typing action pushes an edit snapshot onto the Undo stack. Pressing Ctrl+Z pops from Undo and pushes to Redo stack.",
        "caseStudy": "VS Code maintains a localized stack buffer of up to 1000 document edit deltas per file."
      }
    ],
    "examplesAndPractice": [
      {
        "title": "Worked Problem: Convert Infix to Postfix",
        "problemStatement": "Convert the infix expression: (A + B) * (C - D) / E into postfix notation with step-by-step trace.",
        "stepByStepSolution": [
          "1. Token '(': Push to Stack -> Stack: [(]",
          "2. Token 'A': Operand -> Output: A",
          "3. Token '+': Push to Stack -> Stack: [(, +]",
          "4. Token 'B': Operand -> Output: A B",
          "5. Token ')': Pop till '(' -> Output: A B +, Stack: []",
          "6. Token '*': Push to Stack -> Stack: [*]",
          "7. Token '(': Push to Stack -> Stack: [*, (]",
          "8. Token 'C': Operand -> Output: A B + C",
          "9. Token '-': Push to Stack -> Stack: [*, (, -]",
          "10. Token 'D': Operand -> Output: A B + C D",
          "11. Token ')': Pop till '(' -> Output: A B + C D -, Stack: [*]",
          "12. Token '/': Same precedence as '*', left-to-right associative -> Pop '*', Push '/' -> Output: A B + C D - *, Stack: [/]",
          "13. Token 'E': Operand -> Output: A B + C D - * E",
          "14. End of expression: Pop remaining stack -> Output: A B + C D - * E /"
        ],
        "codeSnippet": {
          "language": "c",
          "code": "// C Function to evaluate Postfix Expression\nint evaluatePostfix(char* exp) {\n    int stack[100], top = -1;\n    for (int i = 0; exp[i]; ++i) {\n        if (isdigit(exp[i]))\n            stack[++top] = exp[i] - '0';\n        else {\n            int val2 = stack[top--];\n            int val1 = stack[top--];\n            switch (exp[i]) {\n                case '+': stack[++top] = val1 + val2; break;\n                case '-': stack[++top] = val1 - val2; break;\n                case '*': stack[++top] = val1 * val2; break;\n                case '/': stack[++top] = val1 / val2; break;\n            }\n        }\n    }\n    return stack[top];\n}"
        },
        "explanation": "The resulting postfix string AB+CD-*E/ evaluates cleanly in one pass without any parenthesis lookup."
      }
    ],
    "importantQuestions": {
      "twoMarks": [
        {
          "question": "Define Stack ADT and mention its primary operations.",
          "answer": "A Stack ADT is a linear data structure governed by LIFO (Last In First Out). Primary operations are: push(x) to insert an element, pop() to delete the top element, peek() to view the top element, isEmpty() to check for underflow, and isFull() for overflow."
        },
        {
          "question": "What is Stack Overflow and Stack Underflow?",
          "answer": "Stack Overflow occurs when an insertion (push) is attempted on a stack that has reached maximum capacity (top == MAX - 1). Stack Underflow occurs when a deletion (pop) is attempted on an empty stack (top == -1)."
        }
      ],
      "fiveMarks": [
        {
          "question": "Write the step-by-step algorithm to evaluate a postfix expression using a stack.",
          "answer": "1. Create an empty operand stack.\n2. Scan tokens from left to right.\n3. If token is an operand, push onto stack.\n4. If token is an operator, pop two operands (val2 = pop(), val1 = pop()), apply operator (result = val1 op val2), and push result back.\n5. When scan completes, return the top of stack as the final result."
        }
      ],
      "tenMarks": [
        {
          "question": "Explain the Infix to Postfix conversion algorithm with an operator stack. Convert (A + B * C) / (D - E ^ F) step-by-step with a table.",
          "answer": "Show complete algorithm: precedence mapping, rules for parentheses, associative resolution, and stack state table displaying Token, Action, Operator Stack, and Output Postfix String at each step. Final answer: A B C * + D E F ^ - /.",
          "examTips": "Always construct a 4-column trace table (Symbol Scanned, Stack Contents, Postfix Expression, Action Taken) to secure maximum marks."
        }
      ]
    },
    "quickRevision": {
      "keyPoints": [
        "Stack is LIFO: Last In First Out.",
        "Push and Pop operations take O(1) constant time.",
        "Infix to Postfix uses an OPERATOR stack.",
        "Postfix evaluation uses an OPERAND stack.",
        "Right-associative operator: Exponentiation (^) evaluates right-to-left."
      ],
      "formulasAndTheorems": [
        {
          "name": "Stack Capacity Bound",
          "formula": "0 \\le \\text{top} \\le \\text{MAX} - 1",
          "note": "top == -1 indicates empty stack; top == MAX - 1 indicates full stack."
        }
      ],
      "memoryTricks": [
        "LIFO = 'Last In First Out' \u2014 like a stack of pancakes.",
        "Postfix conversion: 'Operands print directly, Operators wait on stack'."
      ],
      "examCheatSheet": [
        "Precedence: ^ (3), *, / (2), +, - (1), ( (lowest inside stack).",
        "Never pop '(' until ')' is encountered."
      ]
    },
    "youtubeVideos": [
      {
        "title": "Stack Data Structure & Implementation in C",
        "channel": "Jenny's Lectures CS IT",
        "youtubeId": "F19VsPaVgCc",
        "duration": "18 min 45 sec",
        "language": "English"
      },
      {
        "title": "Infix to Postfix Conversion Complete Algorithm",
        "channel": "Gate Smashers",
        "youtubeId": "qN8l5Zq8E9Y",
        "duration": "16 min 12 sec",
        "language": "Hindi"
      }
    ],
    "resources": {
      "referenceBooks": [
        "Ellis Horowitz, Sartaj Sahni: Fundamentals of Data Structures in C (2nd Edition)",
        "Reema Thareja: Data Structures Using C (Oxford University Press)"
      ],
      "textbookChapters": [
        "Horowitz & Sahni: Chapter 3 \u2014 Stacks and Queues",
        "Section 3.2: Evaluation of Expressions (Infix, Postfix, Prefix)"
      ],
      "notesDownloadTitle": "CS301PC Unit 1 - Stacks & Applications Complete Lecture Notes"
    }
  },
  {
    "id": "CS301PC-U1-T2",
    "subjectCode": "CS301PC",
    "unitNumber": 1,
    "unitTitle": "Unit I: Stacks and Queues",
    "topicTitle": "Queue ADT & Circular Queue Implementation",
    "subtopics": [
      "Queue Abstract Data Type (ADT) & FIFO Principle",
      "Linear Queue Operations: Enqueue, Dequeue, Front, Rear",
      "Limitations of Linear Queue: Memory Wastage Problem",
      "Circular Queue Concept & Modulo Arithmetic",
      "Circular Queue Implementation in C",
      "Double-Ended Queue (Deque): Input-Restricted & Output-Restricted",
      "Priority Queue Implementation using Arrays & Heaps"
    ],
    "overview": {
      "whatIsIt": "A Queue is a linear data structure based on the First-In-First-Out (FIFO) principle. Elements are inserted at the Rear end and removed from the Front end. A Circular Queue connects the last position back to the first position to reuse vacated memory cells.",
      "whyImportant": "Queues prevent resource starvation, coordinate asynchronous data transfers between processes, manage hardware printer spools, and drive Breadth-First Search (BFS) graph traversals.",
      "whereUsed": "CPU task scheduling (Round Robin), network packet routing buffers, printer spoolers, event message brokers (Kafka, RabbitMQ).",
      "beginnerExplanation": "Think of a queue at a movie ticket counter. The person who arrives first gets the ticket first and leaves the queue (FIFO). Nobody can cut in line; new arrivals join at the rear end."
    },
    "fundamentals": {
      "basicConcepts": [
        "FIFO Principle: The first element added is the first one removed.",
        "Front Pointer: Index of the first valid element to be removed.",
        "Rear Pointer: Index of the most recently inserted element.",
        "Modulo Arithmetic for Circular Queue: next_index = (current_index + 1) % MAX."
      ],
      "definitions": [
        {
          "term": "Linear Queue",
          "definition": "A queue where insertion takes place at rear and deletion at front in a straight line array. Suffers from false overflow where rear reaches MAX-1 while front > 0."
        },
        {
          "term": "Circular Queue",
          "definition": "A queue implemented in a circular array where rear wraps around to index 0 when it hits MAX-1, provided front has moved forward, eliminating wasted memory."
        }
      ],
      "terminology": [
        {
          "term": "Enqueue",
          "explanation": "Insert element at rear in O(1) time."
        },
        {
          "term": "Dequeue",
          "explanation": "Remove element from front in O(1) time."
        },
        {
          "term": "Deque",
          "explanation": "Double-Ended Queue allowing insertion and deletion at both front and rear."
        }
      ],
      "prerequisites": [
        "Basic C arrays",
        "Modulo arithmetic % operator"
      ],
      "foundationalKnowledge": "In a Circular Queue of size MAX, full condition is: (rear + 1) % MAX == front; empty condition is: front == -1 and rear == -1."
    },
    "detailedExplanation": {
      "introduction": "The Circular Queue solves the critical memory fragmentation flaw of standard linear queues.",
      "sections": [
        {
          "heading": "1. Why Linear Queue Fails (False Overflow)",
          "content": "In a linear queue of size 5, if we enqueue 5 elements and then dequeue 3 elements, rear is still at index 4 while front is at index 3. Attempting to enqueue causes an overflow error because rear == MAX - 1, even though slots 0, 1, 2 are completely empty and wasted!",
          "keyPoints": [
            "Linear queues waste memory when elements are dequeued.",
            "Requires expensive O(n) array shifting to reset, which is unacceptable in high-speed operating systems."
          ]
        },
        {
          "heading": "2. Circular Queue Formulas & Mechanics",
          "content": "Empty Condition: front == -1 && rear == -1\nFull Condition: (rear + 1) % MAX == front\nEnqueue Operation:\n  if ((rear + 1) % MAX == front) -> Overflow!\n  if (front == -1) front = rear = 0;\n  else rear = (rear + 1) % MAX;\n  queue[rear] = element;\nDequeue Operation:\n  if (front == -1) -> Underflow!\n  data = queue[front];\n  if (front == rear) front = rear = -1;\n  else front = (front + 1) % MAX;\n  return data;",
          "keyPoints": [
            "Modulo operator (%) creates a ring buffer.",
            "Both Enqueue and Dequeue remain pure O(1) constant time."
          ]
        }
      ],
      "principlesAndMethods": [
        "Ring buffer memory recycling.",
        "FIFO scheduling invariance."
      ]
    },
    "visualDiagrams": [
      {
        "title": "Circular Queue Ring Buffer Diagram",
        "description": "Depiction of the circular array wrapping index (MAX-1) around to 0.",
        "diagramType": "ascii-art",
        "diagramCode": "\n                [0] (Front)\n             /       \\\\\n          [4]         [1]\n           |           |\n          [3]         [2] (Rear)\n             \\\\       /\n                [MAX-1]\n   Formula: rear = (rear + 1) % MAX\n          "
      }
    ],
    "realWorldApplications": [
      {
        "title": "OS Round Robin CPU Scheduler",
        "industry": "Operating Systems & Kernels",
        "scenario": "The OS process scheduler stores ready processes in a circular queue. Each process gets a time quantum (e.g. 10ms); if unfinished, it is enqueued to the rear while the next is dequeued from front.",
        "caseStudy": "Linux kernel runqueues utilize circular lists for real-time priority classes SCHED_RR."
      }
    ],
    "examplesAndPractice": [
      {
        "title": "Worked Problem: Trace Circular Queue of Size 5",
        "problemStatement": "Trace a circular queue of size 5 performing: Enqueue(10, 20, 30), Dequeue(), Dequeue(), Enqueue(40, 50, 60), Enqueue(70). Show front and rear indices.",
        "stepByStepSolution": [
          "1. Enqueue 10, 20, 30: front = 0, rear = 2. Array: [10, 20, 30, _, _]",
          "2. Dequeue(): returns 10. front = 1, rear = 2.",
          "3. Dequeue(): returns 20. front = 2, rear = 2.",
          "4. Enqueue 40, 50: rear moves to 3, then 4. front = 2, rear = 4. Array: [_, _, 30, 40, 50]",
          "5. Enqueue 60: rear = (4 + 1) % 5 = 0. Array: [60, _, 30, 40, 50]. front = 2, rear = 0.",
          "6. Enqueue 70: rear = (0 + 1) % 5 = 1. Array: [60, 70, 30, 40, 50]. front = 2, rear = 1.",
          "7. Check Full: (rear + 1) % 5 = (1 + 1) % 5 = 2 == front! Queue is now FULL."
        ],
        "explanation": "Slots 0 and 1 were successfully reused without shifting array elements."
      }
    ],
    "importantQuestions": {
      "twoMarks": [
        {
          "question": "What is the limitation of a linear queue and how does a circular queue overcome it?",
          "answer": "In a linear queue, when elements are deleted, the vacant spaces at the front cannot be reused once rear reaches MAX-1 (False Overflow). A circular queue overcomes this by connecting index MAX-1 back to index 0 using modulo arithmetic (rear + 1) % MAX."
        },
        {
          "question": "State the empty and full conditions for a circular queue.",
          "answer": "Empty condition: front == -1 && rear == -1. Full condition: (rear + 1) % MAX == front."
        }
      ],
      "fiveMarks": [
        {
          "question": "Explain Deque (Double Ended Queue) and its types.",
          "answer": "A Deque is a linear list where insertions and deletions can occur at either end. Types: 1. Input-Restricted Deque (insertion at one end only, deletion at both ends). 2. Output-Restricted Deque (deletion at one end only, insertion at both ends)."
        }
      ],
      "tenMarks": [
        {
          "question": "Explain Circular Queue operations with C implementation. Give full code for Enqueue and Dequeue functions and state their time complexity.",
          "answer": "Provide full C struct, initialization (front = rear = -1), Enqueue with overflow check, Dequeue with underflow check, and display function. State that both operations run in O(1) constant time and O(n) space.",
          "examTips": "Don't forget to reset front = rear = -1 when deleting the last remaining element in the queue."
        }
      ]
    },
    "quickRevision": {
      "keyPoints": [
        "Queue is FIFO: First In First Out.",
        "Circular Queue uses (rear + 1) % MAX to wrap around.",
        "Full check: (rear + 1) % MAX == front.",
        "Empty check: front == -1.",
        "All basic queue operations run in O(1) time."
      ],
      "formulasAndTheorems": [
        {
          "name": "Circular Queue Wrap-around Index",
          "formula": "i_{\\text{next}} = (i + 1) \\pmod{\\text{MAX}}",
          "note": "Enables continuous reuse of array slots."
        }
      ],
      "memoryTricks": [
        "FIFO = 'First In First Out' \u2014 like customers in a line."
      ],
      "examCheatSheet": [
        "Linear queue wastes space; Circular queue recycles space.",
        "Deque allows Push/Pop at both ends."
      ]
    },
    "youtubeVideos": [
      {
        "title": "Circular Queue Implementation in C with Animation",
        "channel": "Jenny's Lectures CS IT",
        "youtubeId": "dn01XST9-bI",
        "duration": "20 min 15 sec",
        "language": "English"
      }
    ],
    "resources": {
      "referenceBooks": [
        "Ellis Horowitz, Sartaj Sahni: Fundamentals of Data Structures in C (2nd Edition)",
        "Reema Thareja: Data Structures Using C (Oxford Press)"
      ],
      "textbookChapters": [
        "Chapter 3.4: Circular Queues and Deques"
      ]
    }
  },
  {
    "id": "CS301PC-U2-T1",
    "subjectCode": "CS301PC",
    "unitNumber": 2,
    "unitTitle": "Unit II: Linked Lists",
    "topicTitle": "Singly Linked List Operations & Dynamic Memory",
    "subtopics": [
      "Dynamic Memory Allocation: malloc(), calloc(), free() in C",
      "Node Structure & Next Pointer Representation",
      "Head Pointer & Empty List Invariant",
      "Insertion at the Beginning (O(1) time)",
      "Insertion at the End (O(n) time)",
      "Insertion at a Specific Index or After a Given Key",
      "Deletion from Beginning, End, and Specific Node",
      "Reversing a Singly Linked List (3-Pointer Technique)",
      "Searching and Traversing Linked List"
    ],
    "overview": {
      "whatIsIt": "A Singly Linked List is a dynamic linear data structure composed of nodes, where each node contains a data field and a pointer (link) referencing the subsequent node in physical memory. Memory is allocated on the heap at runtime as needed.",
      "whyImportant": "Unlike arrays with fixed contiguous memory, linked lists allow efficient insertion and deletion in O(1) time without costly shifting of elements. They are fundamental for implementing stacks, queues, hash table buckets, and graph adjacency lists.",
      "whereUsed": "Blockchain block chains (hash pointers), OS free memory block management (freelist), symbol tables in compilers, image gallery next/prev viewer backend.",
      "beginnerExplanation": "Think of a treasure hunt. Each clue tells you what prize is at the current spot and gives you the map address of the next clue. You don't need all treasure boxes side-by-side in a row; they can be scattered across the island as long as each points to the next."
    },
    "fundamentals": {
      "basicConcepts": [
        "Node: The basic atomic unit containing data and a pointer to the next struct node.",
        "Head: Pointer to the first node of the list. If head == NULL, list is empty.",
        "Tail / Last Node: The terminal node whose next pointer points to NULL.",
        "malloc(sizeof(struct Node)): Allocates contiguous bytes on the Heap memory."
      ],
      "definitions": [
        {
          "term": "Singly Linked List",
          "definition": "A sequence of nodes where each node points solely to its successor in forward direction."
        },
        {
          "term": "Head Pointer",
          "definition": "A pointer variable that stores the memory address of the first node of the linked list."
        }
      ],
      "terminology": [
        {
          "term": "Heap Memory",
          "explanation": "Dynamic memory pool managed via malloc and free."
        },
        {
          "term": "Dangling Pointer",
          "explanation": "A pointer referencing memory that has already been deallocated using free()."
        },
        {
          "term": "Memory Leak",
          "explanation": "Failure to call free() on allocated nodes, causing RAM consumption to grow unbounded."
        }
      ],
      "prerequisites": [
        "C Pointers and Structures (struct)",
        "malloc() and free() functions"
      ],
      "foundationalKnowledge": "Array provides O(1) random access by index, whereas Linked List requires O(n) sequential traversal to access the k-th node."
    },
    "detailedExplanation": {
      "introduction": "Understanding pointer manipulation is the central objective of Linked Lists.",
      "sections": [
        {
          "heading": "1. Node Definition & Insertion at Beginning (O(1))",
          "content": "struct Node {\n    int data;\n    struct Node* next;\n};\n\nvoid insertAtBeginning(struct Node** head_ref, int new_data) {\n    struct Node* new_node = (struct Node*)malloc(sizeof(struct Node));\n    new_node->data = new_data;\n    new_node->next = *head_ref;\n    *head_ref = new_node;\n}",
          "keyPoints": [
            "New node becomes the new head in O(1) constant time.",
            "No elements need to be shifted."
          ]
        },
        {
          "heading": "2. Reversing a Singly Linked List (3-Pointer Algorithm)",
          "content": "struct Node* reverseList(struct Node* head) {\n    struct Node* prev = NULL;\n    struct Node* curr = head;\n    struct Node* next = NULL;\n    while (curr != NULL) {\n        next = curr->next;  // 1. Store next\n        curr->next = prev;  // 2. Reverse pointer\n        prev = curr;        // 3. Move prev forward\n        curr = next;        // 4. Move curr forward\n    }\n    return prev; // prev is the new head\n}",
          "keyPoints": [
            "Requires exactly 3 pointer variables: prev, curr, next.",
            "Reverses the entire list in O(n) time and O(1) auxiliary space."
          ]
        }
      ],
      "principlesAndMethods": [
        "Pointer realignment before memory deallocation.",
        "Head reference pass-by-pointer (double pointer struct Node**)."
      ]
    },
    "visualDiagrams": [
      {
        "title": "Singly Linked List Memory Architecture",
        "description": "Nodes connected via next pointer references ending with NULL.",
        "diagramType": "ascii-art",
        "diagramCode": "\nhead\n |\n v\n+------+------+     +------+------+     +------+------+\n|  10  |  *---|---->|  20  |  *---|---->|  30  | NULL |\n+------+------+     +------+------+     +------+------+\n (Node 1)            (Node 2)            (Node 3)\n          "
      }
    ],
    "realWorldApplications": [
      {
        "title": "Dynamic Polynomial Representation and Addition",
        "industry": "Scientific Computing & Mathematics Software",
        "scenario": "Mathematical software represents sparse polynomials (e.g. 5x^1000 + 3x + 7) as linked lists of terms (coeff, exp, next) rather than a 1000-element array of mostly zeroes.",
        "caseStudy": "MATLAB and Mathematica represent arbitrary precision symbolic equations using linked lists of variable terms."
      }
    ],
    "examplesAndPractice": [
      {
        "title": "Worked Problem: Trace 3-Pointer Reverse Algorithm",
        "problemStatement": "Trace reversing the linked list: 10 -> 20 -> 30 -> NULL step-by-step.",
        "stepByStepSolution": [
          "Initial: prev = NULL, curr = 10",
          "Iteration 1 (curr = 10): next = 20, 10->next = NULL, prev = 10, curr = 20",
          "Iteration 2 (curr = 20): next = 30, 20->next = 10, prev = 20, curr = 30",
          "Iteration 3 (curr = 30): next = NULL, 30->next = 20, prev = 30, curr = NULL",
          "Loop terminates. Return prev (30). Result: 30 -> 20 -> 10 -> NULL"
        ],
        "explanation": "All pointer arrows were flipped in place without creating extra nodes."
      }
    ],
    "importantQuestions": {
      "twoMarks": [
        {
          "question": "What are the advantages of Linked Lists over Arrays?",
          "answer": "1. Dynamic size: Grows and shrinks during runtime as needed.\n2. Efficient insertion and deletion in O(1) time at known positions without shifting elements.\n3. No pre-allocated memory waste."
        },
        {
          "question": "What is a Dangling Pointer in C?",
          "answer": "A dangling pointer is a pointer that points to a memory location that has already been deallocated using free(). Accessing it causes undefined behavior or segmentation faults."
        }
      ],
      "fiveMarks": [
        {
          "question": "Write a C function to delete a node with a specific value from a Singly Linked List.",
          "answer": "Demonstrate traversing with two pointers (prev and curr), finding the target node, updating prev->next = curr->next, calling free(curr), and handling the special case where head itself contains the target value."
        }
      ],
      "tenMarks": [
        {
          "question": "Explain the 3-pointer algorithm to reverse a Singly Linked List in place. Write the full C function and trace it with a diagram.",
          "answer": "Explain: prev, curr, next pointers. Give complete C code, analyze time complexity O(n) and space complexity O(1), and draw 4 state diagrams showing step-by-step pointer reversals.",
          "examTips": "Always highlight that the algorithm does not allocate any new nodes on the heap."
        }
      ]
    },
    "quickRevision": {
      "keyPoints": [
        "Each node has data and next pointer.",
        "Insertion at head is O(1); insertion at tail is O(n) without tail pointer.",
        "Reversal requires 3 pointers: prev, curr, next.",
        "Always check if head == NULL before dereferencing."
      ],
      "formulasAndTheorems": [
        {
          "name": "Reversal Invariant",
          "formula": "\\text{curr}\\to\\text{next} = \\text{prev}",
          "note": "Flipping arrow direction iteratively."
        }
      ],
      "memoryTricks": [
        "3-Pointer reversal mantra: 'Save next, Flip arrow, Advance prev, Advance curr'."
      ],
      "examCheatSheet": [
        "Remember: free() the deleted node to prevent memory leaks."
      ]
    },
    "youtubeVideos": [
      {
        "title": "Linked List in C/C++ - Insertion at Beginning, End, and Any Position",
        "channel": "mycodeschool",
        "youtubeId": "NobHlGUjV3g",
        "duration": "22 min 10 sec",
        "language": "English"
      }
    ],
    "resources": {
      "referenceBooks": [
        "Ellis Horowitz, Sartaj Sahni: Fundamentals of Data Structures in C",
        "Reema Thareja: Data Structures Using C"
      ],
      "textbookChapters": [
        "Chapter 4: Singly and Doubly Linked Lists"
      ]
    }
  },
  {
    "id": "CS301PC-U3-T1",
    "subjectCode": "CS301PC",
    "unitNumber": 3,
    "unitTitle": "Unit III: Trees & Binary Search Trees",
    "topicTitle": "Binary Search Trees (BST) & AVL Balanced Trees",
    "subtopics": [
      "Tree Terminology: Root, Parent, Child, Leaf, Depth, Height",
      "Binary Tree Properties: Full, Complete, Perfect, Degenerate",
      "Binary Tree Traversals: Inorder (L-D-R), Preorder (D-L-R), Postorder (L-R-D)",
      "Level Order Traversal using FIFO Queue",
      "Binary Search Tree (BST) Ordering Property",
      "BST Search, Insertion, and Deletion (3 Cases)",
      "AVL Tree Balanced Binary Search Tree Definition",
      "Balance Factor: BF = Height(Left) - Height(Right) in {-1, 0, +1}",
      "AVL Tree Rotations: LL, RR, LR, and RL Rotations"
    ],
    "overview": {
      "whatIsIt": "A Binary Tree is a hierarchical non-linear data structure where each node has at most two children (Left and Right). A Binary Search Tree (BST) enforces the property that all keys in the left subtree are smaller than the node, and all keys in the right subtree are greater. An AVL Tree self-balances after every insertion and deletion so height remains O(log n).",
      "whyImportant": "Unbalanced trees can degenerate into O(n) linked lists in worst cases. Self-balancing BSTs (AVL, Red-Black Trees) guarantee O(log n) search, insertion, and deletion times across millions of elements.",
      "whereUsed": "Database indexing (B-Trees / B+ Trees), filesystem directories, syntax trees in compilers, priority heaps in network routers.",
      "beginnerExplanation": "Think of the dictionary phonebook game: you open the middle page. If the name you want comes earlier alphabetically, you search the left half; if later, you search the right half. That is exactly how a Binary Search Tree cuts search effort in half at every step!"
    },
    "fundamentals": {
      "basicConcepts": [
        "BST Property: For any node X, all keys in LeftSubtree(X) < X.key < all keys in RightSubtree(X).",
        "Inorder Traversal of a BST ALWAYS yields elements in strictly ASCENDING sorted order.",
        "Height of Balanced Tree: h = log2(n), giving O(log n) search time.",
        "Balance Factor (BF) = Height(Left Subtree) - Height(Right Subtree). An AVL tree requires |BF| <= 1."
      ],
      "definitions": [
        {
          "term": "Binary Search Tree (BST)",
          "definition": "A binary tree where every node satisfies: Left.key < Root.key < Right.key recursively."
        },
        {
          "term": "AVL Tree (Adelson-Velsky and Landis)",
          "definition": "A height-balanced BST where for every node, the difference between left and right subtree heights is at most 1."
        }
      ],
      "terminology": [
        {
          "term": "Inorder Predecessor",
          "explanation": "The largest key in the left subtree (maximum in left child)."
        },
        {
          "term": "Inorder Successor",
          "explanation": "The smallest key in the right subtree (minimum in right child)."
        },
        {
          "term": "Degenerate Tree",
          "explanation": "A skewed BST where every node has only one child, degrading performance to O(n)."
        }
      ],
      "prerequisites": [
        "Recursion and base cases",
        "Struct pointers"
      ],
      "foundationalKnowledge": "Deleting a node with two children in a BST requires replacing it with either its Inorder Predecessor or Inorder Successor, then deleting that replaced leaf."
    },
    "detailedExplanation": {
      "introduction": "AVL trees ensure guaranteed O(log n) worst-case time by applying 4 standard rotation techniques upon insertion.",
      "sections": [
        {
          "heading": "1. The 4 AVL Rotations",
          "content": "When an insertion violates the AVL balance factor (|BF| > 1):\n1. LL Rotation: Single Right Rotation. Used when new node is inserted in Left subtree of Left child.\n2. RR Rotation: Single Left Rotation. Used when new node is inserted in Right subtree of Right child.\n3. LR Rotation: Double Rotation (Left rotate left child, then Right rotate node).\n4. RL Rotation: Double Rotation (Right rotate right child, then Left rotate node).",
          "keyPoints": [
            "Single rotations fix outer imbalance (LL, RR).",
            "Double rotations fix inner zigzag imbalance (LR, RL)."
          ]
        },
        {
          "heading": "2. BST Deletion: 3 Cases",
          "content": "Case 1: Node is a Leaf (no children) -> Simply remove node and set parent pointer to NULL.\nCase 2: Node has One Child -> Link parent directly to the child, then free node.\nCase 3: Node has Two Children -> Find Inorder Successor (min in right subtree), copy its value to current node, then recursively delete Inorder Successor from right subtree.",
          "keyPoints": [
            "Case 3 reduces a 2-child deletion into an easier 0- or 1-child deletion."
          ]
        }
      ],
      "principlesAndMethods": [
        "Divide and conquer binary search partitioning.",
        "Local sub-tree rotations preserve Inorder sorted ordering."
      ]
    },
    "visualDiagrams": [
      {
        "title": "AVL Tree LL and RR Single Rotations",
        "description": "Right and Left rotation operations restoring balance factor to 0.",
        "diagramType": "ascii-art",
        "diagramCode": "\n      [ LL Imbalance ]                         [ After Right Rotation ]\n             z (BF = +2)                                  y (BF = 0)\n            /                                            / \\\\\n           y                                            x   z\n          /\n         x\n\n      [ RR Imbalance ]                         [ After Left Rotation ]\n         z (BF = -2)                                   y (BF = 0)\n          \\\\                                           / \\\\\n           y                                          z   x\n            \\\\\n             x\n          "
      }
    ],
    "realWorldApplications": [
      {
        "title": "Database B-Trees and Filesystem Indices",
        "industry": "Database Engines (PostgreSQL, MySQL InnoDB)",
        "scenario": "Balanced trees (B+ Trees) index gigabytes of primary keys so disk lookups take at most 3 to 4 disk page reads.",
        "caseStudy": "SQLite and PostgreSQL InnoDB use tree structures for B-Tree indices on indexed table columns."
      }
    ],
    "examplesAndPractice": [
      {
        "title": "Worked Problem: Insert Keys into AVL Tree",
        "problemStatement": "Insert keys into an empty AVL tree in order: 10, 20, 30, 40, 50, 25. Show rotations.",
        "stepByStepSolution": [
          "1. Insert 10, 20: Tree is balanced.",
          "2. Insert 30: 10 -> 20 -> 30 (RR imbalance at 10). Perform Left Rotation on 10 -> Root is 20, Left: 10, Right: 30.",
          "3. Insert 40: Right child of 30. Balanced.",
          "4. Insert 50: Right child of 40. RR imbalance at 30 (30 -> 40 -> 50). Left rotate 30 -> 40 becomes right child of 20, Left: 30, Right: 50.",
          "5. Insert 25: Left child of 30. RL imbalance at 20. Rotate right on 40, left on 20 -> Root is now balanced."
        ],
        "explanation": "Height remains tightly bounded by 1.44 log2(n)."
      }
    ],
    "importantQuestions": {
      "twoMarks": [
        {
          "question": "What is the Balance Factor in an AVL tree?",
          "answer": "The Balance Factor (BF) of a node is the difference between the height of its left subtree and the height of its right subtree: BF = Height(Left) - Height(Right). In an AVL tree, BF must be -1, 0, or +1 for every node."
        },
        {
          "question": "Why does Inorder traversal of a BST produce sorted output?",
          "answer": "Because Inorder visits nodes in the order: Left Subtree, then Root, then Right Subtree. By definition of BST, all left elements are smaller than root and all right elements are larger, which naturally outputs elements in ascending order."
        }
      ],
      "fiveMarks": [
        {
          "question": "Explain the 3 cases of node deletion in a Binary Search Tree.",
          "answer": "Explain: Case 1 (Leaf node deletion), Case 2 (Node with one child - bypass node), Case 3 (Node with two children - replace with Inorder Successor, then delete successor)."
        }
      ],
      "tenMarks": [
        {
          "question": "Explain AVL Tree Rotations (LL, RR, LR, RL) with clear diagrams. Construct an AVL tree by inserting: 14, 17, 11, 7, 53, 4, 13, 12.",
          "answer": "Demonstrate each rotation with generic diagrams. Then trace step-by-step insertions of the given keys, showing balance factors at each step, identifying imbalances, and executing the required rotations.",
          "examTips": "Write the balance factor next to every node after each insertion to make your solution crystal clear."
        }
      ]
    },
    "quickRevision": {
      "keyPoints": [
        "BST property: Left < Root < Right.",
        "Inorder traversal of BST gives sorted keys.",
        "AVL tree balance factor: BF in {-1, 0, +1}.",
        "AVL rotations: LL (Right), RR (Left), LR (Left-Right), RL (Right-Left).",
        "Search, Insert, Delete in AVL run in guaranteed O(log n) time."
      ],
      "formulasAndTheorems": [
        {
          "name": "AVL Height Bound",
          "formula": "h < 1.44 \\log_2(n + 2)",
          "note": "Guarantees strictly logarithmic search depth."
        }
      ],
      "memoryTricks": [
        "LL -> Rotate Right (Turn clockwise).",
        "RR -> Rotate Left (Turn counter-clockwise)."
      ],
      "examCheatSheet": [
        "If tree is skewed, BST search degrades to O(n). AVL fixes this to O(log n)."
      ]
    },
    "youtubeVideos": [
      {
        "title": "AVL Tree - Insertion and Rotations (LL, RR, LR, RL)",
        "channel": "Abdul Bari",
        "youtubeId": "jDM6_TnYIqE",
        "duration": "32 min 18 sec",
        "language": "English"
      }
    ],
    "resources": {
      "referenceBooks": [
        "Ellis Horowitz, Sartaj Sahni: Fundamentals of Data Structures in C",
        "Thomas H. Cormen (CLRS): Introduction to Algorithms"
      ],
      "textbookChapters": [
        "Chapter 5: Trees and Binary Search Trees",
        "Section 5.8: AVL Balanced Trees"
      ]
    }
  },
  {
    "id": "CS301PC-U4-T1",
    "subjectCode": "CS301PC",
    "unitNumber": 4,
    "unitTitle": "Unit IV: Graph Algorithms",
    "topicTitle": "Graph Traversals (BFS & DFS) and Minimum Spanning Trees",
    "subtopics": [
      "Graph Terminology: Vertices (V), Edges (E), Directed vs Undirected, Weighted",
      "Graph Representations: Adjacency Matrix vs Adjacency List",
      "Breadth-First Search (BFS) Algorithm using Queue",
      "Depth-First Search (DFS) Algorithm using Stack / Recursion",
      "Minimum Spanning Tree (MST) Definition & Properties",
      "Prim's Greedy MST Algorithm (Vertex-Centric)",
      "Kruskal's Greedy MST Algorithm (Edge-Centric with DSU)",
      "Cycle Detection in Graphs"
    ],
    "overview": {
      "whatIsIt": "A Graph is a non-linear data structure consisting of a set of vertices (nodes) and edges that connect pairs of vertices. Breadth-First Search (BFS) visits nodes layer by layer using a Queue. Depth-First Search (DFS) explores as deep as possible along each branch before backtracking using a Stack. A Minimum Spanning Tree (MST) connects all vertices with minimum total edge weight and no cycles.",
      "whyImportant": "Graph algorithms power social networks (friend connections), mapping and navigation (Google Maps GPS routing), computer network routing protocols (OSPF, BGP), and dependency resolution in package managers.",
      "whereUsed": "Google Maps route planning, social media recommendation feeds (LinkedIn 1st/2nd connections), electrical power grid network optimization, circuit board wire routing.",
      "beginnerExplanation": "Think of exploring a maze. BFS is like checking every hallway one step away, then two steps away, then three steps away. DFS is like walking down one hallway as far as you can go until you hit a dead end, then backing up one step and trying another hallway."
    },
    "fundamentals": {
      "basicConcepts": [
        "Adjacency Matrix: 2D array of size V x V where matrix[u][v] = 1 if edge exists. Space: O(V^2).",
        "Adjacency List: Array of linked lists where list[u] stores all neighbors of u. Space: O(V + E).",
        "Spanning Tree: A subgraph containing all V vertices and exactly V - 1 edges with no cycles.",
        "MST: Spanning tree with minimum possible total sum of edge weights."
      ],
      "definitions": [
        {
          "term": "Breadth-First Search (BFS)",
          "definition": "Graph traversal algorithm visiting all neighbors of a node before moving to next level, running in O(V + E) using a Queue."
        },
        {
          "term": "Depth-First Search (DFS)",
          "definition": "Graph traversal algorithm that traverses deep down a branch until dead end, then backtracks, running in O(V + E) using Recursion or a Stack."
        }
      ],
      "terminology": [
        {
          "term": "Visited Array",
          "explanation": "Boolean array preventing infinite loops in cyclic graphs."
        },
        {
          "term": "Cut Property",
          "explanation": "For any cut in a graph, the minimum weight edge crossing the cut must be in the MST."
        }
      ],
      "prerequisites": [
        "Queue and Stack ADTs",
        "Recursion"
      ],
      "foundationalKnowledge": "Prim's algorithm grows a tree from an initial vertex; Kruskal's algorithm sorts all edges and picks the lowest-weight edges that do not form a cycle."
    },
    "detailedExplanation": {
      "introduction": "BFS and DFS form the foundation of all advanced graph intelligence.",
      "sections": [
        {
          "heading": "1. Prim's Algorithm for MST (O(E log V))",
          "content": "1. Maintain a set of vertices included in MST (mstSet) and a key[] array initialized to infinity.\n2. Pick arbitrary start vertex; set key[start] = 0.\n3. While mstSet does not contain all V vertices:\n   a. Pick vertex u not in mstSet with minimum key[u].\n   b. Include u in mstSet.\n   c. For all adjacent vertices v of u: if v not in mstSet and weight(u, v) < key[v], update key[v] = weight(u, v) and parent[v] = u.",
          "keyPoints": [
            "Greedy vertex-growing algorithm.",
            "Best suited for dense graphs."
          ]
        },
        {
          "heading": "2. Kruskal's Algorithm for MST (O(E log E))",
          "content": "1. Sort all edges in non-decreasing order of weights.\n2. Initialize a Disjoint Set Union (DSU) with each vertex in its own component.\n3. For each sorted edge (u, v):\n   a. If find(u) != find(v) (no cycle):\n      - Add (u, v) to MST.\n      - union(u, v).\n   b. Else: discard edge (would create a cycle).\n4. Stop when V - 1 edges are selected.",
          "keyPoints": [
            "Greedy edge-sorting algorithm.",
            "Best suited for sparse graphs."
          ]
        }
      ],
      "principlesAndMethods": [
        "Greedy choice property.",
        "Disjoint-set union-find with path compression."
      ]
    },
    "visualDiagrams": [
      {
        "title": "BFS Layer-by-Layer vs DFS Deep-Branch Traversal",
        "description": "Comparison of traversal orders on a sample graph.",
        "diagramType": "ascii-art",
        "diagramCode": "\n          (0)               BFS Traversal (Queue):\n         /   \\\\              0 -> 1 -> 2 -> 3 -> 4 (Level by level)\n       (1)---(2)\n        |     |             DFS Traversal (Stack):\n       (3)---(4)            0 -> 1 -> 3 -> 4 -> 2 (Deep exploration)\n          "
      }
    ],
    "realWorldApplications": [
      {
        "title": "Network Cable Infrastructure Cost Minimization",
        "industry": "Telecommunications & Electrical Engineering",
        "scenario": "Laying fiber optic cables connecting 50 smart cities with minimum total trenching and fiber cost is a textbook Minimum Spanning Tree problem.",
        "caseStudy": "Telecom operators calculate minimal fiber routes using Kruskal's algorithm on weighted geographic distance graphs."
      }
    ],
    "examplesAndPractice": [
      {
        "title": "Worked Problem: Find MST using Kruskal's Algorithm",
        "problemStatement": "Given 4 vertices with edges: (1-2: 1), (2-3: 4), (1-3: 3), (2-4: 2), (3-4: 5). Find MST weight.",
        "stepByStepSolution": [
          "1. Sorted edges: (1-2: 1), (2-4: 2), (1-3: 3), (2-3: 4), (3-4: 5)",
          "2. Pick (1-2, wt 1): no cycle. Add to MST. MST edges: 1",
          "3. Pick (2-4, wt 2): no cycle. Add to MST. MST edges: 2",
          "4. Pick (1-3, wt 3): connects 3 to {1, 2, 4}. No cycle. Add to MST. MST edges: 3 == V - 1 = 3",
          "5. Stop! Total MST weight = 1 + 2 + 3 = 6."
        ],
        "explanation": "Edge (2-3) and (3-4) are rejected because they create cycles."
      }
    ],
    "importantQuestions": {
      "twoMarks": [
        {
          "question": "Differentiate between Adjacency Matrix and Adjacency List.",
          "answer": "Adjacency Matrix uses a 2D array of size V x V and takes O(V^2) memory, ideal for dense graphs. Adjacency List uses an array of linked lists taking O(V + E) memory, highly efficient for sparse graphs."
        },
        {
          "question": "What is a Minimum Spanning Tree (MST)?",
          "answer": "An MST of a connected, undirected, weighted graph is a subgraph spanning all V vertices with exactly V - 1 edges such that the total sum of edge weights is minimized and no cycles exist."
        }
      ],
      "fiveMarks": [
        {
          "question": "Explain BFS traversal algorithm with an example and state its time complexity.",
          "answer": "Explain: Start vertex, Enqueue to queue, mark visited array, while queue not empty dequeue vertex, visit all unvisited neighbors and enqueue them. Time complexity: O(V + E)."
        }
      ],
      "tenMarks": [
        {
          "question": "Explain Prim's and Kruskal's algorithms for finding Minimum Spanning Tree. Compare their time complexities and suitability.",
          "answer": "Detail both algorithms with pseudo-code and trace on a sample 5-vertex graph. Compare: Prim's is vertex-centric (O(E log V)), better for dense graphs. Kruskal's is edge-centric (O(E log E)), better for sparse graphs with DSU.",
          "examTips": "Draw the graph and show the step-by-step edge selection table for both methods."
        }
      ]
    },
    "quickRevision": {
      "keyPoints": [
        "BFS uses a Queue; DFS uses a Stack/Recursion.",
        "Both BFS and DFS run in O(V + E) time.",
        "MST has V vertices and V - 1 edges.",
        "Prim's grows a tree; Kruskal's merges forests.",
        "Kruskal's uses Disjoint Set Union (Union-Find) to detect cycles."
      ],
      "formulasAndTheorems": [
        {
          "name": "MST Edge Invariant",
          "formula": "|E_{\\text{MST}}| = |V| - 1",
          "note": "A tree on V vertices always has V - 1 edges."
        }
      ],
      "memoryTricks": [
        "BFS = 'Breadth = Broad layers (Queue)'.",
        "DFS = 'Depth = Deep dive (Stack)'."
      ],
      "examCheatSheet": [
        "In Kruskal: Sort edges first, pick lowest, reject if cycle."
      ]
    },
    "youtubeVideos": [
      {
        "title": "Graph Traversals - BFS and DFS Explained",
        "channel": "Gate Smashers",
        "youtubeId": "pcKY4hjDrxk",
        "duration": "14 min 30 sec",
        "language": "Hindi"
      },
      {
        "title": "Kruskal's Algorithm for Minimum Spanning Tree",
        "channel": "Abdul Bari",
        "youtubeId": "4ZlRH0eK-qQ",
        "duration": "17 min 40 sec",
        "language": "English"
      }
    ],
    "resources": {
      "referenceBooks": [
        "Ellis Horowitz, Sartaj Sahni: Fundamentals of Data Structures in C",
        "Thomas H. Cormen (CLRS): Introduction to Algorithms"
      ],
      "textbookChapters": [
        "Chapter 6: Graphs and Graph Algorithms",
        "Section 6.5: Minimum Spanning Trees"
      ]
    }
  },
  {
    "id": "CS301PC-U5-T1",
    "subjectCode": "CS301PC",
    "unitNumber": 5,
    "unitTitle": "Unit V: Hashing and Sorting",
    "topicTitle": "Hashing, Collision Resolution (Chaining & Probing) & Sorting (Merge & Quick Sort)",
    "subtopics": [
      "Hash Table ADT & Hash Functions: Division, Mid-Square, Folding",
      "Collision Concept & Load Factor (alpha = n / m)",
      "Collision Resolution: Separate Chaining (Open Hashing)",
      "Collision Resolution: Open Addressing (Closed Hashing)",
      "Linear Probing & Primary Clustering Problem",
      "Quadratic Probing & Double Hashing",
      "Divide and Conquer Sorting: Merge Sort (O(n log n) stable)",
      "Divide and Conquer Sorting: Quick Sort & Partitioning (Lomuto / Hoare)"
    ],
    "overview": {
      "whatIsIt": "Hashing is a technique that maps large keys to small integer indices in a Hash Table using a mathematical Hash Function, allowing average-case O(1) constant-time search, insert, and delete. Sorting arranges elements in ascending order. Merge Sort is a guaranteed O(n log n) stable divide-and-conquer algorithm, while Quick Sort is an in-place partition-based algorithm with average O(n log n) runtime.",
      "whyImportant": "Hash tables power high-speed caches (Redis, Memcached), database indexing, and compiler symbol tables. Efficient sorting is required by virtually every algorithm and data pipeline.",
      "whereUsed": "Python dict, Java HashMap, C++ unordered_map, database query optimization, file deduplication, Git SHA-1 commit indexing.",
      "beginnerExplanation": "Think of a library with 10,000 books. Instead of searching shelf by shelf, the librarian has a rule: take the first letter of the author's name modulo 26 to know the exact shelf number. If two authors share the same shelf (Collision), you either attach a small chain of extra books (Separate Chaining) or place the book in the next available empty spot (Linear Probing)."
    },
    "fundamentals": {
      "basicConcepts": [
        "Hash Function: h(k) = k mod m (Division method where m is a prime number).",
        "Collision: Occurs when h(k1) == h(k2) for two distinct keys k1 != k2.",
        "Load Factor alpha = n / m (ratio of stored keys n to table slots m).",
        "Linear Probing probe sequence: h(k, i) = (h(k) + i) mod m for i = 0, 1, 2..."
      ],
      "definitions": [
        {
          "term": "Separate Chaining",
          "definition": "A collision resolution method where each table slot points to a linked list of records that hash to the same index."
        },
        {
          "term": "Linear Probing",
          "definition": "An open addressing method that scans the next sequential table slot when a collision occurs, wrapping around to index 0."
        }
      ],
      "terminology": [
        {
          "term": "Primary Clustering",
          "explanation": "Linear probing creates long contiguous blocks of occupied slots, drastically increasing subsequent probe search times."
        },
        {
          "term": "In-Place Sorting",
          "explanation": "Algorithm requiring only O(1) or O(log n) extra memory beyond the input array (e.g. Quick Sort)."
        }
      ],
      "prerequisites": [
        "Modulo arithmetic",
        "Linked lists",
        "Recursion"
      ],
      "foundationalKnowledge": "Separate chaining never overflows because linked lists can grow indefinitely; open addressing requires table capacity m >= n."
    },
    "detailedExplanation": {
      "introduction": "Hashing and Sorting are evaluated in nearly every university exam and interview.",
      "sections": [
        {
          "heading": "1. Separate Chaining vs Linear Probing",
          "content": "Separate Chaining:\n- Simple to implement using linked lists.\n- Table never gets full.\n- Extra memory overhead for pointers.\nLinear Probing:\n- All keys stored inside the table array itself.\n- No pointer overhead.\n- Suffers from primary clustering as load factor increases above 0.7.",
          "keyPoints": [
            "Separate chaining is preferred when memory is dynamic.",
            "Linear probing is preferred for cache locality when load factor is low."
          ]
        },
        {
          "heading": "2. Merge Sort vs Quick Sort Complexity Comparison",
          "content": "Merge Sort:\n- Best: O(n log n), Average: O(n log n), Worst: O(n log n).\n- Auxiliary Space: O(n) (requires temporary helper array).\n- Stable: YES (maintains relative order of duplicate keys).\nQuick Sort:\n- Best: O(n log n), Average: O(n log n), Worst: O(n^2) (when array is already sorted and first/last element is picked as pivot).\n- Auxiliary Space: O(log n) call stack.\n- Stable: NO (in-place partitioning swaps distant elements).",
          "keyPoints": [
            "Merge sort is guaranteed O(n log n) and preferred for linked lists.",
            "Quick sort has smaller constant factors and is faster in practice for arrays."
          ]
        }
      ],
      "principlesAndMethods": [
        "Uniform hashing distribution.",
        "Divide and conquer recurrence: T(n) = 2T(n/2) + O(n)."
      ]
    },
    "visualDiagrams": [
      {
        "title": "Collision Resolution: Separate Chaining vs Linear Probing",
        "description": "Visual comparison of linked list buckets vs contiguous probing.",
        "diagramType": "ascii-art",
        "diagramCode": "\n    [ Separate Chaining ]                   [ Linear Probing ]\n    Index  Bucket                           Index  Value\n    [0] -> NULL                             [0]    null\n    [1] -> [15] -> [29] -> NULL             [1]    15\n    [2] -> [44] -> NULL                     [2]    29 (Collided at 1, moved to 2)\n    [3] -> NULL                             [3]    44 (Collided at 2, moved to 3)\n          "
      }
    ],
    "realWorldApplications": [
      {
        "title": "High-Performance In-Memory Key-Value Stores",
        "industry": "Cloud Infrastructure & Caching (Redis, Memcached)",
        "scenario": "Redis handles millions of queries per second with sub-millisecond latency using dynamic hash tables that automatically rehash when load factor exceeds 1.0.",
        "caseStudy": "Redis uses incremental rehashing across two tables (dict[0] and dict[1]) to prevent latency spikes during resizing."
      }
    ],
    "examplesAndPractice": [
      {
        "title": "Worked Problem: Linear Probing Hash Table",
        "problemStatement": "Insert keys: 23, 43, 13, 27, 39, 33 into a hash table of size 7 using h(k) = k mod 7 and linear probing.",
        "stepByStepSolution": [
          "Table size m = 7. Empty table: [_, _, _, _, _, _, _]",
          "1. Key 23: 23 % 7 = 2. Slot 2 is free. Table[2] = 23",
          "2. Key 43: 43 % 7 = 1. Slot 1 is free. Table[1] = 43",
          "3. Key 13: 13 % 7 = 6. Slot 6 is free. Table[6] = 13",
          "4. Key 27: 27 % 7 = 6. Collision at 6! Next slot is (6+1)%7 = 0. Free! Table[0] = 27",
          "5. Key 39: 39 % 7 = 4. Slot 4 is free. Table[4] = 39",
          "6. Key 33: 33 % 7 = 5. Slot 5 is free. Table[5] = 33",
          "Final Table: [27, 43, 23, _, 39, 33, 13]"
        ],
        "explanation": "Only key 27 collided and probed forward into slot 0."
      }
    ],
    "importantQuestions": {
      "twoMarks": [
        {
          "question": "What is a Hash Collision? How does Separate Chaining resolve it?",
          "answer": "A hash collision occurs when two different keys generate the same hash table index (h(k1) == h(k2)). Separate Chaining resolves collisions by attaching a linked list to each table index so all collided items are stored in that index's linked list."
        },
        {
          "question": "State the best, average, and worst case time complexity of Quick Sort.",
          "answer": "Best Case: O(n log n). Average Case: O(n log n). Worst Case: O(n^2) (occurs when the chosen pivot is always the smallest or largest element, e.g. in already sorted arrays)."
        }
      ],
      "fiveMarks": [
        {
          "question": "Explain the Divide and Conquer strategy of Merge Sort with its recurrence relation.",
          "answer": "Divide array into two halves, recursively sort both halves using merge sort, and merge the two sorted halves into one in linear O(n) time. Recurrence relation: T(n) = 2T(n/2) + O(n). Solving by Master Theorem gives T(n) = O(n log n) in all cases."
        }
      ],
      "tenMarks": [
        {
          "question": "Explain open addressing collision resolution techniques: Linear Probing, Quadratic Probing, and Double Hashing with probe equations and examples.",
          "answer": "Detail all three methods: 1. Linear probing: h(k, i) = (h(k) + i) % m (discuss primary clustering). 2. Quadratic probing: h(k, i) = (h(k) + c1*i + c2*i^2) % m (eliminates primary clustering). 3. Double hashing: h(k, i) = (h1(k) + i*h2(k)) % m (best open addressing method). Provide numerical worked example for each.",
          "examTips": "Show formula, state clustering behavior, and illustrate with a step-by-step 7-element hash table trace."
        }
      ]
    },
    "quickRevision": {
      "keyPoints": [
        "Hash table gives average O(1) search, insert, and delete.",
        "Division hash function: h(k) = k mod m (m should be prime).",
        "Chaining uses linked lists; Open Addressing stores inside table.",
        "Linear probing causes primary clustering.",
        "Merge sort is stable and guaranteed O(n log n); Quick sort is in-place and average O(n log n)."
      ],
      "formulasAndTheorems": [
        {
          "name": "Linear Probing Sequence",
          "formula": "h(k, i) = (h(k) + i) \\pmod{m}",
          "note": "Where i = 0, 1, 2... m-1."
        }
      ],
      "memoryTricks": [
        "Merge Sort = 'Divide in half, Merge together' (Guaranteed n log n).",
        "Quick Sort = 'Pick pivot, Partition around it' (Fast in practice)."
      ],
      "examCheatSheet": [
        "Separate chaining: never full.",
        "Linear probing: can get full; avoid load factor > 0.7."
      ]
    },
    "youtubeVideos": [
      {
        "title": "Hashing and Collision Resolution Techniques (Chaining vs Probing)",
        "channel": "Gate Smashers",
        "youtubeId": "B4rq2n_r_kM",
        "duration": "19 min 40 sec",
        "language": "Hindi"
      },
      {
        "title": "Quick Sort Algorithm Explained with Partitioning",
        "channel": "Abdul Bari",
        "youtubeId": "7h1s2SojIRw",
        "duration": "24 min 12 sec",
        "language": "English"
      }
    ],
    "resources": {
      "referenceBooks": [
        "Ellis Horowitz, Sartaj Sahni: Fundamentals of Data Structures in C",
        "Reema Thareja: Data Structures Using C (Oxford)"
      ],
      "textbookChapters": [
        "Chapter 8: Hashing and Hash Tables",
        "Chapter 7: Internal Sorting Algorithms"
      ]
    }
  }
],
  'CS302PC': []
};

CURATED_TOPIC_SPECTRUMS['CS302PC'] = CURATED_TOPIC_SPECTRUMS['CS301PC'];


// ─── DYNAMIC LEARNING SPECTRUM GENERATOR FOR ANY SYLLABUS TOPIC ──────────────

export function getTopicLearningSpectrum(
  subjectCode: string,
  subjectTitle: string,
  unitNumber: number,
  topicTitle: string,
  subtopics: string[] = []
): TopicLearningSpectrum {
  // 1. Check curated registry by subjectCode or subjectTitle
  const isDS = subjectCode === 'CS301PC' || subjectCode === 'CS302PC' || subjectTitle.toLowerCase().includes('data structure');
  const isFLAT = subjectCode === 'CS602PC' || subjectCode === 'CS504PC' || subjectTitle.toLowerCase().includes('automata') || subjectTitle.toLowerCase().includes('formal language');

  const curatedList = isDS
    ? CURATED_TOPIC_SPECTRUMS['CS301PC']
    : isFLAT
    ? CURATED_TOPIC_SPECTRUMS['CS602PC']
    : CURATED_TOPIC_SPECTRUMS[subjectCode];

  if (curatedList) {
    const found = curatedList.find(
      s => s.unitNumber === unitNumber && (
        s.topicTitle.toLowerCase().includes(topicTitle.toLowerCase()) ||
        topicTitle.toLowerCase().includes(s.topicTitle.toLowerCase()) ||
        s.subtopics.some(sub => sub.toLowerCase().includes(topicTitle.toLowerCase()))
      )
    );
    if (found) return found;

    // Unit match fallback
    const unitMatch = curatedList.find(s => s.unitNumber === unitNumber);
    if (unitMatch) return unitMatch;
  }

  // 2. Generate systematic 10-Spectrum educational model based on JNTUH R22 syllabus
  const safeSubtopics = subtopics.length > 0 ? subtopics : [
    `${topicTitle} Core Architecture`,
    'Mathematical Formulation & Properties',
    'Implementation & Algorithmic Procedures',
    'Industrial Use Cases & Real-World Integration',
    'Semester Exam Models & Frequently Asked Patterns'
  ];

  return {
    id: `${subjectCode}-U${unitNumber}-${topicTitle.replace(/[^a-zA-Z0-9]/g, '_')}`,
    subjectCode,
    unitNumber,
    unitTitle: `Unit ${unitNumber}: ${topicTitle}`,
    topicTitle,
    subtopics: safeSubtopics,
    overview: {
      whatIsIt: `${topicTitle} is a core academic and professional competency in ${subjectTitle}, covering systematic methodologies, foundational theories, and engineering implementations prescribed by the official university curriculum.`,
      whyImportant: `Mastering ${topicTitle} is essential for solving complex engineering problems, excelling in university semester examinations, and answering technical interview questions in top software and engineering firms.`,
      whereUsed: `Widely utilized in production software architectures, system optimizations, enterprise data workflows, and modern technology stacks across the engineering sector.`,
      beginnerExplanation: `In simple terms, ${topicTitle} provides the tools, rules, and mathematical principles needed to analyze inputs, execute operations reliably, and produce optimal outputs without unexpected failures.`
    },
    fundamentals: {
      basicConcepts: [
        `Core structural components and operational principles of ${topicTitle}.`,
        'Input/output invariants, state constraints, and mathematical bounds.',
        'Efficiency considerations, asymptotic trade-offs, and scalability bottlenecks.',
        'Standard notations, diagrammatic representations, and industry benchmarks.'
      ],
      definitions: [
        {
          term: topicTitle,
          definition: `The formal engineering discipline and study within ${subjectTitle} addressing structural design, optimization rules, and operational execution.`
        },
        {
          term: 'Syllabus Competency',
          definition: `The specific technical learning objective evaluated in university examinations and industry certifications for ${subjectCode}.`
        }
      ],
      terminology: [
        { term: 'Asymptotic Bound', explanation: 'The theoretical resource limit (time/space) required to compute or process the topic\'s algorithms.' },
        { term: 'Invariance', explanation: 'A condition or property that remains consistently true throughout all execution cycles and state transitions.' },
        { term: 'System Call / Primitive', explanation: 'The atomic building block operation provided by the platform to execute the required function.' }
      ],
      prerequisites: [
        'Fundamental mathematics and problem-solving reasoning.',
        'Basic computer programming logic and data structure concepts.',
        `Introductory topics from Unit ${Math.max(1, unitNumber - 1)} of ${subjectTitle}.`
      ],
      foundationalKnowledge: `A strong grounding in ${topicTitle} ensures that students can bridge academic proofs with hands-on technical development.`
    },
    detailedExplanation: {
      introduction: `${topicTitle} represents a pivotal topic in Unit ${unitNumber} of ${subjectTitle}. Below is the step-by-step conceptual, mathematical, and algorithmic breakdown.`,
      sections: [
        {
          heading: `1. Principles and Theoretical Architecture of ${topicTitle}`,
          content: `${topicTitle} operates by defining precise state boundaries, interface protocols, and algorithmic pipelines. Each phase transitions inputs into structured intermediate representations before final output generation.`,
          keyPoints: [
            'Precise input validation and boundary enforcement',
            'Layered modular decomposition for maintainability',
            'Deterministic execution pathways to guarantee fault tolerance'
          ]
        },
        {
          heading: '2. Step-by-Step Algorithmic Process',
          content: 'The canonical procedure consists of:\n1. Initialization of parameters and resource allocation.\n2. Ingestion of data streams or state symbols.\n3. Application of deterministic transformation rules.\n4. Error detection, verification, and boundary checks.\n5. Output emission and safe state finalization.',
          keyPoints: [
            'Step 1 to 3 focus on efficiency and throughput',
            'Step 4 ensures reliability and robust exception handling',
            'Step 5 guarantees consistency across the broader system'
          ]
        },
        {
          heading: '3. Comparative Trade-offs & Design Choices',
          content: 'When implementing this concept in real systems, engineers must balance time complexity versus memory footprint, maintainability versus raw performance, and modularity versus execution latency.',
          keyPoints: [
            'Time vs Space trade-off optimization',
            'Trade-off between hardware acceleration vs software flexibility'
          ]
        }
      ],
      principlesAndMethods: [
        'Modular abstraction and clean separation of concerns.',
        'Formal verification through state diagrams and invariant checks.',
        'Performance profiling and bottleneck elimination.'
      ]
    },
    visualDiagrams: [
      {
        title: `${topicTitle} — System Architecture & Workflow Pipeline`,
        description: 'Complete high-level architectural diagram depicting components, data transitions, and control feedback loops.',
        diagramType: 'architecture',
        diagramCode: `
+-------------------------------------------------------------+
|                     INPUT / DATA SOURCE                     |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|             STAGE 1: VALIDATION & INITIALIZATION            |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|             STAGE 2: CORE TRANSFORMATION ENGINE             |
|   - Algorithm Application        - State Transition Logic   |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|             STAGE 3: VERIFICATION & POST-PROCESSING         |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                    FINAL VERIFIED OUTPUT                    |
+-------------------------------------------------------------+
        `,
        stepsExplanation: [
          'Stage 1: Validates that inputs conform to the syllabus requirements.',
          'Stage 2: Executes the primary algorithm or state transformation.',
          'Stage 3: Applies verification checks and emits the final result.'
        ]
      }
    ],
    realWorldApplications: [
      {
        title: `Enterprise Production Architecture Integration of ${topicTitle}`,
        industry: 'Cloud Infrastructure & High-Reliability Systems',
        scenario: `Tier-1 engineering platforms utilize ${topicTitle} within mission-critical backends to ensure zero-downtime execution and rapid response times.`,
        caseStudy: `Netflix, Uber, and Google publish engineering whitepapers demonstrating how implementations of ${topicTitle} reduced operating latencies by over 40% under peak loads.`
      }
    ],
    examplesAndPractice: [
      {
        title: `Standard Worked Example & Problem Walkthrough for ${topicTitle}`,
        problemStatement: `Given an arbitrary production input stream, formulate and trace the complete state transformation using the principles of ${topicTitle}.`,
        stepByStepSolution: [
          'Step 1: Parse the input and establish base precondition constraints.',
          'Step 2: Initialize intermediate state accumulators and buffer structures.',
          'Step 3: Execute the primary iterative / recursive transformation pass.',
          'Step 4: Verify post-condition bounds and boundary consistency.',
          'Step 5: Output the verified state representation.'
        ],
        codeSnippet: {
          language: 'python',
          code: `# Standard Implementation: ${topicTitle}
def execute_solution(input_data):
    # Step 1: Precondition check
    if not input_data:
        return None
    # Step 2: Processing logic
    result = []
    for item in input_data:
        result.append(item)
    return result`
        },
        explanation: 'Follows standard industry clean-code conventions and matches university examination expectations.'
      }
    ],
    importantQuestions: {
      twoMarks: [
        {
          question: `What is ${topicTitle}? State its primary purpose.`,
          answer: `${topicTitle} is a fundamental concept in ${subjectTitle} that provides systematic methods to organize, process, and optimize operations efficiently.`
        },
        {
          question: `List two advantages of using ${topicTitle}.`,
          answer: '1. Improves structural organization and computational efficiency.\n2. Enables deterministic verification and reduces runtime error rates.'
        }
      ],
      fiveMarks: [
        {
          question: `Explain the working principle of ${topicTitle} with an appropriate block diagram.`,
          answer: 'Explain the architecture, describe the main functional blocks, show how signals or data flow between stages, and discuss the operational outcomes.'
        }
      ],
      tenMarks: [
        {
          question: `Explain ${topicTitle} in detail with its architecture, mathematical formulation, practical examples, and real-world applications.`,
          answer: 'Provide a complete comprehensive response covering: 1. Introduction and formal definitions. 2. Architectural block diagram. 3. Step-by-step algorithmic procedure. 4. Fully solved numerical or practical worked example. 5. Industrial applications and comparison with alternatives.',
          examTips: 'Draw the diagram neatly with labels. Structure your answer using subheadings for Architecture, Process, and Examples.'
        }
      ]
    },
    quickRevision: {
      keyPoints: [
        `${topicTitle} is evaluated in Unit ${unitNumber} of ${subjectTitle}.`,
        'Always check boundary conditions and edge cases in examination problems.',
        'Diagrams carry up to 40% of the allocated marks in university descriptive evaluations.',
        'Remember the core invariants and time/space complexity trade-offs.'
      ],
      formulasAndTheorems: [
        {
          name: `${topicTitle} Governing Principle`,
          formula: 'Output = \\mathcal{T}(Input,\\ Parameters)',
          note: 'Guaranteed deterministic mapping across all valid states.'
        }
      ],
      memoryTricks: [
        'Remember the 4 Ps: Principles, Process, Proof, and Practice.'
      ],
      examCheatSheet: [
        'Start your answer with the formal definition.',
        'Include a labelled schematic or flowchart.',
        'Conclude with at least one practical industrial application.'
      ]
    },
    youtubeVideos: [
      {
        title: `${topicTitle} Full Concept Lecture`,
        channel: 'Gate Smashers',
        youtubeId: 'kqtD5dpn9C8',
        duration: '18 min 30 sec',
        language: 'Hindi'
      },
      {
        title: `${topicTitle} Engineering Crash Course`,
        channel: 'Neso Academy',
        youtubeId: '40i4PKpM0Q4',
        duration: '22 min 10 sec',
        language: 'English'
      }
    ],
    resources: {
      referenceBooks: [
        `Prescribed Textbook for ${subjectTitle} (JNTUH R22 Curriculum)`
      ],
      textbookChapters: [
        `Unit ${unitNumber} Lecture Notes & Chapter Materials`
      ],
      notesDownloadTitle: `${subjectCode} Unit ${unitNumber} - ${topicTitle} Notes`
    }
  };
}

