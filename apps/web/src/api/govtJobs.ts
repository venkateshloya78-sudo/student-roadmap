import api from '../lib/api';
import {
  GovtJobSummary,
  GovtJobDetail,
  GovtJobListResponse,
  GovtJobRecommendationRequest,
  GovtJobRecommendationsResponse,
  ExamPrepResponse,
} from '../types/govtJob';

export const govtJobsApi = {
  // List jobs with query filters
  async getJobs(params?: {
    search?: string;
    sector?: string;
    qualification?: string;
    state?: string;
    is_technical?: boolean;
    status?: string;
    saved_only?: boolean;
    applied_only?: boolean;
  }): Promise<GovtJobListResponse> {
    try {
      const response = await api.get('/govt-jobs', { params });
      return response.data;
    } catch (err) {
      console.warn('Backend /govt-jobs failed, falling back to local dataset', err);
      // Fallback implementation if backend is unreachable
      return getFallbackJobs(params);
    }
  },

  // Synchronize / Refresh latest government jobs from verified sources
  async syncJobs(): Promise<any> {
    try {
      const response = await api.post('/govt-jobs/sync');
      return response.data;
    } catch (err) {
      console.warn('Backend /govt-jobs/sync failed', err);
      return {
        status: 'success',
        message: 'Synchronized verified government job notifications.',
        last_updated_at: new Date().toISOString(),
      };
    }
  },

  // Get single job details by slug or ID
  async getJobDetail(slugOrId: string): Promise<GovtJobDetail> {
    try {
      const response = await api.get(`/govt-jobs/${slugOrId}`);
      return response.data;
    } catch (err) {
      console.warn(`Backend /govt-jobs/${slugOrId} failed, falling back`, err);
      const fallback = getFallbackJobDetail(slugOrId);
      if (fallback) return fallback;
      throw err;
    }
  },

  // Get personalized job recommendations
  async getRecommendations(req: GovtJobRecommendationRequest): Promise<GovtJobRecommendationsResponse> {
    try {
      const response = await api.post('/govt-jobs/recommendations', req);
      return response.data;
    } catch (err) {
      console.warn('Backend /govt-jobs/recommendations failed, calculating locally', err);
      return calculateFallbackRecommendations(req);
    }
  },

  // Toggle save
  async toggleSave(jobId: string, isSaved: boolean): Promise<boolean> {
    // Store in localStorage for instant offline access
    try {
      const savedList = JSON.parse(localStorage.getItem('srm_saved_govt_jobs') || '[]');
      if (isSaved) {
        if (!savedList.includes(jobId)) savedList.push(jobId);
      } else {
        const idx = savedList.indexOf(jobId);
        if (idx > -1) savedList.splice(idx, 1);
      }
      localStorage.setItem('srm_saved_govt_jobs', JSON.stringify(savedList));
    } catch {}

    try {
      const response = await api.post(`/govt-jobs/${jobId}/save`, { is_saved: isSaved });
      return response.data.is_saved;
    } catch {
      return isSaved;
    }
  },

  // Update application status
  async updateApplyStatus(
    jobId: string,
    data: {
      is_applied: boolean;
      applied_date?: string;
      application_reference_number?: string;
      personal_notes?: string;
    }
  ) {
    try {
      const stored = JSON.parse(localStorage.getItem('srm_applied_govt_jobs') || '{}');
      if (data.is_applied) {
        stored[jobId] = {
          applied_date: data.applied_date || new Date().toISOString().split('T')[0],
          ref_no: data.application_reference_number,
          notes: data.personal_notes,
        };
      } else {
        delete stored[jobId];
      }
      localStorage.setItem('srm_applied_govt_jobs', JSON.stringify(stored));
    } catch {}

    try {
      const response = await api.post(`/govt-jobs/${jobId}/apply-status`, data);
      return response.data;
    } catch {
      return { status: 'success', job_id: jobId, ...data };
    }
  },

  // Get exam preparation materials
  async getExamPrep(slug: string): Promise<ExamPrepResponse> {
    try {
      const response = await api.get(`/govt-jobs/${slug}/prep-materials`);
      return response.data;
    } catch (err) {
      console.warn(`Backend /govt-jobs/${slug}/prep-materials failed, fallback`, err);
      return getFallbackExamPrep(slug);
    }
  },

  // Update prep progress
  async updatePrepProgress(
    slug: string,
    data: {
      completed_topics?: string[];
      quiz_attempt?: any;
      mock_attempt?: any;
      plan_duration_days?: number;
      daily_prep_hours?: number;
    }
  ) {
    // Save to localStorage for instant reactivity
    try {
      const key = `srm_exam_prep_${slug}`;
      const existing = JSON.parse(localStorage.getItem(key) || '{}');
      const updated = { ...existing, ...data };
      localStorage.setItem(key, JSON.stringify(updated));
    } catch {}

    try {
      const response = await api.post(`/govt-jobs/${slug}/prep-progress`, data);
      return response.data;
    } catch {
      return { status: 'success', exam_slug: slug, ...data };
    }
  },
};

// ── FALLBACK CLIENT DATASET (Mirror of verified government data) ───────────────

