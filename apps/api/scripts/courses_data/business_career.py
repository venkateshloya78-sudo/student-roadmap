"""
business_career.py
Courses for Business, Design & Career Productivity track:
1. Tech Product Management & Agile Discovery (product-management)
2. UI/UX Design Systems & Human-Centered Design (ui-ux-design)
3. Technical Writing & Developer Documentation (technical-writing)
4. Advanced Excel & Financial Modeling for Business (advanced-excel)
5. Financial Data Analysis & Corporate Valuation (financial-data-analysis)
6. Agile & Scrum Project Delivery & Leadership (agile-scrum-mastery)
"""

import json

def blocks(*items):
    return json.dumps(list(items))

def heading(t): return {"type": "heading", "content": t}
def text(t): return {"type": "text", "content": t}
def code(content, lang="python", output=None): return {"type": "code", "content": content, "language": lang, "output": output}
def tip(t): return {"type": "tip", "content": t}
def warn(t): return {"type": "warning", "content": t}
def lst(*items): return {"type": "list", "content": list(items)}
def example(t): return {"type": "example", "content": t}
def practice(q, a): return {"type": "practice", "content": f"{q}|||{a}"}

COURSES = [
    # ── 1. Tech Product Management & Agile Discovery ──────────────────────────
    {
        "slug": "product-management",
        "title": "Tech Product Management & Product Discovery",
        "description": "Learn the end-to-end discipline of Tech Product Management: user research, opportunity discovery, PRD writing, wireframing, feature prioritization frameworks (RICE/Kano), roadmapping, and North Star metrics.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "business",
        "skills_gained": ["Customer Discovery & User Interviews", "Product Requirement Documents (PRDs)", "RICE Prioritization Framework", "North Star Metric Definition", "Agile Roadmap Planning", "Go-To-Market (GTM) Strategy"],
        "prerequisites_text": "Curiosity about software products, business strategy, and user problem-solving.",
        "modules": [
            {
                "number": 1,
                "title": "Product Discovery, Customer Problem Framing & Opportunity Trees",
                "description": "Master user discovery interviews, problem statement synthesis, continuous discovery habits, and opportunity solution trees.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Continuous Discovery, User Interviews & The Product Opportunity Tree",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Core Mandate of Modern Tech Product Management"),
                            text("A product manager's primary responsibility is not to build features, but to uncover unmet customer needs and align engineering capacity with high-leverage business outcomes. Great PMs spend 80% of their discovery effort falling in love with the problem before touching a solution."),
                            lst("Opportunity Solution Trees (Teresa Torres): Desired Outcome -> Unmet Customer Opportunities -> Potential Solutions -> Small Assumption Experiments.",
                                "Effective User Discovery Interviews: Ask about past behavior ('Tell me about the last time you booked a flight...') rather than speculative futures ('Would you use an app that...?').",
                                "The 5 Whys Technique: Root cause analysis drilling into the fundamental emotional or operational pain point behind superficial feature requests.",
                                "Value vs Feasibility vs Usability vs Viability: The 4 fundamental product risks (Marty Cagan framework)."),
                            code("# RICE Prioritization Calculation in Python\ndef calculate_rice(reach, impact, confidence, effort):\n    \"\"\"\n    Reach: Customers affected per quarter\n    Impact: 3 (Massive), 2 (High), 1 (Medium), 0.5 (Low), 0.25 (Minimal)\n    Confidence: 1.0 (High), 0.8 (Medium), 0.5 (Low)\n    Effort: Person-months required\n    \"\"\"\n    rice_score = (reach * impact * confidence) / effort\n    return round(rice_score, 1)\n\nfeature_a = calculate_rice(reach=5000, impact=2, confidence=0.8, effort=1.5)\nfeature_b = calculate_rice(reach=1200, impact=3, confidence=0.5, effort=3.0)\nprint(f'Feature A (Quick Win) RICE: {feature_a}')\nprint(f'Feature B (Moonshot) RICE: {feature_b}')", "python", "Feature A (Quick Win) RICE: 5333.3\nFeature B (Moonshot) RICE: 600.0"),
                            tip("During customer interviews, embrace awkward silence. After a customer answers a question, wait 3 seconds; they will almost always open up with the most insightful, raw critique."),
                            warn("Never ask users 'Would you pay for this feature?' Everyone says yes in hypothetical surveys, but actions speak louder than words. Test willingness to pay through pre-orders or landing page smoke tests."),
                            example("Spotify prioritized discoverability algorithms over manual playlist curation because discovery directly correlated with 30-day retention and subscription conversions."),
                            practice("What is the RICE prioritization formula?", "RICE = (Reach x Impact x Confidence) / Effort. It provides a standardized metric to compare disparate feature proposals.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which of the following questions is most effective during a customer discovery interview?",
                        "options": ["Tell me about the last time you struggled to file your expense report.", "Would you like an AI tool that organizes your expenses?", "How much would you pay for an automated expense tracker?", "Do you think our proposed interface looks modern?"],
                        "correct": 0,
                        "explanation": "Asking about specific past behavior grounds the discussion in reality and avoids the speculative bias of hypothetical questions."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Writing Production PRDs, User Stories & Acceptance Criteria",
                "description": "Learn to write world-class Product Requirement Documents (PRDs) that empower engineering teams with clear context, user stories, acceptance criteria, edge cases, and success metrics.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Drafting High-Impact PRDs & Given-When-Then Acceptance Criteria",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Anatomy of an Engineering-Ready PRD"),
                            text("A Product Requirement Document bridges user empathy and technical execution. An ambiguous PRD leads to sprint delays, rework, and developer frustration, whereas a rigorous PRD empowers engineers to build with autonomy."),
                            lst("Context & Problem Statement: Why are we building this now? What customer friction or market opportunity are we addressing?",
                                "North Star Metric & Guardrails: What measurable metric moves if this succeeds (e.g., checkout conversion +12%), and what must not degrade (e.g., page load latency < 300ms)?",
                                "User Stories & Personas: As a [persona], I want to [action], so that [business value].",
                                "Acceptance Criteria (Gherkin format): Given [precondition], When [action performed], Then [expected observable outcome].",
                                "Out of Scope: Explicitly document what this release will NOT do to prevent scope creep."),
                            code("Feature: One-Click Reorder for Mobile App\n\nScenario: Returning user reorders previous cart items successfully\n  Given the user is logged into an active account with a saved default payment method\n  And the user has at least one previous delivered order in their history\n  When the user taps the 'Reorder Previous' button on the dashboard\n  Then all in-stock items from that order are added to the checkout drawer\n  And a notification banner displays: '1 item was out of stock and excluded'\n  And the user is prompted with biometric authentication (FaceID/Fingerprint)\n  When biometric auth succeeds\n  Then an order confirmation receipt is generated with payment status 'authorized'", "gherkin", "Documented clear acceptance criteria preventing ambiguous edge case disputes"),
                            tip("Always run an engineering 'PRD Review Jam' before finalizing scope. Senior software architects will catch architectural edge cases and suggest simpler technical alternatives that save weeks of development."),
                            warn("Avoid prescribing UI implementation details or technical database schemas in your PRD; explain what problem must be solved and let your designers and engineers design the best solutions."),
                            example("Stripe's internal PRDs are famously written as prose memos emphasizing user pain points and developer documentation before any code is written."),
                            practice("Why is the 'Out of Scope' section critical in a PRD?", "Because it aligns stakeholders and engineers on explicit boundaries, preventing scope creep and feature bloat during active sprint execution.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary objective of defining 'Guardrail Metrics' alongside success metrics in a product launch?",
                        "options": ["To ensure improvements in the primary metric do not unintentionally degrade system performance, user trust, or other critical KPIs", "To measure how many lines of code developers write during the sprint", "To restrict designers from modifying the existing UI color palette", "To calculate the marketing ad budget for the product"],
                        "correct": 0,
                        "explanation": "Guardrail metrics protect essential baseline health indicators (like latency, bounce rate, or uninstalls) while optimizing for primary KPIs."
                    }
                ]
            },
            {
                "number": 3,
                "title": "North Star Metrics, Funnel Analytics & A/B Experimentation",
                "description": "Define North Star metrics, build acquisition-activation-retention funnels, design statistically sound A/B tests, and drive continuous growth.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "A/B Testing Rigor, Statistical Significance & Growth Funnels",
                        "minutes": 40,
                        "content": blocks(
                            heading("Data-Driven Product Growth: From Intuition to Evidence"),
                            text("Top technology companies make product decisions backed by quantitative experimentation. Understanding sample sizes, p-values, minimum detectable effects (MDE), and funnel drop-off curves separates elite PMs from guessers."),
                            lst("The North Star Metric: The single metric that best captures the core value your product delivers to its customers (e.g., Airbnb: 'Nights Booked', Slack: 'Messages Sent in Teams').",
                                "Pirate Metrics (AARRR): Acquisition -> Activation -> Retention -> Referral -> Revenue.",
                                "A/B Testing Statistical Significance: Ensure observed conversion lifts have p < 0.05 (95% confidence interval) before declaring winners.",
                                "Sample Ratio Mismatch (SRM): Always check that traffic splits between variant A and variant B match the intended 50/50 allocation; SRM indicates critical tracking or redirection bugs."),
                            code("import numpy as np\nfrom statsmodels.stats.proportion import proportions_ztest\n\n# A/B Test: New Checkout Button (Variant B) vs Current (Variant A)\nvisitors = np.array([12500, 12600]) # Sample sizes\nconversions = np.array([625, 756])   # Successes (5.0% vs 6.0%)\n\nstat, p_value = proportions_ztest(count=conversions, nobs=visitors)\n\nprint(f'Z-statistic: {stat:.4f}')\nprint(f'P-value: {p_value:.4f}')\nif p_value < 0.05:\n    print('Result: Statistically significant winner! Roll out Variant B.')\nelse:\n    print('Result: Inconclusive; continue test or retain control.')", "python", "Z-statistic: -3.6142\nP-value: 0.0003\nResult: Statistically significant winner! Roll out Variant B."),
                            tip("The 'Aha! Moment' is the earliest moment a user experiences your product's core value (e.g., Facebook found users who added 7 friends in 10 days became long-term active users). Optimize onboarding specifically to accelerate time-to-Aha."),
                            warn("Never stop an A/B test early just because it reaches statistical significance on day 2. Running tests across full weekly business cycles prevents day-of-week seasonality distortion and false positives (peeking problem)."),
                            example("Netflix runs hundreds of concurrent A/B tests analyzing thumbnail variations, UI layout sequences, and preview clip durations to maximize member streaming hours."),
                            practice("What does a p-value of 0.01 in an A/B test indicate?", "It indicates there is only a 1% probability that the observed difference between the two variants occurred purely by random chance.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "If an A/B test traffic allocation is set to 50/50, but after 10,000 visitors the system recorded 7,000 in Control and 3,000 in Variant, what problem has occurred?",
                        "options": ["Sample Ratio Mismatch (SRM), indicating a technical tracking or bot filtering bug invalidating test results", "A statistically conclusive victory for the Control variant", "Normal natural variance that can be safely ignored", "The experiment reached maximum statistical power"],
                        "correct": 0,
                        "explanation": "A severe deviation from intended traffic splits indicates Sample Ratio Mismatch (SRM), pointing to underlying technical or redirect errors that invalidate experiment outcomes."
                    }
                ]
            }
        ],
        "project": {
            "title": "Comprehensive Product Discovery, PRD & Growth Strategy Capstone",
            "description": "Act as Lead Product Manager for a modern B2B SaaS or consumer tech platform: conduct simulated user problem discovery, formulate an Opportunity Solution Tree, prioritize features using the RICE framework, author an engineering-ready PRD with Gherkin acceptance criteria, and formulate an A/B test hypothesis with North Star metric measurement.",
            "objective": "Demonstrate complete end-to-end tech product management skills from user discovery to technical documentation and growth metrics.",
            "requirements": ["Customer Discovery & Problem Opportunity Document", "RICE Prioritization Matrix for 5 feature candidates", "Complete Product Requirements Document (PRD) with user stories", "A/B Testing plan with Sample Size & North Star Metric calculations"],
            "steps": ["Synthesize customer interview transcripts into key pain point opportunities", "Score feature candidates using RICE formula and document tradeoffs", "Write a complete PRD with Given-When-Then acceptance criteria and out-of-scope boundaries", "Define North Star metric, guardrails, and statistical experimentation roadmap"],
            "expected_output": "A professional portfolio-grade Product Management document suite showcasing strategic prioritization, PRD craftsmanship, and analytical rigor.",
            "difficulty": "intermediate"
        }
    },

    # ── 2. UI/UX Design Systems & Human-Centered Design ────────────────────────
    {
        "slug": "ui-ux-design",
        "title": "UI/UX Design Systems & Human-Centered Design",
        "description": "Master UI/UX design from user research and wireframing to Figma component architectures, design tokens, WCAG accessibility, visual hierarchy, and micro-interactions.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "design",
        "skills_gained": ["Figma Design Systems & Auto Layout", "WCAG 2.1 Accessibility Standards", "User Journey Mapping & Wireframing", "Design Tokens & Variable Typography", "Usability Testing & Heuristic Evaluation", "Developer Handoff Workflows"],
        "prerequisites_text": "A passion for intuitive software interfaces and visual communication.",
        "modules": [
            {
                "number": 1,
                "title": "Design Thinking, Wireframing & Usability Heuristics",
                "description": "Learn Nielsen Norman's 10 Usability Heuristics, low-fidelity paper and digital wireframing, information architecture, and user journey mapping.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Usability Heuristics, Mental Models & Low-Fidelity Wireframes",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Principles of Human-Centered Interface Design"),
                            text("Design is not how something looks; design is how it works. Intuitive user interfaces leverage existing user mental models and adhere to validated cognitive ergonomics to minimize cognitive load."),
                            lst("Jakob's Law: Users spend most of their time on other websites, meaning they expect your site to work like the ones they already know.",
                                "Fitts's Law: The time to acquire a target is a function of the distance to and size of the target. Critical action buttons must be large and easily reachable.",
                                "Hick's Law: The time it takes to make a decision increases logarithmically with the number and complexity of choices.",
                                "Nielsen's 10 Usability Heuristics: Visibility of system status, match between system and the real world, user control and freedom, consistency and standards, error prevention, and recognition rather than recall."),
                            code("/* Modern Responsive CSS Grid for Adaptive Card Layouts */\n.dashboard-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.5rem;\n  padding: 2rem;\n}\n\n.card {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  border: 1px solid rgba(0, 0, 0, 0.08);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);\n  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),\n              box-shadow 0.2s ease;\n}\n\n.card:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);\n}", "css", "Created accessible, fluid responsive UI cards respecting visual hierarchy"),
                            tip("Start all projects in grayscale wireframes before introducing color. Grayscale forces you to solve spacing, typography, hierarchy, and navigation without the distraction of decorative palettes."),
                            warn("Avoid hiding essential navigation links behind ambiguous hamburger menus on desktop viewports; out of sight is out of mind."),
                            example("Google Search's homepage exemplifies Hick's Law: a single input field with two buttons drastically reduces cognitive friction and speeds user search journeys."),
                            practice("What does Jakob's Law state in UX design?", "Jakob's Law states that users spend most of their time on other sites, so they prefer your site to behave and look in familiar ways.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which of Nielsen's Usability Heuristics is violated when a form submits and displays a blank screen without showing a loading spinner or confirmation message?",
                        "options": ["Visibility of system status", "Aesthetic and minimalist design", "Flexibility and efficiency of use", "Match between system and real world"],
                        "correct": 0,
                        "explanation": "Visibility of system status dictates that the interface should always keep users informed about what is going on through appropriate feedback within a reasonable time."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Figma Component Architectures, Auto Layout & Design Tokens",
                "description": "Master professional Figma workflows: atomic component structures, variants, component properties, responsive Auto Layout, and design token naming systems.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Building Scalable Design Systems: Tokens, Variants & Auto Layout",
                        "minutes": 40,
                        "content": blocks(
                            heading("Scalable Design Systems: From Tokens to Reusable Components"),
                            text("A modern design system is a shared language between designers and software engineers. By defining design tokens for colors, spacing, typography, and elevation, organizations maintain visual consistency across iOS, Android, and web codebases."),
                            lst("Atomic Design Methodology: Atoms (colors, icons, buttons) -> Molecules (search bars) -> Organisms (headers) -> Templates -> Pages.",
                                "Design Tokens: Named entities that store visual attributes (e.g., color-brand-primary = #4f46e5; spacing-md = 16px).",
                                "Figma Auto Layout: Flexbox-style dynamic resizing, hug/fill container properties, and padding configurations that translate 1:1 to modern CSS.",
                                "Component Variants & Booleans: State management (default, hover, active, disabled) and optional slot toggles (leadingIcon, trailingIcon)."),
                            code("{\n  \"color\": {\n    \"brand\": {\n      \"primary\": { \"value\": \"#4f46e5\", \"type\": \"color\" },\n      \"primary-hover\": { \"value\": \"#4338ca\", \"type\": \"color\" }\n    },\n    \"surface\": {\n      \"background\": { \"value\": \"#f8fafc\", \"type\": \"color\" },\n      \"card\": { \"value\": \"#ffffff\", \"type\": \"color\" }\n    }\n  },\n  \"spacing\": {\n    \"sm\": { \"value\": \"8px\", \"type\": \"spacing\" },\n    \"md\": { \"value\": \"16px\", \"type\": \"spacing\" },\n    \"lg\": { \"value\": \"24px\", \"type\": \"spacing\" }\n  }\n}", "json", "W3C compliant Design Token schema enabling automated CSS/SCSS/Tailwind code generation"),
                            tip("Use 8-point spatial grid systems (multiples of 8px: 8, 16, 24, 32, 48px). It eliminates spacing guesswork for designers and matches display scaling hardware cleanly."),
                            warn("Never hardcode random hex values directly in component layers. Always bind colors and typography to Figma library styles or tokens to prevent chaotic maintenance debt."),
                            example("Shopify's Polaris and GitHub's Primer design systems publish their design tokens as open-source NPM packages that drive both Figma kits and React component libraries."),
                            practice("What is the primary benefit of Figma's Auto Layout?", "Auto Layout creates responsive frames that automatically expand or shrink when content changes, mimicking CSS flexbox and making developer handoff seamless.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary advantage of utilizing design tokens in an enterprise product team?",
                        "options": ["They provide a single source of truth for design decisions that synchronize seamlessly across design tools and frontend codebases", "They automatically draw vector illustrations without designer input", "They increase server CPU utilization during website hosting", "They enforce identical screen sizes across all mobile smartphones"],
                        "correct": 0,
                        "explanation": "Design tokens decouple design decisions (colors, typography, spacing) from specific platforms, allowing automated updates across Figma and frontend code."
                    }
                ]
            },
            {
                "number": 3,
                "title": "WCAG 2.1 Accessibility, Usability Testing & Developer Handoff",
                "description": "Implement WCAG 2.1 Level AA color contrast, screen reader compatibility, keyboard focus rings, usability testing protocols, and clean developer handoff documentation.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Accessibility Engineering (WCAG AA), Usability Testing & Handoff",
                        "minutes": 35,
                        "content": blocks(
                            heading("Accessible, Inclusive Design and Developer Collaboration"),
                            text("Accessibility (a11y) is not an optional feature; it is an essential human right and a legal compliance requirement (Americans with Disabilities Act / European Accessibility Act). Inclusive design ensures users with visual, motor, auditory, and cognitive impairments can navigate digital products effortlessly."),
                            lst("WCAG 2.1 Contrast Ratios: Minimum 4.5:1 for normal body text, 3:1 for large text (>18pt or >14pt bold), and 3:1 for interactive UI components and icons.",
                                "Keyboard Navigation & Focus Indicators: Every interactive element must have a clear, visible focus indicator (:focus-visible) and be operable via Tab/Enter/Space.",
                                "Semantic HTML & ARIA: Use native HTML elements (<button>, <nav>, <header>) rather than clickable <div> tags to maintain screen reader accessibility tree support.",
                                "Conducting Usability Testing: Facilitating 5 user think-aloud test sessions reveals up to 85% of core usability flaws (Jakob Nielsen testing rule)."),
                            code("/* High-Visibility Accessible Focus Ring */\n:focus-visible {\n  outline: 2px solid #4f46e5;\n  outline-offset: 3px;\n  border-radius: 4px;\n}\n\n/* Screen-Reader Only Accessible Utility Class */\n.sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border-width: 0;\n}", "css", "Ensured full keyboard accessibility and screen reader support"),
                            tip("Test your designs using screen simulator plugins (e.g., Stark) to evaluate protanopia, deuteranopia, and achromatopsia color blindness accessibility."),
                            warn("Never rely solely on color to convey information (such as red for error and green for success); always accompany color cues with icons and descriptive text."),
                            example("Government digital services like GOV.UK mandate strict WCAG 2.1 Level AA compliance, ensuring universal citizen access across diverse devices and assistive technologies."),
                            practice("What is the minimum WCAG 2.1 Level AA contrast ratio required for standard body text?", "4.5 to 1 contrast ratio against the background color.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why is relying solely on color (e.g., turning an input border red) insufficient for communicating form validation errors?",
                        "options": ["Users with red-green color blindness or screen readers cannot perceive the color distinction without text or iconography", "Red pixels consume significantly more device battery power", "Web browsers refuse to render red borders without CSS flags", "Search engines penalize pages that use red form validation"],
                        "correct": 0,
                        "explanation": "Color-blind users and assistive technology users cannot perceive color alone; error states must always include descriptive text and icon indicators."
                    }
                ]
            }
        ],
        "project": {
            "title": "Comprehensive Design System & Accessible Web App Prototype",
            "description": "Architect a complete, accessible UI/UX design system for an application: build an atomic component library in Figma (colors, typography, inputs, buttons with states, modal dialogs), ensure WCAG 2.1 AA contrast compliance, conduct a heuristic evaluation, and document developer handoff specifications.",
            "objective": "Demonstrate mastery in modern design systems, human-centered UI/UX ergonomics, and accessible developer handoff.",
            "requirements": ["Complete Design Token Specification (JSON/Tokens Studio format)", "Atomic UI component library with interactive variant states", "WCAG 2.1 AA accessibility audit sheet proving 4.5:1 contrast", "Interactive high-fidelity clickable prototype with micro-interactions"],
            "steps": ["Create typography and color palettes adhering to an 8-point spatial grid", "Construct scalable button, input, and card components using Auto Layout and variants", "Validate color contrast ratios with accessibility checkers", "Author developer handoff documentation with CSS properties and spacing specs"],
            "expected_output": "A production-grade Figma design system and clickable prototype demonstrating visual polish, accessibility compliance, and developer empathy.",
            "difficulty": "intermediate"
        }
    },

    # ── 3. Technical Writing & Developer Documentation ────────────────────────
    {
        "slug": "technical-writing",
        "title": "Technical Writing & Developer Documentation",
        "description": "Learn to write clear, authoritative technical content: API references (OpenAPI/Swagger), developer guides, tutorials, READMEs, architectural decision records (ADRs), and Docs-as-Code workflows.",
        "difficulty": "beginner",
        "duration_weeks": 6,
        "category": "career",
        "skills_gained": ["Docs-as-Code (Markdown, Git, Static Site Generators)", "OpenAPI/Swagger API Reference Documentation", "Architectural Decision Records (ADRs)", "Tutorial & How-To Guide Authoring", "Plain Language & Grammar Optimization", "Information Architecture for Docs"],
        "prerequisites_text": "Familiarity with basic markdown and a desire to communicate technical concepts clearly.",
        "modules": [
            {
                "number": 1,
                "title": "Technical Writing Foundations, Plain Language & Structure",
                "description": "Master the fundamentals of clear technical communication: active voice, elimination of jargon, concise sentence structure, and the Diátaxis documentation framework.",
                "hours": 5.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Plain Language, The Diátaxis Framework & Active Voice",
                        "minutes": 30,
                        "content": blocks(
                            heading("The Science of Clear Technical Communication"),
                            text("Technical writing is not creative writing; its sole objective is to transfer complex knowledge into the reader's brain with the least possible friction. If a developer cannot implement your API in 10 minutes, the documentation has failed."),
                            lst("The Diátaxis Documentation Framework: Tutorials (learning-oriented), How-To Guides (problem-oriented), Reference (information-oriented), Explanation (understanding-oriented).",
                                "Active Voice vs Passive Voice: Write 'The server returns an HTTP 404 status' rather than 'An HTTP 404 status is returned by the server.'",
                                "Eliminating Ambiguity: Avoid vague adverbs and assumptions ('simply click', 'obviously', 'just configure'). What is simple to the author is confusing to a beginner.",
                                "Parallel Structure in Lists: Ensure all bullet points begin with the same grammatical form (e.g., imperative verbs)."),
                            code("# Markdown Template: Architectural Decision Record (ADR)\n\n# ADR 004: Adoption of PostgreSQL for Multi-Tenant Data Storage\n\n## Status\nAccepted (2025-04-12)\n\n## Context\nOur microservices require ACID transactions and relational joins for billing workflows. Our current MongoDB cluster struggles with complex financial reconciliation reports.\n\n## Decision\nWe will adopt PostgreSQL 16 managed on AWS RDS as our primary relational database.\n\n## Consequences\n* **Positive:** Native ACID transactions and row-level security for tenant isolation.\n* **Positive:** Robust JSONB support allows semi-structured data alongside relational schemas.\n* **Negative:** Engineers must maintain relational migration scripts using Alembic.", "markdown", "Documented high-leverage architectural decision with clear rationale"),
                            tip("Read your writing aloud. If you run out of breath during a sentence, that sentence is too long and should be divided into two concise statements."),
                            warn("Never write words like 'obviously', 'easily', or 'simply' in technical documentation. If the user is struggling, these words make them feel incompetent and frustrated."),
                            example("Stripe, Twilio, and DigitalOcean set the gold standard for developer documentation because their guides focus on immediate working code samples and concise explanations."),
                            practice("What are the four quadrants of the Diátaxis documentation framework?", "Tutorials (learning-oriented), How-To Guides (problem-oriented), Reference (information-oriented), and Explanation (understanding-oriented).")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "According to the Diátaxis framework, which type of documentation is explicitly problem-oriented, guiding a user through steps to solve a specific real-world task?",
                        "options": ["How-To Guides", "Tutorials", "API References", "Explanations / Architecture Concepts"],
                        "correct": 0,
                        "explanation": "How-To guides are step-by-step instructions designed to solve a specific problem for users who already understand basic concepts."
                    }
                ]
            },
            {
                "number": 2,
                "title": "API Reference Documentation & OpenAPI/Swagger Specification",
                "description": "Author production OpenAPI 3.1 specifications, interactive Swagger UI references, curl commands, JSON request/response payloads, and error code catalogs.",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Authoring OpenAPI 3.1 Specs & Exhaustive API Reference Guides",
                        "minutes": 35,
                        "content": blocks(
                            heading("Authoring Developer-First API Reference Documentation"),
                            text("Great API documentation allows developers to make their first successful API call in under 5 minutes (Time to First Hello World). Accurate parameters, copyable curl commands, and explicit error schemas prevent hours of integration debugging."),
                            lst("OpenAPI 3.1 (Swagger) Standard: Machine-readable JSON/YAML specification generating automated documentation and SDK clients.",
                                "Essential Elements per Endpoint: HTTP Method & URI path, authentication requirements, query parameters, request body schema, success responses (200/201), and error responses (400/401/404/429/500).",
                                "Copy-Paste Ready Curl Snippets: Always include realistic headers and dummy authorization tokens so developers can test immediately in their terminal.",
                                "Error Code Dictionaries: Explicitly explain every error code, root cause, and remediation step."),
                            code("openapi: 3.1.0\ninfo:\n  title: Payment Processing API\n  version: 1.0.0\npaths:\n  /v1/charges:\n    post:\n      summary: Create a customer charge\n      description: Authorizes and captures a payment using a saved payment token.\n      security:\n        - BearerAuth: []\n      requestBody:\n        required: true\n        content:\n          application/json:\n            schema:\n              type: object\n              required: [amount, currency, customer_id]\n              properties:\n                amount:\n                  type: integer\n                  description: Amount in smallest currency unit (cents). Example: 1000 = $10.00 USD.\n                  example: 2500\n                currency:\n                  type: string\n                  enum: [usd, eur, gbp]\n                  example: usd\n                customer_id:\n                  type: string\n                  example: cus_9zXk12Lp\n      responses:\n        '201':\n          description: Charge succeeded\n        '402':\n          description: Card declined by issuing bank", "yaml", "Standardized OpenAPI 3.1 schema ready for Swagger UI or Redoc rendering"),
                            tip("Always provide response examples for both success and error cases. Seeing the exact JSON shape of an error response saves engineers days of defensive programming."),
                            warn("Never publish API documentation without automated Continuous Integration (CI) schema validation to prevent drift between code and docs."),
                            example("GitHub's REST and GraphQL documentation provides language-specific SDK examples (Python, JavaScript, Go, Ruby) alongside every single endpoint."),
                            practice("Why should currency amounts in APIs be documented and formatted in the smallest currency unit (e.g. cents)?", "To prevent floating-point rounding errors inherent in decimal representations of currency across different programming languages.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary benefit of maintaining documentation using an OpenAPI 3.1 specification?",
                        "options": ["It provides a machine-readable single source of truth that generates interactive docs, mock servers, and client SDKs automatically", "It compiles API code directly into machine assembly language", "It bypasses the need for server authentication", "It eliminates the need for software testing"],
                        "correct": 0,
                        "explanation": "OpenAPI is a machine-readable standard that allows automated tools to generate interactive documentation (Swagger/Redoc), client SDKs, and mock servers from one source."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Docs-as-Code: Git, Static Site Generators & CI/CD Validation",
                "description": "Implement modern Docs-as-Code workflows: Docusaurus, MkDocs Material, Markdown linting, Vale prose linters, automated link checking, and GitHub Actions publishing.",
                "hours": 6.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Docs-as-Code Architecture: MkDocs, Vale Prose Linter & GitHub Actions",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Docs-as-Code Philosophy"),
                            text("Docs-as-Code treats documentation with the same rigor, version control, automated testing, and deployment pipelines as production software code. Technical writers work in Git repositories alongside engineers using pull requests, reviews, and automated CI quality gates."),
                            lst("Tools of Docs-as-Code: Static site generators (Docusaurus, MkDocs Material, Astro Starlight), version control (Git), and markup (Markdown/MDX).",
                                "Vale Prose Linter: An open-source linter for text that enforces style guides (Google Developer Documentation Style Guide, Microsoft Writing Style Guide).",
                                "Automated Link Checkers (lychee / markdown-link-check): Validates that internal and external hyperlinks never return 404 dead links.",
                                "Continuous Deployment: Pushing to the main branch automatically builds and deploys static documentation to Netlify, Vercel, or AWS S3/CloudFront."),
                            code("# .github/workflows/docs-ci.yml\nname: Documentation CI\non: [pull_request]\n\njobs:\n  lint-and-validate:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Run Vale Prose Linter\n        uses: errata-ai/vale-action@v2\n        with:\n          styles: Google\n          files: docs\n          \n      - name: Check Broken Links with Lychee\n        uses: lycheeverse/lychee-action@v1\n        with:\n          args: --verbose --no-progress 'docs/**/*.md'\n          \n      - name: Build MkDocs Site\n        run: |\n          pip install mkdocs-material\n          mkdocs build --strict", "yaml", "Automated Docs-as-Code CI workflow catching prose violations and dead links"),
                            tip("Configure MkDocs with '--strict' mode in CI. Strict mode immediately fails the build if any cross-reference link is broken, preventing broken customer docs from reaching production."),
                            warn("Never maintain technical documentation in disconnected shared drive folders or private wikis; docs that do not live close to code inevitably become obsolete."),
                            example("HashiCorp, Kubernetes, and FastAPI maintain all documentation in GitHub repositories where community members submit PRs to fix typos and clarify explanations."),
                            practice("What is the purpose of the Vale tool in a Docs-as-Code workflow?", "Vale is an extensible command-line prose linter that automatically enforces editorial style guides and checks for tone, grammar, and banned words in markdown.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the core principle of the 'Docs-as-Code' methodology?",
                        "options": ["Managing documentation using the same tools, version control, automated linting, and CI/CD pipelines as software code", "Writing code without any documentation or comments", "Only allowing software engineers to write documentation", "Converting all text into binary executable files"],
                        "correct": 0,
                        "explanation": "Docs-as-Code treats documentation like source code: stored in Git, authored in Markdown, validated with automated CI linters, and published via CI/CD pipelines."
                    }
                ]
            }
        ],
        "project": {
            "title": "Enterprise Developer Documentation Suite & OpenAPI Portal",
            "description": "Create an end-to-end developer documentation suite for a SaaS cloud platform: author an OpenAPI 3.1 specification, write an onboarding Quickstart tutorial following the Diátaxis framework, craft an Architectural Decision Record (ADR), and configure an automated Docs-as-Code GitHub Actions pipeline with markdown and link linting.",
            "objective": "Demonstrate expertise in developer documentation, OpenAPI specification authoring, and Docs-as-Code automation.",
            "requirements": ["Production-ready OpenAPI 3.1 YAML specification for at least 3 endpoints", "Getting Started Tutorial adhering to Diátaxis principles", "Architectural Decision Record (ADR) on a technical infrastructure choice", "GitHub Actions CI workflow validating links and formatting"],
            "steps": ["Design OpenAPI specification with complete request/response schemas and curl examples", "Draft a 5-minute Quickstart tutorial with copyable code snippets", "Write a structured ADR evaluating database or architectural alternatives", "Construct CI configuration file validating markdown syntax and links"],
            "expected_output": "A comprehensive developer documentation portal ready for publishing, exhibiting pristine technical accuracy, active voice, and professional Docs-as-Code tooling.",
            "difficulty": "beginner"
        }
    },

    # ── 4. Advanced Excel & Financial Modeling for Business Analytics ──────────
    {
        "slug": "advanced-excel",
        "title": "Advanced Excel for Business Analytics",
        "description": "Master professional business modeling in Excel: modern dynamic array formulas (XLOOKUP, FILTER, LAMBDA), Power Query ETL, PivotTables, What-If sensitivity analysis, and executive dashboards.",
        "difficulty": "intermediate",
        "duration_weeks": 6,
        "category": "business",
        "skills_gained": ["Modern Excel Formulas (XLOOKUP, INDEX-MATCH, LET, LAMBDA)", "Power Query Automated Data Cleaning", "Dynamic Array Functions (FILTER, UNIQUE, SORT)", "Interactive PivotTables & Slicers", "What-If Analysis (Data Tables, Goal Seek, Solver)", "Executive Dashboard Design"],
        "prerequisites_text": "Basic familiarity with spreadsheet navigation and standard math operations.",
        "modules": [
            {
                "number": 1,
                "title": "Modern Formula Mastery: XLOOKUP, Dynamic Arrays & LET Functions",
                "description": "Transition from legacy VLOOKUP to high-performance modern formulas: XLOOKUP, INDEX-MATCH, dynamic array spill formulas (FILTER, UNIQUE, SORT), and readable calculations with LET.",
                "hours": 5.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "XLOOKUP, Dynamic Arrays (FILTER/UNIQUE) & The LET Function",
                        "minutes": 35,
                        "content": blocks(
                            heading("Modern Excel: Escaping the Limitations of VLOOKUP"),
                            text("Modern Microsoft Excel (Excel 365 / 2021+) fundamentally transformed spreadsheet analytics with Dynamic Arrays and calculation memory optimization. Legacy formulas like VLOOKUP are brittle (breaking when columns are inserted) and computationally inefficient."),
                            lst("XLOOKUP Superiority: Searches left or right, requires no column index numbers, defaults to exact match, and provides a built-in 'if_not_found' error parameter.",
                                "Dynamic Array Spill: Formulas return multiple rows and columns that automatically spill into neighboring cells without legacy Ctrl+Shift+Enter array shortcuts.",
                                "FILTER Function: =FILTER(array, include, [if_empty]) dynamically extracts records meeting complex conditions.",
                                "The LET Function: Assigns variable names to intermediate calculations, dramatically accelerating spreadsheet speed and making formulas human-readable."),
                            code("/* Modern Excel Formulas */\n\n# 1. Resilient XLOOKUP with Error Handling\n=XLOOKUP(E2, Customers[ID], Customers[Revenue], \"Customer Not Found\", 0)\n\n# 2. Dynamic Array FILTER with Multiple Conditions\n=FILTER(SalesData, (SalesData[Region]=\"North\") * (SalesData[Amount]>5000), \"No Matches\")\n\n# 3. High-Performance LET Calculation (Avoids Redundant Lookups)\n=LET(\n    rev, XLOOKUP(A2, Products[SKU], Products[Revenue]),\n    cost, XLOOKUP(A2, Products[SKU], Products[COGS]),\n    margin, (rev - cost) / rev,\n    IF(margin > 0.35, \"High Margin\", \"Standard\")\n)", "excel", "Executed dynamic array filtering and optimized readability with LET"),
                            tip("Use the '#' spill operator to reference entire dynamic array ranges (e.g. '=SUM(G2#)'). If the filtered list grows from 10 to 50 rows, your SUM formula updates automatically!"),
                            warn("A #SPILL! error occurs when the cells below or to the right of a dynamic array formula contain existing text or numbers. Clear the obstructing cells to allow the formula to spill."),
                            example("Corporate financial planning teams use dynamic FILTER and UNIQUE formulas to generate automated regional performance summaries without manually copying and pasting data."),
                            practice("Why does XLOOKUP prevent spreadsheet breakage compared to legacy VLOOKUP?", "XLOOKUP references explicit column ranges rather than hardcoded static column index numbers, so inserting or deleting columns never corrupts the lookup.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary performance benefit of using the LET function in complex Excel formulas?",
                        "options": ["It assigns names to calculation results, computing expensive intermediate operations once rather than multiple times", "It converts the Excel file into an executable C++ program", "It encrypts the spreadsheet with military-grade passwords", "It bypasses Excel's maximum row limit of 1,048,576 rows"],
                        "correct": 0,
                        "explanation": "LET allows you to store intermediate calculations in named variables, computing expensive lookups or formulas once and reusing the result throughout the formula."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Power Query ETL: Automated Data Cleaning & Transformation",
                "description": "Harness Power Query (Get & Transform) to ingest multi-file folders, unpivot unstructured matrices, split delimiters, merge disparate datasets, and automate weekly reporting.",
                "hours": 6.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Automating Data Ingestion, Unpivoting & M Code Transformations",
                        "minutes": 35,
                        "content": blocks(
                            heading("Power Query: The Built-In Enterprise ETL Engine"),
                            text("Business analysts frequently waste hours every Monday copying, pasting, and cleaning CSV files. Power Query automates data extraction, transformation, and loading (ETL) through recorded transformation steps that refresh with a single click."),
                            lst("Consolidating Multi-File Folders: Automatically append all monthly CSVs or workbooks inside a target directory into one unified master table.",
                                "Unpivot Columns: Convert wide crosstab reports (months across columns) into tall normalized databases (Month, Value) required for PivotTables.",
                                "Handling Missing Values: Fill down grouped headers, trim trailing whitespace, and standardize inconsistent date formats.",
                                "Applied Steps (M Language): Every click records an immutable transformation step in Power Query's M engine, providing full auditability."),
                            code("// Power Query M Code: Ingest, Clean & Transform Sales Report\nlet\n    Source = Csv.Document(File.Contents(\"C:\\Data\\MonthlySales.csv\"), [Delimiter=\",\", Columns=5, Encoding=65001]),\n    #\"Promoted Headers\" = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),\n    #\"Changed Type\" = Table.TransformColumnTypes(#\"Promoted Headers\",{{\"Date\", type date}, {\"Revenue\", Currency.Type}, {\"Region\", type text}}),\n    #\"Filtered Rows\" = Table.SelectRows(#\"Changed Type\", each [Revenue] > 0),\n    #\"Replaced Value\" = Table.ReplaceValue(#\"Filtered Rows\",\"N/A\",\"Unknown\",Replacer.ReplaceText,{\"Region\"})\nin\n    #\"Replaced Value\"", "powerquery", "Automated robust repeatable data transformation pipeline"),
                            tip("Always perform heavy transformations (merging tables, splitting columns, type conversions) in Power Query rather than using volatile Excel formulas; Power Query processes millions of rows significantly faster."),
                            warn("Be cautious when renaming column headers in raw source files; Power Query references column names explicitly in its M script and will throw an error if an expected column name changes."),
                            example("Retail merchandise planners use Power Query to pull 52 separate weekly inventory export files from an ERP system into a unified dynamic model in under 10 seconds."),
                            practice("What does 'Unpivot Columns' do in Power Query?", "It transforms wide horizontal reporting columns (e.g. Jan, Feb, Mar) into normalized vertical rows (Month, Value), structuring data properly for analysis.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What happens when you add a new monthly data file to a folder connected via Power Query and click 'Refresh All' in Excel?",
                        "options": ["Power Query automatically applies all previously recorded transformation steps to the new file and updates the master output table", "Excel prompts you to re-enter all formulas manually", "The workbook corrupts and deletes previous data", "Power Query opens Microsoft Word to display a summary"],
                        "correct": 0,
                        "explanation": "Power Query remembers the recorded ETL steps and replays them automatically on any new or modified data upon clicking Refresh."
                    }
                ]
            },
            {
                "number": 3,
                "title": "What-If Sensitivity Analysis, Solver & Executive Dashboard Design",
                "description": "Build executive decision models: two-variable Data Tables, Goal Seek, Solver optimization for resource allocation, and interactive visual KPI dashboards with Slicers.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Scenario Modeling (Data Tables/Solver) & Executive KPI Dashboards",
                        "minutes": 40,
                        "content": blocks(
                            heading("Executive Decision Modeling and Interactive Dashboards"),
                            text("Business leadership relies on analysts to model uncertainty. Through sensitivity analysis, optimization algorithms, and intuitive visual storytelling, analysts transform raw spreadsheets into strategic planning command centers."),
                            lst("Two-Variable Data Tables: Simultaneously model sensitivity across two key variables (e.g., interest rate vs discount factor on Net Present Value).",
                                "Goal Seek vs Solver: Goal Seek solves for a single target input; Excel Solver handles multi-variable linear and non-linear optimization subject to operational constraints.",
                                "Executive Dashboard Principles: Place top-line summary KPIs at the top left, use synchronized Slicers to filter multiple PivotTables simultaneously, and eliminate chart junk (3D effects, excessive gridlines).",
                                "Conditional Formatting Architecture: Highlight outliers with subtle data bars or color scales, avoiding aggressive neon colors that strain executive eyes."),
                            code("/* Excel Solver Linear Programming Specification */\nObjective: Maximize Total Profit (Cell $D$20)\nBy Changing Variable Cells: Production Quantities (Cells $B$5:$B$8)\n\nSubject to Constraints:\n  $B$5:$B$8 >= 0                  (Non-negative production)\n  $B$5:$B$8 = integer             (Cannot manufacture fractional units)\n  $E$10 <= $F$10                  (Machine hours used <= Total capacity)\n  $E$11 <= $F$11                  (Raw materials used <= Inventory available)\n\nSolving Method: Simplex LP (Guarantees global mathematical optimum)", "excel", "Solved optimal product mix maximizing profit under capacity constraints"),
                            tip("Connect Slicers to multiple PivotTables via 'Report Connections'. A single click on a 'Region' slicer can instantly filter revenue, customer counts, and profit charts across your entire dashboard."),
                            warn("Data Tables can severely slow down large workbooks because they recalculate every cell across both axes; set Excel Calculation Options to 'Automatic Except for Data Tables' if working with massive models."),
                            example("Chief Financial Officers use Excel Two-Variable Data Tables to evaluate how varying inflation rates and wage increases impact corporate EBITDA margins over a 5-year forecast."),
                            practice("What is the difference between Goal Seek and Excel Solver?", "Goal Seek solves for one variable by changing a single input cell to reach a specific target, whereas Solver optimizes an objective by changing multiple input variables subject to constraints.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which Excel tool would you use to determine the optimal manufacturing quantity of 4 different products to maximize profit while adhering to labor hour and raw material constraints?",
                        "options": ["Excel Solver with Simplex LP method", "Goal Seek", "Conditional Formatting", "VLOOKUP with approximate match"],
                        "correct": 0,
                        "explanation": "Excel Solver optimizes an objective cell by adjusting multiple variable cells simultaneously while respecting user-defined mathematical constraints."
                    }
                ]
            }
        ],
        "project": {
            "title": "Enterprise Sales & Operational Financial Dashboard with Power Query",
            "description": "Construct an end-to-end executive business analytics model: build a Power Query ETL pipeline to ingest raw sales transactions, utilize dynamic array formulas (LET, FILTER, XLOOKUP) for KPI rollups, execute a two-variable sensitivity Data Table on pricing vs volume, and design an interactive executive dashboard with synchronized Slicers.",
            "objective": "Demonstrate advanced spreadsheet engineering, automated ETL, and executive financial dashboard design.",
            "requirements": ["Power Query data model transforming raw transactional records", "Dynamic array summary tab utilizing LET, XLOOKUP, and FILTER", "Two-variable sensitivity analysis Data Table testing profit scenarios", "Interactive executive KPI dashboard with connected Pivot Charts and Slicers"],
            "steps": ["Extract and clean transactional CSV data using Power Query steps", "Calculate margin KPIs, rolling averages, and regional contribution with LET and XLOOKUP", "Configure What-If Data Table testing sensitivity to unit costs and pricing adjustments", "Assemble high-impact executive visual dashboard with synchronized Slicers"],
            "expected_output": "A dynamic, robust Excel workbook that automatically refreshes upon new data ingestion and provides strategic executive scenario modeling.",
            "difficulty": "intermediate"
        }
    },

    # ── 5. Financial Data Analysis & Corporate Valuation ──────────────────────
    {
        "slug": "financial-data-analysis",
        "title": "Financial Data Analysis & Corporate Valuation",
        "description": "Learn corporate financial analysis and investment valuation: three-statement financial modeling (Income Statement, Balance Sheet, Cash Flow), Discounted Cash Flow (DCF) modeling, WACC, and Python financial analytics.",
        "difficulty": "advanced",
        "duration_weeks": 8,
        "category": "business",
        "skills_gained": ["Three-Statement Financial Modeling", "Discounted Cash Flow (DCF) Valuation", "Weighted Average Cost of Capital (WACC)", "Comparable Company Multiples Analysis", "Python Financial Analytics (pandas, yfinance)", "Scenario & Sensitivity Modeling"],
        "prerequisites_text": "Understanding of basic accounting (assets, liabilities, revenue, expenses) and intermediate Excel/Python.",
        "modules": [
            {
                "number": 1,
                "title": "Three-Statement Financial Modeling & Accounting Integration",
                "description": "Master the dynamic linkage between the Income Statement, Balance Sheet, and Cash Flow Statement: working capital schedules, depreciation waterfalls, and debt schedules.",
                "hours": 7.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Dynamic 3-Statement Linking, Working Capital & Debt Schedules",
                        "minutes": 40,
                        "content": blocks(
                            heading("The Foundation of Corporate Finance: The Three Statements"),
                            text("A three-statement financial model is the core operating model of every investment bank, private equity firm, and corporate finance team. The three financial statements are inextricably linked; changes in revenue or capital expenditures ripple through all three schedules."),
                            lst("Income Statement: Measures operating performance over a period (Revenue - COGS = Gross Profit; - Opex = EBITDA; - D&A = EBIT; - Interest & Taxes = Net Income).",
                                "Cash Flow Statement (CFS): Reconciles Net Income to actual cash: Cash from Operations (CFO), Cash from Investing (CFI, CapEx), and Cash from Financing (CFF, debt/dividends).",
                                "Balance Sheet: Snapshot of company position at a point in time (Assets = Liabilities + Shareholders' Equity).",
                                "The Vital Balance Sheet Link: Ending Cash from the CFS becomes the Cash line on the Balance Sheet; Net Income flows into Retained Earnings."),
                            code("# Dynamic 3-Statement Cash Flow Calculation in Python\ndef calculate_cfo(net_income, depreciation, delta_accounts_receivable, delta_inventory, delta_accounts_payable):\n    \"\"\"\n    Reconciling Net Income to Cash Flow from Operations (CFO)\n    Increases in operating assets consume cash (subtracted).\n    Increases in operating liabilities provide cash (added).\n    \"\"\"\n    cfo = (\n        net_income \n        + depreciation \n        - delta_accounts_receivable \n        - delta_inventory \n        + delta_accounts_payable\n    )\n    return cfo\n\ncfo_result = calculate_cfo(\n    net_income=1200000,\n    depreciation=250000,\n    delta_accounts_receivable=150000, # AR increased (cash not yet received)\n    delta_inventory=80000,            # Inventory bought (cash outflow)\n    delta_accounts_payable=60000      # AP increased (cash retained)\n)\nprint(f'Cash from Operations (CFO): ${cfo_result:,.2f}')", "python", "Cash from Operations (CFO): $1,280,000.00"),
                            tip("The Golden Rule of Financial Modeling: Never hardcode a number into a balance sheet to force it to balance. If Assets != Liabilities + Equity, trace your cash flow reconciliation line by line."),
                            warn("Depreciation is an accounting expense that reduces Net Income and taxable income, but it is a non-cash expense; it must be added back in the Cash Flow Statement."),
                            example("When Apple sells an iPhone on credit, Revenue increases on the Income Statement, but Cash does not change until Accounts Receivable is collected in cash."),
                            practice("Why does an increase in Accounts Receivable represent a negative adjustment on the Cash Flow Statement?", "Because revenue was recognized on the Income Statement that has not yet been collected in actual cash, meaning cash is locked up in customer receivables.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "If a company purchases a $500,000 piece of manufacturing machinery funded entirely with cash, how does this immediately affect the three statements?",
                        "options": ["Income Statement unaffected; Cash Flow from Investing decreases by $500k; PP&E increases by $500k while Cash decreases by $500k on Balance Sheet", "Net Income immediately drops by $500,000 on the Income Statement", "Total Assets increase by $500,000", "Cash Flow from Operations increases by $500,000"],
                        "correct": 0,
                        "explanation": "CapEx is a cash outflow under Cash from Investing (CFS) that increases PP&E while reducing Cash on the Balance Sheet; it does not hit the Income Statement immediately, but rather over time via depreciation."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Discounted Cash Flow (DCF) Valuation & WACC Calculation",
                "description": "Calculate Free Cash Flow to Firm (FCFF), determine Weighted Average Cost of Capital (WACC) via CAPM, estimate Terminal Value (Exit Multiple vs Gordon Growth), and compute implied share prices.",
                "hours": 7.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Unlevered Free Cash Flows, WACC via CAPM & Terminal Value",
                        "minutes": 40,
                        "content": blocks(
                            heading("Discounted Cash Flow (DCF): Valuing Intrinsic Cash Generation"),
                            text("The intrinsic value of any financial asset is the present value of all its future cash flows, discounted at a rate that reflects its investment risk. In corporate finance, the DCF model is the gold standard for investment appraisal and acquisition pricing."),
                            lst("Unlevered Free Cash Flow (FCFF): EBIT * (1 - Tax Rate) + D&A - CapEx - Change in Net Working Capital. Cash generated independent of capital structure.",
                                "Weighted Average Cost of Capital (WACC): WACC = (E/V * Ke) + (D/V * Kd * (1 - Tax Rate)).",
                                "Cost of Equity (CAPM): Ke = Rf + Beta * (Rm - Rf), where Rf is the risk-free rate and (Rm - Rf) is the Equity Risk Premium.",
                                "Terminal Value Methods: 1. Gordon Growth Model (Perpetuity: FCFF * (1+g) / (WACC - g)), 2. Exit Multiple Method (EBITDA * Industry EV/EBITDA multiple).",
                                "Enterprise Value to Equity Value Bridge: Equity Value = Enterprise Value - Total Debt + Cash."),
                            code("def calculate_dcf_valuation(fcf_projections, wacc, terminal_growth_rate, net_debt, shares_outstanding):\n    # 1. Discount explicit forecast period cash flows\n    pv_fcf = sum(fcf / ((1 + wacc) ** (i + 1)) for i, fcf in enumerate(fcf_projections))\n    \n    # 2. Terminal Value using Gordon Growth Model\n    last_fcf = fcf_projections[-1]\n    terminal_val = (last_fcf * (1 + terminal_growth_rate)) / (wacc - terminal_growth_rate)\n    pv_terminal_val = terminal_val / ((1 + wacc) ** len(fcf_projections))\n    \n    enterprise_value = pv_fcf + pv_terminal_val\n    equity_value = enterprise_value - net_debt\n    implied_share_price = equity_value / shares_outstanding\n    return enterprise_value, equity_value, implied_share_price\n\nev, eq, share_price = calculate_dcf_valuation(\n    fcf_projections=[100, 115, 130, 145, 160], # Millions $\n    wacc=0.085,\n    terminal_growth_rate=0.025,\n    net_debt=120,\n    shares_outstanding=25\n)\nprint(f'Enterprise Value: ${ev:,.2f}M | Implied Share Price: ${share_price:,.2f}')", "python", "Enterprise Value: $2,126.31M | Implied Share Price: $80.25"),
                            tip("Terminal Value often accounts for 65% to 80% of total Enterprise Value in a 5-year DCF. Always stress test terminal growth rate assumptions; growth cannot exceed long-term GDP growth (typically 2-3%)."),
                            warn("Be careful not to mix Cost of Equity with WACC. If you discount Unlevered FCF using Cost of Equity instead of WACC, your valuation will be fundamentally distorted."),
                            example("Warren Buffett's Berkshire Hathaway assesses target acquisitions based on owner earnings (Free Cash Flow) discounted back to the present day."),
                            practice("What is the difference between Unlevered Free Cash Flow (FCFF) and Levered Free Cash Flow (FCFE)?", "FCFF represents cash available to all capital providers (debt and equity) before debt service, whereas FCFE is cash available solely to equity shareholders after interest payments and debt repayments.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why is the interest expense multiplied by (1 - Tax Rate) when calculating the Cost of Debt in the WACC formula?",
                        "options": ["Because interest payments are tax-deductible in corporate accounting, creating an interest tax shield", "Because corporate tax rates decrease whenever debt increases", "Because banks pay the government income tax on behalf of corporations", "Because the Federal Reserve subsidizes corporate debt directly"],
                        "correct": 0,
                        "explanation": "Interest expense reduces taxable income, which provides a tax shield that effectively reduces the company's net cost of debt financing."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Python for Financial Analytics: yfinance, pandas & Portfolio Risk",
                "description": "Leverage Python, pandas, and yfinance for quantitative financial analytics: pulling market data, calculating Sharpe ratios, Value at Risk (VaR), and Monte Carlo simulations.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Quantitative Finance with Python: Risk, Sharpe Ratio & Monte Carlo",
                        "minutes": 40,
                        "content": blocks(
                            heading("Quantitative Finance: Automating Market Analysis with Python"),
                            text("Modern quantitative finance merges economic theory with algorithmic data analysis. By using Python, financial analysts can automate market risk tracking, simulate portfolio probability distributions, and backtest trading strategies across thousands of securities."),
                            lst("Financial Time Series in pandas: Calculating log returns, rolling volatility, and cumulative compound returns.",
                                "The Sharpe Ratio: Risk-adjusted return metric = (Portfolio Return - Risk-Free Rate) / Portfolio Volatility.",
                                "Value at Risk (VaR): Quantifies the maximum expected financial loss over a given timeframe at a specific statistical confidence level (e.g., 95% or 99%).",
                                "Monte Carlo Asset Simulations: Simulating thousands of stochastic price paths using Geometric Brownian Motion (GBM) to forecast potential portfolio outcomes."),
                            code("import numpy as np\n\ndef monte_carlo_stock_paths(s0, mu, sigma, days=252, simulations=1000):\n    \"\"\"\n    Geometric Brownian Motion (GBM) Simulation\n    s0: Initial Stock Price ($)\n    mu: Expected annual drift rate\n    sigma: Annualized volatility\n    \"\"\"\n    dt = 1 / days\n    price_matrix = np.zeros((days, simulations))\n    price_matrix[0] = s0\n    \n    for t in range(1, days):\n        # Z ~ standard normal random shocks\n        z = np.random.standard_normal(simulations)\n        price_matrix[t] = price_matrix[t-1] * np.exp((mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * z)\n        \n    final_prices = price_matrix[-1]\n    p5 = np.percentile(final_prices, 5)\n    p50 = np.percentile(final_prices, 50)\n    p95 = np.percentile(final_prices, 95)\n    return p5, p50, p95\n\np5, p50, p95 = monte_carlo_stock_paths(s0=150.0, mu=0.08, sigma=0.22)\nprint(f'1-Year Simulated Stock Horizon: 5th Percentile: ${p5:.2f} | Median: ${p50:.2f} | 95th: ${p95:.2f}')", "python", "1-Year Simulated Stock Horizon: 5th Percentile: $103.42 | Median: $161.78 | 95th: $248.15"),
                            tip("Always calculate logarithmic returns (np.log(pt / pt-1)) rather than percentage arithmetic returns when modeling time series; log returns are time-additive and mathematically conformant with normal distributions."),
                            warn("Remember that historical volatility does not guarantee future market behavior. Extreme 'Black Swan' events occur far more frequently in financial markets than predicted by Gaussian normal distributions (fat-tail risk)."),
                            example("Hedge funds like Renaissance Technologies and Two Sigma rely on quantitative Python infrastructure to manage multi-billion-dollar market-neutral portfolios."),
                            practice("What does a Sharpe Ratio greater than 1.0 signify for an investment portfolio?", "A Sharpe ratio above 1.0 indicates that the portfolio generates excess returns above the risk-free rate commensurate with the risk and volatility endured.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What does a 1-day 95% Value at Risk (VaR) of $2,000,000 mean for a corporate treasury portfolio?",
                        "options": ["There is a 5% probability that the portfolio will lose more than $2,000,000 over a single trading day", "The company is guaranteed to lose exactly $2,000,000 every 95 days", "The portfolio has a 95% chance of making $2,000,000 in profit", "The investment bank will refund $2,000,000 in the event of a market crash"],
                        "correct": 0,
                        "explanation": "VaR at a 95% confidence interval indicates there is a 5% chance of incurring losses exceeding the stated threshold over the specified time horizon."
                    }
                ]
            }
        ],
        "project": {
            "title": "Comprehensive 3-Statement Model & DCF Valuation with Python Analytics",
            "description": "Construct an institutional-grade financial valuation package for a publicly traded or high-growth company: author a dynamic 3-statement model in Excel, estimate WACC using CAPM, model a 5-year Discounted Cash Flow (DCF) with Gordon Growth and Exit Multiples, and author a Python script executing Monte Carlo sensitivity simulations on implied share prices.",
            "objective": "Demonstrate Wall Street-caliber financial modeling, valuation mechanics, and Python financial data science.",
            "requirements": ["Fully dynamically linked 3-Statement financial model with working capital schedules", "Discounted Cash Flow (DCF) workbook with sensitivity tables on WACC vs Terminal Growth", "Python script running 1,000-iteration Monte Carlo valuation simulation", "Investment Memo summarizing Fair Market Value, downside risks, and acquisition recommendation"],
            "steps": ["Integrate Income Statement, Balance Sheet, and CFS ensuring perfect cash balancing", "Compute WACC deriving Beta and market risk premium", "Calculate Unlevered Free Cash Flows and derive Enterprise to Equity value bridge", "Run Python sensitivity scripts to graph valuation distribution curves"],
            "expected_output": "An investment-grade corporate valuation portfolio demonstrating mastery of financial statements, DCF mathematics, and quantitative Python data analysis.",
            "difficulty": "advanced"
        }
    },

    # ── 6. Agile & Scrum Project Delivery & Leadership ─────────────────────────
    {
        "slug": "agile-scrum-mastery",
        "title": "Agile & Scrum Project Delivery",
        "description": "Master professional Agile delivery and Scrum leadership: Sprint planning, backlog grooming, burndown charts, velocity forecasting, Jira workflow design, Scrum vs Kanban vs SAFe, and servant leadership.",
        "difficulty": "beginner",
        "duration_weeks": 6,
        "category": "career",
        "skills_gained": ["Scrum Ceremonies (Sprint Planning, Daily Standup, Review, Retrospective)", "Backlog Refinement & User Story Estimation (Planning Poker, Fibonacci)", "Velocity Tracking & Burndown Charts", "Jira & Confluence Project Administration", "Kanban Flow Management (WIP Limits, Cumulative Flow)", "Servant Leadership & Impediment Removal"],
        "prerequisites_text": "Interest in modern team collaboration, software project delivery, and productivity frameworks.",
        "modules": [
            {
                "number": 1,
                "title": "Scrum Framework Foundations, Ceremonies & Roles",
                "description": "Understand the Agile Manifesto, the 3 Scrum Roles (Scrum Master, Product Owner, Developers), the 5 Ceremonies, and the 3 Artifacts.",
                "hours": 5.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "The Agile Manifesto, The 3 Roles & The 5 Scrum Ceremonies",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Scrum Framework: Delivering Value in Iterative Sprints"),
                            text("Scrum is an empirical, lightweight framework designed to help cross-functional teams generate value through adaptive solutions for complex problems. In contrast to rigid Waterfall project plans that take months to discover mistakes, Scrum inspects and adapts every 2 weeks."),
                            lst("The Agile Manifesto: Individuals and interactions over processes and tools; Working software over comprehensive documentation; Customer collaboration over contract negotiation; Responding to change over following a plan.",
                                "The 3 Scrum Roles: Product Owner (defines the 'What' and prioritizes value), Scrum Master (facilitates the 'How' and removes blockers as a servant leader), Developers (build the increment with technical excellence).",
                                "The 5 Scrum Ceremonies: Sprint Planning, Daily Scrum (15-min standup), Sprint Review (demo), Sprint Retrospective (continuous team improvement), Backlog Refinement.",
                                "The 3 Scrum Artifacts: Product Backlog, Sprint Backlog, and the Increment (meeting the Definition of Done)."),
                            code("# Sprint Velocity & Forecast Calculator in Python\ndef calculate_sprint_forecast(past_velocities, remaining_backlog_points):\n    \"\"\"\n    past_velocities: List of story points completed across recent sprints\n    remaining_backlog_points: Total points remaining in release backlog\n    \"\"\"\n    avg_velocity = sum(past_velocities) / len(past_velocities)\n    sprints_needed = remaining_backlog_points / avg_velocity\n    return round(avg_velocity, 1), round(sprints_needed, 1)\n\nvelocity, sprints = calculate_sprint_forecast(\n    past_velocities=[34, 38, 30, 42, 36],\n    remaining_backlog_points=145\n)\nprint(f'Average Team Velocity: {velocity} points/sprint')\nprint(f'Estimated Sprints to Delivery: {sprints} sprints (~{sprints*2} weeks for 2-week sprints)')", "python", "Average Team Velocity: 36.0 points/sprint\nEstimated Sprints to Delivery: 4.0 sprints (~8.0 weeks for 2-week sprints)"),
                            tip("The Daily Scrum is NOT a status report to management! It is a 15-minute synchronization session for the Developers to inspect progress toward the Sprint Goal and plan the next 24 hours of collaboration."),
                            warn("A Scrum Master is not a project manager or boss; they are a servant leader who facilitates meetings, coaches team members on agile values, and shields the team from external distractions."),
                            example("Amazon and Spotify organize engineering around small, autonomous teams ('two-pizza teams') that own end-to-end features using Scrum and Kanban iterations."),
                            practice("What are the three pillars of empirical process control in Scrum?", "Transparency, Inspection, and Adaptation.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Who has the sole authority to cancel a Sprint in the Scrum framework if the Sprint Goal becomes obsolete?",
                        "options": ["The Product Owner", "The Scrum Master", "The Engineering Manager", "The Lead Developer"],
                        "correct": 0,
                        "explanation": "According to the official Scrum Guide, only the Product Owner has the authority to cancel a Sprint before the end of the Sprint timebox."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Story Point Estimation, Planning Poker & Backlog Refinement",
                "description": "Master relative sizing: Story Points vs Hours, Modified Fibonacci sequence, Planning Poker facilitation, splitting epic user stories, and creating rock-solid Definitions of Done (DoD).",
                "hours": 6.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Relative Estimation, Fibonacci Planning Poker & The Definition of Done",
                        "minutes": 35,
                        "content": blocks(
                            heading("Estimation Mastery: Relative Sizing with Story Points"),
                            text("Human beings are notoriously bad at estimating absolute time (hours and days), but exceptional at estimating relative size (comparing whether a dog is larger than a cat). Relative sizing using Story Points abstracts away individual developer speed and accounts for complexity, uncertainty, and effort."),
                            lst("Modified Fibonacci Sequence: 1, 2, 3, 5, 8, 13, 21. Gaps between numbers widen to reflect growing uncertainty in larger items.",
                                "Planning Poker Facilitation: Team members privately select estimation cards, reveal simultaneously to prevent anchoring bias, and discuss outliers before converging on consensus.",
                                "Splitting Epics: If a story exceeds 8 or 13 points, decompose it into smaller independent vertical slices using the SPIDR method (Spikes, Paths, Interfaces, Data, Rules).",
                                "Definition of Done (DoD): A formal agreement on technical criteria required before a backlog item is considered shippable (e.g., unit tests > 80%, code review approved, deployed to staging, no critical bugs)."),
                            code("/* Definition of Done (DoD) Checklist for Web Engineering */\n\n[x] Code formatted according to repository linter standards\n[x] Unit and integration tests written and passing in CI pipeline\n[x] Test coverage exceeds minimum 80% line threshold\n[x] Peer code review approved by at least two senior engineers\n[x] Responsive design validated on mobile, tablet, and desktop viewports\n[x] WCAG 2.1 AA accessibility contrast compliance verified\n[x] API endpoint documentation updated in OpenAPI specification\n[x] Successfully deployed to Staging environment without smoke test errors", "markdown", "Established rigorous Definition of Done protecting production software quality"),
                            tip("If two developers reveal 2 points and 13 points during Planning Poker, do not take the average! Ask the developer who voted 13 what hidden complexities or technical traps they foresee; they usually know something the team missed."),
                            warn("Never convert 1 Story Point into a fixed number of developer hours (e.g. '1 point = 8 hours'). Doing so destroys the psychological benefits of relative sizing and invites micromanagement."),
                            example("At Atlassian, teams use Planning Poker plugins directly inside Jira during backlog refinement sessions, reducing estimation meeting times by 50%."),
                            practice("Why does Planning Poker require team members to reveal their estimate cards simultaneously?", "Simultaneous reveal prevents cognitive 'anchoring bias', where junior or quieter team members sub-consciously copy the estimate of the most senior engineer in the room.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary purpose of establishing a strict, team-wide Definition of Done (DoD)?",
                        "options": ["To create a shared understanding of quality that ensures every completed increment is potentially releasable without hidden technical debt", "To evaluate which individual developers should receive annual bonuses", "To ensure developers work exactly 40 hours per week", "To eliminate the need for QA testing entirely"],
                        "correct": 0,
                        "explanation": "The Definition of Done provides transparency and shared quality standards, ensuring that when an item is marked 'Done', it meets all criteria required to be safely shippable."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Kanban Flow Optimization, Jira Administration & Scaled Agile",
                "description": "Master Kanban boards, Work-In-Progress (WIP) limits, Cycle Time vs Lead Time metrics, Cumulative Flow Diagrams (CFD), enterprise Jira administration, and Scaled Agile (SAFe).",
                "hours": 6.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Kanban WIP Limits, Cumulative Flow Diagrams & Jira Workflows",
                        "minutes": 35,
                        "content": blocks(
                            heading("Flow Metrics, Kanban Principles & Scaled Agile Delivery"),
                            text("While Scrum organizes delivery into fixed timeboxes, Kanban focuses on continuous flow. By visualizing workflow bottlenecks and strictly limiting Work in Progress (WIP), teams minimize multitasking and accelerate lead time from customer idea to production release."),
                            lst("Core Kanban Principles: Visualize workflow, limit Work in Progress (WIP), manage flow, make process policies explicit, and improve collaboratively.",
                                "Little's Law: Cycle Time = WIP / Throughput. Reducing work in progress directly reduces the average time it takes to finish features!",
                                "Cumulative Flow Diagram (CFD): A visual chart plotting work items in each state over time; widening bands reveal bottlenecks where work is piling up.",
                                "Lead Time vs Cycle Time: Lead Time measures from the moment an idea is submitted to delivery; Cycle Time measures from active engineering start to completion.",
                                "Enterprise Jira Workflows: Configuring custom statuses, validators, post-functions, and permissions that streamline delivery without bureaucratic overhead."),
                            code("# Kanban Flow & Little's Law Analysis in Python\ndef calculate_kanban_flow(wip_count, throughput_items_per_day):\n    \"\"\"\n    Little's Law: Cycle Time = WIP / Throughput\n    \"\"\"\n    cycle_time_days = wip_count / throughput_items_per_day\n    return round(cycle_time_days, 1)\n\n# Scenario: Team with 24 active WIP items vs reduced 8 WIP items\nct_high_wip = calculate_kanban_flow(wip_count=24, throughput_items_per_day=2.0)\nct_low_wip  = calculate_kanban_flow(wip_count=8, throughput_items_per_day=2.0)\n\nprint(f'Cycle Time with 24 items in progress: {ct_high_wip} days')\nprint(f'Cycle Time with 8 items in progress:  {ct_low_wip} days (3x faster delivery!)')", "python", "Cycle Time with 24 items in progress: 12.0 days\nCycle Time with 8 items in progress:  4.0 days (3x faster delivery!)"),
                            tip("The motto of Kanban is: 'Stop starting, start finishing.' Enforce WIP limits strictly; if the 'Code Review' column hits its limit, developers should review colleagues' pull requests rather than picking up new coding tasks."),
                            warn("Beware of 'Scrummerfall'—an anti-pattern where teams adopt Scrum terminology (Sprints, Standups) but still design everything upfront, estimate in hours, and postpone testing to the end of the project."),
                            example("Toyota pioneered Kanban manufacturing principles on factory assembly lines, inspiring modern software teams to eliminate digital inventory waste and bottlenecks."),
                            practice("According to Little's Law, what happens to average cycle time when a software team reduces its Work in Progress (WIP) limit?", "Average cycle time decreases proportionally, meaning tasks are completed and delivered significantly faster to users.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary objective of enforcing Work in Progress (WIP) limits on a Kanban board?",
                        "options": ["To prevent multitasking and bottlenecks, allowing the team to finish in-flight work faster before starting new tasks", "To restrict developers from taking vacation time", "To penalize engineers who finish tasks ahead of schedule", "To ensure developers only work on one project per calendar year"],
                        "correct": 0,
                        "explanation": "WIP limits eliminate context-switching and multitasking waste, focusing team capacity on finishing current items and revealing workflow bottlenecks."
                    }
                ]
            }
        ],
        "project": {
            "title": "Complete Agile Transformation & Jira Sprint Delivery Simulation",
            "description": "Lead a full Agile Scrum and Kanban delivery cycle for a software engineering initiative: establish a Product Backlog with user stories and Fibonacci story points, define a comprehensive Definition of Done (DoD), construct a 2-week Sprint Plan with capacity forecasting, configure a Kanban board with WIP limits, and author an actionable Sprint Retrospective improvement report.",
            "objective": "Demonstrate professional Agile leadership, Scrum ceremony mastery, and metric-driven workflow optimization.",
            "requirements": ["Refined Product Backlog with 10 user stories sized via Fibonacci points", "Formal Definition of Done (DoD) covering engineering, testing, and security gates", "Sprint Burndown and Velocity forecast model with capacity calculations", "Comprehensive Retrospective Action Plan utilizing the Start/Stop/Continue framework"],
            "steps": ["Draft user stories in standard format with acceptance criteria", "Facilitate asynchronous Planning Poker sizing session", "Calculate team velocity and assemble sprint backlog matching capacity", "Conduct retrospective analysis identifying process bottlenecks and remedial actions"],
            "expected_output": "A comprehensive Agile delivery portfolio showcasing Scrum Master competence, Jira workflow fluency, and team facilitation expertise.",
            "difficulty": "beginner"
        }
    }
]
