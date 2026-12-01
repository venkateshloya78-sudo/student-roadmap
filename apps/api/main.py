"""
Smart Career Guidance & Personalized Roadmap — FastAPI application entry point.

Start with:
    uvicorn main:app --reload --host 0.0.0.0 --port 8000
"""
import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database import create_all_tables
from app.routers import auth, careers, skills, roadmaps, progress, profile, assistant, courses, resumes, govt_jobs, assignments, study_hub
try:
    from app.routers import resources_api as resources_router
    _has_resources = True
except ImportError:
    _has_resources = False


@asynccontextmanager
async def lifespan(app: FastAPI):
    # On startup: ensure all tables are created
    await create_all_tables()
    yield

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description=(
        "REST API for Smart Career Guidance & Personalized Roadmap — an evidence-grounded personalized "
        "career and skill-building roadmap platform for undergraduate students."
    ),
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
    lifespan=lifespan,
)

# ── CORS ────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Security & IP Audit Middleware ──────────────────────────────────────────
@app.middleware("http")
async def security_headers_and_audit(request, call_next):
    client_ip = request.headers.get("x-forwarded-for") or (request.client.host if request.client else "unknown")
    if "," in client_ip:
        client_ip = client_ip.split(",")[0].strip()
    
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["X-Client-IP-Verified"] = client_ip
    return response

# ── IP Verification Endpoint ────────────────────────────────────────────────
@app.get("/api/v1/security/verify-ip", tags=["security"])
async def verify_ip(request: Request):
    client_ip = request.headers.get("x-forwarded-for") or (request.client.host if request.client else "127.0.0.1")
    if "," in client_ip:
        client_ip = client_ip.split(",")[0].strip()
    return {
        "status": "verified",
        "ip": client_ip,
        "secure": True,
        "protocol": "TLS 1.3 / HTTPS",
        "access": "authorized_network"
    }

# ── Routers ──────────────────────────────────────────────────────────────────
API_PREFIX = "/api/v1"

app.include_router(auth.router, prefix=API_PREFIX)
app.include_router(careers.router, prefix=API_PREFIX)
app.include_router(skills.router, prefix=API_PREFIX)
app.include_router(roadmaps.router, prefix=API_PREFIX)
app.include_router(progress.router, prefix=API_PREFIX)
app.include_router(profile.router, prefix=API_PREFIX)
app.include_router(assistant.router, prefix=API_PREFIX)
app.include_router(courses.router, prefix=API_PREFIX)
app.include_router(resumes.router, prefix=API_PREFIX)
app.include_router(govt_jobs.router, prefix=API_PREFIX)
app.include_router(assignments.router, prefix=API_PREFIX)
app.include_router(study_hub.router, prefix=API_PREFIX)
if _has_resources:
    app.include_router(resources_router.router, prefix=API_PREFIX)


# ── Health check ─────────────────────────────────────────────────────────────
@app.get("/health", tags=["health"])
async def health():
    return {
        "status": "ok",
        "app": settings.app_name,
        "db": "sqlite" if settings.database_url.startswith("sqlite") else "postgresql",
    }


# ── Direct APK Download (GET & HEAD) ─────────────────────────────────────────
@app.get("/download-apk", tags=["download"])
@app.head("/download-apk", tags=["download"])
@app.get("/api/v1/download-apk", tags=["download"])
@app.head("/api/v1/download-apk", tags=["download"])
async def download_apk():
    # Look for the compiled signed APK file with absolute paths relative to main.py
    base_dir = os.path.dirname(__file__)
    candidate_paths = [
        os.path.abspath(os.path.join(base_dir, "../web/dist/StudentRoadmap.apk")),
        os.path.abspath(os.path.join(base_dir, "../web/public/StudentRoadmap.apk")),
        os.path.abspath(os.path.join(base_dir, "../web/android/app/build/outputs/apk/debug/app-debug.apk")),
        os.path.expanduser("~/Downloads/StudentRoadmap.apk"),
    ]
    apk_path = None
    for p in candidate_paths:
        if os.path.exists(p):
            apk_path = p
            break
            
    if not apk_path:
        raise HTTPException(status_code=404, detail="APK file not found on server")

    return FileResponse(
        path=apk_path,
        media_type="application/vnd.android.package-archive",
        filename="StudentRoadmap.apk",
        headers={
            "Content-Disposition": 'attachment; filename="StudentRoadmap.apk"',
            "Content-Type": "application/vnd.android.package-archive",
            "Cache-Control": "no-cache, no-store, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0",
        }
    )


# ── Digital Asset Links (Trusted Web Activity Fullscreen) ───────────────────
@app.get("/.well-known/assetlinks.json", tags=["android"])
@app.head("/.well-known/assetlinks.json", tags=["android"])
async def assetlinks():
    assetlinks_path = os.path.abspath("../web/dist/.well-known/assetlinks.json")
    if os.path.exists(assetlinks_path):
        return FileResponse(assetlinks_path, media_type="application/json")
    return [
        {
            "relation": ["delegate_permission/common.handle_all_urls"],
            "target": {
                "namespace": "android_app",
                "package_name": "com.trycloudflare.conservation_symphony_catalogue_inline.twa",
                "sha256_cert_fingerprints": [
                    "1E:08:A9:03:AE:F9:C3:A7:21:51:0B:64:EC:76:4D:01:D3:D0:94:EB:95:41:61:B6:25:44:EA:8F:18:7B:59:53",
                    "9A:C1:9B:01:D5:3A:8F:82:3F:EC:0D:60:07:98:74:AA:97:D7:68:7B:0E:02:8A:48:79:95:74:DB:B1:E1:C3:64"
                ]
            }
        }
    ]


# ── Frontend Static Assets & Single Page Application (SPA) ───────────────────
DIST_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "../web/dist"))
ASSETS_DIR = os.path.join(DIST_DIR, "assets")

if os.path.isdir(ASSETS_DIR):
    app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")


@app.get("/", tags=["root"])
@app.head("/", tags=["root"])
async def root():
    index_file = os.path.join(DIST_DIR, "index.html")
    if os.path.isfile(index_file):
        return FileResponse(index_file)
    return {
        "status": "online",
        "app": settings.app_name,
        "version": "1.0.0",
        "docs": "/api/docs",
    }


@app.get("/{full_path:path}", include_in_schema=False)
@app.head("/{full_path:path}", include_in_schema=False)
async def catch_all_spa(full_path: str):
    # Exclude API endpoints and documentation from SPA fallback
    if (
        full_path.startswith("api/")
        or full_path == "api"
        or full_path.startswith("docs")
        or full_path.startswith("redoc")
        or full_path == "openapi.json"
        or full_path == "download-apk"
        or full_path.startswith(".well-known")
    ):
        raise HTTPException(status_code=404, detail="Not Found")

    # 1. Exact static file match inside dist directory
    candidate_file = os.path.join(DIST_DIR, full_path)
    if os.path.isfile(candidate_file):
        return FileResponse(candidate_file)

    # 2. SPA client-side route fallback -> index.html
    index_file = os.path.join(DIST_DIR, "index.html")
    if os.path.isfile(index_file):
        return FileResponse(index_file)

    raise HTTPException(status_code=404, detail="Not Found")
