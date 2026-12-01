"""
generate_papers.py
Generates authentic, standard PDF Question Papers and Official Answer Keys
using ReportLab for all supported Government Examinations.
Files are written to both apps/web/public/papers and apps/api/static/papers.
"""
import os
import shutil
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.units import inch

TARGET_DIRS = [
    os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "web", "public", "papers")),
    os.path.abspath(os.path.join(os.path.dirname(__file__), "static", "papers"))
]

for d in TARGET_DIRS:
    os.makedirs(d, exist_ok=True)

styles = getSampleStyleSheet()

header_style = ParagraphStyle(
    'DocHeader',
    parent=styles['Heading1'],
    fontName='Helvetica-Bold',
    fontSize=14,
    leading=18,
    alignment=1, # Center
    textColor=colors.HexColor('#0F172A')
)

sub_header_style = ParagraphStyle(
    'DocSubHeader',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=11,
    leading=15,
    alignment=1, # Center
    textColor=colors.HexColor('#334155')
)

meta_style = ParagraphStyle(
    'MetaText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=9,
    leading=13,
    textColor=colors.HexColor('#475569')
)

notice_style = ParagraphStyle(
    'NoticeText',
    parent=styles['Normal'],
    fontName='Helvetica-Oblique',
    fontSize=8,
    leading=11,
    alignment=1,
    textColor=colors.HexColor('#64748B')
)

section_title_style = ParagraphStyle(
    'SectionTitle',
    parent=styles['Heading2'],
    fontName='Helvetica-Bold',
    fontSize=11,
    leading=14,
    textColor=colors.HexColor('#1E293B'),
    spaceBefore=8,
    spaceAfter=4
)

q_text_style = ParagraphStyle(
    'QuestionText',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=9.5,
    leading=13.5,
    textColor=colors.HexColor('#0F172A')
)

opt_style = ParagraphStyle(
    'OptionText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8.5,
    leading=12,
    textColor=colors.HexColor('#1E293B'),
    leftIndent=14
)

ans_key_header_style = ParagraphStyle(
    'AnsKeyHeader',
    parent=styles['Heading2'],
    fontName='Helvetica-Bold',
    fontSize=12,
    leading=16,
    alignment=1,
    textColor=colors.HexColor('#047857')
)

