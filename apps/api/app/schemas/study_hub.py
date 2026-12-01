from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field
from datetime import datetime


class StudyHubContentBlock(BaseModel):
    type: str  # heading, text, code, formula, tip, warning, list, example, practice, qna
    content: Any  # string or list of strings
    title: Optional[str] = None
    language: Optional[str] = None
    output: Optional[str] = None


class StudyHubImportantQuestion(BaseModel):
    question_type: str  # short (2-3 marks), long (10-15 marks), viva
    question: str
    answer: str
    marks: Optional[int] = 5
    frequency: Optional[str] = "Frequently Asked (Repeated in 2022, 2023, 2024)"


class StudyHubMaterialOut(BaseModel):
    id: str
    subject_id: str
    unit_number: int
    unit_title: str
    chapter_title: str
    material_type: str
    estimated_read_minutes: int
    content_blocks: List[StudyHubContentBlock] = Field(default_factory=list)
    important_questions: List[StudyHubImportantQuestion] = Field(default_factory=list)
    source_name: str
    source_url: Optional[str] = None
    academic_year: str
    is_verified: bool = True
    is_completed: bool = False
    is_bookmarked: bool = False


class StudyHubVideoOut(BaseModel):
    id: str
    subject_id: str
    unit_number: int
    topic_name: str
    title: str
    channel: str
    youtube_id: str
    alternative_youtube_id: Optional[str] = None
    language: str  # english, telugu, hindi
    duration: str
    difficulty_level: Optional[str] = "Beginner"  # Beginner, Intermediate, Advanced
    thumbnail_url: Optional[str] = None
    key_points: List[str] = Field(default_factory=list)
    is_verified: bool = True


class StudyHubQuestionPaperOut(BaseModel):
    id: str
    subject_id: str
    exam_type: str
    exam_year: str
    month: str
    paper_title: str
    regulation: Optional[str] = None
    max_marks: int = 70
    duration_hours: str = "3 Hours"
    questions: List[Dict[str, Any]] = Field(default_factory=list)
    is_verified: bool = True


class StudyHubSubjectSummary(BaseModel):
    id: str
    course_id: str
    slug: str
    code: Optional[str] = None
    title: str
    year: int
    semester: int
    credits: int
    description: Optional[str] = None
    total_units: int
    is_verified: bool = True
    materials_count: int = 0
    videos_count: int = 0
    papers_count: int = 0
    progress_pct: float = 0.0


class StudyHubSubjectDetail(StudyHubSubjectSummary):
    syllabus_summary: Optional[str] = None
    prescribed_textbooks: List[str] = Field(default_factory=list)
    materials: List[StudyHubMaterialOut] = Field(default_factory=list)
    videos: List[StudyHubVideoOut] = Field(default_factory=list)
    question_papers: List[StudyHubQuestionPaperOut] = Field(default_factory=list)


class StudyHubCourseOut(BaseModel):
    id: str
    slug: str
    education_level: str
    level_label: str
    board_university: str
    state: str
    stream_branch: str
    regulation: Optional[str] = None
    academic_year: str
    description: Optional[str] = None
    icon: str
    is_verified: bool
    subjects_count: int = 0
    subjects: List[StudyHubSubjectSummary] = Field(default_factory=list)


class StudyHubCategorySummary(BaseModel):
    education_level: str
    level_label: str
    icon: str
    description: str
    boards: List[str]
    streams: List[str]
    courses_count: int
    subjects_count: int


class StudyHubProgressUpdate(BaseModel):
    material_id: Optional[str] = None
    action: str  # 'complete', 'uncomplete', 'bookmark', 'unbookmark', 'save_notes'
    notes: Optional[str] = None


class StudyHubProgressOut(BaseModel):
    subject_id: str
    completed_material_ids: List[str]
    bookmarked_material_ids: List[str]
    progress_pct: float
    notes: Dict[str, str] = Field(default_factory=dict)