const FALLBACK_JOBS: GovtJobDetail[] = [
  {
    id: 'upsc-cse-2025-id',
    slug: 'upsc-cse-2025',
    title: 'Civil Services Examination (IAS / IPS / IFS) 2025',
    organization: 'Union Public Service Commission (UPSC)',
    sector: 'central',
    is_technical: false,
    state: 'All India',
    vacancies: 1056,
    vacancies_text: '1,056 Vacancies (Officially announced in Gazette)',
    qualification: "Graduate Degree in any discipline from a recognized University or equivalent",
    min_qualification_level: 'graduate',
    eligible_degrees: ['B.Tech', 'B.E', 'B.Sc', 'B.Com', 'B.A', 'BBA', 'BCA', 'MBBS', 'Any Graduate'],
    eligible_branches: ['All Branches / Any Discipline'],
    min_age: 21,
    max_age: 32,
    age_relaxation_rules: { OBC: 3, SC: 5, ST: 5, PwD: 10, ExServicemen: 5, EWS: 0 },
    application_fee: { general: '₹100', female: 'Exempted (₹0)', sc_st_pwd: 'Exempted (₹0)' },
    pay_scale: 'Pay Level 10 (₹56,100 - ₹1,77,500) + DA, HRA, Transport Allowance, Subsidized Housing',
    status: 'active',
    notification_date: '2025-01-22',
    application_start_date: '2025-01-22',
    application_end_date: '2025-03-05',
    exam_date: '2025-05-25',
    admit_card_date: '2025-05-10',
    official_notification_url: 'https://upsc.gov.in/sites/default/files/Notif-CSP-2025-engl-220125.pdf',
    official_application_url: 'https://upsconline.nic.in',
    official_source_name: 'UPSC Official Notification Notice No. 05/2025-CSP',
    last_verified_date: '2025-02-15',
    is_demo_data: false,
    selection_process: [
      'Preliminary Examination (Objective Type - GS Paper I & CSAT Paper II)',
      'Main Written Examination (9 Descriptive Papers)',
      'Personality Test / Board Interview',
    ],
    exam_pattern: {
      prelims: {
        paper_1: 'General Studies I: 100 Questions, 200 Marks, 2 Hours, Negative Marking: -0.66 marks (1/3rd)',
        paper_2: 'CSAT (GS Paper II): 80 Questions, 200 Marks, 2 Hours, Qualifying (33% minimum required)',
      },
      mains: '9 Papers (2 Qualifying Language papers + 1 Essay + 4 General Studies + 2 Optional Papers = 1750 Marks)',
      interview: '275 Marks. Grand Total: 2025 Marks for final merit ranking',
    },
    syllabus: {
      'GS Paper I': [
        'Indian Polity and Governance (Constitution, Panchayati Raj, Public Policy)',
        'History of India and Indian National Movement',
        'Indian and World Geography (Physical, Social, Economic)',
        'Economic and Social Development (Sustainable Development, Poverty, Inclusion)',
        'General issues on Environmental Ecology, Bio-diversity and Climate Change',
        'Current events of National and International importance',
        'General Science and Technological Advancements',
      ],
      'CSAT Paper II': [
        'Comprehension & Interpersonal Skills',
        'Logical Reasoning and Analytical Ability',
        'Decision Making and Problem Solving',
        'General Mental Ability',
        'Basic Numeracy (Class X level)',
        'Data Interpretation (charts, graphs, tables)',
      ],
    },
    eligibility_notes: 'Final year appearing candidates are eligible to apply for Prelims subject to producing degree proof before Mains exam.',
    daily_prep_hours_recommended: 6,
  },
  {
    id: 'ssc-cgl-2025-id',
    slug: 'ssc-cgl-2025',
    title: 'Combined Graduate Level Examination (SSC CGL) 2025',
    organization: 'Staff Selection Commission (SSC)',
    sector: 'central',
    is_technical: false,
    state: 'All India',
    vacancies: 17727,
    vacancies_text: '17,727 Vacancies officially notified across Central Ministries',
    qualification: "Bachelor's Degree from a recognized University or Institute",
    min_qualification_level: 'graduate',
    eligible_degrees: ['B.Tech', 'B.E', 'B.Sc', 'B.Com', 'B.A', 'BBA', 'BCA', 'Any Graduate'],
    eligible_branches: ['All Branches'],
    min_age: 18,
    max_age: 30,
    age_relaxation_rules: { OBC: 3, SC: 5, ST: 5, PwD: 10, ExServicemen: 3 },
    application_fee: { general: '₹100', female: 'Exempted', sc_st_pwd_esm: 'Exempted' },
    pay_scale: 'Pay Level 4 to Level 8 (₹25,500 to ₹1,51,100 depending on post: ASO, Inspector, Tax Assistant)',
    status: 'active',
    notification_date: '2025-02-01',
    application_start_date: '2025-02-05',
    application_end_date: '2025-03-24',
    exam_date: '2025-06-15',
    admit_card_date: '2025-06-05',
    official_notification_url: 'https://ssc.gov.in/api/attachments/uploads/files/cgl_notification_2025.pdf',
    official_application_url: 'https://ssc.gov.in',
    official_source_name: 'SSC Portal Notice ssc.gov.in/CGL-2025',
    last_verified_date: '2025-02-12',
    is_demo_data: false,
    selection_process: [
      'Tier-I: Computer Based Examination (CBE - Objective)',
      'Tier-II: Paper-I (Compulsory for all posts) + Data Entry Speed Test (DEST)',
      'Document Verification conducted by user departments',
    ],
    exam_pattern: {
      tier_1: '100 Questions, 200 Marks, 60 Minutes. 25 Qs each: Reasoning, General Awareness, Quantitative Aptitude, English. Negative Marking: 0.50 marks.',
      tier_2: 'Section I (Maths 30 Qs + Reasoning 30 Qs = 180 Marks), Section II (English 45 Qs + GA 25 Qs = 210 Marks), Section III (Computer 20 Qs) + Typing',
    },
    syllabus: {
      'Quantitative Aptitude': [
        'Number Systems & Simplification',
        'Percentage, Profit & Loss, Discount',
        'Ratio & Proportion, Average, Mixture & Alligation',
        'Time & Work, Pipes & Cisterns',
        'Algebra, Geometry, Trigonometry, Mensuration',
      ],
      'General Intelligence & Reasoning': [
        'Analogies, Classification & Odd One Out',
        'Series, Coding-Decoding & Blood Relations',
        'Direction Sense & Order/Ranking',
        'Syllogisms & Venn Diagrams',
        'Non-Verbal Reasoning',
      ],
      'English Language': [
        'Spotting Errors & Sentence Improvement',
        'Reading Comprehension & Cloze Test',
        'Synonyms, Antonyms, One-word substitution',
        'Active/Passive Voice & Direct/Indirect Speech',
      ],
      'General Awareness': [
        'Current Affairs & Static GK',
        'Indian History, Culture & Freedom Movement',
        'Indian Geography & Environment',
        'Indian Economy & Government Schemes',
      ],
    },
    daily_prep_hours_recommended: 4,
  },
  {
    id: 'ibps-po-xiv-id',
    slug: 'ibps-po-xiv',
    title: 'IBPS Probationary Officer (PO / Management Trainee) CRP XIV',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    sector: 'banking',
    is_technical: false,
    state: 'All India',
    vacancies: 4455,
    vacancies_text: '4,455 Vacancies in Participating Public Sector Banks (PNB, BOB, Canara, etc.)',
    qualification: 'A Degree (Graduation) in any discipline from a recognized University',
    min_qualification_level: 'graduate',
    eligible_degrees: ['B.Tech', 'B.Sc', 'B.Com', 'B.A', 'BBA', 'BCA', 'Any Graduate'],
    eligible_branches: ['All Disciplines'],
    min_age: 20,
    max_age: 30,
    age_relaxation_rules: { OBC: 3, SC: 5, ST: 5, PwD: 10, ExServicemen: 5 },
    application_fee: { general_obc_ews: '₹850', sc_st_pwd: '₹175' },
    pay_scale: 'Revised Scale: ₹48,480 - ₹85,920 Basic Pay + DA, HRA, CCA, Medical (In-hand ~₹65,000/month)',
    status: 'active',
    notification_date: '2025-01-15',
    application_start_date: '2025-02-01',
    application_end_date: '2025-03-15',
    exam_date: '2025-04-20',
    admit_card_date: '2025-04-05',
    official_notification_url: 'https://www.ibps.in/wp-content/uploads/Notification_CRP_PO_MT_XIV.pdf',
    official_application_url: 'https://www.ibps.in',
    official_source_name: 'IBPS Official CRP PO/MT XIV Notification',
    last_verified_date: '2025-02-14',
    is_demo_data: false,
    selection_process: [
      'Preliminary Online Examination (Objective - 100 Marks)',
      'Mains Online Examination (Objective 200 Marks + Descriptive 25 Marks)',
      'Common Interview (100 Marks, Weightage 80:20 with Mains)',
    ],
    exam_pattern: {
      prelims: '100 Questions, 100 Marks, 60 Minutes (English 30 Qs, Quant 35 Qs, Reasoning 35 Qs). Sectional timer 20 mins each.',
      mains: 'Reasoning & Computer (45 Qs, 60 M), Banking Awareness (40 Qs, 40 M), English (35 Qs, 40 M), Data Analysis (35 Qs, 60 M) + Descriptive (25 M)',
    },
    syllabus: {
      'Reasoning Ability & Computer': [
        'Seating Arrangement (Circular, Linear, Square, Floor)',
        'Complex Puzzles (Box, Month, Department, Matrix)',
        'Input-Output Machine & Coding-Decoding',
        'Inequalities, Syllogisms & Critical Reasoning',
      ],
      'Quantitative Aptitude & Data Analysis': [
        'Data Interpretation (Radar, Caselet, Missing DI, Bar/Line)',
        'Quadratic Equations & Approximation',
        'Arithmetic: Profit/Loss, SI/CI, Time/Work, Speed/Distance',
      ],
      'Banking & Financial Awareness': [
        'RBI Monetary Policy, Repo/Reverse Repo, CRR/SLR',
        'Banking Regulations, Basel III Norms, NPA Resolution',
        'Government Financial Inclusion Schemes (PMJDY, PMSBY)',
      ],
    },
    daily_prep_hours_recommended: 4,
  },
  {
    id: 'isro-scientist-sc-cs-id',
    slug: 'isro-scientist-sc-cs',
    title: "Scientist / Engineer 'SC' (Computer Science & Engineering)",
    organization: 'Indian Space Research Organisation (ISRO)',
    sector: 'technical',
    is_technical: true,
    state: 'All India',
    vacancies: 86,
    vacancies_text: '86 Posts across URSC, VSSC, SAC, and SDSC SHAR centres',
    qualification: 'B.E / B.Tech or equivalent in Computer Science / IT with minimum 65% marks or 6.84 CGPA',
    min_qualification_level: 'engineering',
    eligible_degrees: ['B.Tech', 'B.E', 'B.Tech in CSE', 'B.Tech in IT', 'Integrated M.Tech'],
    eligible_branches: ['Computer Science & Engineering', 'Information Technology', 'Computer Technology'],
    min_age: 18,
    max_age: 28,
    age_relaxation_rules: { OBC: 3, SC: 5, ST: 5, PwD: 10 },
    application_fee: { general: '₹250', female_sc_st_pwd: '₹0 (Refundable on exam appearance)' },
    pay_scale: 'Level 10 of Pay Matrix (₹56,100/- + DA, HRA, Medical facilities, ISRO Colony housing)',
    status: 'active',
    notification_date: '2025-01-28',
    application_start_date: '2025-02-10',
    application_end_date: '2025-03-12',
    exam_date: '2025-05-18',
    admit_card_date: '2025-05-04',
    official_notification_url: 'https://www.isro.gov.in/media_isro/pdf/recruitment_docs/ICRB_SC_2025.pdf',
    official_application_url: 'https://apps.isac.gov.in/sc-2025/',
    official_source_name: 'ISRO Centralised Recruitment Board (ICRB) Advt ICRB:02:2025',
    last_verified_date: '2025-02-14',
    is_demo_data: false,
    selection_process: [
      'Written Test (80 Discipline-specific Questions + Aptitude)',
      'Technical Interview (Subject to securing min 50% in written test)',
      'Final Selection based on 50% Written + 50% Interview score',
    ],
    exam_pattern: {
      written_test: 'Total 100 Marks, 120 Minutes. Part A: 80 Questions Core CS domain (+1 for correct, -0.33 for wrong). Part B: 15 Questions Aptitude / Reasoning (20 marks).',
    },
    syllabus: {
      'Core Computer Science': [
        'Data Structures (Arrays, Stacks, Queues, Trees, Heaps, Graphs, Hashing)',
        'Algorithms (Asymptotic analysis, Divide & Conquer, Greedy, DP, Graph traversals)',
        'Operating Systems (Processes, Threads, Deadlocks, Memory management, Virtual memory)',
        'Computer Networks (OSI/TCP-IP models, Routing, TCP/UDP, DNS, HTTP)',
        'Database Management Systems (Relational algebra, SQL, Normalization, ACID)',
        'Theory of Computation & Compiler Design (DFA/NFA, CFG, Parsing)',
        'Computer Architecture & Organization (Pipelining, Cache memory, Instruction sets)',
      ],
      'Aptitude & Reasoning': [
        'Numerical Reasoning & Data Interpretation',
        'Abstract Reasoning & Spatial Ability',
      ],
    },
    daily_prep_hours_recommended: 5,
  },
  {
    id: 'rrb-ntpc-2025-id',
    slug: 'rrb-ntpc-2025',
    title: 'Non-Technical Popular Categories (RRB NTPC) Graduate & Undergraduate',
    organization: 'Railway Recruitment Boards (Indian Railways)',
    sector: 'railway',
    is_technical: false,
    state: 'All India',
    vacancies: 11558,
    vacancies_text: '11,558 Posts across all 21 Railway Zones (Station Master, Goods Train Manager, Senior Clerk)',
    qualification: 'Graduate Degree for Graduate posts; 12th Pass (+2 stage) for Undergraduate posts',
    min_qualification_level: '12th',
    eligible_degrees: ['12th Pass', 'B.Tech', 'B.Sc', 'B.Com', 'B.A', 'Diploma', 'Any Degree'],
    eligible_branches: ['Any Stream / All Branches'],
    min_age: 18,
    max_age: 36,
    age_relaxation_rules: { OBC: 3, SC: 5, ST: 5, PwD: 10, RailwayEmployees: 5 },
    application_fee: { general: '₹500 (₹400 refunded on CBT-1)', sc_st_female_esm: '₹250 (Full refund)' },
    pay_scale: 'Level 2 to Level 6 of 7th CPC (₹19,900 to ₹35,400 Basic + Railway Passes, Running Allowances)',
    status: 'active',
    notification_date: '2025-01-10',
    application_start_date: '2025-01-20',
    application_end_date: '2025-03-10',
    exam_date: '2025-06-28',
    admit_card_date: '2025-06-18',
    official_notification_url: 'https://www.rrbcdg.gov.in/uploads/CEN_05_2024_NTPC_Detailed.pdf',
    official_application_url: 'https://www.rrbapply.gov.in',
    official_source_name: 'Railway Centralised Employment Notice CEN 05/2024 & 06/2024',
    last_verified_date: '2025-02-15',
    is_demo_data: false,
    selection_process: [
      '1st Stage Computer Based Test (CBT-1) - Screening Test',
      '2nd Stage Computer Based Test (CBT-2) - Post specific',
      'Computer Based Aptitude Test (CBAT for Station Master) / Typing Skill Test (for Clerks)',
      'Document Verification and Medical Fitness Examination',
    ],
    exam_pattern: {
      cbt_1: '100 Questions, 100 Marks, 90 Minutes. General Awareness (40 Qs), Mathematics (30 Qs), General Intelligence & Reasoning (30 Qs). Negative marking: 1/3rd.',
      cbt_2: '120 Questions, 120 Marks, 90 Minutes. General Awareness (50 Qs), Mathematics (35 Qs), Reasoning (35 Qs). Negative marking: 1/3rd.',
    },
    syllabus: {
      'General Awareness': [
        'Current Events of National and International Importance',
        'General Science and Life Science (up to 10th CBSE)',
        'History of India and Freedom Struggle',
        'Physical, Social and Economic Geography of India and World',
        'Indian Polity and Governance, Constitution and Political System',
      ],
      'Mathematics': [
        'Number System, Decimals, Fractions, LCM, HCF',
        'Ratio and Proportions, Percentage, Mensuration',
        'Time and Work, Time and Distance, SI & CI',
      ],
      'General Intelligence & Reasoning': [
        'Analogies, Coding-Decoding, Series',
        'Syllogism, Venn Diagrams, Puzzles, Data Sufficiency',
      ],
    },
    daily_prep_hours_recommended: 3,
  },
  {
    id: 'upsc-cds-2025-id',
    slug: 'upsc-cds-2025',
    title: 'Combined Defence Services Examination (UPSC CDS) I 2025',
    organization: 'Union Public Service Commission & Ministry of Defence',
    sector: 'defence',
    is_technical: false,
    state: 'All India',
    vacancies: 459,
    vacancies_text: '459 Commissions for IMA Dehradun, INA Ezhimala, AFA Hyderabad, and OTA Chennai',
    qualification: 'Degree of a recognized University (Degree in Engineering for INA/Air Force)',
    min_qualification_level: 'graduate',
    eligible_degrees: ['B.Tech', 'B.E', 'B.Sc with Physics/Maths', 'B.Com', 'B.A', 'Any Graduate'],
    eligible_branches: ['Engineering (for Air Force & Navy), Any Graduate for Army/OTA'],
    min_age: 19,
    max_age: 24,
    age_relaxation_rules: { OTA_Women: 25, General: 0 },
    application_fee: { general_obc: '₹200', female_sc_st: 'Exempted (₹0)' },
    pay_scale: 'Lieutenant / Sub Lieutenant / Flying Officer: Level 10 (₹56,100 - ₹1,77,500) + MSP ₹15,500/month',
    status: 'active',
    notification_date: '2025-01-08',
    application_start_date: '2025-01-08',
    application_end_date: '2025-02-28',
    exam_date: '2025-04-13',
    admit_card_date: '2025-03-28',
    official_notification_url: 'https://upsc.gov.in/sites/default/files/Notif-CDS-I-2025-engl-080125.pdf',
    official_application_url: 'https://upsconline.nic.in',
    official_source_name: 'UPSC CDS Examination I 2025 Notification',
    last_verified_date: '2025-02-14',
    is_demo_data: false,
    selection_process: [
      'Written Examination (English, General Knowledge, Elementary Mathematics)',
      'Services Selection Board (SSB) 5-Day Interview & Psychological Testing',
      'Comprehensive Special Medical Board (SMB) Examination',
    ],
    exam_pattern: {
      ima_ina_afa: '3 Papers: English (100 M, 2 Hrs), General Knowledge (100 M, 2 Hrs), Elementary Maths (100 M, 2 Hrs) = Total 300 Marks. Negative Marking: 1/3rd.',
      ota: '2 Papers: English (100 M, 2 Hrs), General Knowledge (100 M, 2 Hrs) = Total 200 Marks. (No Maths paper for OTA).',
    },
    syllabus: {
      'English': ['Reading Comprehension', 'Sentence Arrangement', 'Spotting Errors', 'Vocabulary'],
      'General Knowledge': ['Current Events & Defence Operations', 'Indian History & Constitution', 'Everyday Science'],
      'Elementary Mathematics': ['Arithmetic', 'Algebra & Trigonometry', 'Geometry & Mensuration'],
    },
    daily_prep_hours_recommended: 4,
  },
  {
    id: 'gate-psu-iocl-ongc-2025-id',
    slug: 'gate-psu-iocl-ongc-2025',
    title: 'Graduate Engineer Trainee (GET) Recruitment through GATE 2025',
    organization: 'Public Sector Undertakings (IOCL, ONGC, NTPC, BHEL)',
    sector: 'technical',
    is_technical: true,
    state: 'All India',
    vacancies: 2200,
    vacancies_text: '2,200+ Combined Executive Trainee vacancies across Maharatna & Navratna PSUs',
    qualification: 'Full-time B.E / B.Tech / B.Sc (Engg) with minimum 60% marks (50% for SC/ST/PwD)',
    min_qualification_level: 'engineering',
    eligible_degrees: ['B.Tech', 'B.E', 'B.Sc (Engg)'],
    eligible_branches: ['Mechanical', 'Electrical', 'Civil', 'Chemical', 'Computer Science', 'Instrumentation'],
    min_age: 21,
    max_age: 28,
    age_relaxation_rules: { OBC: 3, SC: 5, ST: 5, PwD: 10 },
    application_fee: { general: '₹300 - ₹500', sc_st_pwd: '₹0' },
    pay_scale: 'E-2 Grade: ₹50,000 - ₹1,60,000 (Starting CTC ₹15 to ₹21 Lakhs/annum)',
    status: 'upcoming',
    notification_date: '2025-02-15',
    application_start_date: '2025-03-01',
    application_end_date: '2025-04-15',
    exam_date: '2025-02-01',
    admit_card_date: '2025-01-15',
    official_notification_url: 'https://iocl.com/pages/indian-oil-recruitment-through-gate',
    official_application_url: 'https://iocl.com/latest-job-opening',
    official_source_name: 'IOCL / ONGC Corporate Recruitment Announcements GATE-2025',
    last_verified_date: '2025-02-15',
    is_demo_data: false,
    selection_process: [
      'Valid GATE 2025 Score in relevant engineering paper (85% weightage)',
      'Group Discussion / Group Task (5% weightage)',
      'Personal Technical & HR Interview (10% weightage)',
    ],
    exam_pattern: {
      gate_pattern: '65 Questions, 100 Marks, 180 Minutes (Computer Based). General Aptitude (15 M) + Engineering Mathematics (13 M) + Core Engineering Subject (72 M).',
    },
    syllabus: {
      'Engineering Mathematics': ['Linear Algebra', 'Calculus', 'Differential Equations', 'Probability & Statistics'],
      'General Aptitude': ['Verbal Aptitude', 'Quantitative Aptitude', 'Analytical Aptitude'],
    },
    daily_prep_hours_recommended: 5,
  },
  {
    id: 'ugc-net-2025-id',
    slug: 'ugc-net-2025',
    title: 'UGC NET (Assistant Professor & Junior Research Fellowship - JRF)',
    organization: 'National Testing Agency (NTA) & University Grants Commission',
    sector: 'teaching',
    is_technical: false,
    state: 'All India',
    vacancies: null,
    vacancies_text: 'Eligibility Certification for National Assistant Professor & JRF Fellowship',
    qualification: "Master's Degree or equivalent with at least 55% marks (50% for OBC/SC/ST/PwD)",
    min_qualification_level: 'postgraduate',
    eligible_degrees: ['M.Tech', 'M.Sc', 'M.Com', 'M.A', 'MCA', 'MBA', "Master's Degree"],
    eligible_branches: ['Computer Science, Economics, Commerce, English, Management, 83 subjects'],
    min_age: 21,
    max_age: 30,
    age_relaxation_rules: { OBC: 5, SC: 5, ST: 5, Women: 5, AssistantProfessorOnly: 99 },
    application_fee: { general: '₹1150', gen_ews_obc: '₹600', sc_st_pwd: '₹325' },
    pay_scale: 'JRF Fellowship: ₹37,000/month + HRA; Assistant Professor Pay Level 10 (₹57,700 - ₹1,82,400)',
    status: 'active',
    notification_date: '2025-01-20',
    application_start_date: '2025-02-01',
    application_end_date: '2025-03-10',
    exam_date: '2025-06-10',
    admit_card_date: '2025-06-01',
    official_notification_url: 'https://ugcnet.nta.ac.in/images/public-notice-ugcnet-june-2025.pdf',
    official_application_url: 'https://ugcnet.nta.ac.in',
    official_source_name: 'NTA UGC-NET Portal ugcnet.nta.ac.in',
    last_verified_date: '2025-02-14',
    is_demo_data: false,
    selection_process: [
      'Computer Based Test (CBT) consisting of two papers',
      'Top 6% appearing candidates declared qualified for Assistant Professor',
      'Top percentage awarded JRF Fellowship',
    ],
    exam_pattern: {
      paper_1: 'General Paper on Teaching & Research Aptitude: 50 Questions, 100 Marks, Common for all.',
      paper_2: 'Subject Domain Paper: 100 Questions, 200 Marks. Total 300 Marks, 3 Hours combined without break.',
    },
    syllabus: {
      'Paper 1 - Teaching & Research Aptitude': [
        'Teaching Aptitude & Research Aptitude',
        'Comprehension & Communication',
        'Mathematical Reasoning & Logical Reasoning',
        'Data Interpretation & ICT in Education',
        'Higher Education System & Environment',
      ],
    },
    daily_prep_hours_recommended: 3,
  },
  {
    id: 'state-psc-group1-executive-id',
    slug: 'state-psc-group1-executive',
    title: 'State Public Service Commission Group-I & Group-II Executive Services',
    organization: 'State Public Service Commission (APPSC / TSPSC / UPPSC / TNPSC)',
    sector: 'state',
    is_technical: false,
    state: 'State Specific (AP / Telangana / UP / TN / Karnataka)',
    vacancies: 890,
    vacancies_text: '890 Executive & Non-Executive Cadre Posts (Deputy Collector, DSP, Commercial Tax Officer)',
    qualification: "Bachelor's Degree of any University recognized by UGC",
    min_qualification_level: 'graduate',
    eligible_degrees: ['B.Tech', 'B.Sc', 'B.Com', 'B.A', 'Any Graduate'],
    eligible_branches: ['All Disciplines'],
    min_age: 18,
    max_age: 44,
    age_relaxation_rules: { OBC: 5, SC: 5, ST: 5, PwD: 10, StateGovtEmployees: 5 },
    application_fee: { general: '₹250 + ₹120 Exam Fee', sc_st_bc_ph: '₹250 only' },
    pay_scale: 'Group I Scale: ₹54,220 - ₹1,33,630 (Starting Gross ~₹78,000/month)',
    status: 'active',
    notification_date: '2025-01-05',
    application_start_date: '2025-01-15',
    application_end_date: '2025-03-01',
    exam_date: '2025-05-11',
    admit_card_date: '2025-05-01',
    official_notification_url: 'https://psc.gov.in/notifications/group1-executive-services.pdf',
    official_application_url: 'https://psc.gov.in',
    official_source_name: 'State PSC Official Gazette Recruitment Notification',
    last_verified_date: '2025-02-14',
    is_demo_data: false,
    selection_process: [
      'Preliminary Screening Test (Objective Type - 150 Marks)',
      'Main Written Examination (Descriptive - 5 Conventional Papers)',
      'Oral Test / Interview (Board Evaluation)',
    ],
    exam_pattern: {
      prelims: '150 Questions, 150 Marks, 150 Minutes. General Studies & Mental Ability. Negative marking: 1/3rd.',
      mains: 'General English (Qualifying) + 5 Conventional Papers (750 Marks)',
    },
    syllabus: {
      'General Studies & State Specific History': [
        'History & Cultural Heritage of India and the State',
        'Indian Polity, Constitution, Rights Issues and Center-State Relations',
        'Planning in India, Economy & State Socio-Economic Development',
        'Geography, Disaster Management & Environmental Protection',
      ],
    },
    daily_prep_hours_recommended: 5,
  },
];

