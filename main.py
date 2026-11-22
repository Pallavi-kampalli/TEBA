"""
Telangana Electricity Bill Assistant (TEBA)
Challenge 13 — Personalised Billing Assistance (Energy Department, Telangana)
Main Application Server (Serving FastAPI REST API & Dynamic React Frontend)
"""

import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from backend.routes import router as api_router

app = FastAPI(
    title="Telangana Electricity Bill Assistant (TEBA)",
    description="Telugu-first intelligent assistant for explaining charges, diagnosing bill changes, and anticipating consumption.",
    version="0.1.0"
)

# Enable CORS for local dev servers
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount REST API Routes
app.include_router(api_router)

BASE_DIR = os.path.dirname(__file__)
FRONTEND_DIST = os.path.join(BASE_DIR, "frontend", "dist")
STATIC_DIR = os.path.join(BASE_DIR, "static")

# Mount built React assets if available, else fallback to static
if os.path.exists(FRONTEND_DIST) and os.path.exists(os.path.join(FRONTEND_DIST, "assets")):
    app.mount("/assets", StaticFiles(directory=os.path.join(FRONTEND_DIST, "assets")), name="assets")

if os.path.exists(STATIC_DIR):
    app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/")
def read_root():
    # Prefer built React frontend if available
    dist_index = os.path.join(FRONTEND_DIST, "index.html")
    if os.path.exists(dist_index):
        return FileResponse(dist_index)
    
    # Fallback to static
    static_index = os.path.join(STATIC_DIR, "index.html")
    if os.path.exists(static_index):
        return FileResponse(static_index)
        
    return {"message": "Telangana Electricity Bill Assistant API is running."}


# Catch-all for React client-side routing
@app.get("/{full_path:path}")
def catch_all(full_path: str):
    if full_path.startswith("api"):
        return {"error": "API route not found"}
    dist_index = os.path.join(FRONTEND_DIST, "index.html")
    if os.path.exists(dist_index):
        return FileResponse(dist_index)
    static_index = os.path.join(STATIC_DIR, "index.html")
    if os.path.exists(static_index):
        return FileResponse(static_index)
    return {"message": "Resource not found"}


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    host = os.environ.get("HOST", "0.0.0.0")
    print(f"⚡ Starting Telangana Electricity Bill Assistant (TEBA) on {host}:{port}...")
    uvicorn.run("main:app", host=host, port=port, reload=False)
