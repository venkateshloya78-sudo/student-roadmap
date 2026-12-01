import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base, use_uuid_type


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(use_uuid_type(), primary_key=True, default=uuid.uuid4)
    user_id = Column(use_uuid_type(), ForeignKey("users.id"), nullable=True, index=True)
    title = Column(String(200), nullable=False, default="Untitled Resume")
    target_role = Column(String(100), nullable=False, default="Software Developer")
    template_id = Column(String(50), nullable=False, default="modern-minimal")

    # JSON stored sections
    personal_info_json = Column(Text, nullable=False, default="{}")
    summary = Column(Text, nullable=True, default="")
    education_json = Column(Text, nullable=False, default="[]")
    skills_json = Column(Text, nullable=False, default="{}")
    projects_json = Column(Text, nullable=False, default="[]")
    experience_json = Column(Text, nullable=False, default="[]")
    certifications_json = Column(Text, nullable=False, default="[]")
    achievements_json = Column(Text, nullable=False, default="[]")
    custom_sections_json = Column(Text, nullable=False, default="[]")

    # ATS score caching
    ats_score = Column(Integer, nullable=True)
    ats_analysis_json = Column(Text, nullable=True)

    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc)
    )

    user = relationship("User", backref="resumes")