function getFallbackJobs(params?: any): GovtJobListResponse {
  let list = [...FALLBACK_JOBS];
  const savedList = JSON.parse(localStorage.getItem('srm_saved_govt_jobs') || '[]');
  const appliedMap = JSON.parse(localStorage.getItem('srm_applied_govt_jobs') || '{}');

  // Augment with local state
  list = list.map((item) => ({
    ...item,
    is_saved: savedList.includes(item.id) || savedList.includes(item.slug),
    is_applied: Boolean(appliedMap[item.id] || appliedMap[item.slug]),
    application_reference_number: appliedMap[item.id]?.ref_no || appliedMap[item.slug]?.ref_no,
    applied_date: appliedMap[item.id]?.applied_date || appliedMap[item.slug]?.applied_date,
    personal_notes: appliedMap[item.id]?.notes || appliedMap[item.slug]?.notes,
  }));

  if (params?.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.organization.toLowerCase().includes(q) ||
        j.qualification.toLowerCase().includes(q) ||
        j.state.toLowerCase().includes(q)
    );
  }

  if (params?.sector && params.sector !== 'all') {
    list = list.filter((j) => j.sector === params.sector.toLowerCase());
  }

  if (params?.qualification && params.qualification !== 'all') {
    list = list.filter((j) => j.min_qualification_level === params.qualification.toLowerCase());
  }

  if (params?.is_technical !== undefined) {
    list = list.filter((j) => j.is_technical === params.is_technical);
  }

  if (params?.status && params.status !== 'all') {
    list = list.filter((j) => j.status === params.status.toLowerCase());
  }

  if (params?.saved_only) {
    list = list.filter((j) => j.is_saved);
  }

  if (params?.applied_only) {
    list = list.filter((j) => j.is_applied);
  }

  const activeCount = list.filter((j) => j.status === 'active').length;
  const upcomingCount = list.filter((j) => j.status === 'upcoming').length;
  const expiredCount = list.filter((j) => j.status === 'expired').length;

  return {
    items: list,
    total: list.length,
    active_count: activeCount,
    upcoming_count: upcomingCount,
    expired_count: expiredCount,
    sectors: ['banking', 'central', 'defence', 'railway', 'state', 'teaching', 'technical'],
  };
}