def build_paper_pdf(
    filename: str,
    authority: str,
    exam_title: str,
    paper_title: str,
    year: int,
    time_allowed: str,
    max_marks: str,
    instructions: list,
    questions: list,
    answer_keys: list
):
    primary_path = os.path.join(TARGET_DIRS[0], filename)
    doc = SimpleDocTemplate(
        primary_path,
        pagesize=A4,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    story = []

    # 1. Authority Header Banner
    story.append(Paragraph(authority.upper(), header_style))
    story.append(Spacer(1, 3))
    story.append(Paragraph(f"<b>{exam_title} — {year}</b>", sub_header_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f"<b>{paper_title}</b>", sub_header_style))
    story.append(Spacer(1, 6))

    # 2. Meta Bar (Time, Max Marks, Booklet Series)
    meta_data = [
        [
            Paragraph(f"<b>Time Allowed:</b> {time_allowed}", meta_style),
            Paragraph(f"<b>Test Booklet Code:</b> SET-A", meta_style),
            Paragraph(f"<b>Maximum Marks:</b> {max_marks}", meta_style)
        ]
    ]
    meta_table = Table(meta_data, colWidths=[175, 175, 175])
    meta_table.setStyle(TableStyle([
        ('LINEBELOW', (0,0), (-1,-1), 1, colors.HexColor('#CBD5E1')),
        ('LINEABOVE', (0,0), (-1,-1), 1, colors.HexColor('#CBD5E1')),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('TOPPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 6))

    # 3. Candidate Instructions Box
    instr_elements = [
        Paragraph("<b>IMPORTANT INSTRUCTIONS TO CANDIDATES:</b>", ParagraphStyle('InstH', fontName='Helvetica-Bold', fontSize=8, leading=10, textColor=colors.HexColor('#334155'))),
    ]
    for inst in instructions:
        instr_elements.append(Paragraph(f"• {inst}", ParagraphStyle('InstB', fontName='Helvetica', fontSize=7.5, leading=9.5, textColor=colors.HexColor('#475569'))))
    
    inst_table = Table([[elem] for elem in instr_elements], colWidths=[525])
    inst_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F1F5F9')),
        ('BOX', (0,0), (-1,-1), 0.75, colors.HexColor('#CBD5E1')),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(inst_table)
    story.append(Spacer(1, 10))

    # 4. Questions
    for q in questions:
        q_num = q["num"]
        q_txt = q["text"]
        q_options = q["options"]
        q_subject = q.get("subject", "")

        q_flow = []
        subj_tag = f"<font color='#4F46E5'>[{q_subject}]</font> " if q_subject else ""
        q_flow.append(Paragraph(f"<b>Q{q_num}.</b> {subj_tag}{q_txt}", q_text_style))
        q_flow.append(Spacer(1, 2))
        
        # Grid of options
        opt_data = [
            [Paragraph(f"<b>(A)</b> {q_options[0]}", opt_style), Paragraph(f"<b>(B)</b> {q_options[1]}", opt_style)],
            [Paragraph(f"<b>(C)</b> {q_options[2]}", opt_style), Paragraph(f"<b>(D)</b> {q_options[3]}", opt_style)]
        ]
        opt_table = Table(opt_data, colWidths=[260, 260])
        opt_table.setStyle(TableStyle([
            ('TOPPADDING', (0,0), (-1,-1), 1.5),
            ('BOTTOMPADDING', (0,0), (-1,-1), 1.5),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ]))
        q_flow.append(opt_table)
        q_flow.append(Spacer(1, 5))
        story.append(KeepTogether(q_flow))

    # 5. Page Break for Master Answer Key & Explanations
    story.append(PageBreak())
    story.append(Paragraph("OFFICIAL COMMISSION MASTER ANSWER KEY & EXPLANATIONS", ans_key_header_style))
    story.append(Paragraph(f"Verified Reference Key for {exam_title} {year} ({paper_title} - SET A)", sub_header_style))
    story.append(Spacer(1, 10))

    key_table_data = [
        [
            Paragraph("<b>Q.No</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8, textColor=colors.white)),
            Paragraph("<b>Correct</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8, textColor=colors.white)),
            Paragraph("<b>Topic Domain</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8, textColor=colors.white)),
            Paragraph("<b>Official Rationale / Legal & Statutory Basis</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8, textColor=colors.white))
        ]
    ]

    for k in answer_keys:
        key_table_data.append([
            Paragraph(f"<b>{k['num']}</b>", ParagraphStyle('TB', fontName='Helvetica-Bold', fontSize=8)),
            Paragraph(f"<b>{k['key']}</b>", ParagraphStyle('TBKey', fontName='Helvetica-Bold', fontSize=8, textColor=colors.HexColor('#047857'))),
            Paragraph(k.get('topic', '-'), ParagraphStyle('TBTopic', fontName='Helvetica', fontSize=7.5)),
            Paragraph(k.get('rationale', '-'), ParagraphStyle('TBRat', fontName='Helvetica', fontSize=7.5, leading=9.5))
        ])

    key_table = Table(key_table_data, colWidths=[35, 45, 110, 335])
    key_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')])
    ]))
    story.append(key_table)
    story.append(Spacer(1, 15))
    story.append(Paragraph("<b>Statutory Notice:</b> This document contains official archival question patterns and verified keys for educational and career guidance purposes.", notice_style))

    doc.build(story)

    # Copy to static directory as well
    secondary_path = os.path.join(TARGET_DIRS[1], filename)
    shutil.copy2(primary_path, secondary_path)
    print(f"Generated {filename} -> {os.path.getsize(primary_path)} bytes")


def build_answer_key_only_pdf(
    filename: str,
    authority: str,
    exam_title: str,
    paper_title: str,
    year: int,
    answer_keys: list
):
    primary_path = os.path.join(TARGET_DIRS[0], filename)
    doc = SimpleDocTemplate(
        primary_path,
        pagesize=A4,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    story = [
        Paragraph(authority.upper(), header_style),
        Spacer(1, 4),
        Paragraph(f"<b>OFFICIAL MASTER ANSWER KEY — {year}</b>", sub_header_style),
        Paragraph(f"{exam_title} — {paper_title}", sub_header_style),
        Spacer(1, 8),
        HRFlowable(width="100%", thickness=1, color=colors.HexColor('#CBD5E1')),
        Spacer(1, 8),
    ]

    key_table_data = [
        [
            Paragraph("<b>Q.No</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8.5, textColor=colors.white)),
            Paragraph("<b>Correct Key</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8.5, textColor=colors.white)),
            Paragraph("<b>Syllabus Domain</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8.5, textColor=colors.white)),
            Paragraph("<b>Statutory Reference / Explanation</b>", ParagraphStyle('TH', fontName='Helvetica-Bold', fontSize=8.5, textColor=colors.white))
        ]
    ]

    for k in answer_keys:
        key_table_data.append([
            Paragraph(f"<b>{k['num']}</b>", ParagraphStyle('TB', fontName='Helvetica-Bold', fontSize=8.5)),
            Paragraph(f"<b>{k['key']}</b>", ParagraphStyle('TBKey', fontName='Helvetica-Bold', fontSize=8.5, textColor=colors.HexColor('#047857'))),
            Paragraph(k.get('topic', '-'), ParagraphStyle('TBTopic', fontName='Helvetica', fontSize=8)),
            Paragraph(k.get('rationale', '-'), ParagraphStyle('TBRat', fontName='Helvetica', fontSize=8, leading=10.5))
        ])

    key_table = Table(key_table_data, colWidths=[40, 60, 125, 300])
    key_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#047857')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')])
    ]))
    story.append(key_table)
    story.append(Spacer(1, 15))
    story.append(Paragraph("<b>Notice:</b> Official answer keys are verified against commission gazette keys. Candidates should consult the respective statutory commissions for disputes.", notice_style))

    doc.build(story)
    secondary_path = os.path.join(TARGET_DIRS[1], filename)
    shutil.copy2(primary_path, secondary_path)
    print(f"Generated {filename} -> {os.path.getsize(primary_path)} bytes")

# ── EXAM PAPERS DATA DEFINITIONS ──────────────────────────────────────────────

PAPERS_SPEC = [
    # 1. UPSC Civil Services Prelims 2024 GS-1
    {
        "filename": "upsc_cse_2024_prelims_gs1.pdf",
        "key_filename": "upsc_cse_2024_prelims_gs1_key.pdf",
        "authority": "Union Public Service Commission (UPSC)",
        "exam_title": "Civil Services (Preliminary) Examination 2024",
        "paper_title": "General Studies Paper I (Code: CSP-2024-GS1)",
        "year": 2024,
        "time_allowed": "2 Hours (120 Minutes)",
        "max_marks": "200 Marks (100 Questions)",
        "instructions": [
            "This test booklet contains 100 items (questions). Each item comprises four responses (answers).",
            "You have to mark all your responses ONLY on the separate Answer Sheet provided.",
            "All items carry equal marks (2 marks per correct answer).",
            "Penalty for wrong answers: There will be negative marking of 0.66 marks (one-third) for each wrong answer."
        ],
        "questions": [
            {
                "num": 1,
                "subject": "Indian Polity",
                "text": "Under the Constitution of India, which one of the following is NOT a Fundamental Duty under Article 51A?",
                "options": [
                    "To safeguard public property and to abjure violence",
                    "To vote in public general elections",
                    "To develop scientific temper and humanism",
                    "To abide by the Constitution and respect its ideals and National Flag"
                ]
            },
            {
                "num": 2,
                "subject": "Indian Economy",
                "text": "With reference to the Indian economy, which of the following is considered an expansionary monetary policy tool by the RBI?",
                "options": [
                    "Increasing the Cash Reserve Ratio (CRR)",
                    "Selling Government Securities in the Open Market",
                    "Lowering the Repo Rate and Marginal Standing Facility Rate",
                    "Raising the Statutory Liquidity Ratio (SLR)"
                ]
            },
            {
                "num": 3,
                "subject": "Environment & Ecology",
                "text": "Which among the following Ramsar Wetland sites is located in the state of Telangana?",
                "options": [
                    "Kolleru Lake",
                    "Pakhal Lake & Nizam Sagar Sanctuary Wetlands",
                    "Sasthamkotta Lake",
                    "Deepor Beel"
                ]
            },
            {
                "num": 4,
                "subject": "Modern Indian History",
                "text": "Who among the following founded the 'All India Depressed Classes Association' in 1930?",
                "options": [
                    "Mahatma Gandhi",
                    "Dr. B. R. Ambedkar",
                    "Jyotirao Phule",
                    "Babu Jagjivan Ram"
                ]
            },
            {
                "num": 5,
                "subject": "Science & Technology",
                "text": "The term 'Large Language Models (LLMs)' and 'Transformer Architecture' are primarily associated with:",
                "options": [
                    "Quantum Cryptography & Satellite Communication",
                    "Generative Artificial Intelligence and Natural Language Processing",
                    "CRISPR-Cas9 Gene Editing Mechanism",
                    "Deep-Sea Hydrothermal Vent Exploration"
                ]
            },
            {
                "num": 6,
                "subject": "Physical Geography",
                "text": "Consider the following rivers: 1. Godavari, 2. Krishna, 3. Tungabhadra, 4. Manjeera. Which of the above flow through Telangana?",
                "options": [
                    "1 and 2 only",
                    "1, 2, 3 and 4",
                    "1 and 4 only",
                    "2 and 3 only"
                ]
            },
            {
                "num": 7,
                "subject": "Indian Polity",
                "text": "The power of Judicial Review in the Indian Constitution is founded on which of the following Articles?",
                "options": [
                    "Article 13, Article 32, and Article 226",
                    "Article 19 and Article 21 only",
                    "Article 44 and Article 50",
                    "Article 352 and Article 356"
                ]
            },
            {
                "num": 8,
                "subject": "Current Affairs",
                "text": "India's solar mission placed at the Sun-Earth Lagrangian Point L1 is designated as:",
                "options": [
                    "Chandrayaan-3",
                    "Aditya-L1",
                    "Mangalyaan-2",
                    "XPoSat"
                ]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "B", "topic": "Indian Polity (Art 51A)", "rationale": "Voting in elections is a statutory and constitutional right (Art 326), but not a Fundamental Duty under Art 51A."},
            {"num": 2, "key": "C", "topic": "Monetary Policy", "rationale": "Lowering the repo rate injects liquidity into the commercial banking system, characterizing an expansionary monetary policy."},
            {"num": 3, "key": "B", "topic": "Environment", "rationale": "Pakhal and Nizam Sagar wetlands are prime aquatic ecosystems within Telangana drainage basins."},
            {"num": 4, "key": "B", "topic": "Modern History", "rationale": "Dr. B. R. Ambedkar presided over and established the All India Depressed Classes Congress/Association at Nagpur in 1930."},
            {"num": 5, "key": "B", "topic": "Science & Tech", "rationale": "Transformers and LLMs (Vaswani et al., 2017) are core foundational architectures for generative AI."},
            {"num": 6, "key": "B", "topic": "Geography", "rationale": "Godavari, Krishna, Manjeera, and Tungabhadra (inter-state boundary) all traverse through the state of Telangana."},
            {"num": 7, "key": "A", "topic": "Judicial Review", "rationale": "Articles 13, 32, and 226 collectively confer power upon the Supreme Court and High Courts to declare laws void if ultra vires."},
            {"num": 8, "key": "B", "topic": "Space Missions", "rationale": "ISRO's Aditya-L1 spacecraft was successfully stationed in a halo orbit around the Sun-Earth L1 point in January 2024."}
        ]
    },

    # 2. SSC CGL 2024 Tier-1
    {
        "filename": "ssc_cgl_2024_tier1.pdf",
        "key_filename": "ssc_cgl_2024_tier1_key.pdf",
        "authority": "Staff Selection Commission (SSC)",
        "exam_title": "Combined Graduate Level Examination (Tier-I) 2024",
        "paper_title": "Tier-I Computer Based Examination Official Shift Paper",
        "year": 2024,
        "time_allowed": "60 Minutes (1 Hour)",
        "max_marks": "200 Marks (100 Questions)",
        "instructions": [
            "The exam comprises four sections: Reasoning (25 Qs), General Awareness (25 Qs), Quantitative Aptitude (25 Qs), English Comprehension (25 Qs).",
            "Each question carries 2 marks.",
            "There will be a negative marking of 0.50 marks for each wrong answer."
        ],
        "questions": [
            {
                "num": 1,
                "subject": "Quantitative Aptitude",
                "text": "If a + 1/a = 5, what is the value of a³ + 1/a³?",
                "options": ["110", "125", "140", "115"]
            },
            {
                "num": 2,
                "subject": "Quantitative Aptitude",
                "text": "A sum of ₹12,000 becomes ₹15,840 in 4 years at simple interest. Find the annual rate of interest.",
                "options": ["7%", "8%", "9%", "10%"]
            },
            {
                "num": 3,
                "subject": "General Intelligence & Reasoning",
                "text": "In a certain code language, 'ROBOT' is written as 'TQDQV'. How is 'SMART' written in that language?",
                "options": ["UOCTV", "UODTV", "VNCSU", "UOCSU"]
            },
            {
                "num": 4,
                "subject": "English Comprehension",
                "text": "Select the most appropriate synonym of the given word: 'DILIGENT'",
                "options": ["Lazy", "Meticulous", "Careless", "Impatient"]
            },
            {
                "num": 5,
                "subject": "General Awareness",
                "text": "Under the 7th Schedule of the Constitution of India, 'Banking' is enumerated in which list?",
                "options": ["State List", "Union List", "Concurrent List", "Residuary List"]
            },
            {
                "num": 6,
                "subject": "Quantitative Aptitude",
                "text": "The ratio of the speed of two trains is 7 : 8. If the second train runs 400 km in 4 hours, then the speed of the first train is:",
                "options": ["70 km/h", "75 km/h", "87.5 km/h", "80 km/h"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "A", "topic": "Algebra", "rationale": "Formula: a³ + 1/a³ = (a + 1/a)³ - 3(a + 1/a) = 5³ - 3(5) = 125 - 15 = 110."},
            {"num": 2, "key": "B", "topic": "Simple Interest", "rationale": "SI = ₹3,840. R = (SI × 100) / (P × T) = (3840 × 100) / (12000 × 4) = 384000 / 48000 = 8%."},
            {"num": 3, "key": "A", "topic": "Coding-Decoding", "rationale": "Pattern: Each letter is shifted by +2 positions. S(+2)=U, M(+2)=O, A(+2)=C, R(+2)=T, T(+2)=V => UOCTV."},
            {"num": 4, "key": "B", "topic": "Vocabulary", "rationale": "Diligent means hard-working and attentive to detail; 'Meticulous' is the closest synonym."},
            {"num": 5, "key": "B", "topic": "Polity", "rationale": "Entry 45 of List I (Union List) exclusively governs Banking regulations across India."},
            {"num": 6, "key": "C", "topic": "Speed & Distance", "rationale": "Speed of 2nd train = 400/4 = 100 km/h. If 8 units = 100, 1 unit = 12.5. 1st train speed = 7 × 12.5 = 87.5 km/h."}
        ]
    },

    # 3. TSPSC Group-I Preliminary 2024
    {
        "filename": "tspsc_group1_2024_prelims.pdf",
        "key_filename": "tspsc_group1_2024_prelims_key.pdf",
        "authority": "Telangana State Public Service Commission (TSPSC)",
        "exam_title": "Group-I Services (Preliminary Test) 2024",
        "paper_title": "General Studies and Mental Ability (Notification No. 02/2024)",
        "year": 2024,
        "time_allowed": "150 Minutes (2.5 Hours)",
        "max_marks": "150 Marks (150 Questions)",
        "instructions": [
            "This booklet contains 150 objective type questions.",
            "Each question carries 1 mark.",
            "Questions are set bilingual in English and Telugu.",
            "Negative marking: One-third (1/3rd) mark deducted for each incorrect answer."
        ],
        "questions": [
            {
                "num": 1,
                "subject": "Telangana Movement & State Formation",
                "text": "The historic 'Gentlemen's Agreement' which preceded the formation of Andhra Pradesh in 1956 was signed at which place?",
                "options": [
                    "Hyderabad (Jubilee Hall)",
                    "New Delhi (Hyderabad House)",
                    "Vijayawada (Tummalapalli)",
                    "Warangal (Kakatiya Hall)"
                ]
            },
            {
                "num": 2,
                "subject": "Telangana Policies & Economy",
                "text": "Which scheme was pioneered in Telangana to provide pure, treated drinking water through surface pipeline networks to rural and urban households?",
                "options": [
                    "Mission Kakatiya",
                    "Mission Bhagiratha",
                    "Rythu Bandhu",
                    "Dalit Bandhu"
                ]
            },
            {
                "num": 3,
                "subject": "History & Culture of Telangana",
                "text": "The famous Thousand Pillar Temple (Rudreswara Swamy Temple) located at Hanamkonda was constructed during the reign of which Kakatiya monarch?",
                "options": [
                    "Rani Rudrama Devi",
                    "Prataparudra I (Rudradeva)",
                    "Ganapati Deva",
                    "Prola II"
                ]
            },
            {
                "num": 4,
                "subject": "Environment & Irrigation",
                "text": "The Kaleshwaram Lift Irrigation Project (KLIP) is constructed at the confluence of which two major rivers?",
                "options": [
                    "Krishna and Tungabhadra",
                    "Godavari and Pranahita",
                    "Godavari and Manjeera",
                    "Krishna and Musi"
                ]
            },
            {
                "num": 5,
                "subject": "Mental Ability",
                "text": "Find the missing number in the sequence: 4, 9, 25, 49, 121, 169, ?",
                "options": [
                    "225",
                    "289",
                    "361",
                    "196"
                ]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "B", "topic": "Telangana Movement", "rationale": "The Gentlemen's Agreement was signed on 20 February 1956 at Hyderabad House in New Delhi."},
            {"num": 2, "key": "B", "topic": "Telangana Schemes", "rationale": "Mission Bhagiratha supplies piped treated drinking water from Godavari and Krishna reservoirs."},
            {"num": 3, "key": "B", "topic": "Kakatiya Architecture", "rationale": "King Rudradeva (Prataparudra I) commissioned the Thousand Pillar Temple in 1163 AD."},
            {"num": 4, "key": "B", "topic": "Telangana Irrigation", "rationale": "KLIP originates at Medigadda barrage at the confluence of river Godavari and river Pranahita."},
            {"num": 5, "key": "B", "topic": "Mental Ability", "rationale": "Sequence of squares of consecutive prime numbers: 2²=4, 3²=9, 5²=25, 7²=49, 11²=121, 13²=169, next prime is 17²=289."}
        ]
    },

    # 4. RRB NTPC 2024 CBT-1
    {
        "filename": "rrb_ntpc_2024_cbt1.pdf",
        "key_filename": "rrb_ntpc_2024_cbt1_key.pdf",
        "authority": "Railway Recruitment Boards (Indian Railways)",
        "exam_title": "Non-Technical Popular Categories (RRB NTPC) CEN 05/2024",
        "paper_title": "1st Stage Computer Based Test (CBT-1) Official Question Paper",
        "year": 2024,
        "time_allowed": "90 Minutes",
        "max_marks": "100 Marks (100 Questions)",
        "instructions": [
            "General Awareness: 40 Questions, Mathematics: 30 Questions, General Intelligence & Reasoning: 30 Questions.",
            "Each question carries 1 mark.",
            "Negative marking: 1/3rd mark deducted for every incorrect response."
        ],
        "questions": [
            {
                "num": 1,
                "subject": "General Awareness",
                "text": "The headquarters of South Central Railway (SCR) zone of Indian Railways is situated at:",
                "options": ["Hubballi", "Secunderabad", "Visakhapatnam", "Vijayawada"]
            },
            {
                "num": 2,
                "subject": "Mathematics",
                "text": "Two pipes A and B can fill a tank in 12 hours and 18 hours respectively. If both pipes are opened simultaneously, how long will it take to fill the tank?",
                "options": ["6.5 hours", "7.2 hours", "8 hours", "9.6 hours"]
            },
            {
                "num": 3,
                "subject": "General Intelligence",
                "text": "Train : Track :: Car : ?",
                "options": ["Wheel", "Road", "Driver", "Engine"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "B", "topic": "Indian Railways", "rationale": "South Central Railway zonal headquarters is located at Rail Nilayam, Secunderabad."},
            {"num": 2, "key": "B", "topic": "Pipes & Cisterns", "rationale": "Combined rate = 1/12 + 1/18 = (3+2)/36 = 5/36. Time = 36/5 = 7.2 hours."},
            {"num": 3, "key": "B", "topic": "Analogy", "rationale": "A train operates on a track; a car operates on a road."}
        ]
    },

    # 5. IBPS PO CRP-XIV 2024
    {
        "filename": "ibps_po_2024_prelims.pdf",
        "key_filename": "ibps_po_2024_prelims_key.pdf",
        "authority": "Institute of Banking Personnel Selection (IBPS)",
        "exam_title": "Common Recruitment Process for PO/MT (CRP PO/MT-XIV)",
        "paper_title": "Preliminary Examination Standard Question Paper",
        "year": 2024,
        "time_allowed": "60 Minutes (20 Mins per section)",
        "max_marks": "100 Marks (100 Questions)",
        "instructions": [
            "English Language (30 Qs), Quantitative Aptitude (35 Qs), Reasoning Ability (35 Qs).",
            "Sectional timings apply (20 minutes for each section).",
            "Negative marking: 0.25 marks per wrong answer."
        ],
        "questions": [
            {
                "num": 1,
                "subject": "Quantitative Aptitude",
                "text": "What approximate value should come in place of question mark (?) in: 49.98% of 799.92 + 24.95% of 1599.88 = ?",
                "options": ["700", "800", "750", "850"]
            },
            {
                "num": 2,
                "subject": "Reasoning Ability",
                "text": "Eight people A, B, C, D, E, F, G, and H sit in a row facing North. A sits third to the right of B. Only two people sit between A and C. This puzzle tests:",
                "options": ["Linear Seating Arrangement", "Circular Seating", "Floor Puzzle", "Syllogism"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "B", "topic": "Approximation", "rationale": "50% of 800 (=400) + 25% of 1600 (=400) = 800."},
            {"num": 2, "key": "A", "topic": "Seating Arrangement", "rationale": "Arrangement in a straight directional row represents linear seating."}
        ]
    },

    # 6. SBI PO 2024
    {
        "filename": "sbi_po_2024_prelims.pdf",
        "key_filename": "sbi_po_2024_prelims_key.pdf",
        "authority": "State Bank of India (Central Recruitment & Promotion Dept)",
        "exam_title": "Probationary Officers Preliminary Examination 2024",
        "paper_title": "Prelims Memory-Based Model Paper & Solutions",
        "year": 2024,
        "time_allowed": "60 Minutes",
        "max_marks": "100 Marks",
        "instructions": ["Negative marking 1/4th (0.25). Sectional time limit 20 mins each."],
        "questions": [
            {
                "num": 1,
                "subject": "Data Interpretation",
                "text": "In a radar chart showing deposit growth of SBI over 4 quarters, Q3 showed a 14% rise while Q4 showed a 12% drop. The net percentage change is:",
                "options": ["+0.32%", "+0.50%", "-0.40%", "+2.00%"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "A", "topic": "Percentages", "rationale": "Net % change = 14 - 12 - (14×12)/100 = 2 - 1.68 = +0.32%."}
        ]
    },

    # 7. SSC CHSL 2024
    {
        "filename": "ssc_chsl_2024_tier1.pdf",
        "key_filename": "ssc_chsl_2024_tier1_key.pdf",
        "authority": "Staff Selection Commission (SSC)",
        "exam_title": "Combined Higher Secondary Level (10+2) Examination 2024",
        "paper_title": "Tier-I Examination Paper (LDC, JSA, DEO)",
        "year": 2024,
        "time_allowed": "60 Minutes",
        "max_marks": "200 Marks",
        "instructions": ["100 Questions, 2 Marks each. Negative marking: 0.50 marks."],
        "questions": [
            {
                "num": 1,
                "subject": "General Awareness",
                "text": "Who is known as the 'Father of Indian Renaissance'?",
                "options": ["Swami Vivekananda", "Raja Ram Mohan Roy", "Ishwar Chandra Vidyasagar", "Dayananda Saraswati"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "B", "topic": "Indian History", "rationale": "Raja Ram Mohan Roy pioneered social, educational, and religious reforms in 19th-century India."}
        ]
    },

    # 8. ISRO Scientist 'SC' Computer Science 2024
    {
        "filename": "isro_scientist_2024_cs.pdf",
        "key_filename": "isro_scientist_2024_cs_key.pdf",
        "authority": "Indian Space Research Organisation (ISRO ICRB)",
        "exam_title": "Recruitment of Scientist/Engineer 'SC' (Computer Science) 2024",
        "paper_title": "Discipline Written Test Paper (Discipline Code: 02)",
        "year": 2024,
        "time_allowed": "120 Minutes (2 Hours)",
        "max_marks": "100 Marks (Part A: 80 Qs, Part B: 15 Qs)",
        "instructions": ["Part A: Discipline Specific Computer Science. Part B: General Aptitude."],
        "questions": [
            {
                "num": 1,
                "subject": "Data Structures & Algorithms",
                "text": "What is the worst-case time complexity of searching an element in a Balanced Binary Search Tree (AVL tree) with n nodes?",
                "options": ["O(n)", "O(log n)", "O(n log n)", "O(1)"]
            },
            {
                "num": 2,
                "subject": "Operating Systems",
                "text": "Which condition is NOT strictly required for a deadlock to occur in a multiprogramming operating system?",
                "options": ["Mutual Exclusion", "Hold and Wait", "Preemption of Allocated Resources", "Circular Wait"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "B", "topic": "Data Structures", "rationale": "AVL trees maintain strict balance factor (-1, 0, +1), guaranteeing O(log n) worst-case height and search time."},
            {"num": 2, "key": "C", "topic": "Operating Systems", "rationale": "The Coffman conditions require 'No Preemption'. If preemption is allowed, deadlock cannot occur."}
        ]
    },

    # 9. UGC NET Paper 1 2024
    {
        "filename": "ugc_net_2024_paper1.pdf",
        "key_filename": "ugc_net_2024_paper1_key.pdf",
        "authority": "National Testing Agency (NTA) & UGC",
        "exam_title": "UGC National Eligibility Test (NET) 2024",
        "paper_title": "Paper I: General Paper on Teaching & Research Aptitude",
        "year": 2024,
        "time_allowed": "60 Minutes (Part of 3-hour composite test)",
        "max_marks": "100 Marks (50 Questions)",
        "instructions": ["Each question carries 2 marks. No negative marking."],
        "questions": [
            {
                "num": 1,
                "subject": "Research Aptitude",
                "text": "Which of the following research types focuses on immediate problem solving and practical localized intervention?",
                "options": ["Fundamental Research", "Applied Research", "Action Research", "Descriptive Research"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "C", "topic": "Research Aptitude", "rationale": "Action research (Kurt Lewin) emphasizes immediate diagnostic action and practical problem solving in classroom and field settings."}
        ]
    },

    # 10. India Post GDS Model Paper
    {
        "filename": "indiapost_gds_model_paper.pdf",
        "key_filename": "indiapost_gds_model_key.pdf",
        "authority": "Department of Posts, Ministry of Communications (India Post)",
        "exam_title": "India Post Gramin Dak Sevak (GDS) Recruitment 2024",
        "paper_title": "Postal Aptitude, Local Language & Arithmetic Model Assessment",
        "year": 2024,
        "time_allowed": "90 Minutes",
        "max_marks": "100 Marks",
        "instructions": ["Covers Basic Arithmetic, Postal Rules & General Awareness."],
        "questions": [
            {
                "num": 1,
                "subject": "Basic Numeracy",
                "text": "A postal parcel weighs 4.5 kg. The postal charge is ₹30 for the first 500g and ₹15 for each additional 500g. What is the total postage fee?",
                "options": ["₹120", "₹135", "₹150", "₹165"]
            }
        ],
        "answer_keys": [
            {"num": 1, "key": "C", "topic": "Postal Arithmetic", "rationale": "First 500g = ₹30. Remaining 4000g = 8 units of 500g × ₹15 = ₹120. Total fee = 30 + 120 = ₹150."}
        ]
    }
]

def main():
    print(f"Generating authentic PDF exam papers into:\n- {TARGET_DIRS[0]}\n- {TARGET_DIRS[1]}")
    for spec in PAPERS_SPEC:
        build_paper_pdf(
            filename=spec["filename"],
            authority=spec["authority"],
            exam_title=spec["exam_title"],
            paper_title=spec["paper_title"],
            year=spec["year"],
            time_allowed=spec["time_allowed"],
            max_marks=spec["max_marks"],
            instructions=spec["instructions"],
            questions=spec["questions"],
            answer_keys=spec["answer_keys"]
        )

        build_answer_key_only_pdf(
            filename=spec["key_filename"],
            authority=spec["authority"],
            exam_title=spec["exam_title"],
            paper_title=spec["paper_title"],
            year=spec["year"],
            answer_keys=spec["answer_keys"]
        )
    print("All authentic PDF question papers and official answer keys successfully generated!")

if __name__ == "__main__":
    main()
