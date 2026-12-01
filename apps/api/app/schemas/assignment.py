import uuid
from datetime import datetime
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field


class TestResultItem(BaseModel):
    test_idx: int
    passed: bool
    input: str
    expected: str
    actual: str
    execution_time_ms: float
    explanation: Optional[str] = None


class RubricItem(BaseModel):
    criterion: str
    max_marks: float
    awarded_marks: Optional[float] = None
    feedback: Optional[str] = None


class AssignmentOut(BaseModel):
    id: uuid.UUID
    course_id: Optional[uuid.UUID] = None
    course_slug: str
    course_title: str
    category: str
    title: str
    slug: str
    description: str
    instructions: str
    difficulty: str
    assignment_type: str
    max_marks: int = 100
    passing_marks: int = 60
    estimated_minutes: int = 45
    due_date: Optional[datetime] = None
    learning_objectives: List[str] = []
    starter_code: Optional[str] = None
    code_language: Optional[str] = "python"
    hints: List[str] = []
    reference_files: List[Dict[str, Any]] = []
    is_published: bool = True
    created_at: Optional[datetime] = None

    # Student-specific overlay fields
    user_submission_status: Optional[str] = "not_started"
    user_score: Optional[float] = None
    user_percentage: Optional[float] = None
    user_submission_id: Optional[uuid.UUID] = None
    is_overdue: bool = False

    class Config:
        from_attributes = True


class AssignmentDetailOut(AssignmentOut):
    questions: List[Dict[str, Any]] = []
    test_cases: List[Dict[str, Any]] = []  # Public test cases
    rubric: List[Dict[str, Any]] = []
    sample_solution: Optional[str] = None


class AssignmentCreateRequest(BaseModel):
    course_slug: str
    course_title: str
    category: str
    title: str
    description: str
    instructions: str
    difficulty: str  # beginner, intermediate, advanced
    assignment_type: str  # coding, sql, data_analysis, project, objective, written
    max_marks: int = 100
    passing_marks: int = 60
    estimated_minutes: int = 45
    due_date: Optional[datetime] = None
    learning_objectives: List[str] = []
    questions: List[Dict[str, Any]] = []
    starter_code: Optional[str] = None
    code_language: Optional[str] = "python"
    test_cases: List[Dict[str, Any]] = []
    rubric: List[Dict[str, Any]] = []
    hints: List[str] = []
    reference_files: List[Dict[str, Any]] = []


class SubmissionCreate(BaseModel):
    content_text: Optional[str] = None
    code_solution: Optional[str] = None
    code_language: Optional[str] = "python"
    answers: Optional[Dict[str, Any]] = None
    is_draft: bool = False


class CodeRunRequest(BaseModel):
    code: str
    language: str = "python"
    custom_input: Optional[str] = None


class CodeRunResponse(BaseModel):
    success: bool
    output: Optional[str] = None
    error: Optional[str] = None
    execution_time_ms: float = 0.0
    test_results: List[Dict[str, Any]] = []
    passed_count: int = 0
    total_tests: int = 0
    summary: str = ""


class SubmissionOut(BaseModel):
    id: uuid.UUID
    assignment_id: uuid.UUID
    user_id: uuid.UUID
    status: str
    submission_type: str
    content_text: Optional[str] = None
    code_solution: Optional[str] = None
    code_language: Optional[str] = None
    uploaded_files: List[Dict[str, Any]] = []
    answers: Dict[str, Any] = {}
    test_results: List[Dict[str, Any]] = []
    score: Optional[float] = None
    max_score: Optional[float] = 100.0
    percentage: Optional[float] = None
    passed: Optional[bool] = None
    feedback: Optional[str] = None
    criterion_scores: List[Dict[str, Any]] = []
    mistakes_explanation: Optional[str] = None
    improvement_suggestions: Optional[str] = None
    recommended_topics: List[str] = []
    evaluated_by: Optional[str] = None
    evaluated_at: Optional[datetime] = None
    submitted_at: Optional[datetime] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class AssignmentStatsOut(BaseModel):
    total_assignments: int = 0
    completed_count: int = 0
    pending_count: int = 0
    overdue_count: int = 0
    average_score: float = 0.0
    skills_improved: List[str] = []
    course_performance: List[Dict[str, Any]] = []
    difficulty_breakdown: Dict[str, int] = {}
    weekly_activity: List[Dict[str, Any]] = []
    recent_submissions: List[Dict[str, Any]] = []
