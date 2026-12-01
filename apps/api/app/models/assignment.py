import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Float, Integer, Boolean, Text, ForeignKey, DateTime, func, Index
from sqlalchemy.orm import relationship

from app.database import Base, use_uuid_type


class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(use_uuid_type(), primary_key=True, default=uuid.uuid4)
    course_id = Column(use_uuid_type(), ForeignKey("courses.id"), nullable=True)
    course_slug = Column(String, index=True, nullable=False)
    course_title = Column(String, nullable=False)
    category = Column(String, index=True, nullable=False)  # programming, data, business, ai, cloud, security, etc.
    
    title = Column(String, nullable=False)
    slug = Column(String, unique=True, index=True, nullable=False)
    description = Column(Text, nullable=False)
    instructions = Column(Text, nullable=False)
    
    difficulty = Column(String, index=True, nullable=False)  # beginner, intermediate, advanced
    assignment_type = Column(String, index=True, nullable=False)  # coding, sql, data_analysis, project, objective, written
    
    max_marks = Column(Integer, default=100, nullable=False)
    passing_marks = Column(Integer, default=60, nullable=False)
    estimated_minutes = Column(Integer, default=45, nullable=False)
    due_date = Column(DateTime(timezone=True), nullable=True)
    
    learning_objectives_json = Column(Text, default="[]", nullable=False)  # JSON list of strings
    questions_json = Column(Text, default="[]", nullable=False)  # JSON list of question dicts
    starter_code = Column(Text, nullable=True)
    code_language = Column(String, default="python", nullable=True)  # python, sql, javascript, html, etc.
    
    test_cases_json = Column(Text, default="[]", nullable=True)  # JSON list of test case dicts
    rubric_json = Column(Text, default="[]", nullable=True)  # JSON list of rubric criteria
    hints_json = Column(Text, default="[]", nullable=True)  # JSON list of hints
    sample_solution = Column(Text, nullable=True)
    reference_files_json = Column(Text, default="[]", nullable=True)  # JSON list of downloadable resources
    
    is_published = Column(Boolean, default=True, index=True)
    created_by = Column(use_uuid_type(), ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    # Relationships
    course = relationship("Course", foreign_keys=[course_id])
    submissions = relationship("AssignmentSubmission", back_populates="assignment", cascade="all, delete-orphan")


class AssignmentSubmission(Base):
    __tablename__ = "assignment_submissions"

    id = Column(use_uuid_type(), primary_key=True, default=uuid.uuid4)
    assignment_id = Column(use_uuid_type(), ForeignKey("assignments.id"), nullable=False, index=True)
    user_id = Column(use_uuid_type(), ForeignKey("users.id"), nullable=False, index=True)
    
    status = Column(String, default="draft", index=True, nullable=False)  # draft, submitted, evaluating, graded, resubmitted
    submission_type = Column(String, default="code", nullable=False)  # code, text, file, hybrid
    
    content_text = Column(Text, nullable=True)
    code_solution = Column(Text, nullable=True)
    code_language = Column(String, nullable=True)
    uploaded_files_json = Column(Text, default="[]", nullable=True)  # JSON list of file records
    answers_json = Column(Text, default="{}", nullable=True)  # JSON mapping question_id -> answer
    
    test_results_json = Column(Text, default="[]", nullable=True)  # JSON list of test case results
    score = Column(Float, nullable=True)
    max_score = Column(Float, default=100.0, nullable=True)
    percentage = Column(Float, nullable=True)
    passed = Column(Boolean, nullable=True)
    
    feedback = Column(Text, nullable=True)
    criterion_scores_json = Column(Text, default="[]", nullable=True)  # JSON breakdown
    mistakes_explanation = Column(Text, nullable=True)
    improvement_suggestions = Column(Text, nullable=True)
    recommended_topics_json = Column(Text, default="[]", nullable=True)
    
    evaluated_by = Column(String, default="pending", nullable=True)  # automated, ai_mentor, instructor, pending
    evaluated_at = Column(DateTime(timezone=True), nullable=True)
    submitted_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    # Relationships
    assignment = relationship("Assignment", back_populates="submissions")
    user = relationship("User", foreign_keys=[user_id])

    __table_args__ = (
        Index("ix_submission_user_assignment", "user_id", "assignment_id"),
    )
