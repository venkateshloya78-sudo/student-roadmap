# app/models/__init__.py
# Import all models here so that Alembic autogenerate can discover them.

from app.models.user import User  # noqa: F401
from app.models.profile import StudentProfile  # noqa: F401
from app.models.skill import Skill, StudentSkill  # noqa: F401
from app.models.career import Industry, CareerPath, CareerRole, CareerRoleSkill  # noqa: F401
from app.models.resource import Resource  # noqa: F401
from app.models.roadmap import Roadmap, RoadmapPhase, RoadmapItem, StudentProgress  # noqa: F401
from app.models.course import Course, CourseModule, Lesson, QuizQuestion, Project, LessonProgress, QuizAttempt, CourseEnrollment  # noqa: F401
from app.models.resume import Resume  # noqa: F401
from app.models.govt_job import GovtJob, UserGovtJobAction, GovtExamPrep  # noqa: F401
from app.models.assignment import Assignment, AssignmentSubmission  # noqa: F401
from app.models.study_hub import (  # noqa: F401
    StudyHubCourse,
    StudyHubSubject,
    StudyHubMaterial,
    StudyHubVideo,
    StudyHubQuestionPaper,
    UserStudyHubProgress,
)
