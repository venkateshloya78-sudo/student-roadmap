import uuid
from datetime import datetime
from typing import Optional
from sqlalchemy import (
    Column,
    String,
    Integer,
    Boolean,
    Text,
    DateTime,
    ForeignKey,
    UniqueConstraint,
    Index,
)
from sqlalchemy.orm import relationship
from app.database import Base


class StudyHubCourse(Base):
    """
    Education Program / Course definition:
    - 10th Class / SSC (Telangana BSE, AP SSC, CBSE)
    - Intermediate (TSBIE, BIEAP - MPC, BiPC, MEC, CEC)
    - Degree (Osmania, AU - B.Sc, B.Com, BBA)
    - B.Tech (JNTUH R22, JNTUK, OU - CSE, ECE, EEE, MECH, CIVIL, IT, AIML)
    """
    __tablename__ = "study_hub_courses"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    slug = Column(String(100), unique=True, nullable=False, index=True)
    education_level = Column(String(50), nullable=False, index=True)  # ssc, intermediate, degree, btech
    level_label = Column(String(100), nullable=False)
    board_university = Column(String(150), nullable=False, index=True)  # TS BSE, TSBIE, JNTU Hyderabad, Osmania University
    state = Column(String(50), nullable=False, default="Telangana")  # Telangana, Andhra Pradesh, Central
    stream_branch = Column(String(100), nullable=False)  # General, MPC, BiPC, CSE, ECE, B.Sc Comp Sci
    regulation = Column(String(50), nullable=True)  # R22, R18, State Board 2025-26
    academic_year = Column(String(50), nullable=False, default="2025-2026")
    description = Column(Text, nullable=True)
    icon = Column(String(50), default="BookOpen")
    is_verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    subjects = relationship("StudyHubSubject", back_populates="course", cascade="all, delete-orphan")


class StudyHubSubject(Base):
    """
    Subject under a course (e.g. Data Structures, Matrices & Calculus, Physical Science)
    """
    __tablename__ = "study_hub_subjects"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    course_id = Column(String(36), ForeignKey("study_hub_courses.id", ondelete="CASCADE"), nullable=False, index=True)
    slug = Column(String(120), unique=True, nullable=False, index=True)
    code = Column(String(50), nullable=True)  # e.g. CS301PC, MA101BS, SSC-MATH-10
    title = Column(String(200), nullable=False, index=True)
    year = Column(Integer, default=1)  # Year 1, 2, 3, 4
    semester = Column(Integer, default=1)  # Sem 1, 2
    credits = Column(Integer, default=3)
    description = Column(Text, nullable=True)
    syllabus_summary = Column(Text, nullable=True)
    prescribed_textbooks_json = Column(Text, default="[]")
    is_verified = Column(Boolean, default=True)
    total_units = Column(Integer, default=5)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    course = relationship("StudyHubCourse", back_populates="subjects")
    materials = relationship("StudyHubMaterial", back_populates="subject", cascade="all, delete-orphan")
    videos = relationship("StudyHubVideo", back_populates="subject", cascade="all, delete-orphan")
    question_papers = relationship("StudyHubQuestionPaper", back_populates="subject", cascade="all, delete-orphan")


class StudyHubMaterial(Base):
    """
    Unit-wise notes, chapter explanations, important questions & answers, lab manuals
    """
    __tablename__ = "study_hub_materials"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    subject_id = Column(String(36), ForeignKey("study_hub_subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    unit_number = Column(Integer, default=1)  # Unit 1 to 5, or Chapter 1 to 14
    unit_title = Column(String(200), nullable=False)
    chapter_title = Column(String(200), nullable=False)
    material_type = Column(String(50), default="notes", index=True)  # syllabus, notes, important_questions, lab_manual, revision
    estimated_read_minutes = Column(Integer, default=20)
    content_blocks_json = Column(Text, nullable=False)  # Formatted blocks for document reader & PDF generator
    important_questions_json = Column(Text, default="[]")  # Short 2-3M and Long 10-15M questions
    source_name = Column(String(150), default="Official Board Curriculum")
    source_url = Column(String(300), nullable=True)
    academic_year = Column(String(50), default="2025-2026")
    is_verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    subject = relationship("StudyHubSubject", back_populates="materials")


class StudyHubVideo(Base):
    """
    Topic-wise video lecture links in English, Telugu, and Hindi
    """
    __tablename__ = "study_hub_videos"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    subject_id = Column(String(36), ForeignKey("study_hub_subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    unit_number = Column(Integer, default=1)
    topic_name = Column(String(200), nullable=False)
    title = Column(String(250), nullable=False)
    channel = Column(String(150), nullable=False)
    youtube_id = Column(String(50), nullable=False)
    alternative_youtube_id = Column(String(50), nullable=True)
    language = Column(String(20), default="english", index=True)  # english, telugu, hindi
    duration = Column(String(50), default="30 mins")
    difficulty_level = Column(String(50), default="Beginner")  # Beginner, Intermediate, Advanced
    key_points_json = Column(Text, default="[]")
    is_verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    subject = relationship("StudyHubSubject", back_populates="videos")


class StudyHubQuestionPaper(Base):
    """
    Previous-year question papers (PYQs), mid-term papers & model examination papers
    """
    __tablename__ = "study_hub_question_papers"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    subject_id = Column(String(36), ForeignKey("study_hub_subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    exam_type = Column(String(50), default="Regular", index=True)  # Regular, Supplementary, Mid-1, Mid-2, Annual Board
    exam_year = Column(String(20), nullable=False, index=True)  # 2024, 2023, 2022
    month = Column(String(30), default="May/June")
    paper_title = Column(String(200), nullable=False)
    regulation = Column(String(50), nullable=True)  # R22, R18
    max_marks = Column(Integer, default=70)
    duration_hours = Column(String(30), default="3 Hours")
    questions_json = Column(Text, nullable=False)  # Full questions text for preview & instant PDF download
    is_verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    subject = relationship("StudyHubSubject", back_populates="question_papers")


class UserStudyHubProgress(Base):
    """
    User study progress, bookmarked chapters, and completed units
    """
    __tablename__ = "user_study_hub_progress"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    subject_id = Column(String(36), ForeignKey("study_hub_subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    completed_material_ids_json = Column(Text, default="[]")
    bookmarked_material_ids_json = Column(Text, default="[]")
    notes_json = Column(Text, default="{}")
    last_studied_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        UniqueConstraint("user_id", "subject_id", name="uq_user_study_subject"),
    )
