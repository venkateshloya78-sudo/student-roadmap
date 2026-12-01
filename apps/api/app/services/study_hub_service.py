import json
import uuid
from typing import List, Optional, Dict, Any
from datetime import datetime
from sqlalchemy import select, or_, and_, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.study_hub import (
    StudyHubCourse,
    StudyHubSubject,
    StudyHubMaterial,
    StudyHubVideo,
    StudyHubQuestionPaper,
    UserStudyHubProgress,
)
from app.schemas.study_hub import (
    StudyHubCategorySummary,
    StudyHubCourseOut,
    StudyHubSubjectSummary,
    StudyHubSubjectDetail,
    StudyHubMaterialOut,
    StudyHubVideoOut,
    StudyHubQuestionPaperOut,
    StudyHubProgressOut,
    StudyHubProgressUpdate,
)


class StudyHubService:

    @staticmethod
    async def get_categories(session: AsyncSession) -> List[StudyHubCategorySummary]:
        """
        Returns high-level statistics for the 4 core education categories.
        """
        await StudyHubService.seed_if_needed(session)

        # Base categories definition
        categories_def = [
            {
                "education_level": "btech",
                "level_label": "B.Tech / Engineering",
                "icon": "Cpu",
                "description": "JNTU Hyderabad (R22/R18), JNTUK, Osmania University syllabus, Unit-wise notes (Units 1-5), lab manuals, viva Q&A and PYQs.",
                "boards": ["JNTU Hyderabad (JNTUH)", "JNTU Kakinada (JNTUK)", "Osmania University (OU)", "AICTE"],
                "streams": [
                    "Computer Science & Engineering (CSE)",
                    "Artificial Intelligence & Machine Learning (AI & ML)",
                    "Data Science",
                    "Cyber Security",
                    "Information Technology (IT)",
                    "Electronics & Communication Engineering (ECE)",
                    "Electrical & Electronics Engineering (EEE)",
                    "Mechanical Engineering",
                    "Civil Engineering",
                    "Aerospace Engineering",
                    "Chemical Engineering",
                    "Biotechnology",
                    "Mechatronics Engineering",
                    "Automobile Engineering",
                    "Robotics & Automation",
                ],
            },
            {
                "education_level": "intermediate",
                "level_label": "Intermediate (1st & 2nd Year)",
                "icon": "Layers",
                "description": "Telangana State Board of Intermediate Education (TSBIE) & AP BIE. Complete study notes and model papers for MPC, BiPC, and MEC streams.",
                "boards": ["Telangana State Board of Intermediate Education (TSBIE)", "Board of Intermediate Education AP (BIEAP)"],
                "streams": ["MPC (Maths, Physics, Chem)", "BiPC (Biology, Physics, Chem)", "MEC (Maths, Econ, Commerce)", "CEC (Civics, Econ, Commerce)"],
            },
            {
                "education_level": "ssc",
                "level_label": "10th Class / SSC Board",
                "icon": "BookOpen",
                "description": "Telangana State Board (TS BSE), AP SSC Board & CBSE Class 10. Chapter-wise concepts, formula cheat-sheets, solved numericals and previous papers.",
                "boards": ["Telangana SSC Board (TS BSE)", "Andhra Pradesh SSC Board (BSEAP)", "CBSE Board (Central)"],
                "streams": ["Mathematics", "Physical Science", "Biological Science", "Social Studies", "English", "Telugu"],
            },
            {
                "education_level": "degree",
                "level_label": "Degree Courses (UG)",
                "icon": "GraduationCap",
                "description": "Osmania University, Andhra University & Kakatiya University curriculum for B.Sc Computer Science, B.Com, and BBA degree programs.",
                "boards": ["Osmania University (OU)", "Andhra University (AU)", "Kakatiya University (KU)"],
                "streams": ["B.Sc Computer Science", "B.Sc Data Science", "B.Com Computer Applications", "B.Com General", "BBA Management"],
            },
        ]

        result = []
        for cat in categories_def:
            # Query count of courses and subjects
            q_courses = select(func.count(StudyHubCourse.id)).where(StudyHubCourse.education_level == cat["education_level"])
            res_c = await session.execute(q_courses)
            courses_cnt = res_c.scalar() or 0

            q_subjects = (
                select(func.count(StudyHubSubject.id))
                .join(StudyHubCourse, StudyHubSubject.course_id == StudyHubCourse.id)
                .where(StudyHubCourse.education_level == cat["education_level"])
            )
            res_s = await session.execute(q_subjects)
            subjects_cnt = res_s.scalar() or 0

            result.append(
                StudyHubCategorySummary(
                    education_level=cat["education_level"],
                    level_label=cat["level_label"],
                    icon=cat["icon"],
                    description=cat["description"],
                    boards=cat["boards"],
                    streams=cat["streams"],
                    courses_count=courses_cnt,
                    subjects_count=subjects_cnt,
                )
            )

        return result

    @staticmethod
    async def list_courses(
        session: AsyncSession,
        education_level: Optional[str] = None,
        board: Optional[str] = None,
        state: Optional[str] = None,
        stream: Optional[str] = None,
        regulation: Optional[str] = None,
    ) -> List[StudyHubCourseOut]:
        """
        List all courses matching the multi-level educational filter.
        """
        await StudyHubService.seed_if_needed(session)

        stmt = select(StudyHubCourse).options(selectinload(StudyHubCourse.subjects))
        filters = []

        if education_level and education_level.lower() != "all":
            filters.append(StudyHubCourse.education_level == education_level.lower())
        if board and board.lower() != "all":
            filters.append(StudyHubCourse.board_university.ilike(f"%{board}%"))
        if state and state.lower() != "all":
            filters.append(StudyHubCourse.state.ilike(f"%{state}%"))
        if stream and stream.lower() != "all":
            filters.append(StudyHubCourse.stream_branch.ilike(f"%{stream}%"))
        if regulation and regulation.lower() != "all":
            filters.append(StudyHubCourse.regulation.ilike(f"%{regulation}%"))

        if filters:
            stmt = stmt.where(and_(*filters))

        stmt = stmt.order_by(StudyHubCourse.education_level, StudyHubCourse.board_university)
        res = await session.execute(stmt)
        courses = res.scalars().all()

        output = []
        for c in courses:
            subjects_summary = [
                StudyHubSubjectSummary(
                    id=s.id,
                    course_id=s.course_id,
                    slug=s.slug,
                    code=s.code,
                    title=s.title,
                    year=s.year,
                    semester=s.semester,
                    credits=s.credits,
                    description=s.description,
                    total_units=s.total_units,
                    is_verified=s.is_verified,
                )
                for s in c.subjects
            ]
            output.append(
                StudyHubCourseOut(
                    id=c.id,
                    slug=c.slug,
                    education_level=c.education_level,
                    level_label=c.level_label,
                    board_university=c.board_university,
                    state=c.state,
                    stream_branch=c.stream_branch,
                    regulation=c.regulation,
                    academic_year=c.academic_year,
                    description=c.description,
                    icon=c.icon,
                    is_verified=c.is_verified,
                    subjects_count=len(c.subjects),
                    subjects=subjects_summary,
                )
            )

        return output

    @staticmethod
    async def get_subject_detail(
        session: AsyncSession,
        slug_or_id: str,
        user_id: Optional[str] = None,
    ) -> Optional[StudyHubSubjectDetail]:
        """
        Fetch full subject learning workspace: syllabus, materials, videos, and PYQs.
        """
        await StudyHubService.seed_if_needed(session)

        stmt = (
            select(StudyHubSubject)
            .options(
                selectinload(StudyHubSubject.materials),
                selectinload(StudyHubSubject.videos),
                selectinload(StudyHubSubject.question_papers),
                selectinload(StudyHubSubject.course),
            )
            .where(or_(StudyHubSubject.id == slug_or_id, StudyHubSubject.slug == slug_or_id))
        )
        res = await session.execute(stmt)
        subject = res.scalar_one_or_none()
        if not subject:
            return None

        # Fetch user progress if user_id present
        completed_ids = []
        bookmarked_ids = []
        if user_id:
            p_stmt = select(UserStudyHubProgress).where(
                and_(
                    UserStudyHubProgress.user_id == str(user_id),
                    UserStudyHubProgress.subject_id == subject.id,
                )
            )
            p_res = await session.execute(p_stmt)
            prog = p_res.scalar_one_or_none()
            if prog:
                completed_ids = json.loads(prog.completed_material_ids_json or "[]")
                bookmarked_ids = json.loads(prog.bookmarked_material_ids_json or "[]")

        # Map materials
        materials_out = []
        for m in sorted(subject.materials, key=lambda x: (x.unit_number, x.material_type)):
            blocks = json.loads(m.content_blocks_json or "[]")
            qna = json.loads(m.important_questions_json or "[]")
            materials_out.append(
                StudyHubMaterialOut(
                    id=m.id,
                    subject_id=m.subject_id,
                    unit_number=m.unit_number,
                    unit_title=m.unit_title,
                    chapter_title=m.chapter_title,
                    material_type=m.material_type,
                    estimated_read_minutes=m.estimated_read_minutes,
                    content_blocks=blocks,
                    important_questions=qna,
                    source_name=m.source_name,
                    source_url=m.source_url,
                    academic_year=m.academic_year,
                    is_verified=m.is_verified,
                    is_completed=m.id in completed_ids,
                    is_bookmarked=m.id in bookmarked_ids,
                )
            )

        # Map videos
        videos_out = [
            StudyHubVideoOut(
                id=v.id,
                subject_id=v.subject_id,
                unit_number=v.unit_number,
                topic_name=v.topic_name,
                title=v.title,
                channel=v.channel,
                youtube_id=v.youtube_id,
                alternative_youtube_id=v.alternative_youtube_id,
                language=v.language,
                duration=v.duration,
                difficulty_level=getattr(v, "difficulty_level", "Beginner") or "Beginner",
                thumbnail_url=f"https://img.youtube.com/vi/{v.youtube_id}/mqdefault.jpg",
                key_points=json.loads(v.key_points_json or "[]"),
                is_verified=v.is_verified,
            )
            for v in sorted(subject.videos, key=lambda x: (x.unit_number, x.language))
        ]

        # Map question papers
        papers_out = [
            StudyHubQuestionPaperOut(
                id=p.id,
                subject_id=p.subject_id,
                exam_type=p.exam_type,
                exam_year=p.exam_year,
                month=p.month,
                paper_title=p.paper_title,
                regulation=p.regulation,
                max_marks=p.max_marks,
                duration_hours=p.duration_hours,
                questions=json.loads(p.questions_json or "[]"),
                is_verified=p.is_verified,
            )
            for p in sorted(subject.question_papers, key=lambda x: x.exam_year, reverse=True)
        ]

        # Progress calculation
        progress_pct = 0.0
        if materials_out:
            progress_pct = round((len(completed_ids) / len(materials_out)) * 100, 1)

        return StudyHubSubjectDetail(
            id=subject.id,
            course_id=subject.course_id,
            slug=subject.slug,
            code=subject.code,
            title=subject.title,
            year=subject.year,
            semester=subject.semester,
            credits=subject.credits,
            description=subject.description,
            total_units=subject.total_units,
            is_verified=subject.is_verified,
            materials_count=len(materials_out),
            videos_count=len(videos_out),
            papers_count=len(papers_out),
            progress_pct=progress_pct,
            syllabus_summary=subject.syllabus_summary,
            prescribed_textbooks=json.loads(subject.prescribed_textbooks_json or "[]"),
            materials=materials_out,
            videos=videos_out,
            question_papers=papers_out,
        )

    @staticmethod
    async def list_all_papers(
        session: AsyncSession,
        education_level: Optional[str] = None,
        board: Optional[str] = None,
        stream: Optional[str] = None,
        exam_type: Optional[str] = None,
        exam_year: Optional[str] = None,
        query: Optional[str] = None,
    ) -> List[Dict[str, Any]]:
        """
        Search and filter across all previous year question papers.
        """
        await StudyHubService.seed_if_needed(session)

        stmt = (
            select(StudyHubQuestionPaper)
            .join(StudyHubSubject, StudyHubQuestionPaper.subject_id == StudyHubSubject.id)
            .join(StudyHubCourse, StudyHubSubject.course_id == StudyHubCourse.id)
            .options(
                selectinload(StudyHubQuestionPaper.subject).selectinload(StudyHubSubject.course)
            )
        )

        filters = []
        if education_level and education_level.lower() != "all":
            filters.append(StudyHubCourse.education_level == education_level.lower())
        if board and board.lower() != "all":
            filters.append(StudyHubCourse.board_university.ilike(f"%{board}%"))
        if stream and stream.lower() != "all":
            filters.append(StudyHubCourse.stream_branch.ilike(f"%{stream}%"))
        if exam_type and exam_type.lower() != "all":
            filters.append(StudyHubQuestionPaper.exam_type.ilike(f"%{exam_type}%"))
        if exam_year and exam_year.lower() != "all":
            filters.append(StudyHubQuestionPaper.exam_year == exam_year)
        if query:
            q_term = f"%{query.lower()}%"
            filters.append(
                or_(
                    StudyHubQuestionPaper.paper_title.ilike(q_term),
                    StudyHubSubject.title.ilike(q_term),
                    StudyHubSubject.code.ilike(q_term),
                )
            )

        if filters:
            stmt = stmt.where(and_(*filters))

        stmt = stmt.order_by(StudyHubQuestionPaper.exam_year.desc(), StudyHubQuestionPaper.paper_title)
        res = await session.execute(stmt)
        papers = res.scalars().all()

        output = []
        for p in papers:
            output.append({
                "id": p.id,
                "paper_title": p.paper_title,
                "subject_id": p.subject_id,
                "subject_title": p.subject.title,
                "subject_code": p.subject.code,
                "course_name": f"{p.subject.course.level_label} - {p.subject.course.stream_branch}",
                "board_university": p.subject.course.board_university,
                "education_level": p.subject.course.education_level,
                "exam_type": p.exam_type,
                "exam_year": p.exam_year,
                "month": p.month,
                "regulation": p.regulation or p.subject.course.regulation,
                "max_marks": p.max_marks,
                "duration_hours": p.duration_hours,
                "questions_count": len(json.loads(p.questions_json or "[]")),
                "questions": json.loads(p.questions_json or "[]"),
                "is_verified": p.is_verified,
            })
        return output

    @staticmethod
    async def update_user_progress(
        session: AsyncSession,
        user_id: str,
        subject_id: str,
        update_data: StudyHubProgressUpdate,
    ) -> StudyHubProgressOut:
        """
        Mark a chapter as completed, toggle bookmark, or save private student study notes.
        """
        stmt = select(UserStudyHubProgress).where(
            and_(
                UserStudyHubProgress.user_id == str(user_id),
                UserStudyHubProgress.subject_id == subject_id,
            )
        )
        res = await session.execute(stmt)
        prog = res.scalar_one_or_none()

        if not prog:
            prog = UserStudyHubProgress(
                user_id=str(user_id),
                subject_id=subject_id,
                completed_material_ids_json="[]",
                bookmarked_material_ids_json="[]",
                notes_json="{}",
            )
            session.add(prog)

        completed = set(json.loads(prog.completed_material_ids_json or "[]"))
        bookmarked = set(json.loads(prog.bookmarked_material_ids_json or "[]"))
        notes_dict = json.loads(prog.notes_json or "{}")

        mat_id = update_data.material_id

        if update_data.action == "complete" and mat_id:
            completed.add(mat_id)
        elif update_data.action == "uncomplete" and mat_id:
            completed.discard(mat_id)
        elif update_data.action == "bookmark" and mat_id:
            bookmarked.add(mat_id)
        elif update_data.action == "unbookmark" and mat_id:
            bookmarked.discard(mat_id)
        elif update_data.action == "save_notes" and mat_id and update_data.notes is not None:
            notes_dict[mat_id] = update_data.notes

        prog.completed_material_ids_json = json.dumps(list(completed))
        prog.bookmarked_material_ids_json = json.dumps(list(bookmarked))
        prog.notes_json = json.dumps(notes_dict)
        prog.last_studied_at = datetime.utcnow()

        await session.commit()
        await session.refresh(prog)

        # Count total materials for subject
        q_cnt = select(func.count(StudyHubMaterial.id)).where(StudyHubMaterial.subject_id == subject_id)
        res_cnt = await session.execute(q_cnt)
        total_materials = res_cnt.scalar() or 1
        pct = round((len(completed) / total_materials) * 100, 1)

        return StudyHubProgressOut(
            subject_id=subject_id,
            completed_material_ids=list(completed),
            bookmarked_material_ids=list(bookmarked),
            progress_pct=min(pct, 100.0),
            notes=notes_dict,
        )

    @staticmethod
    async def get_user_progress(
        session: AsyncSession,
        user_id: str,
        subject_id: str,
    ) -> StudyHubProgressOut:
        """
        Get student's saved progress and bookmarks for a subject.
        """
        stmt = select(UserStudyHubProgress).where(
            and_(
                UserStudyHubProgress.user_id == str(user_id),
                UserStudyHubProgress.subject_id == subject_id,
            )
        )
        res = await session.execute(stmt)
        prog = res.scalar_one_or_none()

        if not prog:
            return StudyHubProgressOut(
                subject_id=subject_id,
                completed_material_ids=[],
                bookmarked_material_ids=[],
                progress_pct=0.0,
                notes={},
            )

        completed = json.loads(prog.completed_material_ids_json or "[]")
        bookmarked = json.loads(prog.bookmarked_material_ids_json or "[]")
        notes_dict = json.loads(prog.notes_json or "{}")

        q_cnt = select(func.count(StudyHubMaterial.id)).where(StudyHubMaterial.subject_id == subject_id)
        res_cnt = await session.execute(q_cnt)
        total_materials = res_cnt.scalar() or 1
        pct = round((len(completed) / total_materials) * 100, 1)

        return StudyHubProgressOut(
            subject_id=subject_id,
            completed_material_ids=completed,
            bookmarked_material_ids=bookmarked,
            progress_pct=min(pct, 100.0),
            notes=notes_dict,
        )

    @staticmethod
    async def global_search(
        session: AsyncSession,
        query: str,
        education_level: Optional[str] = None,
        language: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Global smart search across all courses, subjects, chapters, notes, videos and PYQs.
        """
        await StudyHubService.seed_if_needed(session)
        q = f"%{query.lower().trim()}%"

        # Search subjects
        subj_stmt = (
            select(StudyHubSubject)
            .join(StudyHubCourse, StudyHubSubject.course_id == StudyHubCourse.id)
            .options(selectinload(StudyHubSubject.course))
            .where(
                or_(
                    StudyHubSubject.title.ilike(q),
                    StudyHubSubject.code.ilike(q),
                    StudyHubSubject.description.ilike(q),
                )
            )
        )
        if education_level and education_level != "all":
            subj_stmt = subj_stmt.where(StudyHubCourse.education_level == education_level.lower())
        res_s = await session.execute(subj_stmt.limit(10))
        subjects = res_s.scalars().all()

        # Search materials / notes
        mat_stmt = (
            select(StudyHubMaterial)
            .join(StudyHubSubject, StudyHubMaterial.subject_id == StudyHubSubject.id)
            .join(StudyHubCourse, StudyHubSubject.course_id == StudyHubCourse.id)
            .options(selectinload(StudyHubMaterial.subject).selectinload(StudyHubSubject.course))
            .where(
                or_(
                    StudyHubMaterial.unit_title.ilike(q),
                    StudyHubMaterial.chapter_title.ilike(q),
                    StudyHubMaterial.content_blocks_json.ilike(q),
                )
            )
        )
        if education_level and education_level != "all":
            mat_stmt = mat_stmt.where(StudyHubCourse.education_level == education_level.lower())
        res_m = await session.execute(mat_stmt.limit(15))
        materials = res_m.scalars().all()

        # Search videos
        vid_stmt = (
            select(StudyHubVideo)
            .join(StudyHubSubject, StudyHubVideo.subject_id == StudyHubSubject.id)
            .join(StudyHubCourse, StudyHubSubject.course_id == StudyHubCourse.id)
            .options(selectinload(StudyHubVideo.subject).selectinload(StudyHubSubject.course))
            .where(
                or_(
                    StudyHubVideo.title.ilike(q),
                    StudyHubVideo.topic_name.ilike(q),
                    StudyHubVideo.channel.ilike(q),
                )
            )
        )
        if education_level and education_level != "all":
            vid_stmt = vid_stmt.where(StudyHubCourse.education_level == education_level.lower())
        if language and language != "all":
            vid_stmt = vid_stmt.where(StudyHubVideo.language == language.lower())
        res_v = await session.execute(vid_stmt.limit(10))
        videos = res_v.scalars().all()

        # Search question papers
        pap_stmt = (
            select(StudyHubQuestionPaper)
            .join(StudyHubSubject, StudyHubQuestionPaper.subject_id == StudyHubSubject.id)
            .join(StudyHubCourse, StudyHubSubject.course_id == StudyHubCourse.id)
            .options(selectinload(StudyHubQuestionPaper.subject).selectinload(StudyHubSubject.course))
            .where(
                or_(
                    StudyHubQuestionPaper.paper_title.ilike(q),
                    StudyHubQuestionPaper.exam_year.ilike(q),
                    StudyHubSubject.title.ilike(q),
                )
            )
        )
        if education_level and education_level != "all":
            pap_stmt = pap_stmt.where(StudyHubCourse.education_level == education_level.lower())
        res_p = await session.execute(pap_stmt.limit(10))
        papers = res_p.scalars().all()

        return {
            "query": query,
            "total_matches": len(subjects) + len(materials) + len(videos) + len(papers),
            "subjects": [
                {
                    "id": s.id,
                    "slug": s.slug,
                    "title": s.title,
                    "code": s.code,
                    "course": f"{s.course.level_label} - {s.course.stream_branch}",
                    "board": s.course.board_university,
                    "education_level": s.course.education_level,
                }
                for s in subjects
            ],
            "materials": [
                {
                    "id": m.id,
                    "unit_title": m.unit_title,
                    "chapter_title": m.chapter_title,
                    "subject_slug": m.subject.slug,
                    "subject_title": m.subject.title,
                    "course": f"{m.subject.course.level_label} - {m.subject.course.stream_branch}",
                    "material_type": m.material_type,
                    "estimated_read_minutes": m.estimated_read_minutes,
                }
                for m in materials
            ],
            "videos": [
                {
                    "id": v.id,
                    "title": v.title,
                    "channel": v.channel,
                    "youtube_id": v.youtube_id,
                    "language": v.language,
                    "duration": v.duration,
                    "subject_slug": v.subject.slug,
                    "subject_title": v.subject.title,
                }
                for v in videos
            ],
            "question_papers": [
                {
                    "id": p.id,
                    "paper_title": p.paper_title,
                    "exam_year": p.exam_year,
                    "exam_type": p.exam_type,
                    "subject_slug": p.subject.slug,
                    "subject_title": p.subject.title,
                    "board": p.subject.course.board_university,
                }
                for p in papers
            ],
        }

    @staticmethod
    async def seed_if_needed(session: AsyncSession) -> None:
        """
        Check if study_hub_courses is populated. If not, seed rich academic curriculum.
        """
        from app.services.study_hub_seed_data import seed_study_hub_database
        q = select(func.count(StudyHubCourse.id))
        res = await session.execute(q)
        count = res.scalar() or 0
        if count == 0:
            await seed_study_hub_database(session)
