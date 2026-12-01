"""
Test suite for Government Jobs & Exam Guidance endpoints
"""
import asyncio
import httpx
from fastapi import FastAPI
from app.database import create_all_tables, AsyncSessionLocal
from app.services.govt_job_service import GovtJobService
from app.schemas.govt_job import GovtJobRecommendationRequest
import main

async def run_tests():
    print(">>> 1. Creating DB tables...")
    await create_all_tables()

    print(">>> 2. Seeding government job data...")
    async with AsyncSessionLocal() as session:
        await GovtJobService.seed_jobs_if_needed(session)
        jobs_res = await GovtJobService.list_jobs(session)
        print(f"    Total jobs in DB: {jobs_res.total}, Active: {jobs_res.active_count}")
        assert jobs_res.total >= 8, f"Expected at least 8 jobs, got {jobs_res.total}"

    print(">>> 3. Testing API endpoints via TestClient / ASGITransport...")
    transport = httpx.ASGITransport(app=main.app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        # Test 3.1: List jobs
        r = await client.get("/api/v1/govt-jobs")
        assert r.status_code == 200, f"List jobs failed: {r.status_code} {r.text}"
        data = r.json()
        print(f"    GET /api/v1/govt-jobs -> Status {r.status_code}, Items: {len(data['items'])}")

        # Test 3.2: Filter by sector
        r_banking = await client.get("/api/v1/govt-jobs?sector=banking")
        assert r_banking.status_code == 200
        banking_items = r_banking.json()['items']
        print(f"    GET /api/v1/govt-jobs?sector=banking -> Items: {len(banking_items)}")
        assert all(b['sector'] == 'banking' for b in banking_items)

        # Test 3.3: Filter by technical
        r_tech = await client.get("/api/v1/govt-jobs?is_technical=true")
        assert r_tech.status_code == 200
        tech_items = r_tech.json()['items']
        print(f"    GET /api/v1/govt-jobs?is_technical=true -> Items: {len(tech_items)}")
        assert all(t['is_technical'] is True for t in tech_items)

        # Test 3.4: Get job detail by slug
        slug = "upsc-cse-2025"
        r_detail = await client.get(f"/api/v1/govt-jobs/{slug}")
        assert r_detail.status_code == 200
        detail = r_detail.json()
        print(f"    GET /api/v1/govt-jobs/{slug} -> Title: {detail['title']}, Vacancies: {detail['vacancies']}")
        assert detail['organization'] == "Union Public Service Commission (UPSC)"
        assert len(detail['selection_process']) >= 3
        assert "GS Paper I" in detail['syllabus']

        # Test 3.5: Recommendations
        rec_payload = {
            "highest_qualification": "B.Tech / B.E (Engineering)",
            "degree_and_branch": "Computer Science & Engineering",
            "age": 23,
            "state": "Telangana",
            "category": "OBC - Non Creamy Layer (OBC-NCL)",
            "preferred_sector": "all",
            "technical_preference": "both",
            "daily_prep_time_hours": 4
        }
        r_recs = await client.post("/api/v1/govt-jobs/recommendations", json=rec_payload)
        assert r_recs.status_code == 200, f"Recs failed: {r_recs.text}"
        recs_data = r_recs.json()
        print(f"    POST /api/v1/govt-jobs/recommendations -> Returned {len(recs_data['recommendations'])} matches")
        top_match = recs_data['recommendations'][0]
        print(f"    Top Match: {top_match['job']['title']} ({top_match['match_score']}%, {top_match['recommendation_tier']})")
        assert len(top_match['relevance_reasons']) > 0
        assert len(top_match['eligibility_checkpoints']) > 0

        # Test 3.6: Exam Prep Materials
        r_prep = await client.get(f"/api/v1/govt-jobs/{slug}/prep-materials")
        assert r_prep.status_code == 200, f"Prep failed: {r_prep.text}"
        prep_data = r_prep.json()
        print(f"    GET /api/v1/govt-jobs/{slug}/prep-materials -> Syllabus keys: {list(prep_data['syllabus'].keys())}")
        print(f"    30-Day Plan days count: {len(prep_data['study_plans']['30_day'])}")
        print(f"    Practice questions count: {len(prep_data['practice_questions'])}")
        print(f"    Mock tests count: {len(prep_data['mock_tests'])}")
        print(f"    Previous Year Papers count: {len(prep_data['previous_year_papers'])}")
        assert len(prep_data['study_plans']['30_day']) == 30
        assert len(prep_data['study_plans']['60_day']) == 60
        assert len(prep_data['study_plans']['90_day']) == 90
        assert len(prep_data['practice_questions']) > 0

    print(">>> ALL TESTS PASSED SUCCESSFULLY! ALL 9 FEATURES FUNCTIONAL!")

if __name__ == "__main__":
    asyncio.run(run_tests())