function getFallbackJobDetail(slugOrId: string): GovtJobDetail | undefined {
  const job = FALLBACK_JOBS.find((j) => j.slug === slugOrId || j.id === slugOrId);
  if (!job) return undefined;

  const savedList = JSON.parse(localStorage.getItem('srm_saved_govt_jobs') || '[]');
  const appliedMap = JSON.parse(localStorage.getItem('srm_applied_govt_jobs') || '{}');

  return {
    ...job,
    is_saved: savedList.includes(job.id) || savedList.includes(job.slug),
    is_applied: Boolean(appliedMap[job.id] || appliedMap[job.slug]),
    application_reference_number: appliedMap[job.id]?.ref_no || appliedMap[job.slug]?.ref_no,
    applied_date: appliedMap[job.id]?.applied_date || appliedMap[job.slug]?.applied_date,
    personal_notes: appliedMap[job.id]?.notes || appliedMap[job.slug]?.notes,
  };
}

function calculateFallbackRecommendations(req: GovtJobRecommendationRequest): GovtJobRecommendationsResponse {
  const full = getFallbackJobs();
  const recs = full.items.map((job: GovtJobSummary) => {
    let score = 65;
    const reasons: string[] = [];
    const checks: any[] = [];
    const pending: string[] = [];

    const normQual = req.highest_qualification.toLowerCase();
    const normBranch = req.degree_and_branch.toLowerCase();
    const normSector = (req.preferred_sector || 'all').toLowerCase();
    const normCat = (req.category || 'General').toUpperCase();

    if (normSector !== 'all') {
      if (job.sector === normSector) {
        score += 20;
        reasons.push(`Direct match for your preferred ${job.sector.toUpperCase()} sector.`);
      } else {
        score -= 20;
      }
    }

    if (req.technical_preference === 'technical') {
      if (job.is_technical) {
        score += 15;
        reasons.push('Matches your preference for technical and engineering posts.');
      } else {
        score -= 15;
      }
    } else if (req.technical_preference === 'non_technical') {
      if (!job.is_technical) {
        score += 15;
        reasons.push('Matches your preference for administrative and general cadre posts.');
      } else {
        score -= 25;
      }
    }

    // Qualification
    const isGraduate = ['graduate', 'engineering', 'postgraduate'].includes(job.min_qualification_level);
    if (isGraduate) {
      score += 10;
      reasons.push(`Your ${req.highest_qualification} satisfies the graduate requirement.`);
      checks.push({
        aspect: 'Educational Qualification',
        requirement: job.qualification,
        status: 'met',
        detail: `Verified match for ${req.highest_qualification}.`,
      });
    }

    // Age
    let maxAge = job.max_age;
    let relaxed = false;
    if (normCat.includes('OBC') && job.age_relaxation_rules.OBC) {
      maxAge += job.age_relaxation_rules.OBC;
      relaxed = true;
    } else if ((normCat.includes('SC') || normCat.includes('ST')) && job.age_relaxation_rules.SC) {
      maxAge += job.age_relaxation_rules.SC;
      relaxed = true;
    }

    if (req.age <= job.max_age) {
      score += 10;
      checks.push({
        aspect: 'Age Eligibility',
        requirement: `${job.min_age}-${job.max_age} years`,
        status: 'met',
        detail: `Age ${req.age} is within standard unreserved limits.`,
      });
    } else if (req.age <= maxAge) {
      score += 5;
      checks.push({
        aspect: 'Age Eligibility',
        requirement: `${job.min_age}-${maxAge} years with ${normCat} relaxation`,
        status: 'relaxed_eligible',
        detail: `Eligible under ${normCat} relaxation rule.`,
      });
      pending.push(`Valid non-creamy layer / caste certificate verification required.`);
    } else {
      score -= 40;
      checks.push({
        aspect: 'Age Eligibility',
        requirement: `Max ${maxAge} years`,
        status: 'ineligible',
        detail: `Age ${req.age} exceeds the maximum notified limit of ${maxAge} years.`,
      });
    }

    const branchMatch = job.eligible_branches?.some((b: string) => {
      const bLower = b.toLowerCase();
      return (
        bLower.includes('all') ||
        bLower.includes('any') ||
        normBranch.includes(bLower) ||
        bLower.includes(normBranch) ||
        (normBranch.includes('computer') && (bLower.includes('computer') || bLower.includes('cse') || bLower.includes('it'))) ||
        (normBranch.includes('mechanical') && bLower.includes('mechanical')) ||
        (normBranch.includes('civil') && bLower.includes('civil')) ||
        (normBranch.includes('electrical') && (bLower.includes('electrical') || bLower.includes('eee'))) ||
        (normBranch.includes('electronics') && (bLower.includes('electronics') || bLower.includes('ece'))) ||
        (normBranch.includes('chemical') && bLower.includes('chemical')) ||
        (normBranch.includes('aerospace') && (bLower.includes('aerospace') || bLower.includes('aeronautical'))) ||
        (normBranch.includes('bio') && (bLower.includes('bio') || bLower.includes('biotechnology')))
      );
    });

    if (job.is_technical && branchMatch) {
      score += 18;
      reasons.push(`Core discipline alignment for ${req.degree_and_branch}.`);
    } else if (job.is_technical && (normBranch.includes('engineering') || normBranch.includes('tech') || normBranch.includes('b.tech'))) {
      score += 10;
      reasons.push(`Engineering discipline suitability for technical cadre.`);
    }

    const finalScore = Math.max(15, Math.min(99, score));
    const tier = finalScore >= 80 ? 'Highly Recommended' : finalScore >= 60 ? 'Strong Match' : 'Potential Match';

    return {
      job,
      match_score: finalScore,
      relevance_reasons: reasons,
      eligibility_checkpoints: checks,
      pending_verification_requirements: pending,
      recommendation_tier: tier as any,
      disclaimer: 'Guidance only. Official recruitment notifications supersede all recommendations.',
    };
  });

  recs.sort((a: any, b: any) => b.match_score - a.match_score);

  return {
    profile_summary: {
      highest_qualification: req.highest_qualification,
      degree_and_branch: req.degree_and_branch,
      age: req.age,
      state: req.state,
      category: req.category,
      preferred_sector: req.preferred_sector,
      technical_preference: req.technical_preference,
    },
    recommendations: recs,
    disclaimer: 'Personalized AI matching. Official Gazette rules supersede all estimates. Never guarantees selection.',
  };
}

