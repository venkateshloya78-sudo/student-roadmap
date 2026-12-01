import os
import re

service_path = r"C:\Users\venkatesh\.gemini\antigravity\scratch\student-roadmap\apps\api\app\services\govt_job_service.py"
with open(service_path, "r", encoding="utf-8") as f:
    code = f.read()

# 1. Add compute_job_status
helper_func = '''def compute_job_status(start_date_str: str, end_date_str: str, default_status: str = "active") -> str:
    """Dynamically determine whether job is active, upcoming, or expired based on current date."""
    try:
        today = datetime.now(timezone.utc).date()
        start_d = datetime.strptime(start_date_str, "%Y-%m-%d").date()
        end_d = datetime.strptime(end_date_str, "%Y-%m-%d").date()
        if today > end_d:
            return "expired"
        elif today < start_d:
            return "upcoming"
        else:
            return "active"
    except Exception:
        return default_status or "active"

'''

if "def compute_job_status" not in code:
    code = re.sub(
        r"(def calculate_age[^\n]+\n\s+return default_age\n)",
        r"\1\n\n" + helper_func,
        code
    )

# 2. Update seed_jobs_if_needed
old_seed_block = '''    @staticmethod
    async def seed_jobs_if_needed(session: AsyncSession) -> None:
        """Seed default verified government job records if table is empty."""
        stmt = select(GovtJob).limit(1)
        res = await session.execute(stmt)
        existing = res.scalar_one_or_none()
        if existing is not None:
            return

        for data in GOVT_JOBS_SEED_DATA:
            job = GovtJob('''

new_seed_block = '''    @staticmethod
    async def seed_jobs_if_needed(session: AsyncSession, force: bool = False) -> None:
        """Seed default verified government job records or update when forced."""
        stmt = select(GovtJob)
        res = await session.execute(stmt)
        existing_jobs = {j.slug: j for j in res.scalars().all()}
        if not force and len(existing_jobs) >= 20:
            return

        for data in GOVT_JOBS_SEED_DATA:
            eff_status = compute_job_status(data["application_start_date"], data["application_end_date"], data.get("status", "active"))
            job = existing_jobs.get(data["slug"])
            if job:
                job.title = data["title"]
                job.organization = data["organization"]
                job.notification_number = data.get("notification_number")
                job.sector = data["sector"]
                job.category = data.get("category")
                job.is_technical = data["is_technical"]
                job.state = data["state"]
                job.vacancies = data.get("vacancies")
                job.vacancies_text = data["vacancies_text"]
                job.qualification = data["qualification"]
                job.min_qualification_level = data["min_qualification_level"]
                job.eligible_degrees_json = json.dumps(data["eligible_degrees"])
                job.eligible_branches_json = json.dumps(data["eligible_branches"])
                job.min_age = data["min_age"]
                job.max_age = data["max_age"]
                job.age_relaxation_rules_json = json.dumps(data["age_relaxation_rules"])
                job.application_fee_json = json.dumps(data["application_fee"])
                job.pay_scale = data["pay_scale"]
                job.status = eff_status
                job.notification_date = data["notification_date"]
                job.application_start_date = data["application_start_date"]
                job.application_end_date = data["application_end_date"]
                job.exam_date = data["exam_date"]
                job.admit_card_date = data.get("admit_card_date")
                job.official_notification_url = data["official_notification_url"]
                job.official_application_url = data["official_application_url"]
                job.official_source_name = data["official_source_name"]
                job.last_verified_date = data["last_verified_date"]
                job.selection_process_json = json.dumps(data["selection_process"])
                job.exam_pattern_json = json.dumps(data["exam_pattern"])
                job.syllabus_json = json.dumps(data["syllabus"])
                job.eligibility_notes = data.get("eligibility_notes")
                job.daily_prep_hours_recommended = data.get("daily_prep_hours_recommended", 4)
                continue

            job = GovtJob('''

if "existing_jobs = {j.slug" not in code:
    code = code.replace(old_seed_block, new_seed_block)

# 3. Update _to_summary
old_summary_fragment = '''            pay_scale=job.pay_scale,
            status=job.status,'''

new_summary_fragment = '''            notification_number=job.notification_number,
            category=job.category,
            pay_scale=job.pay_scale,
            status=compute_job_status(job.application_start_date, job.application_end_date, job.status),'''

if "notification_number=job.notification_number" not in code:
    code = code.replace(old_summary_fragment, new_summary_fragment)

# 4. Update list_jobs
old_list_return = '''        unique_sectors = sorted(list({j.sector for j in jobs}))

        return GovtJobListResponse(
            items=items,
            total=len(items),
            active_count=active_count,
            upcoming_count=upcoming_count,
            expired_count=expired_count,
            sectors=unique_sectors,
        )'''

new_list_return = '''        unique_sectors = sorted(list({j.sector for j in jobs if j.sector}))
        unique_categories = sorted(list({j.category for j in jobs if j.category}))

        return GovtJobListResponse(
            items=items,
            total=len(items),
            active_count=active_count,
            upcoming_count=upcoming_count,
            expired_count=expired_count,
            sectors=unique_sectors,
            categories=unique_categories,
            last_updated_at=datetime.now(timezone.utc).isoformat(),
        )'''

code = code.replace(old_list_return, new_list_return)

# Also ensure dynamic counting in list_jobs loop
old_loop = '''            if job.status == "active":
                active_count += 1
            elif job.status == "upcoming":
                upcoming_count += 1
            else:
                expired_count += 1

            items.append(GovtJobService._to_summary(job, action))'''

new_loop = '''            eff_status = compute_job_status(job.application_start_date, job.application_end_date, job.status)

            if eff_status == "active":
                active_count += 1
            elif eff_status == "upcoming":
                upcoming_count += 1
            else:
                expired_count += 1

            if status and status.lower() != "all":
                if eff_status != status.lower():
                    continue

            items.append(GovtJobService._to_summary(job, action))'''

if "eff_status = compute_job_status" not in code:
    code = code.replace(old_loop, new_loop)

# Remove the hardcoded SQL status condition so dynamic status works accurately
code = code.replace('''        if status and status.lower() != "all":
            conditions.append(GovtJob.status == status.lower())''', '''        # Dynamic status filtering handled in in-memory evaluation loop''')

with open(service_path, "w", encoding="utf-8") as f:
    f.write(code)

print("Patch applied successfully to govt_job_service.py!")
