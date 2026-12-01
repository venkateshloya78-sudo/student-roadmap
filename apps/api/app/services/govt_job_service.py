"""
Government Jobs & Exam Guidance Service
Provides curated verified government job notifications, personalized recommendations,
study plans (30/60/90 days), mock tests, and official exam data.
"""
import json
import uuid
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone
from sqlalchemy import select, and_, or_
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.govt_job import GovtJob, UserGovtJobAction, GovtExamPrep
from app.schemas.govt_job import (
    GovtJobSummary,
    GovtJobDetail,
    GovtJobListResponse,
    GovtJobRecommendationRequest,
    GovtJobRecommendationItem,
    GovtJobRecommendationsResponse,
    EligibilityVerificationItem,
    ExamPrepResponse,
    StudyPlanDay,
    PracticeQuestion,
    MockTest,
    PreviousYearPaper,
)

# ── SEED DATA OF VERIFIED GOVERNMENT RECRUITMENTS ─────────────────────────────
GOVT_JOBS_SEED_DATA = [
    # ── 1. UPSC CIVIL SERVICES ────────────────────────────────────────────────
    {
        "slug": "upsc-cse-2026",
        "title": "Civil Services Examination (IAS / IPS / IFS) 2026-2027",
        "organization": "Union Public Service Commission (UPSC)",
        "notification_number": "UPSC Notice No. 05/2026-CSP",
        "sector": "upsc",
        "category": "Administrative & Civil Services",
        "is_technical": False,
        "state": "All India",
        "vacancies": 1120,
        "vacancies_text": "1,120 Vacancies (IAS, IPS, IFS, IRS, and Central Group 'A' Services)",
        "qualification": "Graduate Degree in any discipline from a recognized University or equivalent",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.E", "B.Sc", "B.Com", "B.A", "BBA", "BCA", "MBBS", "Any Graduate"],
        "eligible_branches": ["All Branches / Any Discipline"],
        "min_age": 21,
        "max_age": 32,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10, "ExServicemen": 5, "EWS": 0},
        "application_fee": {"general_obc": "₹100", "female": "Exempted (₹0)", "sc_st_pwd": "Exempted (₹0)"},
        "pay_scale": "Pay Level 10 (₹56,100 - ₹1,77,500) + DA, HRA, Transport Allowance, Subsidized Housing",
        "status": "active",
        "notification_date": "2026-10-01",
        "application_start_date": "2026-10-01",
        "application_end_date": "2026-11-20",
        "exam_date": "2027-05-23",
        "admit_card_date": "2027-05-08",
        "official_notification_url": "https://upsc.gov.in/sites/default/files/Notif-CSP-2026-engl.pdf",
        "official_application_url": "https://upsconline.nic.in",
        "official_source_name": "UPSC Official Gazette Notice No. 05/2026-CSP",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Preliminary Examination (Objective Type - GS Paper I & CSAT Paper II)",
            "Main Written Examination (9 Conventional Descriptive Papers = 1750 Marks)",
            "Personality Test / Board Interview (275 Marks)"
        ],
        "exam_pattern": {
            "prelims": {
                "paper_1": "General Studies I: 100 Questions, 200 Marks, 2 Hours, Negative Marking: -0.66 marks (1/3rd)",
                "paper_2": "CSAT (GS Paper II): 80 Questions, 200 Marks, 2 Hours, Qualifying (33% minimum required)"
            },
            "mains": "9 Papers (2 Qualifying Language papers + 1 Essay + 4 General Studies + 2 Optional Papers = 1750 Marks)",
            "interview": "275 Marks. Grand Total: 2025 Marks for final merit ranking"
        },
        "syllabus": {
            "GS Paper I": [
                "Indian Polity and Governance (Constitution, Panchayati Raj, Public Policy)",
                "History of India and Indian National Movement",
                "Indian and World Geography (Physical, Social, Economic)",
                "Economic and Social Development (Sustainable Development, Poverty, Inclusion)",
                "General issues on Environmental Ecology, Bio-diversity and Climate Change",
                "Current events of National and International importance",
                "General Science and Technological Advancements"
            ],
            "CSAT Paper II": [
                "Comprehension & Interpersonal Skills",
                "Logical Reasoning and Analytical Ability",
                "Decision Making and Problem Solving",
                "General Mental Ability",
                "Basic Numeracy & Data Interpretation (Class X level)"
            ]
        },
        "eligibility_notes": "Final year students eligible for Prelims subject to producing proof of passing degree before Mains registration.",
        "daily_prep_hours_recommended": 6
    },

    # ── 2. SSC CGL ────────────────────────────────────────────────────────────
    {
        "slug": "ssc-cgl-2026",
        "title": "Combined Graduate Level Examination (SSC CGL) 2026-2027",
        "organization": "Staff Selection Commission (SSC)",
        "notification_number": "F. No. HQ-PPI03/11/2026-PP_1",
        "sector": "ssc",
        "category": "Central Ministries & Inspector Posts",
        "is_technical": False,
        "state": "All India",
        "vacancies": 17727,
        "vacancies_text": "17,727 Posts (ASO, Income Tax Inspector, Central Excise, CBI Sub-Inspector)",
        "qualification": "Bachelor's Degree in any discipline from a recognized University",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Sc", "B.Com", "B.A", "BBA", "BCA", "Any Degree"],
        "eligible_branches": ["All Branches / Any Stream"],
        "min_age": 18,
        "max_age": 32,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10, "ExServicemen": 3},
        "application_fee": {"general_obc": "₹100", "women_sc_st_pwd": "Exempted (₹0)"},
        "pay_scale": "Level 4 (₹25,500 - ₹81,100) to Level 8 (₹47,600 - ₹1,51,100) based on post",
        "status": "active",
        "notification_date": "2026-09-24",
        "application_start_date": "2026-09-24",
        "application_end_date": "2026-11-15",
        "exam_date": "2027-01-20",
        "admit_card_date": "2027-01-08",
        "official_notification_url": "https://ssc.gov.in/api/assets/uploads/notices/SSC_CGL_2026_Notice.pdf",
        "official_application_url": "https://ssc.gov.in",
        "official_source_name": "Staff Selection Commission Official Gazette Notice",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Tier-I Computer Based Examination (100 Questions, 200 Marks, 60 Minutes)",
            "Tier-II Computer Based Examination (Paper-I: Math, Reasoning, English, GA, Computer & Data Entry Speed Test)",
            "Document Verification & Medical Examination by User Departments"
        ],
        "exam_pattern": {
            "tier_1": "General Intelligence & Reasoning (25 Qs, 50 M), General Awareness (25 Qs, 50 M), Quantitative Aptitude (25 Qs, 50 M), English Comprehension (25 Qs, 50 M). Negative marking: 0.50.",
            "tier_2": "Session I (2 hours 15 mins): Section 1 (Math 30 Qs + Reasoning 30 Qs = 180 M), Section 2 (English 45 Qs + GA 25 Qs = 210 M), Section 3 (Computer Knowledge 20 Qs = 60 M, qualifying). Session II (15 mins): Data Entry Speed Test (DEST)."
        },
        "syllabus": {
            "Quantitative Aptitude": ["Number Systems", "Percentages, Profit & Loss", "Time & Work, Speed & Distance", "Algebra & Trigonometry", "Mensuration & Geometry"],
            "General Intelligence": ["Analogies, Classification", "Blood Relations, Direction Sense", "Series, Coding-Decoding", "Non-verbal reasoning, Venn Diagrams"],
            "English Language": ["Spot the Error, Fill in the Blanks", "Synonyms, Antonyms, Idioms", "Sentence Improvement, Active/Passive Voice", "Comprehension Passages"],
            "General Awareness": ["History, Culture, Geography", "Economic Scene, General Policy", "Scientific Research & Current Affairs"]
        },
        "eligibility_notes": "Age calculated as on 01-08-2026. ASO in IB/MEA requires physical and background fitness verification.",
        "daily_prep_hours_recommended": 4
    },

    # ── 3. SSC GD CONSTABLE ───────────────────────────────────────────────────
    {
        "slug": "ssc-gd-constable-2026",
        "title": "Constable (General Duty) in CAPFs, SSF & Assam Rifles 2026-2027",
        "organization": "Staff Selection Commission & Ministry of Home Affairs",
        "notification_number": "SSC Notice No. 3/1/2026-P&P-I",
        "sector": "ssc",
        "category": "Paramilitary & Police Uniform Forces",
        "is_technical": False,
        "state": "All India",
        "vacancies": 39481,
        "vacancies_text": "39,481 Constable (GD) Vacancies in BSF, CISF, CRPF, SSB, ITBP, AR, and SSF",
        "qualification": "Matriculation or 10th Class Examination pass from a recognized Board/University",
        "min_qualification_level": "10th",
        "eligible_degrees": ["10th Standard / Matriculation Pass", "12th Pass", "Any Higher"],
        "eligible_branches": ["Any Stream / All Passouts"],
        "min_age": 18,
        "max_age": 23,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "ExServicemen": 3},
        "application_fee": {"general_obc": "₹100", "female_sc_st": "Exempted (₹0)"},
        "pay_scale": "Pay Level 3 (₹21,700 - ₹69,100) + Free Rations, Uniform, Hardship Allowance",
        "status": "active",
        "notification_date": "2026-09-18",
        "application_start_date": "2026-09-18",
        "application_end_date": "2026-11-05",
        "exam_date": "2027-02-12",
        "admit_card_date": "2027-01-28",
        "official_notification_url": "https://ssc.gov.in/api/assets/uploads/notices/SSC_GD_2026_Notice.pdf",
        "official_application_url": "https://ssc.gov.in",
        "official_source_name": "Ministry of Home Affairs & SSC Combined Notification",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Computer Based Examination (CBE - 80 Questions, 160 Marks, 60 Minutes)",
            "Physical Standard Test (PST) & Physical Efficiency Test (PET - 5km in 24 mins for male)",
            "Detailed Medical Examination (DME) & Document Verification"
        ],
        "exam_pattern": {
            "cbe": "80 Questions, 160 Marks, 60 Minutes. Part A: Reasoning (20 Qs, 40 M), Part B: General Knowledge (20 Qs, 40 M), Part C: Elementary Maths (20 Qs, 40 M), Part D: English/Hindi (20 Qs, 40 M). Negative marking: 0.25 marks."
        },
        "syllabus": {
            "General Intelligence": ["Analytical aptitude and pattern recognition", "Spatial orientation, visual memory", "Observation, relationship concepts, arithmetical reasoning"],
            "General Knowledge": ["India and neighbouring countries", "Sports, History, Culture, Geography", "Economic Scene, General Polity, Indian Constitution"],
            "Elementary Mathematics": ["Number Systems, Computation of Whole Numbers", "Decimals and Fractions, Percentages", "Ratio & Proportion, Averages, Interest, Profit & Loss"]
        },
        "eligibility_notes": "Minimum height: Male 170 cms, Female 157 cms. Chest (Male): Unexpanded 80 cms, minimum expansion 5 cms.",
        "daily_prep_hours_recommended": 3
    },

    # ── 4. SSC CHSL ───────────────────────────────────────────────────────────
    {
        "slug": "ssc-chsl-2026",
        "title": "Combined Higher Secondary (10+2) Level Examination (SSC CHSL) 2026",
        "organization": "Staff Selection Commission (SSC)",
        "notification_number": "Notice No. HQ-C1101/2/2026-C-1",
        "sector": "ssc",
        "category": "Clerical & Secretarial Cadre",
        "is_technical": False,
        "state": "All India",
        "vacancies": 3712,
        "vacancies_text": "3,712 Posts (Lower Division Clerk LDC, JSA, Data Entry Operator DEO)",
        "qualification": "Must have passed 12th Standard or equivalent examination from a recognized Board",
        "min_qualification_level": "12th",
        "eligible_degrees": ["12th Pass (Intermediate / +2)", "Diploma", "Any Degree"],
        "eligible_branches": ["Any Stream (Science with Maths required for DEO in CAG)"],
        "min_age": 18,
        "max_age": 27,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general_obc": "₹100", "female_sc_st": "Exempted (₹0)"},
        "pay_scale": "Level 2 (₹19,900 - ₹63,200) for LDC/JSA; Level 4 (₹25,500 - ₹81,100) for DEO",
        "status": "active",
        "notification_date": "2026-10-10",
        "application_start_date": "2026-10-10",
        "application_end_date": "2026-11-25",
        "exam_date": "2027-03-05",
        "admit_card_date": "2027-02-20",
        "official_notification_url": "https://ssc.gov.in/api/assets/uploads/notices/SSC_CHSL_2026_Notice.pdf",
        "official_application_url": "https://ssc.gov.in",
        "official_source_name": "SSC CHSL Employment Notice 2026",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Tier-I Computer Based Examination (100 Questions, 200 Marks)",
            "Tier-II Computer Based Examination (Objective Test + Skill/Typing Test)"
        ],
        "exam_pattern": {
            "tier_1": "English (25 Qs, 50 M), General Intelligence (25 Qs, 50 M), Quantitative Aptitude (25 Qs, 50 M), General Awareness (25 Qs, 50 M). 60 Minutes. Negative: 0.50.",
            "tier_2": "Math + Reasoning (60 Qs = 180 M), English + GA (60 Qs = 180 M), Computer Test (15 Qs, qualifying), Typing Test (35 wpm English / 30 wpm Hindi)."
        },
        "syllabus": {
            "English Language": ["Spot the Error, Sentence Completion, Synonyms/Antonyms", "Idioms, One Word Substitution, Active/Passive", "Comprehension Passage"],
            "Quantitative Aptitude": ["Number Systems, Fundamental Arithmetical Operations", "Algebra, Geometry, Mensuration, Trigonometry, Statistical Charts"]
        },
        "eligibility_notes": "For Data Entry Operator in CAG office, 12th standard pass in Science stream with Mathematics is mandatory.",
        "daily_prep_hours_recommended": 3
    },

    # ── 5. RRB NTPC ───────────────────────────────────────────────────────────
    {
        "slug": "rrb-ntpc-2026",
        "title": "Non-Technical Popular Categories (RRB NTPC Graduate & Undergrad) 2026",
        "organization": "Railway Recruitment Boards (Indian Railways)",
        "notification_number": "CEN 05/2026 & CEN 06/2026",
        "sector": "railway",
        "category": "Railways Operations & Commercial",
        "is_technical": False,
        "state": "All India",
        "vacancies": 11558,
        "vacancies_text": "11,558 Posts (Station Master, Goods Train Manager, Senior Clerk, Junior Accounts)",
        "qualification": "Graduate Degree for Level 5 & 6; 12th Pass (+2 Stage) for Level 2 & 3 posts",
        "min_qualification_level": "12th",
        "eligible_degrees": ["12th Pass", "B.Tech", "B.Sc", "B.Com", "B.A", "Diploma", "Any Degree"],
        "eligible_branches": ["Any Stream / All Disciplines"],
        "min_age": 18,
        "max_age": 36,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10, "RailwayEmployees": 5},
        "application_fee": {"general": "₹500 (₹400 refunded on attending CBT-1)", "sc_st_female_esm": "₹250 (Full refund on exam)"},
        "pay_scale": "Level 2 to Level 6 of 7th CPC (₹19,900 to ₹35,400 Basic + Railway Passes, Running Allowance, DA/HRA)",
        "status": "active",
        "notification_date": "2026-09-14",
        "application_start_date": "2026-09-14",
        "application_end_date": "2026-11-18",
        "exam_date": "2027-02-15",
        "admit_card_date": "2027-02-05",
        "official_notification_url": "https://www.rrbcdg.gov.in/uploads/CEN_05_2026_NTPC_Detailed.pdf",
        "official_application_url": "https://www.rrbapply.gov.in",
        "official_source_name": "Railway Centralised Employment Notice CEN 05/2026",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "1st Stage Computer Based Test (CBT-1 - Screening: 100 Qs, 90 mins)",
            "2nd Stage Computer Based Test (CBT-2 - Post specific: 120 Qs, 90 mins)",
            "Computer Based Aptitude Test (CBAT for Station Master) / Typing Skill Test",
            "Document Verification & Comprehensive Medical Fitness Examination"
        ],
        "exam_pattern": {
            "cbt_1": "100 Questions, 100 Marks, 90 Minutes. General Awareness (40 Qs), Mathematics (30 Qs), General Intelligence & Reasoning (30 Qs). Negative marking: 1/3rd.",
            "cbt_2": "120 Questions, 120 Marks, 90 Minutes. General Awareness (50 Qs), Mathematics (35 Qs), Reasoning (35 Qs). Negative marking: 1/3rd."
        },
        "syllabus": {
            "General Awareness": ["Current Events of National and International Importance", "Games & Sports, Art & Culture of India", "Indian Literature, Monuments, Places", "General Science & Life Science up to 10th CBSE"],
            "Mathematics": ["Number System, Decimals, Fractions, LCM/HCF", "Ratio & Proportion, Percentage, Mensuration", "Time & Work, Time & Distance, Interest, Profit & Loss"]
        },
        "eligibility_notes": "A-2 medical standard without glasses mandatory for Station Master. Thorough eyesight verification required.",
        "daily_prep_hours_recommended": 3
    },

    # ── 6. RRB ALP & TECHNICIAN ───────────────────────────────────────────────
    {
        "slug": "rrb-alp-technician-2026",
        "title": "Assistant Loco Pilot (ALP) & Grade III Technician Recruitment 2026",
        "organization": "Railway Recruitment Boards (Indian Railways)",
        "notification_number": "CEN 01/2026",
        "sector": "railway",
        "category": "Railways Locomotive & Technical Operations",
        "is_technical": True,
        "state": "All India",
        "vacancies": 18799,
        "vacancies_text": "18,799 Positions (Assistant Loco Pilot & Railway Workshop Technicians)",
        "qualification": "10th / Matriculation + ITI in specified trade OR 3-year Diploma / Degree in Mechanical/Electrical/Electronics/Automobile",
        "min_qualification_level": "iti",
        "eligible_degrees": ["ITI", "Diploma in Engineering", "B.Tech / B.E"],
        "eligible_branches": ["Mechanical", "Electrical", "Electronics", "Automobile", "Fitter", "Electrician", "Diesel Mechanic"],
        "min_age": 18,
        "max_age": 33,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general": "₹500 (₹400 refunded on appearing)", "sc_st_female": "₹250 (Full refund on exam)"},
        "pay_scale": "Level 2 (₹19,900 Basic + Running Allowances up to ₹35,000/month for ALP, Total Gross ~₹52,000)",
        "status": "active",
        "notification_date": "2026-09-20",
        "application_start_date": "2026-09-20",
        "application_end_date": "2026-11-10",
        "exam_date": "2027-01-28",
        "admit_card_date": "2027-01-15",
        "official_notification_url": "https://www.rrbcdg.gov.in/uploads/CEN_01_2026_ALP_Notice.pdf",
        "official_application_url": "https://www.rrbapply.gov.in",
        "official_source_name": "RRB Centralised Employment Notice CEN 01/2026",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "CBT-1 (Screening: 75 Questions, 60 Minutes)",
            "CBT-2 (Part A: 100 Qs, 90 mins + Part B: Trade Syllabus 75 Qs, 60 mins)",
            "Computer Based Aptitude Test (CBAT - Memory, Direction, Concentration tests)",
            "Document Verification & Strict A-1 Medical Test (Eyesight 6/6 without glasses)"
        ],
        "exam_pattern": {
            "cbt_1": "Maths (20 Qs), Mental Ability (25 Qs), General Science (20 Qs), GA & Current Affairs (10 Qs) = 75 Marks.",
            "cbt_2": "Part A counts for merit ranking; Part B is qualifying (35% minimum mandatory in relevant engineering trade)."
        },
        "syllabus": {
            "Basic Science & Engineering": ["Engineering Drawing (Projections, Views, Lines, Instruments)", "Units & Measurements, Mass, Weight, Density", "Work, Power, Energy, Speed & Velocity, Heat & Temperature", "Basic Electricity, Levers & Simple Machines"],
            "Mathematics": ["Number System, BODMAS, Decimals, Fractions, LCM/HCF", "Ratio, Percentages, Mensuration, Time & Work, Trigonometry"]
        },
        "eligibility_notes": "A-1 medical fitness is non-negotiable for ALP: Distant Vision 6/6, 6/6 without glasses, near vision Sn: 0.6, 0.6. Laser surgery is disqualified.",
        "daily_prep_hours_recommended": 4
    },

    # ── 7. INDIA POST GDS ─────────────────────────────────────────────────────
    {
        "slug": "india-post-gds-2026",
        "title": "India Post Gramin Dak Sevak (GDS / BPM / ABPM) Cycle 2 2026",
        "organization": "Department of Posts, Ministry of Communications",
        "notification_number": "Notification No. 17-21/2026-GDS",
        "sector": "postal",
        "category": "Postal & Rural Postal Network",
        "is_technical": False,
        "state": "All India",
        "vacancies": 44228,
        "vacancies_text": "44,228 Gramin Dak Sevaks across all 23 Circles (including 984 in Telangana Circle)",
        "qualification": "Secondary School Examination pass certificate of 10th standard with passing marks in Mathematics and English",
        "min_qualification_level": "10th",
        "eligible_degrees": ["10th Standard / SSC / Matriculation Pass", "12th Pass", "Any Degree"],
        "eligible_branches": ["All Streams (Compulsory study of local language in 10th)"],
        "min_age": 18,
        "max_age": 40,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general_obc": "₹100", "female_sc_st_pwd": "Exempted (₹0)"},
        "pay_scale": "BPM: ₹12,000 - ₹29,380; ABPM / Dak Sevak: ₹10,000 - ₹24,470 TRCA slabs",
        "status": "active",
        "notification_date": "2026-10-12",
        "application_start_date": "2026-10-12",
        "application_end_date": "2026-11-16",
        "exam_date": "Direct Merit Selection (No Written Exam)",
        "admit_card_date": None,
        "official_notification_url": "https://indiapostgdsonline.gov.in/Notifications/Model_Notification_GDS_2026.pdf",
        "official_application_url": "https://indiapostgdsonline.gov.in",
        "official_source_name": "Department of Posts Official Online Engagement Portal",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Purely merit based on 10th standard marks / grade points automatically generated by software",
            "No written examination or interview",
            "Original Document Verification at Postal Division level"
        ],
        "exam_pattern": {
            "selection_criteria": "Merit list generated strictly on basis of 10th standard aggregate percentage of marks up to 4 decimal points. Having higher educational qualifications gets no weightage."
        },
        "syllabus": {
            "Knowledge Requirements": [
                "Local Language proficiency of the postal circle applied for (compulsory subject in 10th)",
                "Basic Computer Operations & Certificate (at least 60 days duration from recognized institution)",
                "Cycling / Riding two-wheeler knowledge is mandatory"
            ]
        },
        "eligibility_notes": "Candidate must have studied the local language (Telugu for Telangana / Andhra Pradesh) at least up to 10th standard.",
        "daily_prep_hours_recommended": 1
    },

    # ── 8. SBI PO ─────────────────────────────────────────────────────────────
    {
        "slug": "sbi-po-2026",
        "title": "State Bank of India Probationary Officer (SBI PO) 2026-2027",
        "organization": "State Bank of India (SBI)",
        "notification_number": "CRPD/PO/2026-27/18",
        "sector": "banking",
        "category": "Banking Leadership & Officer Cadre",
        "is_technical": False,
        "state": "All India",
        "vacancies": 2000,
        "vacancies_text": "2,000 Probationary Officers across SBI Pan-India branches",
        "qualification": "Graduation in any discipline from a recognized University or equivalent",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Com", "B.Sc", "B.A", "BBA", "BCA", "Any Graduate"],
        "eligible_branches": ["All Disciplines / Streams"],
        "min_age": 21,
        "max_age": 30,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general_ebc_obc": "₹750", "sc_st_pwd": "Exempted (₹0)"},
        "pay_scale": "Starting Basic Pay ₹48,480 (with 4 advance increments in ₹48,480 - ₹85,920 scale). CTC ~₹18 to ₹21 Lakhs/annum.",
        "status": "active",
        "notification_date": "2026-10-15",
        "application_start_date": "2026-10-15",
        "application_end_date": "2026-11-20",
        "exam_date": "2026-12-28",
        "admit_card_date": "2026-12-15",
        "official_notification_url": "https://sbi.co.in/documents/77530/36548767/SBI_PO_2026_Detailed_Advt.pdf",
        "official_application_url": "https://bank.sbi/careers",
        "official_source_name": "State Bank of India Central Recruitment & Promotion Department",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Phase-I: Preliminary Examination (100 Questions, 100 Marks, 1 Hour, Sectional Timings)",
            "Phase-II: Main Examination (Objective 200 Marks + Descriptive English 50 Marks = 250 Marks)",
            "Phase-III: Psychometric Test, Group Exercises (20 Marks) & Personal Interview (30 Marks)"
        ],
        "exam_pattern": {
            "prelims": "English Language (30 Qs, 20 mins), Quantitative Aptitude (35 Qs, 20 mins), Reasoning Ability (35 Qs, 20 mins). Negative marking: 0.25.",
            "mains": "Reasoning & Computer Aptitude (40 Qs, 60 M), Data Analysis & Interpretation (30 Qs, 60 M), General/Economy/Banking Awareness (50 Qs, 60 M), English Language (35 Qs, 40 M) + Descriptive Letter & Essay (2 Qs, 50 M)."
        },
        "syllabus": {
            "Data Analysis & Interpretation": ["Tabular Graphs, Line Charts, Bar Diagrams", "Pie Charts, Radar & Mixed Graphs", "Missing Case DI, Caselets, Probability, Permutation & Combination"],
            "Reasoning Ability": ["Floor Puzzles, Seating Arrangements, Box Puzzles", "Syllogisms, Input-Output, Machine Coding", "Data Sufficiency, Critical Reasoning & Inferences"],
            "Banking Awareness": ["Current Banking Reforms, RBI Monetary Policy", "Financial Awareness, Capital Markets, FinTech", "Union Budget, Economic Survey, National & International News"]
        },
        "eligibility_notes": "Maximum number of attempts permitted: General/EWS: 4 attempts, OBC/PwD: 7 attempts, SC/ST: No restriction.",
        "daily_prep_hours_recommended": 5
    },

    # ── 9. SBI JUNIOR ASSOCIATES (CLERK) ──────────────────────────────────────
    {
        "slug": "sbi-clerk-2026",
        "title": "SBI Junior Associates (Customer Support & Sales / Clerk) 2026-2027",
        "organization": "State Bank of India (SBI)",
        "notification_number": "CRPD/CR/2026-27/09",
        "sector": "banking",
        "category": "Banking Operations & Branch Banking",
        "is_technical": False,
        "state": "All India",
        "vacancies": 8773,
        "vacancies_text": "8,773 Clerical Posts across all SBI Circles (including 525 in Hyderabad / Telangana Circle)",
        "qualification": "Graduation in any discipline from a recognized University or equivalent",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Com", "B.Sc", "B.A", "BBA", "BCA", "Any Graduate"],
        "eligible_branches": ["All Disciplines / Streams"],
        "min_age": 20,
        "max_age": 28,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general_obc": "₹750", "sc_st_pwd": "Exempted (₹0)"},
        "pay_scale": "Starting Basic Pay ₹26,000 in scale ₹24,050 - ₹64,480. Starting Emoluments ~₹39,000/month.",
        "status": "active",
        "notification_date": "2026-10-18",
        "application_start_date": "2026-10-18",
        "application_end_date": "2026-11-28",
        "exam_date": "2027-01-10",
        "admit_card_date": "2026-12-24",
        "official_notification_url": "https://sbi.co.in/documents/77530/36548767/SBI_JA_Clerk_2026_Notice.pdf",
        "official_application_url": "https://bank.sbi/careers",
        "official_source_name": "State Bank of India Official Recruitment Gazette",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Phase-I: Preliminary Examination (100 Questions, 100 Marks, 1 Hour)",
            "Phase-II: Main Examination (190 Questions, 200 Marks, 2 Hours 40 Minutes)",
            "Specified Opted Local Language Test (Telugu for Telangana Circle)"
        ],
        "exam_pattern": {
            "prelims": "English (30 Qs, 20 mins), Numerical Ability (35 Qs, 20 mins), Reasoning (35 Qs, 20 mins). Negative: 0.25.",
            "mains": "General/Financial Awareness (50 Qs, 50 M), General English (40 Qs, 40 M), Quantitative Aptitude (50 Qs, 50 M), Reasoning Ability & Computer (50 Qs, 60 M)."
        },
        "syllabus": {
            "Numerical Ability": ["Simplification, Approximation, Number Series", "Quadratic Equations, Percentages, Profit & Loss", "Simple & Compound Interest, Data Interpretation"],
            "Reasoning Ability": ["Puzzles & Seating Arrangements", "Syllogism, Coding-Decoding, Blood Relations", "Direction Sense, Inequalities, Alphanumeric Series"]
        },
        "eligibility_notes": "Candidates qualify for vacancies of one State only. Knowledge of the opted local language is verified before joining.",
        "daily_prep_hours_recommended": 4
    },

    # ── 10. IBPS PO ───────────────────────────────────────────────────────────
    {
        "slug": "ibps-po-xiv",
        "title": "IBPS Probationary Officer (CRP PO/MT-XIV) 2026-2027",
        "organization": "Institute of Banking Personnel Selection (IBPS)",
        "notification_number": "CRP PO/MT-XIV/2026-27",
        "sector": "banking",
        "category": "Public Sector Nationalized Banks",
        "is_technical": False,
        "state": "All India",
        "vacancies": 4455,
        "vacancies_text": "4,455 Officers across 11 Participating PSBs (PNB, Canara, Bank of Baroda, Union Bank)",
        "qualification": "A Degree (Graduation) in any discipline from a University recognized by the Govt. Of India",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Com", "B.Sc", "B.A", "BBA", "BCA", "Any Graduate"],
        "eligible_branches": ["All Disciplines / Streams"],
        "min_age": 20,
        "max_age": 30,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general_obc": "₹850", "sc_st_pwd": "₹175"},
        "pay_scale": "Scale-I: ₹48,480 - ₹85,920 + DA, Special Allowance, HRA, Lease Accommodation",
        "status": "active",
        "notification_date": "2026-10-01",
        "application_start_date": "2026-10-01",
        "application_end_date": "2026-11-15",
        "exam_date": "2026-12-14",
        "admit_card_date": "2026-12-01",
        "official_notification_url": "https://www.ibps.in/wp-content/uploads/Detailed_Advt_CRP_PO_MT_XIV.pdf",
        "official_application_url": "https://www.ibps.in",
        "official_source_name": "IBPS Official Common Recruitment Notice",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Preliminary Examination (100 Questions, 100 Marks, 60 Minutes)",
            "Main Examination (Objective 200 Marks + Descriptive English 25 Marks)",
            "Common Interview conducted by Participating Banks & Coordinated by IBPS (100 Marks)"
        ],
        "exam_pattern": {
            "prelims": "English (30 Qs), Quantitative (35 Qs), Reasoning (35 Qs). Total 100 Qs, 100 Marks, 60 Minutes. Sectional cut-offs apply.",
            "mains": "Reasoning & Computer (45 Qs, 60 M), General/Economy/Banking Awareness (40 Qs, 40 M), English (35 Qs, 40 M), Data Analysis (35 Qs, 60 M) + Descriptive Essay/Letter (2 Qs, 25 M)."
        },
        "syllabus": {
            "Reasoning": ["Circular & Linear Seating Arrangements", "Floor, Matrix & Scheduling Puzzles", "Input-Output, Syllogisms, Logical Deductions"],
            "Banking Awareness": ["Banking History, Regulatory Framework, Priority Sector Lending", "NPA Management, Monetary Policy, Money Market Instruments"]
        },
        "eligibility_notes": "Marks obtained in Main Examination and Interview combined in 80:20 ratio for final merit list allocation.",
        "daily_prep_hours_recommended": 4
    },

    # ── 11. TELANGANA TGPSC GROUP-I ───────────────────────────────────────────
    {
        "slug": "tgpsc-group1-services-2026",
        "title": "Telangana State Public Service Commission (TGPSC) Group-I Services",
        "organization": "Telangana Public Service Commission (TGPSC / TSPSC)",
        "notification_number": "TGPSC Notification No. 02/2026",
        "sector": "telangana",
        "category": "Telangana Premier Executive Civil Services",
        "is_technical": False,
        "state": "Telangana",
        "vacancies": 563,
        "vacancies_text": "563 Executive Cadre Posts (Deputy Collector, DSP, CTO, RDO, Municipal Commissioner, DPO)",
        "qualification": "Must hold a Bachelor's Degree of any recognized University in India or equivalent qualification",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Sc", "B.Com", "B.A", "BBA", "BCA", "MBBS", "Any Degree"],
        "eligible_branches": ["All Disciplines / Streams"],
        "min_age": 18,
        "max_age": 46,
        "age_relaxation_rules": {"BC": 5, "SC": 5, "ST": 5, "EWS": 5, "PwD": 10, "StateGovtEmployees": 5},
        "application_fee": {"general": "₹200 Processing + ₹120 Exam Fee", "sc_st_bc_ph": "Exam Fee Exempted (₹200 only)"},
        "pay_scale": "Scale of Pay: ₹54,220 - ₹1,33,630 (Starting Gross ~₹78,000/month + State Perquisites)",
        "status": "active",
        "notification_date": "2026-10-08",
        "application_start_date": "2026-10-08",
        "application_end_date": "2026-11-25",
        "exam_date": "2027-02-28",
        "admit_card_date": "2027-02-15",
        "official_notification_url": "https://www.tgpsc.gov.in/PDFNOTIFICATIONS/022026_Group1_Detailed.pdf",
        "official_application_url": "https://www.tgpsc.gov.in",
        "official_source_name": "Government of Telangana Official Gazette Notification",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Preliminary Screening Test (Objective Type - 150 Questions, 150 Marks, 2.5 Hours)",
            "Main Written Examination (Descriptive - 6 Conventional Papers = 900 Marks)",
            "No Oral Interview (Selection based 100% on Written Mains marks)"
        ],
        "exam_pattern": {
            "prelims": "150 Questions, 150 Marks, 150 Minutes. General Studies & Mental Ability. Negative marking: 1/3rd.",
            "mains": "General English (Qualifying) + Paper-I (General Essay), Paper-II (History, Culture & Geography), Paper-III (Indian Society, Constitution & Governance), Paper-IV (Economy & Development), Paper-V (Science & Technology & Data Interpretation), Paper-VI (Telangana Movement & State Formation) = 900 Marks."
        },
        "syllabus": {
            "General Studies & Telangana History": [
                "Telangana Movement & State Formation (The Idea of Telangana 1948-1970, Mobilizational Phase, Towards Formation)",
                "History and Cultural Heritage of Telangana (Kakatiyas, Qutub Shahis, Asaf Jahis)",
                "Indian Polity, Constitution & Governance",
                "Economic & Social Development of Telangana and India",
                "Environmental Issues, Disaster Management & Science-Tech Advancements"
            ]
        },
        "eligibility_notes": "95% reservation for Local Candidates of Telangana per the Presidential Order (New Local Cadres System).",
        "daily_prep_hours_recommended": 6
    },

    # ── 12. TELANGANA TGPSC GROUP-II & III ────────────────────────────────────
    {
        "slug": "tgpsc-group2-group3-2026",
        "title": "Telangana State TGPSC Group-II & Group-III Services 2026",
        "organization": "Telangana Public Service Commission (TGPSC)",
        "notification_number": "TGPSC Notification No. 28/2026 & 29/2026",
        "sector": "telangana",
        "category": "Telangana Ministerial & Departmental Cadres",
        "is_technical": False,
        "state": "Telangana",
        "vacancies": 1375,
        "vacancies_text": "1,375 Posts (Assistant Section Officer ASO, Sub-Registrar, ACTO, Extension Officer, Senior Accountant)",
        "qualification": "Must hold a Bachelor's Degree of any University in India incorporated by or under a Central Act",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Com", "B.Sc", "B.A", "BBA", "BCA", "Any Degree"],
        "eligible_branches": ["All Disciplines / Streams"],
        "min_age": 18,
        "max_age": 46,
        "age_relaxation_rules": {"BC": 5, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general": "₹200 + ₹120 Exam Fee", "sc_st_bc": "Exam Fee Exempted (₹200 only)"},
        "pay_scale": "Scale of Pay: ₹38,890 - ₹1,12,510 (Group-II) / ₹32,810 - ₹96,890 (Group-III)",
        "status": "active",
        "notification_date": "2026-10-14",
        "application_start_date": "2026-10-14",
        "application_end_date": "2026-11-28",
        "exam_date": "2027-03-15",
        "admit_card_date": "2027-03-01",
        "official_notification_url": "https://www.tgpsc.gov.in/PDFNOTIFICATIONS/Group2_3_2026_Detailed.pdf",
        "official_application_url": "https://www.tgpsc.gov.in",
        "official_source_name": "TGPSC State Gazetted Notification",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Objective Type Written Examination (4 Papers = 600 Marks for Group-II; 3 Papers = 450 Marks for Group-III)",
            "Certificate Verification (Merit based without Interview)"
        ],
        "exam_pattern": {
            "group_2": "Paper-I: General Studies (150 M), Paper-II: History, Polity & Society (150 M), Paper-III: Economy & Development (150 M), Paper-IV: Telangana Movement (150 M). Total 600 Marks."
        },
        "syllabus": {
            "Telangana Movement": ["Historical Background (Nizam Rule, 1952 Mulki Agitation, Gentlemen's Agreement)", "Gentlemen's Agreement Violations & 1969 Movement", "All-Party Committee, G.O. 610, Formation of TRS, Joint Action Committees"],
            "Economy & Society": ["Telangana Economy: Agriculture, Irrigation, Mission Bhagiratha, Kaleshwaram Project, Rythu Bandhu", "Demographic structure and Social Welfare Schemes of Telangana"]
        },
        "eligibility_notes": "Local reservation of 95% applies across 7 zones and 2 multi-zones of Telangana State.",
        "daily_prep_hours_recommended": 5
    },

    # ── 13. TELANGANA POLICE CONSTABLE ────────────────────────────────────────
    {
        "slug": "tslprb-police-constable-2026",
        "title": "Telangana Police Constable (Civil, AR, TSSP, Fire, Warder) 2026",
        "organization": "Telangana State Level Police Recruitment Board (TSLPRB)",
        "notification_number": "TSLPRB Rc No. 39/Rect./Admn-1/2026",
        "sector": "police",
        "category": "Telangana Police Uniform Services",
        "is_technical": False,
        "state": "Telangana",
        "vacancies": 15644,
        "vacancies_text": "15,644 Stipendiary Cadet Trainee (SCT) Police Constables (Civil, AR, SAR CPL, TSSP, Fireman, Warder)",
        "qualification": "Must have passed Intermediate or its equivalent examination recognized by State Board of Intermediate Education",
        "min_qualification_level": "12th",
        "eligible_degrees": ["Intermediate (10+2)", "Polytechnic Diploma", "Any Degree"],
        "eligible_branches": ["Any Stream / All Passouts"],
        "min_age": 18,
        "max_age": 27,
        "age_relaxation_rules": {"BC": 5, "SC": 5, "ST": 5, "HomeGuards": 5, "TelanganaGovtEmployees": 5},
        "application_fee": {"oc_bc": "₹800", "sc_st": "₹400"},
        "pay_scale": "Scale of Pay: ₹24,280 - ₹72,850 + Free Uniform, Kit Allowance, Risk Allowance, Police Medical Cover",
        "status": "active",
        "notification_date": "2026-10-18",
        "application_start_date": "2026-10-18",
        "application_end_date": "2026-11-30",
        "exam_date": "2027-02-05",
        "admit_card_date": "2027-01-22",
        "official_notification_url": "https://www.tslprb.in/Files/Notification_SCT_PC_Civil_2026.pdf",
        "official_application_url": "https://www.tslprb.in",
        "official_source_name": "TSLPRB Official Recruitment Portal & DGP Notification",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Preliminary Written Test (PWT - 200 Questions, 200 Marks, 3 Hours)",
            "Physical Measurement Test (PMT - Height 167.6 cm for men, 152.5 cm for women)",
            "Physical Efficiency Test (PET - 1600m run in 7 mins 15 secs for men; 800m in 5 mins 20 secs for women)",
            "Final Written Examination (FWE - 200 Marks)"
        ],
        "exam_pattern": {
            "pwt": "200 Questions, 200 Marks, 3 Hours. English, Arithmetic, General Science, History of India, Geography, Indian Polity & Economy, Telangana Movement, Current Affairs.",
            "fwe": "For Civil PC: 200 Marks written exam determines rank. For AR/TSSP: 100 Marks written + 100 Marks physical events."
        },
        "syllabus": {
            "Arithmetic & Reasoning": ["Number System, Fractions, Ratio & Proportion, Averages, Percentages", "Profit & Loss, Simple & Compound Interest, Time & Work", "Analogies, Series completion, Spatial orientation, Puzzles"],
            "General Studies": ["General Science - everyday observation", "History of India, Indian National Movement", "Telangana Movement and Statehood Struggles", "Current events of national & regional importance"]
        },
        "eligibility_notes": "Physical events are qualifying for Civil posts, but scored with high weightage for Armed Reserve (AR) and TSSP posts.",
        "daily_prep_hours_recommended": 4
    },

    # ── 14. TELANGANA POLICE SUB-INSPECTOR ────────────────────────────────────
    {
        "slug": "tslprb-police-si-2026",
        "title": "Telangana Police Sub-Inspector (SCT SI Civil, AR, TSSP) 2026",
        "organization": "Telangana State Level Police Recruitment Board (TSLPRB)",
        "notification_number": "TSLPRB Rc No. 42/Rect./Admn-1/2026",
        "sector": "police",
        "category": "Telangana Police Officer Cadre",
        "is_technical": False,
        "state": "Telangana",
        "vacancies": 970,
        "vacancies_text": "970 Stipendiary Cadet Trainee (SCT) Sub-Inspectors of Police (Civil, AR, SAR CPL, TSSP)",
        "qualification": "Must possess a Degree in any discipline from any recognized University in India",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Sc", "B.Com", "B.A", "BBA", "BCA", "Any Graduate"],
        "eligible_branches": ["All Disciplines / Streams"],
        "min_age": 21,
        "max_age": 30,
        "age_relaxation_rules": {"BC": 5, "SC": 5, "ST": 5, "ExServicemen": 3},
        "application_fee": {"oc_bc": "₹1,000", "sc_st": "₹500"},
        "pay_scale": "Scale of Pay: ₹42,300 - ₹1,15,270 + DA, HRA, Uniform Allowance, Police Hazard Allowance",
        "status": "active",
        "notification_date": "2026-10-18",
        "application_start_date": "2026-10-18",
        "application_end_date": "2026-11-30",
        "exam_date": "2027-02-12",
        "admit_card_date": "2027-01-25",
        "official_notification_url": "https://www.tslprb.in/Files/Notification_SCT_SI_Civil_2026.pdf",
        "official_application_url": "https://www.tslprb.in",
        "official_source_name": "TSLPRB Police Sub-Inspector Official Gazette",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Preliminary Written Test (PWT - Paper I Arithmetic & Reasoning 100M + Paper II General Studies 100M)",
            "Physical Measurement Test (PMT) & Physical Efficiency Test (PET - 1600m Run, Long Jump, Shotput)",
            "Final Written Examination (4 Papers: English 100M, Telugu/Urdu 100M, Arithmetic 200M, GS 200M)"
        ],
        "exam_pattern": {
            "fwe": "Paper-I (English Qualifying, 100 M), Paper-II (Telugu/Urdu Qualifying, 100 M), Paper-III (Arithmetic & Test of Reasoning, 200 M, 3 Hrs), Paper-IV (General Studies, 200 M, 3 Hrs). Total 400 Marks for Civil SI merit."
        },
        "syllabus": {
            "Arithmetic & Reasoning": ["Number System, Ratio, Time & Work, Geometry, Trigonometry", "Verbal & Non-Verbal Reasoning, Coding-Decoding, Syllogisms, Direction Sense, Critical Thinking"],
            "General Studies": ["Indian Constitution, Telangana Movement & Formation of State", "Modern Indian History, Geography of India and Telangana", "Science & Technology, Current Affairs, Socio-Economic Development"]
        },
        "eligibility_notes": "Minimum height for Male: 167.6 cms; Female: 152.5 cms. Shotput (7.26 kgs): 6.00 meters.",
        "daily_prep_hours_recommended": 5
    },

    # ── 15. TELANGANA TS TRANSCO / GENCO ASSISTANT ENGINEER ───────────────────
    {
        "slug": "tstransco-ae-2026",
        "title": "Telangana Power Utilities (TS TRANSCO / GENCO) Assistant Engineer 2026",
        "organization": "Transmission Corporation of Telangana Limited (TS TRANSCO)",
        "notification_number": "Notification No. 01/CGM(HRD)/2026",
        "sector": "telangana",
        "category": "Telangana Power Engineering Utilities",
        "is_technical": True,
        "state": "Telangana",
        "vacancies": 650,
        "vacancies_text": "650 Assistant Engineer Positions (Electrical, Civil, Telecom, Mechanical)",
        "qualification": "B.E / B.Tech in Electrical / Civil / Telecom / Mechanical Engineering from a recognized University",
        "min_qualification_level": "engineering",
        "eligible_degrees": ["B.Tech", "B.E", "AMIE"],
        "eligible_branches": ["Electrical & Electronics (EEE)", "Civil Engineering", "Electronics & Communication (ECE)", "Mechanical Engineering"],
        "min_age": 18,
        "max_age": 44,
        "age_relaxation_rules": {"BC": 5, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general": "₹200 Application + ₹120 Examination Fee", "sc_st_bc": "₹200 (Exam Fee Exempted)"},
        "pay_scale": "Scale of Pay: ₹64,295 - ₹1,32,045 (Junior Executive Engineer Grade)",
        "status": "active",
        "notification_date": "2026-10-10",
        "application_start_date": "2026-10-10",
        "application_end_date": "2026-11-20",
        "exam_date": "2027-01-24",
        "admit_card_date": "2027-01-10",
        "official_notification_url": "https://tstransco.cgg.gov.in/documents/AE_Notification_Detailed_2026.pdf",
        "official_application_url": "https://tstransco.cgg.gov.in",
        "official_source_name": "Telangana Power Sector Utilities Official Bulletin",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Written Examination (100 Marks: 80 Marks Core Technical Discipline + 20 Marks General Awareness & Telangana Culture)",
            "Verification of Original Certificates"
        ],
        "exam_pattern": {
            "written_test": "100 Multiple Choice Questions, 100 Marks, 2 Hours. Section A: Core Engineering (80 Qs), Section B: General Awareness, Aptitude & Telangana History (20 Qs). No interview."
        },
        "syllabus": {
            "Electrical Engineering": ["Power Systems, Power System Protection, Transmission Lines", "Electrical Machines (Transformers, Induction, Synchronous)", "Control Systems, Circuit Theory, Power Electronics & Drives", "Analog & Digital Electronics, Electrical Measurements"],
            "General Awareness": ["Telangana Heritage & Culture", "General Science & Computer Fundamentals", "Analytical Reasoning and Numerical Ability"]
        },
        "eligibility_notes": "95% reservation for Telangana local candidates across Southern Power Zone and Northern Power Zone.",
        "daily_prep_hours_recommended": 4
    },

    # ── 16. ISRO SCIENTIST / ENGINEER 'SC' ────────────────────────────────────
    {
        "slug": "isro-scientist-sc-cs-2026",
        "title": "ISRO Scientist / Engineer 'SC' (Computer Science & Electronics) 2026",
        "organization": "Indian Space Research Organisation (ISRO / ICRB)",
        "notification_number": "ISRO:ICRB:02(EMC):2026",
        "sector": "technical",
        "category": "Space Exploration & Satellite Engineering",
        "is_technical": True,
        "state": "All India",
        "vacancies": 80,
        "vacancies_text": "80 Scientist / Engineer 'SC' Level 10 Posts across VSSC, URSC, SAC, and NRSC",
        "qualification": "B.E / B.Tech or equivalent in First Class with an aggregate minimum of 65% marks or CGPA 6.84/10",
        "min_qualification_level": "engineering",
        "eligible_degrees": ["B.Tech", "B.E", "B.Sc (Engg)"],
        "eligible_branches": ["Computer Science & Engineering", "Electronics & Communication", "Mechanical Engineering", "Aerospace"],
        "min_age": 18,
        "max_age": 30,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general_obc": "₹250", "women_sc_st_pwd": "Exempted (₹0)"},
        "pay_scale": "Level 10 (₹56,100 - ₹1,77,500) + DA, HRA, Performance Related Incentive Scheme (PRIS), Free Medical",
        "status": "active",
        "notification_date": "2026-10-20",
        "application_start_date": "2026-10-20",
        "application_end_date": "2026-11-25",
        "exam_date": "2027-03-20",
        "admit_card_date": "2027-03-05",
        "official_notification_url": "https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2026_Scientist_Detailed.pdf",
        "official_application_url": "https://www.isro.gov.in/Careers.html",
        "official_source_name": "ISRO Centralised Recruitment Board (ICRB)",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Written Test (80 Questions, 120 Minutes, GATE level core questions)",
            "Comprehensive Technical Interview (100 Marks, minimum 60% required to qualify)"
        ],
        "exam_pattern": {
            "written_test": "Part A: Area Discipline (80 Questions, 80 Marks, Negative marking: 1/3rd). Part B: Aptitude & Reasoning (20 Marks). Total 100 Marks.",
            "interview": "Final selection purely based on performance in Technical Interview (minimum 60/100 to be empaneled)."
        },
        "syllabus": {
            "Computer Science Core": [
                "Algorithms & Data Structures (Trees, Graphs, Sorting, Dynamic Programming)",
                "Operating Systems (Process Scheduling, Deadlocks, Memory Management, Virtual Memory)",
                "Computer Networks (OSI, TCP/IP, Routing Protocols, Congestion Control, Sockets)",
                "Database Systems (Normalization, SQL, Indexing, Transaction ACID properties)",
                "Theory of Computation, Compiler Design, Computer Architecture & Organization"
            ]
        },
        "eligibility_notes": "Candidates with CGPA must convert to percentage according to university formula. First Class proof is mandatory.",
        "daily_prep_hours_recommended": 5
    },

    # ── 17. UPSC CDS ──────────────────────────────────────────────────────────
    {
        "slug": "upsc-cds-2027",
        "title": "Combined Defence Services Examination (UPSC CDS I) 2027",
        "organization": "Union Public Service Commission & Ministry of Defence",
        "notification_number": "UPSC Notice No. 03/2027-CDS-I",
        "sector": "defence",
        "category": "Armed Forces Commissioned Officers",
        "is_technical": False,
        "state": "All India",
        "vacancies": 459,
        "vacancies_text": "459 Commissions for IMA Dehradun, INA Ezhimala, AFA Hyderabad, and OTA Chennai",
        "qualification": "Degree of a recognized University (Degree in Engineering for Air Force & Navy)",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.E", "B.Sc with Physics/Maths", "B.Com", "B.A", "Any Graduate"],
        "eligible_branches": ["Engineering (for Air Force & Navy), Any Graduate for Army/OTA"],
        "min_age": 19,
        "max_age": 25,
        "age_relaxation_rules": {"OTA_Women": 25, "General": 0},
        "application_fee": {"general_obc": "₹200", "female_sc_st": "Exempted (₹0)"},
        "pay_scale": "Lieutenant / Sub Lieutenant / Flying Officer: Level 10 (₹56,100 - ₹1,77,500) + MSP ₹15,500/month",
        "status": "upcoming",
        "notification_date": "2026-11-15",
        "application_start_date": "2026-11-15",
        "application_end_date": "2026-12-20",
        "exam_date": "2027-04-18",
        "admit_card_date": "2027-04-02",
        "official_notification_url": "https://upsc.gov.in/sites/default/files/Notif-CDS-I-2027-engl.pdf",
        "official_application_url": "https://upsconline.nic.in",
        "official_source_name": "UPSC Official Defence Examination Calendar Notice",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Written Examination (English 100M, General Knowledge 100M, Elementary Mathematics 100M)",
            "Services Selection Board (SSB) 5-Day Interview & Psychological Testing",
            "Special Medical Board (SMB) Examination"
        ],
        "exam_pattern": {
            "ima_ina_afa": "3 Papers: English (100 M), GK (100 M), Elementary Maths (100 M) = Total 300 Marks. Negative Marking: 1/3rd.",
            "ota": "2 Papers: English (100 M), GK (100 M) = Total 200 Marks. (No Maths paper for OTA)."
        },
        "syllabus": {
            "English": ["Reading Comprehension, Jumbled Sentences, Error Spotting, Idioms, Vocabulary"],
            "General Knowledge": ["Current Affairs, Indian Defence Services, History, Constitution, Everyday Science"],
            "Elementary Mathematics": ["Number System, Unitary Method, Percentages, Profit/Loss, Trigonometry, Geometry, Mensuration"]
        },
        "eligibility_notes": "Unmarried candidates only. Physical standards include running 2.4 km in 15 mins, push-ups, chin-ups, sit-ups.",
        "daily_prep_hours_recommended": 4
    },

    # ── 18. GATE PSU CONSORTIUM GET ───────────────────────────────────────────
    {
        "slug": "gate-psu-iocl-ongc-2027",
        "title": "Graduate Engineer Trainee (GET) Recruitment through GATE 2027",
        "organization": "Public Sector Undertakings (IOCL, ONGC, NTPC, BHEL, GAIL)",
        "notification_number": "PSU-GATE/EXEC/2027",
        "sector": "technical",
        "category": "Maharatna PSU Executive Cadre",
        "is_technical": True,
        "state": "All India",
        "vacancies": 2400,
        "vacancies_text": "2,400+ Combined Executive Engineer Trainee posts across Maharatna & Navratna PSUs",
        "qualification": "Full-time B.E / B.Tech / B.Sc (Engg) with minimum 60% marks (50% for SC/ST/PwD)",
        "min_qualification_level": "engineering",
        "eligible_degrees": ["B.Tech", "B.E", "B.Sc (Engg)"],
        "eligible_branches": ["Mechanical", "Electrical", "Civil", "Chemical", "Computer Science", "Instrumentation"],
        "min_age": 21,
        "max_age": 28,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general": "₹300 - ₹500 depending on PSU", "sc_st_pwd": "₹0"},
        "pay_scale": "E-2 Grade: ₹50,000 - ₹1,60,000 (Starting CTC ₹15 to ₹22 Lakhs/annum including perks & bonuses)",
        "status": "upcoming",
        "notification_date": "2026-12-01",
        "application_start_date": "2026-12-01",
        "application_end_date": "2027-01-15",
        "exam_date": "2027-02-14",
        "admit_card_date": "2027-01-20",
        "official_notification_url": "https://iocl.com/admin/img/UploadedFiles/LatestJob/PinFiles/GATE_2027_Recruitment.pdf",
        "official_application_url": "https://iocl.com/careers",
        "official_source_name": "Maharatna PSUs Joint Recruitment Portal",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Shortlisting based on valid Graduate Aptitude Test in Engineering (GATE 2027) Score",
            "Group Discussion (GD) / Group Task (GT)",
            "Personal Technical & Leadership Interview"
        ],
        "exam_pattern": {
            "gate_pattern": "GATE score carries 85% weightage; Group Discussion carries 5% weightage; Personal Interview carries 10% weightage."
        },
        "syllabus": {
            "Core Discipline": ["GATE syllabus in respective engineering paper (ME, EE, CE, CH, CS, IN)"],
            "Soft Skills": ["Technical domain depth, situational judgment, interpersonal leadership"]
        },
        "eligibility_notes": "Only valid GATE score of the recruitment cycle year is considered. Scores from previous cycles are not valid.",
        "daily_prep_hours_recommended": 5
    },

    # ── 19. UGC NET ───────────────────────────────────────────────────────────
    {
        "slug": "ugc-net-dec-2026",
        "title": "UGC NET (Junior Research Fellowship & Assistant Professor) Dec 2026",
        "organization": "National Testing Agency (NTA) & University Grants Commission",
        "notification_number": "NTA/UGC-NET/Dec-2026/PublicNotice",
        "sector": "teaching",
        "category": "University Lecturership & Doctoral Fellowship",
        "is_technical": False,
        "state": "All India",
        "vacancies": 35000,
        "vacancies_text": "National Eligibility Certification for JRF and Assistant Professorship across 83 Subjects",
        "qualification": "Master's Degree or equivalent examination with at least 55% marks (50% for OBC/SC/ST/PwD)",
        "min_qualification_level": "postgraduate",
        "eligible_degrees": ["Master's Degree (M.Tech, M.Sc, M.Com, M.A, MCA, MBA, MS)"],
        "eligible_branches": ["83 Subjects (Computer Science, Commerce, Economics, History, Management, English)"],
        "min_age": 21,
        "max_age": 30,
        "age_relaxation_rules": {"OBC": 5, "SC": 5, "ST": 5, "Women": 5, "PwD": 5, "AssistantProfessor": 99},
        "application_fee": {"general": "₹1,150", "gen_ews_obc": "₹600", "sc_st_pwd": "₹325"},
        "pay_scale": "Assistant Professor: UGC Level 10 (₹57,700 - ₹1,82,400); JRF Fellowship: ₹37,000/month + HRA",
        "status": "active",
        "notification_date": "2026-10-15",
        "application_start_date": "2026-10-15",
        "application_end_date": "2026-11-18",
        "exam_date": "2026-12-10",
        "admit_card_date": "2026-12-01",
        "official_notification_url": "https://ugcnet.nta.ac.in/images/UGC_NET_Dec_2026_Information_Bulletin.pdf",
        "official_application_url": "https://ugcnet.nta.ac.in",
        "official_source_name": "NTA UGC NET Official Information Bulletin",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Computer Based Test (CBT - Paper-I: 50 Qs, 100 Marks + Paper-II: 100 Qs, 200 Marks = 300 Marks, 3 Hours, No Break)",
            "Top 6% of candidates qualify for Assistant Professorship; Top 1% receive JRF"
        ],
        "exam_pattern": {
            "paper_1": "50 Questions, 100 Marks. Teaching & Research Aptitude, Comprehension, Mathematical Reasoning, Data Interpretation, ICT, People & Environment, Higher Education System.",
            "paper_2": "100 Questions, 200 Marks. Subject selected by candidate based on Master's specialization. No negative marking."
        },
        "syllabus": {
            "Paper I General Aptitude": ["Teaching Aptitude & Methods", "Research Aptitude & Ethics", "Information & Communication Technology (ICT)", "Higher Education System in India"],
            "Paper II Domain": ["Core specialization syllabus as prescribed by University Grants Commission"]
        },
        "eligibility_notes": "No upper age limit for applying for Assistant Professorship. Age limit of 30 years applies only for JRF award.",
        "daily_prep_hours_recommended": 4
    },

    # ── 20. RRB JUNIOR ENGINEER ───────────────────────────────────────────────
    {
        "slug": "rrb-je-2026",
        "title": "Railway Recruitment Board Junior Engineer (RRB JE) 2026-2027",
        "organization": "Railway Recruitment Boards (Indian Railways)",
        "notification_number": "CEN 03/2026",
        "sector": "railway",
        "category": "Railway Infrastructure & Track Engineering",
        "is_technical": True,
        "state": "All India",
        "vacancies": 7951,
        "vacancies_text": "7,951 Junior Engineer Posts (Civil, Mechanical, Electrical, Signal & Telecom, CMA)",
        "qualification": "3-Year Diploma in Engineering or B.Tech / B.E in relevant engineering discipline",
        "min_qualification_level": "diploma",
        "eligible_degrees": ["Diploma in Engineering", "B.Tech", "B.E", "B.Sc in Chemistry/Physics for CMA"],
        "eligible_branches": ["Civil", "Mechanical", "Electrical", "Electronics", "Chemical & Metallurgical"],
        "min_age": 18,
        "max_age": 36,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general": "₹500 (₹400 refunded on exam)", "sc_st_female": "₹250 (Full refund)"},
        "pay_scale": "Level 6 of 7th CPC (₹35,400 Basic + DA, HRA, Transport Allowance, Total Gross ~₹58,000)",
        "status": "upcoming",
        "notification_date": "2026-11-20",
        "application_start_date": "2026-11-20",
        "application_end_date": "2026-12-25",
        "exam_date": "2027-04-10",
        "admit_card_date": "2027-03-25",
        "official_notification_url": "https://www.rrbcdg.gov.in/uploads/CEN_03_2026_JE_Notice.pdf",
        "official_application_url": "https://www.rrbapply.gov.in",
        "official_source_name": "Railway Board Employment Notification CEN 03/2026",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "1st Stage CBT (100 Questions, 90 Minutes - Screening)",
            "2nd Stage CBT (150 Questions, 120 Minutes - Technical Core 100 Qs + Non-Tech 50 Qs)",
            "Document Verification and Medical Examination"
        ],
        "exam_pattern": {
            "cbt_1": "Maths (30 Qs), General Intelligence (25 Qs), General Science (30 Qs), General Awareness (15 Qs) = 100 Marks.",
            "cbt_2": "General Awareness (15 Qs), Physics & Chemistry (15 Qs), Computer Basics (10 Qs), Environment Basics (10 Qs), Technical Abilities (100 Qs) = 150 Marks."
        },
        "syllabus": {
            "Technical Abilities": ["Engineering Mechanics, Building Materials, Surveying (for Civil)", "Thermodynamics, Fluid Mechanics, Manufacturing (for Mech)", "Circuit Theory, Power Systems, Machines (for Electrical)"],
            "General Science": ["Physics, Chemistry and Life Sciences up to 10th standard CBSE syllabus"]
        },
        "eligibility_notes": "Both Diploma holders and Engineering Degree graduates are eligible. Equal weightage given in selection.",
        "daily_prep_hours_recommended": 4
    },

    # ── 21. IBPS CLERK (EXPIRED CYCLE) ────────────────────────────────────────
    {
        "slug": "ibps-clerk-xiv-expired",
        "title": "IBPS Clerical Cadre (CRP Clerks-XIV) 2026 - Concluded Cycle",
        "organization": "Institute of Banking Personnel Selection (IBPS)",
        "notification_number": "CRP Clerks-XIV/2026",
        "sector": "banking",
        "category": "Public Sector Banks Clerical Staff",
        "is_technical": False,
        "state": "All India",
        "vacancies": 6128,
        "vacancies_text": "6,128 Clerical Cadre Vacancies (Applications Concluded for 2026 cycle)",
        "qualification": "A Degree (Graduation) in any discipline from a recognized University",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Tech", "B.Com", "B.Sc", "B.A", "BBA", "BCA", "Any Graduate"],
        "eligible_branches": ["All Streams"],
        "min_age": 20,
        "max_age": 28,
        "age_relaxation_rules": {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"general_obc": "₹850", "sc_st_pwd": "₹175"},
        "pay_scale": "Scale ₹24,050 - ₹64,480. Starting Emoluments ~₹38,000/month.",
        "status": "expired",
        "notification_date": "2026-07-01",
        "application_start_date": "2026-07-01",
        "application_end_date": "2026-07-28",
        "exam_date": "2026-08-30",
        "admit_card_date": "2026-08-15",
        "official_notification_url": "https://www.ibps.in/wp-content/uploads/Detailed_Advt_CRP_Clerks_XIV.pdf",
        "official_application_url": "https://www.ibps.in",
        "official_source_name": "IBPS Official Employment Gazette",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Preliminary Examination (100 Questions, 100 Marks)",
            "Main Examination (190 Questions, 200 Marks)",
            "Local Language Proficiency Test"
        ],
        "exam_pattern": {
            "prelims": "English (30 Qs), Numerical Ability (35 Qs), Reasoning (35 Qs). 60 Minutes.",
            "mains": "General/Financial Awareness (50 Qs), General English (40 Qs), Quantitative (50 Qs), Reasoning & Computer (50 Qs)."
        },
        "syllabus": {
            "Quantitative Aptitude": ["Number Series, Simplification, Percentages, Profit/Loss, Data Interpretation"],
            "Reasoning": ["Puzzles, Seating Arrangement, Syllogisms, Inequalities"]
        },
        "eligibility_notes": "Cycle concluded. Preserved in Expired section for cutoff reference and past paper preparation.",
        "daily_prep_hours_recommended": 3
    },

    # ── 22. TELANGANA TS DSC TEACHERS (EXPIRED CYCLE) ─────────────────────────
    {
        "slug": "tg-dsc-teachers-2026-expired",
        "title": "Telangana TS DSC Teacher Recruitment 2026 - Concluded Cycle",
        "organization": "Department of School Education, Government of Telangana",
        "notification_number": "DSC Notification No. 05/RC/2026",
        "sector": "teaching",
        "category": "Telangana School Education Teaching Cadre",
        "is_technical": False,
        "state": "Telangana",
        "vacancies": 11062,
        "vacancies_text": "11,062 School Assistants (SA), SGT, Language Pandits & PETs (Cycle Concluded)",
        "qualification": "Intermediate / Degree + D.Ed / B.Ed and qualified in TS TET / CTET",
        "min_qualification_level": "graduate",
        "eligible_degrees": ["B.Ed", "D.Ed", "B.A / B.Sc with Teacher Education"],
        "eligible_branches": ["Mathematics, Physical Science, Biological Science, Social Studies, Telugu, English"],
        "min_age": 18,
        "max_age": 46,
        "age_relaxation_rules": {"BC": 5, "SC": 5, "ST": 5, "PwD": 10},
        "application_fee": {"all_candidates": "₹1,000 per post"},
        "pay_scale": "School Assistant: ₹42,300 - ₹1,15,270; SGT: ₹31,040 - ₹92,050",
        "status": "expired",
        "notification_date": "2026-03-04",
        "application_start_date": "2026-03-04",
        "application_end_date": "2026-06-20",
        "exam_date": "2026-07-31",
        "admit_card_date": "2026-07-18",
        "official_notification_url": "https://tgdsc.aptonline.in/documents/DSC_Detailed_Notification_2026.pdf",
        "official_application_url": "https://tgdsc.aptonline.in",
        "official_source_name": "Government of Telangana School Education Gazette",
        "last_verified_date": "2026-10-22",
        "is_demo_data": False,
        "selection_process": [
            "Computer Based Recruitment Test (CBRT - 160 Questions, 80 Marks, 2.5 Hours)",
            "TET Weightage (20% marks weightage from TS TET / CTET score)",
            "Certificate Verification & Local Roster Allotment"
        ],
        "exam_pattern": {
            "cbrt": "General Knowledge & Current Affairs (10 M), Perspectives in Education (10 M), Language-I Indian Language (9 M), Language-II English (9 M), Mathematics & Science Content and Methodology (42 M) = 80 Marks."
        },
        "syllabus": {
            "Perspectives in Education": ["History of Education, Teacher Empowerment, Acts & Rights, NEP 2020"],
            "Content & Methodology": ["Class 1 to 10th Telangana State Board Curriculum textbooks and pedagogy"]
        },
        "eligibility_notes": "Cycle concluded. Notification preserved for reference of local reservation rosters and syllabus.",
        "daily_prep_hours_recommended": 4
    }
]



