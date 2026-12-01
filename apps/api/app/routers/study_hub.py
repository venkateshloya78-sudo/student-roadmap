import uuid
from typing import Optional, List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, Query, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import select, or_, and_
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.core.security import decode_token
from app.dependencies import get_current_user
from app.models.user import User
from app.models.study_hub import StudyHubVideo
from app.services.study_hub_service import StudyHubService
from app.services.youtube_service import YouTubeService
from app.schemas.study_hub import (
    StudyHubCategorySummary,
    StudyHubCourseOut,
    StudyHubSubjectDetail,
    StudyHubProgressOut,
    StudyHubProgressUpdate,
)

router = APIRouter(prefix="/study-hub", tags=["Study Hub - All-in-One Learning Center"])

auth_scheme = HTTPBearer(auto_error=False)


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


@router.get("/categories", response_model=List[StudyHubCategorySummary])
async def get_study_hub_categories(
    db: AsyncSession = Depends(get_db),
):
    """
    Get dashboard category summaries for 10th/SSC, Intermediate, Degree, and B.Tech.
    """
    return await StudyHubService.get_categories(db)


@router.get("/courses", response_model=List[StudyHubCourseOut])
async def list_study_hub_courses(
    education_level: Optional[str] = Query(None, description="btech, intermediate, ssc, degree"),
    board: Optional[str] = Query(None, description="Board or university filter"),
    state: Optional[str] = Query(None, description="Telangana, Andhra Pradesh, etc."),
    stream: Optional[str] = Query(None, description="CSE, ECE, MPC, BiPC, etc."),
    regulation: Optional[str] = Query(None, description="R22, R18, State Board"),
    db: AsyncSession = Depends(get_db),
):
    """
    Filter courses by education level, board/university, state, stream, and regulation.
    """
    return await StudyHubService.list_courses(
        db,
        education_level=education_level,
        board=board,
        state=state,
        stream=stream,
        regulation=regulation,
    )


@router.get("/subjects/{id_or_slug}", response_model=StudyHubSubjectDetail)
async def get_subject_detail(
    id_or_slug: str,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
):
    """
    Get complete subject workspace: syllabus, unit-wise notes, important Q&A, videos, and PYQs.
    """
    user_id = str(current_user.id) if current_user else None
    subject = await StudyHubService.get_subject_detail(db, id_or_slug, user_id=user_id)
    if not subject:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Subject '{id_or_slug}' not found in Study Hub database.",
        )
    return subject


@router.get("/papers")
async def list_question_papers(
    education_level: Optional[str] = Query(None),
    board: Optional[str] = Query(None),
    stream: Optional[str] = Query(None),
    exam_type: Optional[str] = Query(None),
    exam_year: Optional[str] = Query(None),
    q: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
):
    """
    Filter and search previous year question papers (PYQs).
    """
    return await StudyHubService.list_all_papers(
        db,
        education_level=education_level,
        board=board,
        stream=stream,
        exam_type=exam_type,
        exam_year=exam_year,
        query=q,
    )


@router.get("/search")
async def global_study_hub_search(
    q: str = Query(..., min_length=1, description="Search term across subjects, notes, videos and PYQs"),
    education_level: Optional[str] = Query(None),
    language: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
):
    """
    Global smart search across all Study Hub content.
    """
    return await StudyHubService.global_search(
        db,
        query=q,
        education_level=education_level,
        language=language,
    )


@router.post("/subjects/{id_or_slug}/progress", response_model=StudyHubProgressOut)
async def update_subject_progress(
    id_or_slug: str,
    update_data: StudyHubProgressUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Mark chapter completed, bookmark note, or save private student note.
    """
    subject = await StudyHubService.get_subject_detail(db, id_or_slug)
    if not subject:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Subject not found",
        )
    return await StudyHubService.update_user_progress(
        db,
        user_id=str(current_user.id),
        subject_id=subject.id,
        update_data=update_data,
    )


@router.get("/subjects/{id_or_slug}/progress", response_model=StudyHubProgressOut)
async def get_subject_progress(
    id_or_slug: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Get current user's study progress and bookmarks for a subject.
    """
    subject = await StudyHubService.get_subject_detail(db, id_or_slug)
    if not subject:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Subject not found",
        )
    return await StudyHubService.get_user_progress(
        db,
        user_id=str(current_user.id),
        subject_id=subject.id,
    )


@router.get("/videos/search")
async def search_study_hub_videos(
    q: str = Query(..., min_length=1),
    subject_id: Optional[str] = Query(None),
    language: Optional[str] = Query("english"),
    level: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
):
    """
    Smart YouTube video search supporting YouTube Data API v3 and curated verified database.
    """
    # 1. Try official YouTube Data API v3 if API key is provided
    live_results = await YouTubeService.search_youtube_videos(query=q, max_results=8, language=language or "en")
    if live_results:
        return {"source": "youtube_api", "videos": live_results}

    # 2. Fallback to curated verified database videos
    stmt = select(StudyHubVideo).where(
        or_(
            StudyHubVideo.title.ilike(f"%{q}%"),
            StudyHubVideo.topic_name.ilike(f"%{q}%"),
            StudyHubVideo.channel.ilike(f"%{q}%"),
        )
    )
    if subject_id:
        stmt = stmt.where(StudyHubVideo.subject_id == subject_id)
    if language and language != "all":
        stmt = stmt.where(StudyHubVideo.language == language)
    if level and level != "all":
        stmt = stmt.where(StudyHubVideo.difficulty_level == level)

    res = await db.execute(stmt)
    db_videos = res.scalars().all()
    mapped = [
        {
            "id": v.id,
            "subject_id": v.subject_id,
            "unit_number": v.unit_number,
            "topic_name": v.topic_name,
            "title": v.title,
            "channel": v.channel,
            "youtube_id": v.youtube_id,
            "language": v.language,
            "duration": v.duration,
            "difficulty_level": getattr(v, "difficulty_level", "Beginner") or "Beginner",
            "thumbnail_url": f"https://img.youtube.com/vi/{v.youtube_id}/mqdefault.jpg",
            "is_verified": v.is_verified,
        }
        for v in db_videos
    ]
    return {"source": "curated_database", "videos": mapped}

