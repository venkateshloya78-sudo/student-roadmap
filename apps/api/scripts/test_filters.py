import urllib.request
import json

def test(url, label):
    data = json.loads(urllib.request.urlopen(url).read())
    print(f"{label}: count={len(data['items'])}, slugs={[j['slug'] for j in data['items'][:3]]}")

test("http://localhost:8001/api/v1/govt-jobs?status=active", "Status Active")
test("http://localhost:8001/api/v1/govt-jobs?status=upcoming", "Status Upcoming")
test("http://localhost:8001/api/v1/govt-jobs?status=expired", "Status Expired")
test("http://localhost:8001/api/v1/govt-jobs?state=Telangana", "State Telangana")
test("http://localhost:8001/api/v1/govt-jobs?sector=banking", "Sector Banking")
test("http://localhost:8001/api/v1/govt-jobs?qualification=10th", "Qual 10th")
test("http://localhost:8001/api/v1/govt-jobs?search=Police", "Search Police")