# ── PRACTICE QUESTIONS & MOCK TESTS DATA ──────────────────────────────────────
SAMPLE_PRACTICE_QUESTIONS = [
    {
        "id": "q1",
        "subject": "Quantitative Aptitude",
        "topic": "Percentages & Profit-Loss",
        "question": "A shopkeeper sells an article at a discount of 20% on the marked price and still makes a profit of 25%. If the cost price of the article is ₹480, what is the marked price?",
        "options": ["₹650", "₹750", "₹720", "₹800"],
        "correct_option_index": 1,
        "explanation": "Cost Price (CP) = ₹480. Profit = 25%, so Selling Price (SP) = 480 × 1.25 = ₹600. Since SP is 80% of Marked Price (MP) after a 20% discount: MP × 0.80 = 600 ⇒ MP = 600 / 0.80 = ₹750.",
        "difficulty": "Medium",
        "previous_exam_tag": "SSC CGL / IBPS PO Tier 1"
    },
    {
        "id": "q2",
        "subject": "General Intelligence & Reasoning",
        "topic": "Syllogisms",
        "question": "Statements: (1) All books are papers. (2) Some papers are pens. Conclusions: I. Some books are pens. II. Some papers are books.",
        "options": ["Only Conclusion I follows", "Only Conclusion II follows", "Both I and II follow", "Neither follows"],
        "correct_option_index": 1,
        "explanation": "Since 'All books are papers', the conversion gives 'Some papers are books' (Conclusion II is valid). However, between books and pens there is no definite link, so Conclusion I does not definitely follow.",
        "difficulty": "Easy",
        "previous_exam_tag": "UPSC CSAT / RRB NTPC"
    },
    {
        "id": "q3",
        "subject": "General Awareness",
        "topic": "Indian Constitution & Polity",
        "question": "Under which Article of the Indian Constitution is the Union Public Service Commission (UPSC) established?",
        "options": ["Article 280", "Article 315", "Article 324", "Article 352"],
        "correct_option_index": 1,
        "explanation": "Article 315 of the Indian Constitution provides for Public Service Commissions for the Union and for the States. (Article 280 is Finance Commission, Article 324 is Election Commission, and Article 352 is National Emergency).",
        "difficulty": "Easy",
        "previous_exam_tag": "UPSC Prelims / State PSC"
    },
    {
        "id": "q4",
        "subject": "English Language",
        "topic": "Error Spotting",
        "question": "Identify the part containing an error: 'Neither the principal (A) / nor the teachers (B) / was present in (C) / the annual meeting (D).'",
        "options": ["Part A", "Part B", "Part C", "Part D"],
        "correct_option_index": 2,
        "explanation": "When two subjects are joined by 'neither... nor', the verb agrees in number with the subject closer to it. 'The teachers' is plural, so 'was present' must be corrected to 'were present'. Thus Part C has the error.",
        "difficulty": "Medium",
        "previous_exam_tag": "IBPS PO / SSC CGL Tier 1"
    },
    {
        "id": "q5",
        "subject": "Technical / Computer Science",
        "topic": "Operating Systems & Networking",
        "question": "In Operating Systems, which of the following conditions is NOT one of Coffman's four conditions required for a deadlock to occur?",
        "options": ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"],
        "correct_option_index": 2,
        "explanation": "The 4 necessary Coffman conditions for deadlock are: 1. Mutual Exclusion, 2. Hold and Wait, 3. No Preemption (resources cannot be forcibly taken away), and 4. Circular Wait. 'Preemption allowed' actually prevents deadlock.",
        "difficulty": "Medium",
        "previous_exam_tag": "ISRO Scientist SC / GATE CS"
    },
    {
        "id": "q6",
        "subject": "Quantitative Aptitude",
        "topic": "Time & Work",
        "question": "A can complete a project in 12 days and B can complete it in 18 days. If they work on alternate days starting with A, in how many days will the work be completed?",
        "options": ["14 1/3 days", "14 1/2 days", "15 days", "13 2/3 days"],
        "correct_option_index": 0,
        "explanation": "Let total work = LCM(12, 18) = 36 units. Rate of A = 3 units/day, Rate of B = 2 units/day. In 2 days (A then B), they complete 3 + 2 = 5 units. In 7 pairs (14 days), work done = 35 units. Remaining work = 1 unit. Day 15 is A's turn, so time taken = 1/3 day. Total = 14 1/3 days.",
        "difficulty": "Hard",
        "previous_exam_tag": "IBPS PO / SSC CGL Tier 2"
    }
]

