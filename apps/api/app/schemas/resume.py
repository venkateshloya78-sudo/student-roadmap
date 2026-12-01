import uuid
from datetime import datetime
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field


class PersonalInfo(BaseModel):
    fullName: str = ""
    email: str = ""
    phone: str = ""
    city: str = ""
    state: str = ""
    country: str = ""
    linkedin: str = ""
    github: str = ""
    portfolio: str = ""
    targetTitle: str = ""


class EducationItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    degree: str = ""
    branch: str = ""
    institution: str = ""
    location: str = ""
    startYear: str = ""
    endYear: str = ""
    gpa: str = ""
    honors: str = ""


class SkillCategory(BaseModel):
    languages: List[str] = []
    frameworks: List[str] = []
    databases: List[str] = []
    tools: List[str] = []
    softSkills: List[str] = []


class ProjectItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str = ""
    description: str = ""
    technologies: List[str] = []
    role: str = ""
    liveUrl: str = ""
    githubUrl: str = ""
    bullets: List[str] = []


class ExperienceItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company: str = ""
    role: str = ""
    location: str = ""
    startDate: str = ""
    endDate: str = ""
    current: bool = False
    bullets: List[str] = []


class CertificationItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = ""
    issuer: str = ""
    issueDate: str = ""
    expiryDate: str = ""
    credentialId: str = ""
    url: str = ""


class AchievementItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str = ""
    issuer: str = ""
    date: str = ""
    description: str = ""


class CustomSectionItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    heading: str = ""
    items: List[str] = []


class ResumeContentPayload(BaseModel):
    title: str = "My Resume"
    targetRole: str = "Software Developer"
    templateId: str = "modern-minimal"
    personalInfo: PersonalInfo = PersonalInfo()
    summary: str = ""
    education: List[EducationItem] = []
    skills: SkillCategory = SkillCategory()
    projects: List[ProjectItem] = []
    experience: List[ExperienceItem] = []
    certifications: List[CertificationItem] = []
    achievements: List[AchievementItem] = []
    customSections: List[CustomSectionItem] = []


class ResumeCreate(ResumeContentPayload):
    pass


class ResumeUpdate(ResumeContentPayload):
    pass


class ResumeSummaryOut(BaseModel):
    id: uuid.UUID
    title: str
    target_role: str
    template_id: str
    ats_score: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ATSCategoryScore(BaseModel):
    category: str
    score: int
    max_score: int
    feedback: str


class ATSAnalysisOut(BaseModel):
    overall_score: int
    keyword_score: int
    impact_score: int
    completeness_score: int
    readability_score: int
    target_role: str
    category_breakdown: List[ATSCategoryScore]
    matched_keywords: List[str]
    missing_keywords: List[str]
    action_verb_count: int
    quantifiable_metrics_count: int
    actionable_suggestions: List[str]
    section_statuses: Dict[str, bool]
    disclaimer: str = (
        "Note: This ATS score is an estimate based on industry best practices and keyword density, "
        "not a guarantee of passing any specific employer's Applicant Tracking System."
    )


class ResumeOut(BaseModel):
    id: uuid.UUID
    user_id: Optional[uuid.UUID] = None
    title: str
    target_role: str
    template_id: str
    personal_info: PersonalInfo
    summary: str
    education: List[EducationItem]
    skills: SkillCategory
    projects: List[ProjectItem]
    experience: List[ExperienceItem]
    certifications: List[CertificationItem]
    achievements: List[AchievementItem]
    custom_sections: List[CustomSectionItem]
    ats_score: Optional[int] = None
    ats_analysis: Optional[ATSAnalysisOut] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# AI Request/Response Schemas
class AISummaryRequest(BaseModel):
    targetRole: str
    educationText: Optional[str] = ""
    skills: List[str] = []
    experienceYears: Optional[str] = "Fresher"
    careerGoal: Optional[str] = ""


class AISummaryResponse(BaseModel):
    summary: str
    alternative: Optional[str] = None


class AIEnhanceBulletRequest(BaseModel):
    bullet: str
    targetRole: Optional[str] = "Software Developer"
    actionVerb: Optional[str] = None


class AIEnhanceBulletResponse(BaseModel):
    original: str
    enhanced: str
    action_verb_used: str
    metrics_added_note: str


class AISuggestSkillsRequest(BaseModel):
    targetRole: str
    currentSkills: List[str] = []


class AISuggestSkillsResponse(BaseModel):
    targetRole: str
    recommendedLanguages: List[str]
    recommendedFrameworks: List[str]
    recommendedDatabases: List[str]
    recommendedTools: List[str]
    recommendedSoftSkills: List[str]
    highPriorityMissing: List[str]


class AITailorJobRequest(BaseModel):
    jobDescription: str
    targetRole: str
    currentSkills: List[str] = []
    projects: List[Dict[str, Any]] = []
    experience: List[Dict[str, Any]] = []


class AITailorJobResponse(BaseModel):
    matchPercentage: int
    matchedKeywords: List[str]
    missingCriticalKeywords: List[str]
    tailoredSummarySuggestion: str
    projectBulletRecommendations: List[Dict[str, str]]
    skillGaps: List[str]
    recommendations: List[str]
