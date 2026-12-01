"""
seed_new_courses.py
Safely seeds 31 new courses across 6 industry-standard tracks into dev.db,
while strictly preserving all 12 existing courses and their progress.
"""

import sys
import os
import json
import uuid
from datetime import datetime, timezone

# Add api directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.models.course import Course, CourseModule, Lesson, QuizQuestion, Project

# Import data modules
from courses_data import (
    data_analytics,
    programming,
    ai_ml,
    cloud_devops,
    cybersecurity,
    business_career
)

DB_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dev.db'))
engine = create_engine(f"sqlite:///{DB_PATH}", echo=False)
SessionLocal = sessionmaker(bind=engine)

ALL_NEW_COURSES = (
    data_analytics.COURSES +
    programming.COURSES +
    ai_ml.COURSES +
    cloud_devops.COURSES +
    cybersecurity.COURSES +
    business_career.COURSES
)

def run_seed():
    session = SessionLocal()
    try:
        # 1. Inspect existing courses
        existing_courses = session.query(Course).all()
        existing_slugs = {c.slug for c in existing_courses}
        print(f"[*] Found {len(existing_courses)} existing courses in database:")
        for c in existing_courses:
            print(f"    - {c.slug}: {c.title} ({c.category})")

        print(f"\n[*] Preparing to seed {len(ALL_NEW_COURSES)} new courses...")
        added_count = 0
        skipped_count = 0

        for c_data in ALL_NEW_COURSES:
            slug = c_data["slug"]
            if slug in existing_slugs:
                print(f"    [SKIP] Course '{slug}' already exists. Preserving existing record.")
                skipped_count += 1
                continue

            # Calculate total lessons
            total_lessons = sum(len(m.get("lessons", [])) for m in c_data["modules"])
            
            # Create Course
            course = Course(
                id=uuid.uuid4(),
                slug=slug,
                title=c_data["title"],
                description=c_data["description"],
                difficulty=c_data["difficulty"],
                duration_weeks=c_data["duration_weeks"],
                num_modules=len(c_data["modules"]),
                num_lessons=total_lessons,
                category=c_data["category"],
                skills_gained_json=json.dumps(c_data["skills_gained"]),
                prerequisites_text=c_data.get("prerequisites_text", "None"),
                is_published=True,
                created_at=datetime.now(timezone.utc),
            )
            session.add(course)
            session.flush()

            # Create Modules and Lessons
            for mod_data in c_data["modules"]:
                module = CourseModule(
                    id=uuid.uuid4(),
                    course_id=course.id,
                    module_number=mod_data["number"],
                    title=mod_data["title"],
                    description=mod_data.get("description", ""),
                    estimated_hours=float(mod_data.get("hours", 5.0)),
                    level=mod_data.get("level", "beginner"),
                    created_at=datetime.now(timezone.utc),
                )
                session.add(module)
                session.flush()

                # Add lessons
                for lesson_data in mod_data.get("lessons", []):
                    lesson = Lesson(
                        id=uuid.uuid4(),
                        module_id=module.id,
                        course_id=course.id,
                        lesson_number=lesson_data["number"],
                        title=lesson_data["title"],
                        content_blocks_json=lesson_data["content"],
                        estimated_minutes=lesson_data.get("minutes", 30),
                        created_at=datetime.now(timezone.utc),
                    )
                    session.add(lesson)

                # Add quizzes
                for q in mod_data.get("quiz", []):
                    quiz = QuizQuestion(
                        id=uuid.uuid4(),
                        module_id=module.id,
                        question=q["question"],
                        question_type="mcq",
                        options_json=json.dumps(q["options"]),
                        correct_answer=str(q["correct"]),
                        explanation=q.get("explanation", ""),
                        points=1,
                        created_at=datetime.now(timezone.utc),
                    )
                    session.add(quiz)

            # Add capstone project if available
            proj_data = c_data.get("project")
            if proj_data:
                project = Project(
                    id=uuid.uuid4(),
                    course_id=course.id,
                    title=proj_data["title"],
                    description=proj_data["description"],
                    objective=proj_data.get("objective", ""),
                    requirements_json=json.dumps(proj_data.get("requirements", [])),
                    steps_json=json.dumps(proj_data.get("steps", [])),
                    expected_output=proj_data.get("expected_output", ""),
                    difficulty=proj_data.get("difficulty", "intermediate"),
                    created_at=datetime.now(timezone.utc),
                )
                session.add(project)

            session.flush()
            added_count += 1
            print(f"    [+] Successfully added '{c_data['title']}' ({slug}) - {len(c_data['modules'])} modules, {total_lessons} lessons")

        session.commit()
        print(f"\n[SUCCESS] Seeding complete! Added: {added_count}, Skipped: {skipped_count}")

        # Verify final count in database
        final_courses = session.query(Course).all()
        print(f"[VERIFY] Total courses now in database: {len(final_courses)}")

    except Exception as e:
        session.rollback()
        print(f"\n[ERROR] Transaction failed: {e}")
        import traceback; traceback.print_exc()
        raise e
    finally:
        session.close()

if __name__ == "__main__":
    run_seed()
