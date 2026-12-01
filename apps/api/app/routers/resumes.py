import json
import uuid
from typing import List, Optional, Dict, Any
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import select, desc
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.core.security import decode_token
from app.models.user import User
from app.models.resume import Resume
from app.schemas.resume import (
    ResumeCreate, ResumeUpdate, ResumeOut, ResumeSummaryOut,
    ATSAnalysisOut, AISummaryRequest, AISummaryResponse,
    AIEnhanceBulletRequest, AIEnhanceBulletResponse,
    AISuggestSkillsRequest, AISuggestSkillsResponse,
    AITailorJobRequest, AITailorJobResponse,
    PersonalInfo, SkillCategory
)
from app.services.resume_service import ResumeService

router = APIRouter(prefix="/resumes", tags=["Resumes"])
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


def serialize_resume_model(r: Resume) -> ResumeOut:
    try:
        personal_info = json.loads(r.personal_info_json) if r.personal_info_json else {}
    except Exception:
        personal_info = {}
    try:
        skills = json.loads(r.skills_json) if r.skills_json else {}
    except Exception:
        skills = {}
    try:
        education = json.loads(r.education_json) if r.education_json else []
    except Exception:
        education = []
    try:
        projects = json.loads(r.projects_json) if r.projects_json else []
    except Exception:
        projects = []
    try:
        experience = json.loads(r.experience_json) if r.experience_json else []
    except Exception:
        experience = []
    try:
        certifications = json.loads(r.certifications_json) if r.certifications_json else []
    except Exception:
        certifications = []
    try:
        achievements = json.loads(r.achievements_json) if r.achievements_json else []
    except Exception:
        achievements = []
    try:
        custom_sections = json.loads(r.custom_sections_json) if r.custom_sections_json else []
    except Exception:
        custom_sections = []
    try:
        ats_analysis = json.loads(r.ats_analysis_json) if r.ats_analysis_json else None
    except Exception:
        ats_analysis = None

    return ResumeOut(
        id=r.id,
        user_id=r.user_id,
        title=r.title,
        target_role=r.target_role,
        template_id=r.template_id,
        personal_info=personal_info,
        summary=r.summary or "",
        education=education,
        skills=skills,
        projects=projects,
        experience=experience,
        certifications=certifications,
        achievements=achievements,
        custom_sections=custom_sections,
        ats_score=r.ats_score,
        ats_analysis=ats_analysis,
        created_at=r.created_at,
        updated_at=r.updated_at
    )


# ── CRUD Endpoints ──────────────────────────────────────────────────────────

@router.get("", response_model=List[ResumeSummaryOut], include_in_schema=False)
@router.get("/", response_model=List[ResumeSummaryOut])
async def list_resumes(
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user)
):
    query = select(Resume).order_by(desc(Resume.updated_at))
    if user:
        query = query.where(Resume.user_id == user.id)
    result = await db.execute(query)
    resumes = result.scalars().all()
    return resumes


@router.post("/", response_model=ResumeOut, status_code=status.HTTP_201_CREATED)
async def create_resume(
    payload: ResumeCreate,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user)
):
    resume_dict = payload.model_dump()
    ats_result = ResumeService.evaluate_ats_compatibility(resume_dict, payload.targetRole)

    new_resume = Resume(
        user_id=user.id if user else None,
        title=payload.title,
        target_role=payload.targetRole,
        template_id=payload.templateId,
        personal_info_json=json.dumps(payload.personalInfo.model_dump()),
        summary=payload.summary,
        education_json=json.dumps([e.model_dump() for e in payload.education]),
        skills_json=json.dumps(payload.skills.model_dump()),
        projects_json=json.dumps([p.model_dump() for p in payload.projects]),
        experience_json=json.dumps([e.model_dump() for e in payload.experience]),
        certifications_json=json.dumps([c.model_dump() for c in payload.certifications]),
        achievements_json=json.dumps([a.model_dump() for a in payload.achievements]),
        custom_sections_json=json.dumps([c.model_dump() for c in payload.customSections]),
        ats_score=ats_result.get("overall_score"),
        ats_analysis_json=json.dumps(ats_result)
    )

    db.add(new_resume)
    await db.commit()
    await db.refresh(new_resume)
    return serialize_resume_model(new_resume)


@router.get("/{resume_id}", response_model=ResumeOut)
async def get_resume(
    resume_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Resume).where(Resume.id == resume_id))
    resume = result.scalar_one_or_none()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    return serialize_resume_model(resume)


