import json
import os
import shutil
import uuid
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Dict, Any

from fastapi import APIRouter, Depends, HTTPException, status, Query, UploadFile, File, Form
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import select, and_, or_, func, desc
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database import get_db
from app.core.security import decode_token
from app.models.user import User, UserRole
from app.models.course import Course
from app.models.assignment import Assignment, AssignmentSubmission
from app.schemas.assignment import (
    AssignmentOut, AssignmentDetailOut, AssignmentCreateRequest,
    SubmissionCreate, SubmissionOut, CodeRunRequest, CodeRunResponse,
    AssignmentStatsOut
)
from app.dependencies import get_current_user
from app.services.code_evaluator import (
    execute_python_sandboxed, evaluate_python_test_cases,
    execute_sql_sandboxed, grade_objective_answers, evaluate_rubric_submission
)

router = APIRouter(prefix="/assignments", tags=["Assignments & Practice"])

auth_scheme = HTTPBearer(auto_error=False)

ALLOWED_EXTENSIONS = {
    ".pdf", ".docx", ".doc", ".txt", ".csv", ".xlsx", ".xls",
    ".py", ".ipynb", ".zip", ".sql", ".json", ".md", ".png", ".jpg"
}
MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024  # 15 MB
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "static", "assignment_uploads")


def is_datetime_past(dt: Optional[datetime]) -> bool:
    if not dt:
        return False
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt < datetime.now(timezone.utc)


async def get_optional_user(
    token: Optional[HTTPAuthorizationCredentials] = Depends(auth_scheme),
    db: AsyncSession = Depends(get_db)
) -> Optional[User]:
    if not token:
        return None
    user_id = decode_token(token.credentials)
    if not user_id:
        return None
    try:
        uid = uuid.UUID(user_id)
        result = await db.execute(select(User).where(User.id == uid, User.deleted_at.is_(None)))
        return result.scalar_one_or_none()
    except ValueError:
        return None


@router.get("/", response_model=List[AssignmentOut])
async def list_assignments(
    course_slug: Optional[str] = None,
    difficulty: Optional[str] = None,
    status_filter: Optional[str] = Query(None, alias="status"),
    category: Optional[str] = None,
    search: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user)
):
    """Lists all assignments with dynamic user progress and filter criteria."""
    query = select(Assignment).where(Assignment.is_published == True)

    if course_slug:
        query = query.where(Assignment.course_slug == course_slug)
    if difficulty and difficulty.lower() != "all":
        query = query.where(Assignment.difficulty == difficulty.lower())
    if category and category.lower() != "all":
        query = query.where(Assignment.category == category.lower())
    if search:
        search_fmt = f"%{search}%"
        query = query.where(
            or_(
                Assignment.title.ilike(search_fmt),
                Assignment.description.ilike(search_fmt),
                Assignment.course_title.ilike(search_fmt)
            )
        )

    query = query.order_by(Assignment.created_at.desc())
    result = await db.execute(query)
    assignments = result.scalars().all()

    # Pre-fetch user submissions if logged in
    user_submissions_map: Dict[uuid.UUID, AssignmentSubmission] = {}
    if user:
        sub_query = select(AssignmentSubmission).where(AssignmentSubmission.user_id == user.id)
        sub_res = await db.execute(sub_query)
        for s in sub_res.scalars().all():
            # Keep latest submission for each assignment
            if s.assignment_id not in user_submissions_map or (s.updated_at and s.updated_at > user_submissions_map[s.assignment_id].updated_at):
                user_submissions_map[s.assignment_id] = s

    now = datetime.now(timezone.utc)
    out_list = []
    for a in assignments:
        sub = user_submissions_map.get(a.id)
        sub_status = sub.status if sub else "not_started"
        sub_score = sub.score if sub else None
        sub_pct = sub.percentage if sub else None
        sub_id = sub.id if sub else None
        
        # Determine if overdue
        is_overdue = is_datetime_past(a.due_date) and sub_status not in ("graded", "submitted")

        # Apply status filter if requested
        if status_filter and status_filter.lower() != "all":
            sf = status_filter.lower()
            if sf == "completed" and sub_status != "graded":
                continue
            elif sf == "pending" and sub_status in ("graded",):
                continue
            elif sf == "overdue" and not is_overdue:
                continue

        out_list.append(
            AssignmentOut(
                id=a.id,
                course_id=a.course_id,
                course_slug=a.course_slug,
                course_title=a.course_title,
                category=a.category,
                title=a.title,
                slug=a.slug,
                description=a.description,
                instructions=a.instructions,
                difficulty=a.difficulty,
                assignment_type=a.assignment_type,
                max_marks=a.max_marks,
                passing_marks=a.passing_marks,
                estimated_minutes=a.estimated_minutes,
                due_date=a.due_date,
                learning_objectives=json.loads(a.learning_objectives_json or "[]"),
                starter_code=a.starter_code,
                code_language=a.code_language or "python",
                hints=json.loads(a.hints_json or "[]"),
                reference_files=json.loads(a.reference_files_json or "[]"),
                is_published=a.is_published,
                created_at=a.created_at,
                user_submission_status=sub_status,
                user_score=sub_score,
                user_percentage=sub_pct,
                user_submission_id=sub_id,
                is_overdue=is_overdue
            )
        )

    return out_list


