#!/usr/bin/env python3
"""
Database initialization and seeding script for KrishiMitra
"""

import sys
import os
from pathlib import Path

# Add the parent directory to the Python path
sys.path.append(str(Path(__file__).parent.parent))

from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from app.core.config import settings
from app.core.database import Base
from app.models.user import User
from app.models.chat import ChatSession, ChatMessage
from app.models.agriculture import Crop, Disease, FarmingActivity
import bcrypt
from datetime import datetime, timedelta

def init_database():
    """Initialize database with tables"""
    print("🚀 Initializing database...")
    
    # Create engine
    engine = create_engine(settings.DATABASE_URL)
    
    # Create all tables
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created")
    
    return engine

def seed_data(engine):
    """Seed initial data"""
    print("🌱 Seeding initial data...")
    
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    
    try:
        # Create sample users
        users = [
            User(
                email="farmer1@example.com",
                full_name="Rajesh Kumar",
                phone_number="+919876543210",
                village="Mysore",
                district="Mysuru",
                state="Karnataka",
                farm_size=5.0,
                soil_type="red",
                primary_crop="rice",
                preferred_language="kn",
                is_active=True,
                is_verified=True,
                created_at=datetime.utcnow()
            ),
            User(
                email="farmer2@example.com",
                full_name="Suresh Patel",
                phone_number="+919876543211",
                village="Anand",
                district="Anand",
                state="Gujarat",
                farm_size=10.0,
                soil_type="black",
                primary_crop="cotton",
                preferred_language="hi",
                is_active=True,
                is_verified=True,
                created_at=datetime.utcnow()
            ),
            User(
                email="farmer3@example.com",
                full_name="Priya Sharma",
                phone_number="+919876543212",
                village="Coimbatore",
                district="Coimbatore",
                state="Tamil Nadu",
                farm_size=3.0,
                soil_type="loamy",
                primary_crop="tomato",
                preferred_language="ta",
                is_active=True,
                is_verified=True,
                created_at=datetime.utcnow()
            )
        ]
        
        # Hash passwords
        for user in users:
            user.hashed_password = bcrypt.hashpw("password123".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        
        db.add_all(users)
        db.commit()
        print(f"✅ Created {len(users)} sample users")
        
        # Create sample crops
        crops = [
            Crop(
                name="Rice",
                scientific_name="Oryza sativa",
                season="Kharif",
                water_requirement="High",
                soil_type="clay, loamy",
                temperature_range="20-35°C",
                growth_duration=120,
                yield_per_acre=2000,
                fertilizer_recommendation="NPK 60:40:40 kg/acre",
                pest_control="Neem oil, Carbofuran",
                created_at=datetime.utcnow()
            ),
            Crop(
                name="Wheat",
                scientific_name="Triticum aestivum",
                season="Rabi",
                water_requirement="Medium",
                soil_type="loamy, clay",
                temperature_range="15-25°C",
                growth_duration=140,
                yield_per_acre=2500,
                fertilizer_recommendation="NPK 120:60:40 kg/acre",
                pest_control="Chlorpyrifos, Imidacloprid",
                created_at=datetime.utcnow()
            ),
            Crop(
                name="Tomato",
                scientific_name="Solanum lycopersicum",
                season="All seasons",
                water_requirement="Medium",
                soil_type="sandy loam",
                temperature_range="20-30°C",
                growth_duration=90,
                yield_per_acre=15000,
                fertilizer_recommendation="NPK 100:50:50 kg/acre",
                pest_control="Neem oil, Spinosad",
                created_at=datetime.utcnow()
            ),
            Crop(
                name="Cotton",
                scientific_name="Gossypium hirsutum",
                season="Kharif",
                water_requirement="Low",
                soil_type="black, red",
                temperature_range="25-35°C",
                growth_duration=180,
                yield_per_acre=800,
                fertilizer_recommendation="NPK 80:40:40 kg/acre",
                pest_control="Acephate, Monocrotophos",
                created_at=datetime.utcnow()
            ),
            Crop(
                name="Maize",
                scientific_name="Zea mays",
                season="Kharif, Rabi",
                water_requirement="Medium",
                soil_type="well-drained loam",
                temperature_range="18-27°C",
                growth_duration=100,
                yield_per_acre=3000,
                fertilizer_recommendation="NPK 120:60:40 kg/acre",
                pest_control="Carbaryl, Endosulfan",
                created_at=datetime.utcnow()
            )
        ]
        
        db.add_all(crops)
        db.commit()
        print(f"✅ Created {len(crops)} sample crops")
        
        # Create sample diseases
        diseases = [
            Disease(
                crop_id=1,  # Rice
                name="Blast",
                scientific_name="Pyricularia oryzae",
                symptoms="Spindle-shaped lesions on leaves, neck blast on panicles",
                causes="High humidity, nitrogen excess",
                organic_treatment="Neem oil spray, resistant varieties",
                chemical_treatment="Tricyclazole, Isoprothiolane",
                prevention="Proper spacing, balanced fertilization",
                severity="High",
                created_at=datetime.utcnow()
            ),
            Disease(
                crop_id=1,  # Rice
                name="Bacterial Blight",
                scientific_name="Xanthomonas oryzae",
                symptoms="Water-soaked lesions turning yellow, wilting",
                causes="Contaminated seeds, rain splash",
                organic_treatment="Copper-based fungicides",
                chemical_treatment="Streptomycin, Kasugamycin",
                prevention="Seed treatment, field sanitation",
                severity="Medium",
                created_at=datetime.utcnow()
            ),
            Disease(
                crop_id=3,  # Tomato
                name="Early Blight",
                scientific_name="Alternaria solani",
                symptoms="Dark spots with concentric rings on leaves",
                causes="Warm humid weather",
                organic_treatment="Copper fungicide, neem oil",
                chemical_treatment="Chlorothalonil, Mancozeb",
                prevention="Crop rotation, proper spacing",
                severity="Medium",
                created_at=datetime.utcnow()
            ),
            Disease(
                crop_id=3,  # Tomato
                name="Late Blight",
                scientific_name="Phytophthora infestans",
                symptoms="Water-soaked spots turning brown, white mold",
                causes="Cool wet conditions",
                organic_treatment="Baking soda spray",
                chemical_treatment="Metalaxyl, Cymoxanil",
                prevention="Avoid overhead irrigation",
                severity="High",
                created_at=datetime.utcnow()
            )
        ]
        
        db.add_all(diseases)
        db.commit()
        print(f"✅ Created {len(diseases)} sample diseases")
        
        # Create sample chat sessions
        chat_sessions = [
            ChatSession(
                user_id=1,
                session_id="session_001",
                title="Rice cultivation advice",
                crop_type="rice",
                soil_type="red",
                location="Mysore, Karnataka",
                language="kn",
                is_active=True,
                created_at=datetime.utcnow() - timedelta(days=2),
                updated_at=datetime.utcnow() - timedelta(days=1)
            ),
            ChatSession(
                user_id=1,
                session_id="session_002",
                title="Weather forecast query",
                crop_type="rice",
                soil_type="red",
                location="Mysore, Karnataka",
                language="kn",
                is_active=True,
                created_at=datetime.utcnow() - timedelta(days=1),
                updated_at=datetime.utcnow()
            )
        ]
        
        db.add_all(chat_sessions)
        db.commit()
        print(f"✅ Created {len(chat_sessions)} sample chat sessions")
        
        # Create sample chat messages
        chat_messages = [
            ChatMessage(
                session_id=1,
                role="user",
                content="What fertilizer should I use for my rice crop?",
                created_at=datetime.utcnow() - timedelta(days=2, hours=3)
            ),
            ChatMessage(
                session_id=1,
                role="assistant",
                content="For rice crops, I recommend NPK fertilizer in the ratio 60:40:40 kg per acre. Apply 50% as basal dose during planting and the remaining in two splits at tillering and panicle initiation stages.",
                created_at=datetime.utcnow() - timedelta(days=2, hours=2, minutes=30)
            ),
            ChatMessage(
                session_id=2,
                role="user",
                content="Will it rain tomorrow in Mysore?",
                created_at=datetime.utcnow() - timedelta(hours=2)
            ),
            ChatMessage(
                session_id=2,
                role="assistant",
                content="According to the forecast, there's a 70% chance of rain tomorrow in Mysore with expected rainfall of 15-20mm. This would be good for your rice crop, but avoid pesticide spraying today.",
                created_at=datetime.utcnow() - timedelta(hours=1, minutes=45)
            )
        ]
        
        db.add_all(chat_messages)
        db.commit()
        print(f"✅ Created {len(chat_messages)} sample chat messages")
        
        # Create sample farming activities
        farming_activities = [
            FarmingActivity(
                user_id=1,
                crop_id=1,
                activity_type="sowing",
                activity_date=datetime.utcnow().date() + timedelta(days=5),
                description="Sow rice seeds in prepared field",
                status="pending",
                priority="high",
                created_at=datetime.utcnow()
            ),
            FarmingActivity(
                user_id=1,
                crop_id=1,
                activity_type="fertilizer",
                activity_date=datetime.utcnow().date() + timedelta(days=30),
                description="Apply first dose of nitrogen fertilizer",
                status="pending",
                priority="medium",
                created_at=datetime.utcnow()
            ),
            FarmingActivity(
                user_id=2,
                crop_id=4,
                activity_type="harvesting",
                activity_date=datetime.utcnow().date() + timedelta(days=15),
                description="Harvest cotton crop",
                status="pending",
                priority="high",
                created_at=datetime.utcnow()
            )
        ]
        
        db.add_all(farming_activities)
        db.commit()
        print(f"✅ Created {len(farming_activities)} sample farming activities")
        
        print("🎉 Database seeding completed successfully!")
        
    except Exception as e:
        db.rollback()
        print(f"❌ Error seeding data: {e}")
        raise
    finally:
        db.close()

def main():
    """Main function to initialize and seed database"""
    try:
        # Initialize database
        engine = init_database()
        
        # Seed data
        seed_data(engine)
        
        print("\n📊 Database Summary:")
        print("   - Users: 3 sample farmers")
        print("   - Crops: 5 major crops")
        print("   - Diseases: 4 common diseases")
        print("   - Chat sessions: 2 sample conversations")
        print("   - Farming activities: 3 scheduled tasks")
        print("\n✅ Database setup complete!")
        
    except Exception as e:
        print(f"❌ Database setup failed: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()