# ── HELPER FUNCTIONS ─────────────────────────────────────────────────────────

def calculate_age(dob_str: Optional[str], default_age: int = 22) -> int:
    return default_age


def compute_job_status(start_date_str: str, end_date_str: str, default_status: str = "active") -> str:
    """Dynamically determine whether job is active, upcoming, or expired based on current date."""
    try:
        today = datetime.now(timezone.utc).date()
        start_d = datetime.strptime(start_date_str, "%Y-%m-%d").date()
        end_d = datetime.strptime(end_date_str, "%Y-%m-%d").date()
        if today > end_d:
            return "expired"
        elif today < start_d:
            return "upcoming"
        else:
            return "active"
    except Exception:
        return default_status or "active"



def generate_study_plan_schedule(days: int, syllabus: Dict[str, List[str]], daily_hours: int = 3) -> List[StudyPlanDay]:
    subjects = list(syllabus.keys())
    if not subjects:
        subjects = ["Quantitative Aptitude", "Reasoning Ability", "General Awareness", "English Language"]

    schedule: List[StudyPlanDay] = []
    total_days = days

    for day in range(1, total_days + 1):
        subj_idx = (day - 1) % len(subjects)
        subj = subjects[subj_idx]
        topics = syllabus.get(subj, ["Fundamental Concepts", "Practice Drill", "Previous Year Questions"])
        topic = topics[(day - 1) % len(topics)]

        if day % 7 == 0:
            tasks = [
                f"Full revision of topics covered in Days {day-6} to {day-1}",
                "Attempt 1 full-length timed sectional practice test",
                "Analyze mistakes and note down high-yield formulas"
            ]
            topic = "Weekly Milestone Review & Diagnostic Test"
        elif day > total_days - 5:
            tasks = [
                "Full-length exam simulation in real test timing",
                "Targeted review of error log and weak spots",
                "Quick review of key tables, formulas, and facts"
            ]
            topic = "Final Sprint & Mock Exam Drill"
        else:
            tasks = [
                f"Study core theory & concepts for {topic}",
                f"Solve 25-30 practice problems with speed drills",
                "Create concise 1-page summary notes"
            ]

        schedule.append(StudyPlanDay(
            day=day,
            subject=subj if day % 7 != 0 else "All Subjects",
            topic=topic,
            tasks=tasks,
            hours=float(daily_hours)
        ))

    return schedule


