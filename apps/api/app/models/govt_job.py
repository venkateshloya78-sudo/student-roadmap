import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Boolean, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship

from app.database import Base, use_uuid_type


class GovtJob(Base):
    __tablename__ = "govt_jobs"

    id = Column(use_uuid_type(), primary_key=True, default=uuid.uuid4)
    slug = Column(String, unique=True, index=True, nullable=False)
    title = Column(String, nullable=False)
    organization = Column(String, nullable=False)
    notification_number = Column(String, nullable=True)
    sector = Column(String, nullable=False)  # central, telangana, ssc, upsc, railway, banking, india_post, defence, technical, teaching
    category = Column(String, nullable=True)  # Detailed category name
    is_technical = Column(Boolean, default=False)
    state = Column(String, default="All India")
    vacancies = Column(Integer, nullable=True)
    vacancies_text = Column(String, nullable=False)
    qualification = Column(String, nullable=False)
    min_qualification_level = Column(String, nullable=False)  # 10th, 12th, diploma, graduate, engineering, postgraduate
    eligible_degrees_json = Column(Text, nullable=False, default="[]")
    eligible_branches_json = Column(Text, nullable=False, default="[]")
    min_age = Column(Integer, default=18)
    max_age = Column(Integer, default=32)
    age_relaxation_rules_json = Column(Text, nullable=False, default="{}")
    application_fee_json = Column(Text, nullable=False, default="{}")
    pay_scale = Column(String, nullable=False)
    status = Column(String, default="active")  # active, upcoming, expired
    notification_date = Column(String, nullable=False)
    application_start_date = Column(String, nullable=False)
    application_end_date = Column(String, nullable=False)
    exam_date = Column(String, nullable=False)
    admit_card_date = Column(String, nullable=True)
    official_notification_url = Column(String, nullable=False)
    official_application_url = Column(String, nullable=False)
    official_source_name = Column(String, nullable=False)
    last_verified_date = Column(String, nullable=False)
    is_demo_data = Column(Boolean, default=False)
    selection_process_json = Column(Text, nullable=False, default="[]")
    exam_pattern_json = Column(Text, nullable=False, default="{}")
    syllabus_json = Column(Text, nullable=False, default="{}")
    eligibility_notes = Column(Text, nullable=True)
    daily_prep_hours_recommended = Column(Integer, default=3)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    user_actions = relationship("UserGovtJobAction", back_populates="job", cascade="all, delete-orphan")


class UserGovtJobAction(Base):
    __tablename__ = "user_govt_job_actions"

    id = Column(use_uuid_type(), primary_key=True, default=uuid.uuid4)
    user_id = Column(use_uuid_type(), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    job_id = Column(use_uuid_type(), ForeignKey("govt_jobs.id", ondelete="CASCADE"), nullable=False, index=True)
    is_saved = Column(Boolean, default=False)
    is_applied = Column(Boolean, default=False)
    applied_date = Column(String, nullable=True)
    application_reference_number = Column(String, nullable=True)
    personal_notes = Column(Text, nullable=True)
    prep_progress_pct = Column(Integer, default=0)
    last_viewed_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    job = relationship("GovtJob", back_populates="user_actions")


class GovtExamPrep(Base):
    __tablename__ = "govt_exam_preps"

    id = Column(use_uuid_type(), primary_key=True, default=uuid.uuid4)
    user_id = Column(use_uuid_type(), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    exam_slug = Column(String, index=True, nullable=False)
    plan_duration_days = Column(Integer, default=60)  # 30, 60, 90
    daily_prep_hours = Column(Integer, default=3)
    completed_topics_json = Column(Text, default="[]")
    practice_quiz_scores_json = Column(Text, default="[]")
    mock_test_scores_json = Column(Text, default="[]")
    custom_schedule_json = Column(Text, default="{}")
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