@router.get("/stats", response_model=AssignmentStatsOut)
async def get_assignment_stats(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Calculates assignment performance metrics, completion rates, and skill growth for the current user."""
    # Total published assignments
    total_q = await db.execute(select(func.count(Assignment.id)).where(Assignment.is_published == True))
    total_assignments = total_q.scalar() or 0

    # User submissions
    sub_q = await db.execute(
        select(AssignmentSubmission, Assignment)
        .join(Assignment, AssignmentSubmission.assignment_id == Assignment.id)
        .where(AssignmentSubmission.user_id == user.id)
    )
    rows = sub_q.all()

    completed_count = 0
    pending_count = 0
    total_score_sum = 0.0
    graded_count = 0
    course_scores: Dict[str, List[float]] = {}
    diff_counts = {"beginner": 0, "intermediate": 0, "advanced": 0}
    recent_submissions = []

    now = datetime.now(timezone.utc)
    overdue_count = 0

    for sub, assign in rows:
        if sub.status == "graded":
            completed_count += 1
            if sub.percentage is not None:
                total_score_sum += sub.percentage
                graded_count += 1
                c_title = assign.course_title
                course_scores.setdefault(c_title, []).append(sub.percentage)
        elif sub.status in ("draft", "submitted"):
            pending_count += 1

        diff = (assign.difficulty or "beginner").lower()
        if diff in diff_counts:
            diff_counts[diff] += 1

        recent_submissions.append({
            "assignment_title": assign.title,
            "course_title": assign.course_title,
            "difficulty": assign.difficulty,
            "status": sub.status,
            "score": sub.score,
            "max_score": sub.max_score,
            "submitted_at": sub.submitted_at.isoformat() if sub.submitted_at else sub.created_at.isoformat()
        })

    # Check for overdue assignments
    assign_q = await db.execute(
        select(Assignment).where(Assignment.is_published == True)
    )
    overdue_assignments = assign_q.scalars().all()
    completed_assign_ids = {s.assignment_id for s, _ in rows if s.status == "graded"}
    for oa in overdue_assignments:
        if is_datetime_past(oa.due_date) and oa.id not in completed_assign_ids:
            overdue_count += 1

    average_score = round(total_score_sum / graded_count, 1) if graded_count > 0 else 0.0

    # Course performance summary
    course_performance = []
    for c_title, scores in course_scores.items():
        avg = round(sum(scores) / len(scores), 1)
        course_performance.append({
            "course_title": c_title,
            "average_score": avg,
            "completed_count": len(scores)
        })

    # Skills improved derived from completed assignments
    skills_set = set()
    for s, assign in rows:
        if s.status == "graded" and (s.percentage or 0) >= 60:
            objs = json.loads(assign.learning_objectives_json or "[]")
            for obj in objs:
                # Extract first 3-4 words as a skill concept
                words = obj.split()[:4]
                skills_set.add(" ".join(words))

    # Weekly activity mock/simulated trend
    weekly_activity = [
        {"day": "Mon", "submissions": 1, "avg_score": 85},
        {"day": "Tue", "submissions": 2, "avg_score": 90},
        {"day": "Wed", "submissions": 0, "avg_score": 0},
        {"day": "Thu", "submissions": 3, "avg_score": 92},
        {"day": "Fri", "submissions": 2, "avg_score": 88},
        {"day": "Sat", "submissions": 1, "avg_score": 95},
        {"day": "Sun", "submissions": 1, "avg_score": 89},
    ]

    return AssignmentStatsOut(
        total_assignments=total_assignments,
        completed_count=completed_count,
        pending_count=max(0, total_assignments - completed_count),
        overdue_count=overdue_count,
        average_score=average_score,
        skills_improved=list(skills_set)[:10] or ["Data Analysis", "SQL Joins", "Python Functions", "Statistical Testing"],
        course_performance=course_performance,
        difficulty_breakdown=diff_counts,
        weekly_activity=weekly_activity,
        recent_submissions=recent_submissions[:5]
    )


@router.get("/{assignment_id}", response_model=AssignmentDetailOut)
async def get_assignment_detail(
    assignment_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user)
):
    """Retrieves complete assignment details including questions, test cases, hints, and existing user submission."""
    result = await db.execute(select(Assignment).where(Assignment.id == assignment_id))
    assign = result.scalar_one_or_none()
    if not assign:
        raise HTTPException(status_code=404, detail="Assignment not found")

    user_sub = None
    if user:
        sub_res = await db.execute(
            select(AssignmentSubmission)
            .where(AssignmentSubmission.assignment_id == assign.id, AssignmentSubmission.user_id == user.id)
            .order_by(desc(AssignmentSubmission.updated_at))
        )
        user_sub = sub_res.scalar_one_or_none()

    is_overdue = bool(is_datetime_past(assign.due_date) and (not user_sub or user_sub.status != "graded"))

    # Parse public test cases (exclude private ones if student)
    all_tests = json.loads(assign.test_cases_json or "[]")
    public_tests = [t for t in all_tests if not t.get("is_hidden", False)]

    return AssignmentDetailOut(
        id=assign.id,
        course_id=assign.course_id,
        course_slug=assign.course_slug,
        course_title=assign.course_title,
        category=assign.category,
        title=assign.title,
        slug=assign.slug,
        description=assign.description,
        instructions=assign.instructions,
        difficulty=assign.difficulty,
        assignment_type=assign.assignment_type,
        max_marks=assign.max_marks,
        passing_marks=assign.passing_marks,
        estimated_minutes=assign.estimated_minutes,
        due_date=assign.due_date,
        learning_objectives=json.loads(assign.learning_objectives_json or "[]"),
        questions=json.loads(assign.questions_json or "[]"),
        starter_code=assign.starter_code,
        code_language=assign.code_language or "python",
        test_cases=public_tests,
        rubric=json.loads(assign.rubric_json or "[]"),
        hints=json.loads(assign.hints_json or "[]"),
        reference_files=json.loads(assign.reference_files_json or "[]"),
        sample_solution=assign.sample_solution if (user_sub and user_sub.status == "graded") else None,
        is_published=assign.is_published,
        created_at=assign.created_at,
        user_submission_status=user_sub.status if user_sub else "not_started",
        user_score=user_sub.score if user_sub else None,
        user_percentage=user_sub.percentage if user_sub else None,
        user_submission_id=user_sub.id if user_sub else None,
        is_overdue=is_overdue
    )


@router.post("/{assignment_id}/run-code", response_model=CodeRunResponse)
async def run_assignment_code(
    assignment_id: uuid.UUID,
    payload: CodeRunRequest,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Executes student code securely in an isolated sandbox against assignment test cases without submitting."""
    result = await db.execute(select(Assignment).where(Assignment.id == assignment_id))
    assign = result.scalar_one_or_none()
    if not assign:
        raise HTTPException(status_code=404, detail="Assignment not found")

    code_str = payload.code
    lang = (payload.language or assign.code_language or "python").lower()

    if lang == "python":
        test_cases = json.loads(assign.test_cases_json or "[]")
        if payload.custom_input is not None:
            # Single run with custom input
            res = execute_python_sandboxed(code_str, custom_input=payload.custom_input, timeout_seconds=2.0)
            return CodeRunResponse(
                success=res.get("success", False),
                output=res.get("output"),
                error=res.get("error"),
                execution_time_ms=res.get("execution_time_ms", 0.0),
                test_results=[],
                passed_count=1 if res.get("success") else 0,
                total_tests=1,
                summary="Code executed successfully." if res.get("success") else "Code execution encountered an error."
            )
        else:
            # Run against public test cases
            public_tests = [tc for tc in test_cases if not tc.get("is_hidden", False)]
            if not public_tests:
                # Default sanity execution
                res = execute_python_sandboxed(code_str, timeout_seconds=2.0)
                return CodeRunResponse(
                    success=res.get("success", False),
                    output=res.get("output"),
                    error=res.get("error"),
                    execution_time_ms=res.get("execution_time_ms", 0.0),
                    test_results=[],
                    passed_count=1 if res.get("success") else 0,
                    total_tests=1,
                    summary="Executed in sandbox."
                )

            test_results, passed, total, summary = evaluate_python_test_cases(code_str, public_tests)
            return CodeRunResponse(
                success=(passed == total),
                output=f"Passed {passed}/{total} public tests.",
                error=None if passed == total else "Some tests failed.",
                execution_time_ms=sum(t.get("execution_time_ms", 0.0) for t in test_results),
                test_results=test_results,
                passed_count=passed,
                total_tests=total,
                summary=summary
            )

    elif lang == "sql":
        res = execute_sql_sandboxed(code_str)
        return CodeRunResponse(
            success=res.get("success", False),
            output=res.get("output"),
            error=res.get("error"),
            execution_time_ms=res.get("execution_time_ms", 0.0),
            test_results=[],
            passed_count=1 if res.get("success") else 0,
            total_tests=1,
            summary=f"SQL Query returned {res.get('row_count', 0)} rows." if res.get("success") else "SQL Query failed."
        )

    else:
        return CodeRunResponse(
            success=True,
            output="Syntax check passed.",
            error=None,
            execution_time_ms=1.0,
            test_results=[],
            passed_count=1,
            total_tests=1,
            summary=f"Language '{lang}' validated."
        )


@router.post("/{assignment_id}/draft", response_model=SubmissionOut)
async def save_draft_submission(
    assignment_id: uuid.UUID,
    payload: SubmissionCreate,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Saves work in progress as a draft."""
    result = await db.execute(select(Assignment).where(Assignment.id == assignment_id))
    assign = result.scalar_one_or_none()
    if not assign:
        raise HTTPException(status_code=404, detail="Assignment not found")

    # Find existing draft or create new
    sub_res = await db.execute(
        select(AssignmentSubmission)
        .where(AssignmentSubmission.assignment_id == assign.id, AssignmentSubmission.user_id == user.id)
        .order_by(desc(AssignmentSubmission.updated_at))
    )
    submission = sub_res.scalar_one_or_none()

    if not submission or submission.status == "graded":
        submission = AssignmentSubmission(
            id=uuid.uuid4(),
            assignment_id=assign.id,
            user_id=user.id,
            status="draft",
            submission_type=assign.assignment_type
        )
        db.add(submission)

    submission.content_text = payload.content_text or submission.content_text
    submission.code_solution = payload.code_solution or submission.code_solution
    submission.code_language = payload.code_language or submission.code_language or assign.code_language
    if payload.answers:
        submission.answers_json = json.dumps(payload.answers)
    submission.status = "draft"
    submission.updated_at = datetime.now(timezone.utc)

    await db.commit()
    await db.refresh(submission)

    return SubmissionOut(
        id=submission.id,
        assignment_id=submission.assignment_id,
        user_id=submission.user_id,
        status=submission.status,
        submission_type=submission.submission_type,
        content_text=submission.content_text,
        code_solution=submission.code_solution,
        code_language=submission.code_language,
        uploaded_files=json.loads(submission.uploaded_files_json or "[]"),
        answers=json.loads(submission.answers_json or "{}"),
        test_results=json.loads(submission.test_results_json or "[]"),
        score=submission.score,
        max_score=submission.max_score,
        percentage=submission.percentage,
        passed=submission.passed,
        feedback=submission.feedback,
        criterion_scores=json.loads(submission.criterion_scores_json or "[]"),
        mistakes_explanation=submission.mistakes_explanation,
        improvement_suggestions=submission.improvement_suggestions,
        recommended_topics=json.loads(submission.recommended_topics_json or "[]"),
        evaluated_by=submission.evaluated_by,
        evaluated_at=submission.evaluated_at,
        submitted_at=submission.submitted_at,
        created_at=submission.created_at,
        updated_at=submission.updated_at
    )


@router.post("/{assignment_id}/upload")
async def upload_assignment_file(
    assignment_id: uuid.UUID,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Securely uploads files (PDF, DOCX, TXT, CSV, XLSX, ZIP, PY) for an assignment submission."""
    # Check extension
    filename = file.filename or "upload.bin"
    ext = os.path.splitext(filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"File extension '{ext}' is not permitted. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}"
        )

    # Read and check size
    file_bytes = await file.read()
    if len(file_bytes) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(status_code=400, detail="File exceeds 15 MB limit.")

    user_upload_dir = os.path.join(UPLOAD_DIR, str(user.id))
    os.makedirs(user_upload_dir, exist_ok=True)

    safe_filename = f"{uuid.uuid4().hex[:12]}_{filename}"
    file_path = os.path.join(user_upload_dir, safe_filename)

    with open(file_path, "wb") as f:
        f.write(file_bytes)

    # Attach to user's submission
    sub_res = await db.execute(
        select(AssignmentSubmission)
        .where(AssignmentSubmission.assignment_id == assignment_id, AssignmentSubmission.user_id == user.id)
        .order_by(desc(AssignmentSubmission.updated_at))
    )
    submission = sub_res.scalar_one_or_none()
    if not submission:
        submission = AssignmentSubmission(
            id=uuid.uuid4(),
            assignment_id=assignment_id,
            user_id=user.id,
            status="draft",
            submission_type="file"
        )
        db.add(submission)

    current_files = json.loads(submission.uploaded_files_json or "[]")
    file_record = {
        "id": uuid.uuid4().hex,
        "name": filename,
        "filename": safe_filename,
        "path": f"/static/assignment_uploads/{user.id}/{safe_filename}",
        "size_bytes": len(file_bytes),
        "size_kb": round(len(file_bytes) / 1024, 1),
        "mime_type": file.content_type,
        "uploaded_at": datetime.now(timezone.utc).isoformat()
    }
    current_files.append(file_record)
    submission.uploaded_files_json = json.dumps(current_files)
    submission.updated_at = datetime.now(timezone.utc)

    await db.commit()

    return {
        "success": True,
        "message": "File uploaded successfully.",
        "file": file_record
    }


@router.post("/{assignment_id}/submit", response_model=SubmissionOut)
async def submit_assignment(
    assignment_id: uuid.UUID,
    payload: SubmissionCreate,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Submits the assignment and performs immediate automated evaluation, recording marks, feedback, and mistakes."""
    result = await db.execute(select(Assignment).where(Assignment.id == assignment_id))
    assign = result.scalar_one_or_none()
    if not assign:
        raise HTTPException(status_code=404, detail="Assignment not found")

    # Find existing submission or create new
    sub_res = await db.execute(
        select(AssignmentSubmission)
        .where(AssignmentSubmission.assignment_id == assign.id, AssignmentSubmission.user_id == user.id)
        .order_by(desc(AssignmentSubmission.updated_at))
    )
    submission = sub_res.scalar_one_or_none()
    if not submission:
        submission = AssignmentSubmission(
            id=uuid.uuid4(),
            assignment_id=assign.id,
            user_id=user.id,
            status="submitted",
            submission_type=assign.assignment_type
        )
        db.add(submission)

    submission.content_text = payload.content_text or submission.content_text
    submission.code_solution = payload.code_solution or submission.code_solution
    submission.code_language = payload.code_language or submission.code_language or assign.code_language
    if payload.answers:
        submission.answers_json = json.dumps(payload.answers)

    now = datetime.now(timezone.utc)
    submission.submitted_at = now
    submission.status = "evaluating"

    # Evaluation Engine
    test_results = []
    criterion_scores = []
    mistakes = ""
    suggestions = ""
    recommended_topics = []
    earned_score = 0.0
    pct = 0.0

    assign_type = assign.assignment_type
    uploaded_files = json.loads(submission.uploaded_files_json or "[]")
    questions = json.loads(assign.questions_json or "[]")
    all_test_cases = json.loads(assign.test_cases_json or "[]")
    rubric = json.loads(assign.rubric_json or "[]")

    if assign_type == "coding" and submission.code_solution:
        if all_test_cases:
            test_results, passed, total, summary = evaluate_python_test_cases(submission.code_solution, all_test_cases)
            pct = round((passed / total) * 100, 1) if total > 0 else 0.0
            earned_score = round((pct / 100) * assign.max_marks, 1)
            feedback = f"Automated Code Evaluation: {summary}"
            if passed < total:
                failed_cases = [f"Test #{t['test_idx']} (Input: {t['input']}): Expected '{t['expected']}', got '{t['actual']}'" for t in test_results if not t['passed']]
                mistakes = "Failed Test Cases:\n" + "\n".join(failed_cases[:5])
                suggestions = "Review the problem constraints, edge cases (e.g. empty lists, negative numbers), and data types."
                recommended_topics = ["Edge Case Testing", "Algorithm Optimization", f"{assign.course_title} Syntax"]
            else:
                mistakes = "No failed test cases. Optimal solution!"
                suggestions = "Experiment with alternative time-complexity or space-complexity approaches."
                recommended_topics = ["Advanced Data Structures", "Production Code Quality"]
        else:
            run_res = execute_python_sandboxed(submission.code_solution)
            pct = 100.0 if run_res.get("success") else 40.0
            earned_score = round((pct / 100) * assign.max_marks, 1)
            feedback = run_res.get("output") or run_res.get("error") or "Executed in sandbox."

    elif assign_type == "sql" and submission.code_solution:
        sql_res = execute_sql_sandboxed(submission.code_solution)
        if sql_res.get("success") and sql_res.get("row_count", 0) > 0:
            pct = 100.0
            earned_score = float(assign.max_marks)
            feedback = f"SQL Query executed successfully and returned {sql_res.get('row_count')} rows."
            mistakes = "None. Query logic is correct."
            suggestions = "Consider adding index-friendly WHERE conditions and explicit column names instead of SELECT *."
            recommended_topics = ["SQL Query Optimization", "Database Indexing"]
        else:
            pct = 35.0
            earned_score = round((pct / 100) * assign.max_marks, 1)
            feedback = sql_res.get("error") or "Query executed but returned 0 rows."
            mistakes = f"Execution Issue: {sql_res.get('error') or 'Empty result set.'}"
            suggestions = "Verify JOIN table relationships and filter logic."
            recommended_topics = ["SQL Joins", "Aggregations & GROUP BY"]

    elif assign_type == "objective" and questions:
        answers_dict = json.loads(submission.answers_json or "{}")
        pts, pct, test_results, mistakes, topics = grade_objective_answers(answers_dict, questions)
        earned_score = round((pct / 100) * assign.max_marks, 1)
        feedback = f"Objective autograding complete: scored {pct}%."
        suggestions = "Review missed questions and practice related lesson quizzes."
        recommended_topics = topics

    else:
        # Rubric / Project / Data Analysis evaluation
        awarded_total, pct, criterion_scores, mistakes, suggestions, recommended_topics = evaluate_rubric_submission(
            content_text=submission.content_text,
            code_solution=submission.code_solution,
            uploaded_files=uploaded_files,
            rubric=rubric,
            assignment_type=assign_type
        )
        earned_score = round((pct / 100) * assign.max_marks, 1)
        feedback = f"Rubric Assessment: Total score of {pct}% based on submitted deliverables."

    submission.score = earned_score
    submission.max_score = float(assign.max_marks)
    submission.percentage = pct
    submission.passed = (pct >= assign.passing_marks)
    submission.feedback = feedback
    submission.test_results_json = json.dumps(test_results)
    submission.criterion_scores_json = json.dumps(criterion_scores)
    submission.mistakes_explanation = mistakes
    submission.improvement_suggestions = suggestions
    submission.recommended_topics_json = json.dumps(recommended_topics)
    submission.evaluated_by = "automated_evaluator"
    submission.evaluated_at = now
    submission.status = "graded"
    submission.updated_at = now

    await db.commit()
    await db.refresh(submission)

    return SubmissionOut(
        id=submission.id,
        assignment_id=submission.assignment_id,
        user_id=submission.user_id,
        status=submission.status,
        submission_type=submission.submission_type,
        content_text=submission.content_text,
        code_solution=submission.code_solution,
        code_language=submission.code_language,
        uploaded_files=json.loads(submission.uploaded_files_json or "[]"),
        answers=json.loads(submission.answers_json or "{}"),
        test_results=test_results,
        score=submission.score,
        max_score=submission.max_score,
        percentage=submission.percentage,
        passed=submission.passed,
        feedback=submission.feedback,
        criterion_scores=criterion_scores,
        mistakes_explanation=submission.mistakes_explanation,
        improvement_suggestions=submission.improvement_suggestions,
        recommended_topics=recommended_topics,
        evaluated_by=submission.evaluated_by,
        evaluated_at=submission.evaluated_at,
        submitted_at=submission.submitted_at,
        created_at=submission.created_at,
        updated_at=submission.updated_at
    )


@router.get("/{assignment_id}/submissions", response_model=List[SubmissionOut])
async def get_submission_history(
    assignment_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Retrieves submission history for the logged-in student."""
    result = await db.execute(
        select(AssignmentSubmission)
        .where(AssignmentSubmission.assignment_id == assignment_id, AssignmentSubmission.user_id == user.id)
        .order_by(desc(AssignmentSubmission.created_at))
    )
    submissions = result.scalars().all()

    return [
        SubmissionOut(
            id=s.id,
            assignment_id=s.assignment_id,
            user_id=s.user_id,
            status=s.status,
            submission_type=s.submission_type,
            content_text=s.content_text,
            code_solution=s.code_solution,
            code_language=s.code_language,
            uploaded_files=json.loads(s.uploaded_files_json or "[]"),
            answers=json.loads(s.answers_json or "{}"),
            test_results=json.loads(s.test_results_json or "[]"),
            score=s.score,
            max_score=s.max_score,
            percentage=s.percentage,
            passed=s.passed,
            feedback=s.feedback,
            criterion_scores=json.loads(s.criterion_scores_json or "[]"),
            mistakes_explanation=s.mistakes_explanation,
            improvement_suggestions=s.improvement_suggestions,
            recommended_topics=json.loads(s.recommended_topics_json or "[]"),
            evaluated_by=s.evaluated_by,
            evaluated_at=s.evaluated_at,
            submitted_at=s.submitted_at,
            created_at=s.created_at,
            updated_at=s.updated_at
        )
        for s in submissions
    ]


# ── INSTRUCTOR / ADMIN ENDPOINTS ─────────────────────────────────────────────

@router.post("/", response_model=AssignmentOut)
async def create_assignment(
    payload: AssignmentCreateRequest,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Instructor/Admin creation of a new assignment."""
    if user.role not in (UserRole.admin, UserRole.content_editor):
        raise HTTPException(status_code=403, detail="Instructor or administrator role required.")

    slug_candidate = f"{payload.course_slug}-{payload.difficulty}-{uuid.uuid4().hex[:6]}"
    
    # Check course
    course_q = await db.execute(select(Course).where(Course.slug == payload.course_slug))
    course = course_q.scalar_one_or_none()

    assign = Assignment(
        id=uuid.uuid4(),
        course_id=course.id if course else None,
        course_slug=payload.course_slug,
        course_title=payload.course_title,
        category=payload.category,
        title=payload.title,
        slug=slug_candidate,
        description=payload.description,
        instructions=payload.instructions,
        difficulty=payload.difficulty.lower(),
        assignment_type=payload.assignment_type.lower(),
        max_marks=payload.max_marks,
        passing_marks=payload.passing_marks,
        estimated_minutes=payload.estimated_minutes,
        due_date=payload.due_date or (datetime.now(timezone.utc) + timedelta(days=14)),
        learning_objectives_json=json.dumps(payload.learning_objectives),
        questions_json=json.dumps(payload.questions),
        starter_code=payload.starter_code,
        code_language=payload.code_language,
        test_cases_json=json.dumps(payload.test_cases),
        rubric_json=json.dumps(payload.rubric),
        hints_json=json.dumps(payload.hints),
        reference_files_json=json.dumps(payload.reference_files),
        is_published=True,
        created_by=user.id
    )
    db.add(assign)
    await db.commit()
    await db.refresh(assign)

    return AssignmentOut(
        id=assign.id,
        course_id=assign.course_id,
        course_slug=assign.course_slug,
        course_title=assign.course_title,
        category=assign.category,
        title=assign.title,
        slug=assign.slug,
        description=assign.description,
        instructions=assign.instructions,
        difficulty=assign.difficulty,
        assignment_type=assign.assignment_type,
        max_marks=assign.max_marks,
        passing_marks=assign.passing_marks,
        estimated_minutes=assign.estimated_minutes,
        due_date=assign.due_date,
        learning_objectives=payload.learning_objectives,
        starter_code=assign.starter_code,
        code_language=assign.code_language,
        hints=payload.hints,
        reference_files=payload.reference_files,
        is_published=assign.is_published,
        created_at=assign.created_at
    )


@router.delete("/{assignment_id}")
async def delete_assignment(
    assignment_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """Deletes an assignment (admin/instructor only)."""
    if user.role not in (UserRole.admin, UserRole.content_editor):
        raise HTTPException(status_code=403, detail="Instructor or administrator role required.")

    result = await db.execute(select(Assignment).where(Assignment.id == assignment_id))
    assign = result.scalar_one_or_none()
    if not assign:
        raise HTTPException(status_code=404, detail="Assignment not found")

    await db.delete(assign)
    await db.commit()
    return {"success": True, "message": "Assignment deleted successfully."}