@router.put("/{resume_id}", response_model=ResumeOut)
async def update_resume(
    resume_id: uuid.UUID,
    payload: ResumeUpdate,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Resume).where(Resume.id == resume_id))
    resume = result.scalar_one_or_none()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    resume_dict = payload.model_dump()
    ats_result = ResumeService.evaluate_ats_compatibility(resume_dict, payload.targetRole)

    resume.title = payload.title
    resume.target_role = payload.targetRole
    resume.template_id = payload.templateId
    resume.personal_info_json = json.dumps(payload.personalInfo.model_dump())
    resume.summary = payload.summary
    resume.education_json = json.dumps([e.model_dump() for e in payload.education])
    resume.skills_json = json.dumps(payload.skills.model_dump())
    resume.projects_json = json.dumps([p.model_dump() for p in payload.projects])
    resume.experience_json = json.dumps([e.model_dump() for e in payload.experience])
    resume.certifications_json = json.dumps([c.model_dump() for c in payload.certifications])
    resume.achievements_json = json.dumps([a.model_dump() for a in payload.achievements])
    resume.custom_sections_json = json.dumps([c.model_dump() for c in payload.customSections])
    resume.ats_score = ats_result.get("overall_score")
    resume.ats_analysis_json = json.dumps(ats_result)
    resume.updated_at = datetime.now(timezone.utc)

    await db.commit()
    await db.refresh(resume)
    return serialize_resume_model(resume)


@router.delete("/{resume_id}", status_code=status.HTTP_200_OK)
async def delete_resume(
    resume_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Resume).where(Resume.id == resume_id))
    resume = result.scalar_one_or_none()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    await db.delete(resume)
    await db.commit()
    return {"status": "deleted", "id": str(resume_id)}


@router.post("/{resume_id}/duplicate", response_model=ResumeOut)
async def duplicate_resume(
    resume_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    user: Optional[User] = Depends(get_optional_user)
):
    result = await db.execute(select(Resume).where(Resume.id == resume_id))
    resume = result.scalar_one_or_none()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    duplicated = Resume(
        user_id=user.id if user else resume.user_id,
        title=f"{resume.title} (Copy)",
        target_role=resume.target_role,
        template_id=resume.template_id,
        personal_info_json=resume.personal_info_json,
        summary=resume.summary,
        education_json=resume.education_json,
        skills_json=resume.skills_json,
        projects_json=resume.projects_json,
        experience_json=resume.experience_json,
        certifications_json=resume.certifications_json,
        achievements_json=resume.achievements_json,
        custom_sections_json=resume.custom_sections_json,
        ats_score=resume.ats_score,
        ats_analysis_json=resume.ats_analysis_json
    )

    db.add(duplicated)
    await db.commit()
    await db.refresh(duplicated)
    return serialize_resume_model(duplicated)


# ── ATS & AI Endpoints ──────────────────────────────────────────────────────

@router.post("/ats-check", response_model=ATSAnalysisOut)
async def check_ats_compatibility(
    payload: Dict[str, Any]
):
    target_role = payload.get("targetRole", "Software Developer")
    job_description = payload.get("jobDescription")
    analysis = ResumeService.evaluate_ats_compatibility(payload, target_role, job_description)
    return analysis


@router.post("/ai/generate-summary", response_model=AISummaryResponse)
async def ai_generate_summary(
    payload: AISummaryRequest
):
    res = ResumeService.generate_professional_summary(
        target_role=payload.targetRole,
        education_text=payload.educationText or "",
        skills=payload.skills,
        experience_years=payload.experienceYears or "Fresher",
        career_goal=payload.careerGoal or ""
    )
    return res


@router.post("/ai/enhance-bullet", response_model=AIEnhanceBulletResponse)
async def ai_enhance_bullet(
    payload: AIEnhanceBulletRequest
):
    res = ResumeService.enhance_bullet_point(
        bullet=payload.bullet,
        target_role=payload.targetRole or "Software Developer"
    )
    return res


@router.post("/ai/suggest-skills", response_model=AISuggestSkillsResponse)
async def ai_suggest_skills(
    payload: AISuggestSkillsRequest
):
    res = ResumeService.suggest_skills_for_role(
        target_role=payload.targetRole,
        current_skills=payload.currentSkills
    )
    return res


@router.post("/ai/tailor-job", response_model=AITailorJobResponse)
async def ai_tailor_job(
    payload: AITailorJobRequest
):
    res = ResumeService.tailor_to_job_description(
        job_description=payload.jobDescription,
        target_role=payload.targetRole,
        current_skills=payload.currentSkills,
        projects=payload.projects,
        experience=payload.experience
    )
    return res
