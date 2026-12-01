export type GovtSector =
  | 'central'
  | 'telangana'
  | 'ssc'
  | 'upsc'
  | 'railway'
  | 'banking'
  | 'india_post'
  | 'postal'
  | 'police'
  | 'defence'
  | 'technical'
  | 'teaching'
  | 'state';

export type JobStatus =
  | 'applications_open'
  | 'upcoming'
  | 'applications_closed'
  | 'exam_announced'
  | 'results_announced'
  | 'active'
  | 'expired';

export interface GovtJobSummary {
  id: string;
  slug: string;
  title: string;
  organization: string;
  notification_number?: string | null;
  sector: GovtSector;
  category?: string;
  is_technical: boolean;
  state: string;
  vacancies: number | null;
  vacancies_text: string;
  qualification: string;
  min_qualification_level: string;
  eligible_degrees: string[];
  eligible_branches: string[];
  min_age: number;
  max_age: number;
  age_relaxation_rules: Record<string, number>;
  application_fee: Record<string, string>;
  pay_scale: string;
  status: JobStatus;
  notification_date: string;
  application_start_date: string;
  application_end_date: string;
  exam_date: string;
  admit_card_date?: string | null;
  official_notification_url: string;
  official_application_url: string;
  official_source_name: string;
  last_verified_date: string;
  selection_process?: string[];
  is_demo_data: boolean;
  is_saved?: boolean;
  is_applied?: boolean;
  application_reference_number?: string | null;
  applied_date?: string | null;
  personal_notes?: string | null;
}

export interface GovtJobListResponse {
  items: GovtJobSummary[];
  total: number;
  active_count: number;
  upcoming_count: number;
  expired_count: number;
  sectors: string[];
  categories?: string[];
  last_updated_at?: string;
}

export interface GovtJobRecommendationRequest {
  highest_qualification: string;
  degree_and_branch: string;
  age: number;
  state: string;
  category?: string;
  preferred_sector?: string;
  technical_preference?: string;
  daily_prep_time_hours?: number;
}

export interface GovtJobDetail extends GovtJobSummary {
  selection_process: string[];
  exam_pattern: {
    prelims?: string | Record<string, any>;
    mains?: string | Record<string, any>;
    interview?: string;
    written_test?: string;
    cbt_1?: string;
    cbt_2?: string;
    ima_ina_afa?: string;
    ota?: string;
    gate_pattern?: string;
    paper_1?: string;
    paper_2?: string;
    [key: string]: any;
  };
  syllabus: Record<string, string[]>;
  eligibility_notes?: string | null;
  daily_prep_hours_recommended: number;
}

export interface EligibilityVerificationItem {
  aspect: string;
  requirement: string;
  status: 'met' | 'relaxed_eligible' | 'needs_verification' | 'ineligible';
  detail: string;
}

export interface GovtJobRecommendationItem {
  job: GovtJobSummary;
  match_score: number;
  relevance_reasons: string[];
  eligibility_checkpoints: EligibilityVerificationItem[];
  pending_verification_requirements: string[];
  recommendation_tier: 'Highly Recommended' | 'Strong Match' | 'Potential Match';
  disclaimer: string;
}

export interface GovtJobRecommendationsResponse {
  profile_summary: {
    highest_qualification: string;
    degree_and_branch: string;
    age: number;
    state: string;
    category?: string;
    preferred_sector?: string;
    technical_preference?: string;
  };
  recommendations: GovtJobRecommendationItem[];
  disclaimer: string;
}

export interface StudyPlanDay {
  day: number;
  subject: string;
  topic: string;
  tasks: string[];
  hours: number;
}

export interface PracticeQuestion {
  id: string;
  subject: string;
  topic: string;
  question: string;
  options: string[];
  correct_option_index: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  previous_exam_tag?: string | null;
}

export interface MockTest {
  id: string;
  title: string;
  exam_slug: string;
  stage: string;
  duration_minutes: number;
  total_questions: number;
  total_marks: number;
  negative_marking_ratio: number;
  questions: PracticeQuestion[];
}

export interface PreviousYearPaper {
  year: number;
  exam_title: string;
  stage_or_paper: string;
  official_source: string;
  paper_url: string;
  answer_key_url?: string | null;
  official_source_url?: string | null;
  file_size_kb?: number;
  has_answer_key?: boolean;
  key_topics_covered: string[];
  is_official: boolean;
}

export interface ExamPrepResponse {
  exam_slug: string;
  exam_title: string;
  organization: string;
  syllabus: Record<string, string[]>;
  study_plans: {
    '30_day': StudyPlanDay[];
    '60_day': StudyPlanDay[];
    '90_day': StudyPlanDay[];
  };
  practice_questions: PracticeQuestion[];
  mock_tests: MockTest[];
  previous_year_papers: PreviousYearPaper[];
  revision_highlights: {
    high_yield_formulas: Array<{ subject: string; title: string; formula: string }>;
    last_10_days_protocol: string[];
  };
  user_prep_progress?: {
    plan_duration_days: number;
    daily_prep_hours: number;
    completed_topics: string[];
    quiz_scores: any[];
    mock_scores: any[];
  } | null;
}

export interface GovtJobFilterState {
  search: string;
  sector: string;
  qualification: string;
  state: string;
  is_technical: string; // 'all', 'technical', 'non_technical'
  status: string; // 'all', 'active', 'upcoming', 'expired'
  deadline_filter: string; // 'all', 'ending_soon', 'this_month'
}