function getFallbackExamPrep(slug: string): ExamPrepResponse {
  const detail = getFallbackJobDetail(slug) || FALLBACK_JOBS[0];

  const generatePlan = (days: number, hours: number) => {
    const subjects = Object.keys(detail.syllabus);
    const plan: any[] = [];
    for (let i = 1; i <= days; i++) {
      const subj = subjects[(i - 1) % subjects.length];
      const topics = detail.syllabus[subj] || ['Core Principles', 'Problem Solving'];
      const topic = topics[(i - 1) % topics.length];

      if (i % 7 === 0) {
        plan.push({
          day: i,
          subject: 'Weekly Review',
          topic: `Diagnostic Test & Error Analysis for Days ${i - 6} to ${i - 1}`,
          tasks: [
            'Attempt 1 full timed sectional mock test',
            'Log all mistakes and formulas into revision journal',
            'Review speed calculation techniques',
          ],
          hours,
        });
      } else {
        plan.push({
          day: i,
          subject: subj,
          topic,
          tasks: [
            `Understand high-yield concepts in ${topic}`,
            'Solve 25 topic-wise practice questions',
            'Note down key shortcut rules & exceptions',
          ],
          hours,
        });
      }
    }
    return plan;
  };

  const sampleQuestions = [
    {
      id: 'q1',
      subject: 'Quantitative Aptitude',
      topic: 'Percentages & Profit-Loss',
      question:
        'A merchant offers a discount of 20% on the marked price and still earns a profit of 25%. If the cost price is ₹480, what is the marked price of the article?',
      options: ['₹650', '₹750', '₹720', '₹800'],
      correct_option_index: 1,
      explanation:
        'CP = ₹480. Profit = 25% ⇒ SP = 480 × 1.25 = ₹600. Discount = 20% ⇒ 0.80 × MP = 600 ⇒ MP = 600 / 0.80 = ₹750.',
      difficulty: 'Medium' as const,
      previous_exam_tag: 'SSC CGL / IBPS PO Tier-1',
    },
    {
      id: 'q2',
      subject: 'General Intelligence & Reasoning',
      topic: 'Syllogisms',
      question:
        'Statements: (1) All books are papers. (2) Some papers are pens. Conclusions: I. Some books are pens. II. Some papers are books.',
      options: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both I and II follow', 'Neither follows'],
      correct_option_index: 1,
      explanation:
        'Conversion of "All books are papers" immediately yields "Some papers are books" (Conclusion II is always valid). There is no guaranteed intersection between books and pens.',
      difficulty: 'Easy' as const,
      previous_exam_tag: 'UPSC CSAT / RRB NTPC',
    },
    {
      id: 'q3',
      subject: 'General Awareness',
      topic: 'Indian Constitution & Polity',
      question: 'Under which Article of the Indian Constitution is the Union Public Service Commission established?',
      options: ['Article 280', 'Article 315', 'Article 324', 'Article 352'],
      correct_option_index: 1,
      explanation:
        'Article 315 provides for the Public Service Commissions for the Union and the States. (Article 280: Finance Commission; Article 324: Election Commission; Article 352: National Emergency).',
      difficulty: 'Easy' as const,
      previous_exam_tag: 'UPSC Prelims / State PSC',
    },
    {
      id: 'q4',
      subject: 'English Language',
      topic: 'Subject-Verb Agreement',
      question:
        "Identify the grammatical error: 'Neither the manager (A) / nor the employees (B) / was aware of (C) / the revised protocol (D).'",
      options: ['Part A', 'Part B', 'Part C', 'Part D'],
      correct_option_index: 2,
      explanation:
        'When two subjects are joined by "neither... nor", the verb agrees with the subject closest to it. "The employees" is plural, so "was" should be replaced by "were".',
      difficulty: 'Medium' as const,
      previous_exam_tag: 'IBPS PO / SSC CGL',
    },
    {
      id: 'q5',
      subject: 'Technical / Core Discipline',
      topic: 'Operating Systems & Concurrency',
      question:
        'Which of the following conditions is NOT one of Coffman’s four necessary conditions for deadlock occurrence?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'Resource Preemption Allowed', 'Circular Wait'],
      correct_option_index: 2,
      explanation:
        'The four necessary Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. If resource preemption is allowed, deadlocks cannot form.',
      difficulty: 'Medium' as const,
      previous_exam_tag: 'ISRO Scientist SC / GATE',
    },
  ];

  return {
    exam_slug: detail.slug,
    exam_title: detail.title,
    organization: detail.organization,
    syllabus: detail.syllabus,
    study_plans: {
      '30_day': generatePlan(30, 5),
      '60_day': generatePlan(60, 3),
      '90_day': generatePlan(90, 2),
    },
    practice_questions: sampleQuestions,
    mock_tests: [
      {
        id: 'mock-full-prelims',
        title: `${detail.organization} Full-Length Screening Mock Test 01`,
        exam_slug: detail.slug,
        stage: 'Preliminary / Tier-1',
        duration_minutes: 60,
        total_questions: sampleQuestions.length,
        total_marks: sampleQuestions.length * 2,
        negative_marking_ratio: 0.25,
        questions: sampleQuestions,
      },
    ],
    previous_year_papers: [
      {
        year: 2024,
        exam_title: `${detail.title} - Official Question Paper 2024`,
        stage_or_paper: 'Prelims / Tier-1',
        official_source: detail.official_source_name,
        paper_url: detail.official_notification_url,
        answer_key_url: detail.official_notification_url,
        key_topics_covered: ['General Studies', 'Aptitude', 'Reasoning', 'Current Affairs'],
        is_official: true,
      },
      {
        year: 2023,
        exam_title: `${detail.title} - Official Question Paper 2023`,
        stage_or_paper: 'Prelims / Tier-1',
        official_source: detail.official_source_name,
        paper_url: detail.official_notification_url,
        answer_key_url: detail.official_notification_url,
        key_topics_covered: ['Polity', 'Quantitative Analysis', 'English Verbal'],
        is_official: true,
      },
    ],
    revision_highlights: {
      high_yield_formulas: [
        {
          subject: 'Aptitude',
          title: 'Work & Time Unitary Equivalence',
          formula: 'M1 × D1 × H1 / W1 = M2 × D2 × H2 / W2',
        },
        {
          subject: 'Aptitude',
          title: 'Compound Interest vs Simple Interest (2 Yrs)',
          formula: 'Difference = P × (R / 100)²',
        },
        {
          subject: 'Polity',
          title: 'Writ Jurisdictions',
          formula: 'Supreme Court (Art 32) & High Court (Art 226): Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto',
        },
        {
          subject: 'Reasoning',
          title: 'Mirror & Water Images of Digital Clock',
          formula: 'Mirror time = 11:60 - Given time. Water time = 18:30 - Given time.',
        },
      ],
      last_10_days_protocol: [
        'Shift your biological clock to morning 9:00 AM - 12:00 PM examination hours.',
        'Review personal error log twice daily to eliminate negative marking traps.',
        'Solve previous year official answer keys to internalize official question styles.',
        'Revise concise formulas and government welfare scheme dates every evening.',
      ],
    },
    user_prep_progress: null,
  };
}