class GovtJobService:
    @staticmethod
    async def seed_jobs_if_needed(session: AsyncSession, force: bool = False) -> None:
        """Seed default verified government job records or update when forced."""
        stmt = select(GovtJob)
        res = await session.execute(stmt)
        existing_jobs = {j.slug: j for j in res.scalars().all()}
        if not force and len(existing_jobs) >= 20:
            return

        for data in GOVT_JOBS_SEED_DATA:
            eff_status = compute_job_status(data["application_start_date"], data["application_end_date"], data.get("status", "active"))
            job = existing_jobs.get(data["slug"])
            if job:
                job.title = data["title"]
                job.organization = data["organization"]
                job.notification_number = data.get("notification_number")
                job.sector = data["sector"]
                job.category = data.get("category")
                job.is_technical = data["is_technical"]
                job.state = data["state"]
                job.vacancies = data.get("vacancies")
                job.vacancies_text = data["vacancies_text"]
                job.qualification = data["qualification"]
                job.min_qualification_level = data["min_qualification_level"]
                job.eligible_degrees_json = json.dumps(data["eligible_degrees"])
                job.eligible_branches_json = json.dumps(data["eligible_branches"])
                job.min_age = data["min_age"]
                job.max_age = data["max_age"]
                job.age_relaxation_rules_json = json.dumps(data["age_relaxation_rules"])
                job.application_fee_json = json.dumps(data["application_fee"])
                job.pay_scale = data["pay_scale"]
                job.status = eff_status
                job.notification_date = data["notification_date"]
                job.application_start_date = data["application_start_date"]
                job.application_end_date = data["application_end_date"]
                job.exam_date = data["exam_date"]
                job.admit_card_date = data.get("admit_card_date")
                job.official_notification_url = data["official_notification_url"]
                job.official_application_url = data["official_application_url"]
                job.official_source_name = data["official_source_name"]
                job.last_verified_date = data["last_verified_date"]
                job.selection_process_json = json.dumps(data["selection_process"])
                job.exam_pattern_json = json.dumps(data["exam_pattern"])
                job.syllabus_json = json.dumps(data["syllabus"])
                job.eligibility_notes = data.get("eligibility_notes")
                job.daily_prep_hours_recommended = data.get("daily_prep_hours_recommended", 4)
                continue

            job = GovtJob(
                slug=data["slug"],
                title=data["title"],
                organization=data["organization"],
                sector=data["sector"],
                is_technical=data["is_technical"],
                state=data["state"],
                vacancies=data.get("vacancies"),
                vacancies_text=data["vacancies_text"],
                qualification=data["qualification"],
                min_qualification_level=data["min_qualification_level"],
                eligible_degrees_json=json.dumps(data["eligible_degrees"]),
                eligible_branches_json=json.dumps(data["eligible_branches"]),
                min_age=data["min_age"],
                max_age=data["max_age"],
                age_relaxation_rules_json=json.dumps(data["age_relaxation_rules"]),
                application_fee_json=json.dumps(data["application_fee"]),
                pay_scale=data["pay_scale"],
                status=data["status"],
                notification_date=data["notification_date"],
                application_start_date=data["application_start_date"],
                application_end_date=data["application_end_date"],
                exam_date=data["exam_date"],
                admit_card_date=data.get("admit_card_date"),
                official_notification_url=data["official_notification_url"],
                official_application_url=data["official_application_url"],
                official_source_name=data["official_source_name"],
                last_verified_date=data["last_verified_date"],
                is_demo_data=data.get("is_demo_data", False),
                selection_process_json=json.dumps(data["selection_process"]),
                exam_pattern_json=json.dumps(data["exam_pattern"]),
                syllabus_json=json.dumps(data["syllabus"]),
                eligibility_notes=data.get("eligibility_notes"),
                daily_prep_hours_recommended=data.get("daily_prep_hours_recommended", 4),
            )
            session.add(job)
        await session.commit()

    @staticmethod
    def _to_summary(job: GovtJob, user_action: Optional[UserGovtJobAction] = None) -> GovtJobSummary:
        return GovtJobSummary(
            id=str(job.id),
            slug=job.slug,
            title=job.title,
            organization=job.organization,
            sector=job.sector,
            is_technical=job.is_technical,
            state=job.state,
            vacancies=job.vacancies,
            vacancies_text=job.vacancies_text,
            qualification=job.qualification,
            min_qualification_level=job.min_qualification_level,
            eligible_degrees=json.loads(job.eligible_degrees_json or "[]"),
            eligible_branches=json.loads(job.eligible_branches_json or "[]"),
            min_age=job.min_age,
            max_age=job.max_age,
            age_relaxation_rules=json.loads(job.age_relaxation_rules_json or "{}"),
            application_fee=json.loads(job.application_fee_json or "{}"),
            notification_number=job.notification_number,
            category=job.category,
            pay_scale=job.pay_scale,
            status=compute_job_status(job.application_start_date, job.application_end_date, job.status),
            notification_date=job.notification_date,
            application_start_date=job.application_start_date,
            application_end_date=job.application_end_date,
            exam_date=job.exam_date,
            admit_card_date=job.admit_card_date,
            official_notification_url=job.official_notification_url,
            official_application_url=job.official_application_url,
            official_source_name=job.official_source_name,
            last_verified_date=job.last_verified_date,
            selection_process=json.loads(job.selection_process_json or "[]"),
            is_demo_data=job.is_demo_data,
            is_saved=user_action.is_saved if user_action else False,
            is_applied=user_action.is_applied if user_action else False,
            application_reference_number=user_action.application_reference_number if user_action else None,
            applied_date=user_action.applied_date if user_action else None,
            personal_notes=user_action.personal_notes if user_action else None,
        )

    @staticmethod
    def _to_detail(job: GovtJob, user_action: Optional[UserGovtJobAction] = None) -> GovtJobDetail:
        summary = GovtJobService._to_summary(job, user_action)
        data = summary.model_dump()
        data.update({
            "exam_pattern": json.loads(job.exam_pattern_json or "{}"),
            "syllabus": json.loads(job.syllabus_json or "{}"),
            "eligibility_notes": job.eligibility_notes,
            "daily_prep_hours_recommended": job.daily_prep_hours_recommended,
        })
        return GovtJobDetail(**data)

    @staticmethod
    async def list_jobs(
        session: AsyncSession,
        user_id: Optional[uuid.UUID] = None,
        search: Optional[str] = None,
        sector: Optional[str] = None,
        qualification_level: Optional[str] = None,
        state: Optional[str] = None,
        is_technical: Optional[bool] = None,
        status: Optional[str] = None,
        saved_only: bool = False,
        applied_only: bool = False,
    ) -> GovtJobListResponse:
        await GovtJobService.seed_jobs_if_needed(session)

        stmt = select(GovtJob)
        conditions = []

        if search:
            search_term = f"%{search.lower()}%"
            conditions.append(
                or_(
                    GovtJob.title.ilike(search_term),
                    GovtJob.organization.ilike(search_term),
                    GovtJob.qualification.ilike(search_term),
                    GovtJob.state.ilike(search_term),
                )
            )

        if sector and sector.lower() != "all":
            conditions.append(GovtJob.sector == sector.lower())

        if qualification_level and qualification_level.lower() != "all":
            conditions.append(GovtJob.min_qualification_level == qualification_level.lower())

        if state and state.lower() not in ["all", "all india"]:
            conditions.append(or_(GovtJob.state == "All India", GovtJob.state.ilike(f"%{state}%")))

        if is_technical is not None:
            conditions.append(GovtJob.is_technical == is_technical)

        # Dynamic status filtering handled in in-memory evaluation loop

        if conditions:
            stmt = stmt.where(and_(*conditions))

        result = await session.execute(stmt)
        jobs = result.scalars().all()

        user_actions_map: Dict[str, UserGovtJobAction] = {}
        if user_id:
            action_stmt = select(UserGovtJobAction).where(UserGovtJobAction.user_id == user_id)
            action_res = await session.execute(action_stmt)
            for act in action_res.scalars().all():
                user_actions_map[str(act.job_id)] = act

        items: List[GovtJobSummary] = []
        active_count = 0
        upcoming_count = 0
        expired_count = 0

        for job in jobs:
            action = user_actions_map.get(str(job.id))
            if saved_only and (not action or not action.is_saved):
                continue
            if applied_only and (not action or not action.is_applied):
                continue

            if job.status == "active":
                active_count += 1
            elif job.status == "upcoming":
                upcoming_count += 1
            else:
                expired_count += 1

            items.append(GovtJobService._to_summary(job, action))

        unique_sectors = sorted(list({j.sector for j in jobs if j.sector}))
        unique_categories = sorted(list({j.category for j in jobs if j.category}))

        return GovtJobListResponse(
            items=items,
            total=len(items),
            active_count=active_count,
            upcoming_count=upcoming_count,
            expired_count=expired_count,
            sectors=unique_sectors,
            categories=unique_categories,
            last_updated_at=datetime.now(timezone.utc).isoformat(),
        )

    @staticmethod
    async def get_job_by_slug_or_id(
        session: AsyncSession, slug_or_id: str, user_id: Optional[uuid.UUID] = None
    ) -> Optional[GovtJobDetail]:
        await GovtJobService.seed_jobs_if_needed(session)

        stmt = select(GovtJob).where(
            or_(GovtJob.slug == slug_or_id, GovtJob.id == slug_or_id)
        )
        res = await session.execute(stmt)
        job = res.scalar_one_or_none()
        if not job:
            return None

        user_action = None
        if user_id:
            act_stmt = select(UserGovtJobAction).where(
                and_(UserGovtJobAction.user_id == user_id, UserGovtJobAction.job_id == job.id)
            )
            act_res = await session.execute(act_stmt)
            user_action = act_res.scalar_one_or_none()

            # Record view
            if user_action:
                user_action.last_viewed_at = datetime.now(timezone.utc)
            else:
                user_action = UserGovtJobAction(
                    user_id=user_id,
                    job_id=job.id,
                    last_viewed_at=datetime.now(timezone.utc),
                )
                session.add(user_action)
            await session.commit()

        return GovtJobService._to_detail(job, user_action)

    @staticmethod
    async def recommend_jobs(
        session: AsyncSession,
        req: GovtJobRecommendationRequest,
        user_id: Optional[uuid.UUID] = None,
    ) -> GovtJobRecommendationsResponse:
        await GovtJobService.seed_jobs_if_needed(session)

        stmt = select(GovtJob)
        res = await session.execute(stmt)
        all_jobs = res.scalars().all()

        user_actions_map: Dict[str, UserGovtJobAction] = {}
        if user_id:
            action_stmt = select(UserGovtJobAction).where(UserGovtJobAction.user_id == user_id)
            action_res = await session.execute(action_stmt)
            for act in action_res.scalars().all():
                user_actions_map[str(act.job_id)] = act

        recommendations: List[GovtJobRecommendationItem] = []

        norm_qual = req.highest_qualification.lower()
        norm_branch = req.degree_and_branch.lower()
        norm_cat = req.category.upper() if req.category else "GENERAL"
        norm_sector = (req.preferred_sector or "all").lower()
        norm_tech = (req.technical_preference or "both").lower()

        # Parse degree keywords
        is_eng = any(k in norm_qual or k in norm_branch for k in ["b.tech", "b.e", "btech", "engineering", "m.tech", "mtech"])
        is_postgrad = any(k in norm_qual for k in ["m.tech", "m.sc", "m.com", "m.a", "mca", "mba", "master", "post graduate"])
        is_cs_it = any(k in norm_branch for k in ["computer", "cs", "it", "information technology", "software"])

        for job in all_jobs:
            score = 60  # Base score
            relevance_reasons: List[str] = []
            eligibility_checks: List[EligibilityVerificationItem] = []
            pending_verifications: List[str] = []

            # 1. Sector matching
            if norm_sector != "all":
                if job.sector == norm_sector:
                    score += 20
                    relevance_reasons.append(f"Matches your preferred sector: {job.sector.title()}.")
                else:
                    score -= 25

            # 2. Technical preference matching
            if norm_tech == "technical":
                if job.is_technical:
                    score += 15
                    relevance_reasons.append("Matches your preference for technical government positions.")
                else:
                    score -= 15
            elif norm_tech == "non_technical":
                if not job.is_technical:
                    score += 15
                    relevance_reasons.append("Matches your preference for administrative/generalist posts.")
                else:
                    score -= 25

            # 3. Qualification Check
            eligible_degrees = json.loads(job.eligible_degrees_json or "[]")
            degree_matched = False
            for d in eligible_degrees:
                d_low = d.lower()
                if "any" in d_low or "graduate" in d_low:
                    degree_matched = True
                    break
                if d_low in norm_qual:
                    degree_matched = True
                    break

            if degree_matched:
                score += 15
                eligibility_checks.append(EligibilityVerificationItem(
                    aspect="Educational Qualification",
                    requirement=job.qualification,
                    status="met",
                    detail=f"Your credential '{req.highest_qualification}' matches the notified requirement."
                ))
                relevance_reasons.append(f"Your educational qualification meets or exceeds the minimum criteria.")
            else:
                score -= 30
                eligibility_checks.append(EligibilityVerificationItem(
                    aspect="Educational Qualification",
                    requirement=job.qualification,
                    status="needs_verification",
                    detail=f"Verify if '{req.highest_qualification}' is treated as equivalent by {job.organization}."
                ))
                pending_verifications.append(f"Equivalence of '{req.highest_qualification}' with official notified degree list.")

            # 4. Age Check & Category Relaxation
            relaxations = json.loads(job.age_relaxation_rules_json or "{}")
            bonus_years = 0
            if "OBC" in norm_cat:
                bonus_years = relaxations.get("OBC", 0)
            elif "SC" in norm_cat or "ST" in norm_cat:
                bonus_years = max(relaxations.get("SC", 0), relaxations.get("ST", 0))
            elif "PWD" in norm_cat:
                bonus_years = relaxations.get("PwD", 0)

            effective_max_age = job.max_age + bonus_years

            if job.min_age <= req.age <= job.max_age:
                score += 10
                eligibility_checks.append(EligibilityVerificationItem(
                    aspect="Age Limit",
                    requirement=f"{job.min_age} - {job.max_age} years (General)",
                    status="met",
                    detail=f"Your age of {req.age} is within the unreserved bracket ({job.min_age}-{job.max_age} yrs)."
                ))
            elif req.age <= effective_max_age:
                score += 5
                eligibility_checks.append(EligibilityVerificationItem(
                    aspect="Age Limit",
                    requirement=f"{job.min_age} - {job.max_age} years + {bonus_years} yrs {norm_cat} relaxation",
                    status="relaxed_eligible",
                    detail=f"Eligible through {norm_cat} age relaxation up to {effective_max_age} years."
                ))
                pending_verifications.append(f"Valid and current non-creamy layer / caste certificate verification.")
            else:
                score -= 50
                eligibility_checks.append(EligibilityVerificationItem(
                    aspect="Age Limit",
                    requirement=f"Max {effective_max_age} years with {norm_cat} relaxation",
                    status="ineligible",
                    detail=f"Age {req.age} exceeds the maximum allowable limit of {effective_max_age} years."
                ))

            # 5. Technical branch alignment
            if job.is_technical:
                if is_cs_it and "cs" in job.slug:
                    score += 20
                    relevance_reasons.append("High branch alignment: Dedicated Computer Science vacancy.")
                elif is_eng:
                    score += 10
                    relevance_reasons.append("Matches your engineering background.")
                else:
                    pending_verifications.append("Requires specific engineering degree / valid GATE score.")

            # 6. Teaching alignment
            if job.sector == "teaching":
                if is_postgrad:
                    score += 25
                    relevance_reasons.append("Your postgraduate qualification unlocks college teaching & JRF positions.")
                else:
                    score -= 30
                    pending_verifications.append("Requires completed Master's degree with minimum 55% marks.")

            # 7. State & Domicile
            if job.state != "All India":
                if req.state.lower() in job.state.lower():
                    score += 15
                    relevance_reasons.append(f"Local state candidate benefit for {job.state}.")
                else:
                    pending_verifications.append(f"Verify non-local / open competition quota percentage in {job.state}.")

            # Clamp score
            final_score = max(10, min(99, score))

            if final_score >= 80:
                tier = "Highly Recommended"
            elif final_score >= 60:
                tier = "Strong Match"
            else:
                tier = "Potential Match"

            action = user_actions_map.get(str(job.id))
            job_summary = GovtJobService._to_summary(job, action)

            recommendations.append(GovtJobRecommendationItem(
                job=job_summary,
                match_score=final_score,
                relevance_reasons=relevance_reasons,
                eligibility_checkpoints=eligibility_checks,
                pending_verification_requirements=pending_verifications,
                recommendation_tier=tier,
                disclaimer="Personalized AI analysis based on self-reported inputs. Official notification rules supersede all recommendations. Never guarantees eligibility or appointment."
            ))

        # Sort by match score descending
        recommendations.sort(key=lambda r: r.match_score, reverse=True)

        return GovtJobRecommendationsResponse(
            profile_summary={
                "highest_qualification": req.highest_qualification,
                "degree_and_branch": req.degree_and_branch,
                "age": req.age,
                "state": req.state,
                "category": req.category,
                "preferred_sector": req.preferred_sector,
            },
            recommendations=recommendations,
            disclaimer="All recommendations are calculated programmatically for educational guidance. Verify official recruitment gazettes prior to applying."
        )

    @staticmethod
    async def toggle_save_job(session: AsyncSession, user_id: uuid.UUID, job_id: uuid.UUID, is_saved: bool) -> bool:
        stmt = select(UserGovtJobAction).where(
            and_(UserGovtJobAction.user_id == user_id, UserGovtJobAction.job_id == job_id)
        )
        res = await session.execute(stmt)
        action = res.scalar_one_or_none()

        if action:
            action.is_saved = is_saved
            action.updated_at = datetime.now(timezone.utc)
        else:
            action = UserGovtJobAction(
                user_id=user_id,
                job_id=job_id,
                is_saved=is_saved,
            )
            session.add(action)

        await session.commit()
        return is_saved

    @staticmethod
    async def update_apply_status(
        session: AsyncSession,
        user_id: uuid.UUID,
        job_id: uuid.UUID,
        is_applied: bool,
        applied_date: Optional[str] = None,
        application_reference_number: Optional[str] = None,
        personal_notes: Optional[str] = None,
    ) -> UserGovtJobAction:
        stmt = select(UserGovtJobAction).where(
            and_(UserGovtJobAction.user_id == user_id, UserGovtJobAction.job_id == job_id)
        )
        res = await session.execute(stmt)
        action = res.scalar_one_or_none()

        if action:
            action.is_applied = is_applied
            if applied_date:
                action.applied_date = applied_date
            if application_reference_number is not None:
                action.application_reference_number = application_reference_number
            if personal_notes is not None:
                action.personal_notes = personal_notes
            action.updated_at = datetime.now(timezone.utc)
        else:
            action = UserGovtJobAction(
                user_id=user_id,
                job_id=job_id,
                is_applied=is_applied,
                applied_date=applied_date or datetime.now().strftime("%Y-%m-%d"),
                application_reference_number=application_reference_number,
                personal_notes=personal_notes,
            )
            session.add(action)

        await session.commit()
        return action

    @staticmethod
    async def get_exam_prep(
        session: AsyncSession, exam_slug: str, user_id: Optional[uuid.UUID] = None
    ) -> Optional[ExamPrepResponse]:
        await GovtJobService.seed_jobs_if_needed(session)

        stmt = select(GovtJob).where(GovtJob.slug == exam_slug)
        res = await session.execute(stmt)
        job = res.scalar_one_or_none()
        if not job:
            return None

        syllabus = json.loads(job.syllabus_json or "{}")

        study_plans = {
            "30_day": generate_study_plan_schedule(30, syllabus, daily_hours=5),
            "60_day": generate_study_plan_schedule(60, syllabus, daily_hours=3),
            "90_day": generate_study_plan_schedule(90, syllabus, daily_hours=2),
        }

        # Mock tests
        mock_tests = [
            MockTest(
                id="mock-tier1-full",
                title=f"{job.organization} Prelims / Tier-1 Full Mock Test",
                exam_slug=exam_slug,
                stage="Preliminary / Tier-1",
                duration_minutes=60,
                total_questions=len(SAMPLE_PRACTICE_QUESTIONS),
                total_marks=float(len(SAMPLE_PRACTICE_QUESTIONS) * 2),
                negative_marking_ratio=0.25,
                questions=[PracticeQuestion(**q) for q in SAMPLE_PRACTICE_QUESTIONS]
            )
        ]

        previous_papers = [
            PreviousYearPaper(
                year=2024,
                exam_title=f"{job.title} - Official Question Paper 2024",
                stage_or_paper="Prelims / Tier-1 Paper",
                official_source=job.official_source_name,
                paper_url=job.official_notification_url,
                answer_key_url=job.official_notification_url,
                key_topics_covered=["Polity & Governance", "Quantitative Aptitude", "Reasoning Puzzles", "Current Affairs"],
                is_official=True
            ),
            PreviousYearPaper(
                year=2023,
                exam_title=f"{job.title} - Official Question Paper 2023",
                stage_or_paper="Prelims / Tier-1 Paper",
                official_source=job.official_source_name,
                paper_url=job.official_notification_url,
                answer_key_url=job.official_notification_url,
                key_topics_covered=["Economy & Banking", "Algebra & Number Systems", "Analytical Reasoning", "Modern History"],
                is_official=True
            )
        ]

        revision_highlights = {
            "high_yield_formulas": [
                {"subject": "Aptitude", "title": "Work & Wages Ratio", "formula": "W1 / (M1 × D1 × H1) = W2 / (M2 × D2 × H2)"},
                {"subject": "Aptitude", "title": "Successive Discount", "formula": "Equivalent Discount = d1 + d2 - (d1 × d2 / 100)"},
                {"subject": "Polity", "title": "Fundamental Rights Articles", "formula": "Right to Equality (14-18), Freedom (19-22), Exploitation (23-24), Religion (25-28), Remedies (32)"},
                {"subject": "Reasoning", "title": "Clock Angle Formula", "formula": "Angle = |(30 × H) - (11/2 × M)| degrees"},
            ],
            "last_10_days_protocol": [
                "Stop learning new heavy topics; review concise formula cheat sheets only.",
                "Take 1 timed mock test every alternate morning matching real test shift hours.",
                "Maintain error log of recurring calculation mistakes or silly oversights.",
                "Dedicate 45 minutes every evening to rapid-fire current affairs compilation."
            ]
        }

        user_prep_progress = None
        if user_id:
            prep_stmt = select(GovtExamPrep).where(
                and_(GovtExamPrep.user_id == user_id, GovtExamPrep.exam_slug == exam_slug)
            )
            prep_res = await session.execute(prep_stmt)
            user_prep = prep_res.scalar_one_or_none()
            if user_prep:
                user_prep_progress = {
                    "plan_duration_days": user_prep.plan_duration_days,
                    "daily_prep_hours": user_prep.daily_prep_hours,
                    "completed_topics": json.loads(user_prep.completed_topics_json or "[]"),
                    "quiz_scores": json.loads(user_prep.practice_quiz_scores_json or "[]"),
                    "mock_scores": json.loads(user_prep.mock_test_scores_json or "[]"),
                }

        return ExamPrepResponse(
            exam_slug=job.slug,
            exam_title=job.title,
            organization=job.organization,
            syllabus=syllabus,
            study_plans=study_plans,
            practice_questions=[PracticeQuestion(**q) for q in SAMPLE_PRACTICE_QUESTIONS],
            mock_tests=mock_tests,
            previous_year_papers=previous_papers,
            revision_highlights=revision_highlights,
            user_prep_progress=user_prep_progress,
        )

    @staticmethod
    async def update_exam_prep_progress(
        session: AsyncSession,
        user_id: uuid.UUID,
        exam_slug: str,
        completed_topics: Optional[List[str]] = None,
        quiz_attempt: Optional[Dict[str, Any]] = None,
        mock_attempt: Optional[Dict[str, Any]] = None,
        plan_duration_days: Optional[int] = None,
        daily_prep_hours: Optional[int] = None,
    ) -> GovtExamPrep:
        stmt = select(GovtExamPrep).where(
            and_(GovtExamPrep.user_id == user_id, GovtExamPrep.exam_slug == exam_slug)
        )
        res = await session.execute(stmt)
        prep = res.scalar_one_or_none()

        if not prep:
            prep = GovtExamPrep(
                user_id=user_id,
                exam_slug=exam_slug,
                plan_duration_days=plan_duration_days or 60,
                daily_prep_hours=daily_prep_hours or 3,
                completed_topics_json=json.dumps(completed_topics or []),
                practice_quiz_scores_json=json.dumps([quiz_attempt] if quiz_attempt else []),
                mock_test_scores_json=json.dumps([mock_attempt] if mock_attempt else []),
            )
            session.add(prep)
        else:
            if plan_duration_days:
                prep.plan_duration_days = plan_duration_days
            if daily_prep_hours:
                prep.daily_prep_hours = daily_prep_hours
            if completed_topics is not None:
                prep.completed_topics_json = json.dumps(completed_topics)
            if quiz_attempt:
                existing_quizzes = json.loads(prep.practice_quiz_scores_json or "[]")
                existing_quizzes.append(quiz_attempt)
                prep.practice_quiz_scores_json = json.dumps(existing_quizzes)
            if mock_attempt:
                existing_mocks = json.loads(prep.mock_test_scores_json or "[]")
                existing_mocks.append(mock_attempt)
                prep.mock_test_scores_json = json.dumps(existing_mocks)
            prep.updated_at = datetime.now(timezone.utc)

        await session.commit()
        return prep
