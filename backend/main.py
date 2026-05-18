from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import uvicorn

from app.core.config import settings
from app.core.database import init_db
from app.api import auth, chat, weather, crops, market, disease, activities


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan context manager for startup and shutdown events"""
    # Startup
    print("🚀 Starting KrishiMitra API...")
    print(f"📊 Database URL: {settings.DATABASE_URL[:30]}...")
    print(f"🌐 CORS Origins: {settings.CORS_ORIGINS}")
    
    # Initialize database
    try:
        init_db()
        print("✅ Database initialized successfully")
    except Exception as e:
        print(f"❌ Database initialization failed: {e}")
    
    yield
    
    # Shutdown
    print("👋 Shutting down KrishiMitra API...")


# Create FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.VERSION,
    description="AI-powered Farmer Advisory Copilot - Intelligent agricultural assistance for farmers",
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for uploaded images
app.mount("/static", StaticFiles(directory="static"), name="static")

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(chat.router, prefix="/api/chat", tags=["AI Chat"])
app.include_router(weather.router, prefix="/api/weather", tags=["Weather"])
app.include_router(crops.router, prefix="/api/crops", tags=["Crops"])
app.include_router(market.router, prefix="/api/market", tags=["Market"])
app.include_router(disease.router, prefix="/api/disease", tags=["Disease Detection"])
app.include_router(activities.router, prefix="/api/activities", tags=["Farming Activities"])


@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "Welcome to KrishiMitra API 🌾",
        "version": settings.VERSION,
        "docs": "/docs" if settings.DEBUG else None,
        "endpoints": {
            "auth": "/api/auth",
            "chat": "/api/chat",
            "weather": "/api/weather",
            "crops": "/api/crops",
            "market": "/api/market",
            "disease": "/api/disease",
            "activities": "/api/activities"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
        "timestamp": "2026-05-18T11:15:00Z"
    }


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG,
        log_level="info" if settings.DEBUG else "warning"
    )