import asyncio
import json
import uuid
import httpx

BASE_URL = "http://localhost:8001/api/v1"

async def test_assignments_endpoints():
    async with httpx.AsyncClient(base_url=BASE_URL, timeout=15.0) as client:
        # 1. Test listing assignments
        res = await client.get("/assignments/")
        print("GET /assignments/ status:", res.status_code)
        assert res.status_code == 200, f"Failed: {res.text}"
        assignments = res.json()
        print(f"Total assignments retrieved: {len(assignments)}")
        assert len(assignments) >= 120

        # 2. Test filtering by course
        res_py = await client.get("/assignments/?course_slug=python-programming")
        assert res_py.status_code == 200
        py_assigns = res_py.json()
        print(f"Python assignments count: {len(py_assigns)}")
        assert len(py_assigns) == 3
        diffs = {a["difficulty"] for a in py_assigns}
        assert diffs == {"beginner", "intermediate", "advanced"}

        # 3. Test filtering by difficulty
        res_diff = await client.get("/assignments/?difficulty=advanced")
        assert res_diff.status_code == 200
        adv_assigns = res_diff.json()
        print(f"Advanced assignments count: {len(adv_assigns)}")
        assert len(adv_assigns) == 43

        # 4. Test detail endpoint
        py_beg = py_assigns[0]
        res_det = await client.get(f"/assignments/{py_beg['id']}")
        assert res_det.status_code == 200
        det = res_det.json()
        print("Detail Title:", det["title"])
        assert "learning_objectives" in det
        assert "hints" in det

        print("All assignment listing and filter tests passed!")

if __name__ == "__main__":
    asyncio.run(test_assignments_endpoints())
