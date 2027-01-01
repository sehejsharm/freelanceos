from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    cors_origins: str = "*"
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
app = FastAPI(title="FreelanceOS API", version="0.1.0", docs_url="/docs")

origins = [origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins if origins != ["*"] else ["*"],
    allow_credentials=origins != ["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "name": "FreelanceOS API",
        "status": "online",
        "health": "/health",
        "api": "/api/v1",
        "documentation": "/docs",
    }

@app.get("/health")
async def health():
    return {"status": "ok", "service": "freelanceos-api", "version": app.version}

@app.get("/api/v1")
async def api_info():
    return {
        "name": "FreelanceOS API",
        "version": app.version,
        "capabilities": ["prospect-workflow", "research", "outreach-drafts", "qualification", "founder-handoff"],
        "outbound_sending_enabled": False,
    }
