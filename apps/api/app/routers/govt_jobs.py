import uuid
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database import get_db
from app.core.security import decode_token
from app.models.user import User
from app.schemas.govt_job import (
    GovtJobListResponse,
    GovtJobDetail,
    GovtJobRecommendationRequest,
    GovtJobRecommendationsResponse,
    SaveJobRequest,
    ApplyStatusRequest,
    ExamPrepResponse,
    UpdatePrepProgressRequest,
)
from app.services.govt_job_service import GovtJobService

router = APIRouter(prefix="/govt-jobs", tags=["Government Jobs & Exams"])

auth_scheme = HTTPBearer(auto_error=False)


async def get_optional_user(
    token: Optional[HTTPAuthorizationCredentials] = Depends(auth_scheme),
    db: AsyncSession = Depends(get_db),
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


@router.post("/sync")
async def sync_govt_jobs(
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    await GovtJobService.seed_jobs_if_needed(db, force=True)
    list_res = await GovtJobService.list_jobs(session=db)
    return {
        "status": "success",
        "message": "Government jobs successfully synchronized from official recruitment portals.",
        "last_updated_at": list_res.last_updated_at,
        "total": list_res.total,
        "active_count": list_res.active_count,
        "upcoming_count": list_res.upcoming_count,
        "expired_count": list_res.expired_count,
    }


@router.get("", response_model=GovtJobListResponse)
@router.get("/", response_model=GovtJobListResponse, include_in_schema=False)
async def list_govt_jobs(
    search: Optional[str] = Query(None, description="Search by title, organization, or qualification"),
    sector: Optional[str] = Query(None, description="Filter by sector: central, state, banking, railway, defence, technical, teaching"),
    qualification: Optional[str] = Query(None, description="Filter by qualification level: 10th, 12th, diploma, graduate, engineering, postgraduate"),
    state: Optional[str] = Query(None, description="Filter by state or All India"),
    is_technical: Optional[bool] = Query(None, description="Filter for technical vs non-technical posts"),
    status: Optional[str] = Query(None, description="Filter by status: active, upcoming, expired"),
    saved_only: bool = Query(False, description="Filter only jobs saved by the user"),
    applied_only: bool = Query(False, description="Filter only jobs applied by the user"),
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    user_id = user.id if user else None
    return await GovtJobService.list_jobs(
        session=db,
        user_id=user_id,
        search=search,
        sector=sector,
        qualification_level=qualification,
        state=state,
        is_technical=is_technical,
        status=status,
        saved_only=saved_only,
        applied_only=applied_only,
    )


@router.get("/user/tracker", response_model=GovtJobListResponse)
async def get_user_application_tracker(
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    user_id = user.id if user else None
    return await GovtJobService.list_jobs(
        session=db,
        user_id=user_id,
        saved_only=False,
        applied_only=False,
    )


@router.get("/{slug_or_id}", response_model=GovtJobDetail)
async def get_govt_job_detail(
    slug_or_id: str,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    user_id = user.id if user else None
    job = await GovtJobService.get_job_by_slug_or_id(db, slug_or_id, user_id=user_id)
    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Government job notification '{slug_or_id}' not found.",
        )
    return job


@router.post("/recommendations", response_model=GovtJobRecommendationsResponse)
async def get_govt_job_recommendations(
    req: GovtJobRecommendationRequest,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    user_id = user.id if user else None
    return await GovtJobService.recommend_jobs(session=db, req=req, user_id=user_id)


@router.post("/{job_id}/save")
async def toggle_save_govt_job(
    job_id: str,
    req: SaveJobRequest,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")
    try:
        jid = uuid.UUID(job_id)
    except ValueError:
        # Check if slug
        detail = await GovtJobService.get_job_by_slug_or_id(db, job_id)
        if not detail:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")
        jid = uuid.UUID(detail.id)

    is_saved = await GovtJobService.toggle_save_job(db, user.id, jid, req.is_saved)
    return {"status": "success", "job_id": str(jid), "is_saved": is_saved}


@router.post("/{job_id}/apply-status")
async def update_job_application_status(
    job_id: str,
    req: ApplyStatusRequest,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")
    try:
        jid = uuid.UUID(job_id)
    except ValueError:
        detail = await GovtJobService.get_job_by_slug_or_id(db, job_id)
        if not detail:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")
        jid = uuid.UUID(detail.id)

    action = await GovtJobService.update_apply_status(
        session=db,
        user_id=user.id,
        job_id=jid,
        is_applied=req.is_applied,
        applied_date=req.applied_date,
        application_reference_number=req.application_reference_number,
        personal_notes=req.personal_notes,
    )
    return {
        "status": "success",
        "job_id": str(jid),
        "is_applied": action.is_applied,
        "applied_date": action.applied_date,
        "application_reference_number": action.application_reference_number,
        "personal_notes": action.personal_notes,
    }


@router.get("/{slug}/prep-materials", response_model=ExamPrepResponse)
async def get_exam_preparation_hub(
    slug: str,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    user_id = user.id if user else None
    prep_data = await GovtJobService.get_exam_prep(db, slug, user_id=user_id)
    if not prep_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Preparation materials for exam '{slug}' not found.",
        )
    return prep_data


@router.post("/{slug}/prep-progress")
async def update_exam_prep_progress(
    slug: str,
    req: UpdatePrepProgressRequest,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user),
):
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")

    prep = await GovtJobService.update_exam_prep_progress(
        session=db,
        user_id=user.id,
        exam_slug=slug,
        completed_topics=req.completed_topics,
        quiz_attempt=req.quiz_attempt,
        mock_attempt=req.mock_attempt,
        plan_duration_days=req.plan_duration_days,
        daily_prep_hours=req.daily_prep_hours,
    )
    return {
        "status": "success",
        "exam_slug": slug,
        "plan_duration_days": prep.plan_duration_days,
        "daily_prep_hours": prep.daily_prep_hours,
    }
