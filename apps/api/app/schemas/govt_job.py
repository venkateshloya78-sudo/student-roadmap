from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime


class GovtJobSummary(BaseModel):
    id: str
    slug: str
    title: str
    organization: str
    notification_number: Optional[str] = None
    sector: str
    category: Optional[str] = None
    is_technical: bool
    state: str
    vacancies: Optional[int] = None
    vacancies_text: str
    qualification: str
    min_qualification_level: str
    eligible_degrees: List[str]
    eligible_branches: List[str]
    min_age: int
    max_age: int
    age_relaxation_rules: Dict[str, int]
    application_fee: Dict[str, str]
    pay_scale: str
    status: str
    notification_date: str
    application_start_date: str
    application_end_date: str
    exam_date: str
    admit_card_date: Optional[str] = None
    official_notification_url: str
    official_application_url: str
    official_source_name: str
    last_verified_date: str
    selection_process: List[str] = Field(default_factory=list)
    is_demo_data: bool = False
    is_saved: bool = False
    is_applied: bool = False
    application_reference_number: Optional[str] = None
    applied_date: Optional[str] = None
    personal_notes: Optional[str] = None


class GovtJobDetail(GovtJobSummary):
    selection_process: List[str]
    exam_pattern: Dict[str, Any]
    syllabus: Dict[str, Any]
    eligibility_notes: Optional[str] = None
    daily_prep_hours_recommended: int = 3


class GovtJobListResponse(BaseModel):
    items: List[GovtJobSummary]
    total: int
    active_count: int
    upcoming_count: int
    expired_count: int
    sectors: List[str]
    categories: List[str] = []
    last_updated_at: Optional[str] = None


class GovtJobRecommendationRequest(BaseModel):
    highest_qualification: str
    degree_and_branch: str
    age: int
    state: str
    category: Optional[str] = "General / Unreserved"
    preferred_sector: Optional[str] = "all"
    technical_preference: Optional[str] = "both"  # "technical", "non_technical", "both"
    daily_prep_time_hours: Optional[int] = 3


class EligibilityVerificationItem(BaseModel):
    aspect: str
    requirement: str
    status: str  # "met", "relaxed_eligible", "needs_verification", "ineligible"
    detail: str


class GovtJobRecommendationItem(BaseModel):
    job: GovtJobSummary
    match_score: int
    relevance_reasons: List[str]
    eligibility_checkpoints: List[EligibilityVerificationItem]
    pending_verification_requirements: List[str]
    recommendation_tier: str  # "Highly Recommended", "Strong Match", "Potential Match"
    disclaimer: str = "Guidance only. Eligibility and selection are subject to official verification by the recruiting authority. Never guarantee selection."


class GovtJobRecommendationsResponse(BaseModel):
    profile_summary: Dict[str, Any]
    recommendations: List[GovtJobRecommendationItem]
    disclaimer: str


class SaveJobRequest(BaseModel):
    is_saved: bool


class ApplyStatusRequest(BaseModel):
    is_applied: bool
    applied_date: Optional[str] = None
    application_reference_number: Optional[str] = None
    personal_notes: Optional[str] = None


class StudyPlanDay(BaseModel):
    day: int
    subject: str
    topic: str
    tasks: List[str]
    hours: float


class PracticeQuestion(BaseModel):
    id: str
    subject: str
    topic: str
    question: str
    options: List[str]
    correct_option_index: int
    explanation: str
    difficulty: str  # "Easy", "Medium", "Hard"
    previous_exam_tag: Optional[str] = None


class MockTest(BaseModel):
    id: str
    title: str
    exam_slug: str
    stage: str
    duration_minutes: int
    total_questions: int
    total_marks: float
    negative_marking_ratio: float  # e.g. 0.25 or 0.33
    questions: List[PracticeQuestion]


class PreviousYearPaper(BaseModel):
    year: int
    exam_title: str
    stage_or_paper: str
    official_source: str
    paper_url: str
    answer_key_url: Optional[str] = None
    official_source_url: Optional[str] = None
    file_size_kb: Optional[int] = 450
    has_answer_key: bool = True
    key_topics_covered: List[str]
    is_official: bool = True


class ExamPrepResponse(BaseModel):
    exam_slug: str
    exam_title: str
    organization: str
    syllabus: Dict[str, List[str]]
    study_plans: Dict[str, List[StudyPlanDay]]  # "30_day", "60_day", "90_day"
    practice_questions: List[PracticeQuestion]
    mock_tests: List[MockTest]
    previous_year_papers: List[PreviousYearPaper]
    revision_highlights: Dict[str, Any]
    user_prep_progress: Optional[Dict[str, Any]] = None


class UpdatePrepProgressRequest(BaseModel):
    completed_topics: Optional[List[str]] = None
    quiz_attempt: Optional[Dict[str, Any]] = None
    mock_attempt: Optional[Dict[str, Any]] = None
    plan_duration_days: Optional[int] = None
    daily_prep_hours: Optional[int] = None
    custom_notes: Optional[str] = None
