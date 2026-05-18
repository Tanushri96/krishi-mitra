from sqlalchemy import Column, Integer, String, DateTime, Boolean, Float, Text, Enum
from sqlalchemy.sql import func
from sqlalchemy.dialects.postgresql import ENUM as PGEnum
import enum
from ..core.database import Base


class UserRole(str, enum.Enum):
    FARMER = "farmer"
    ADMIN = "admin"
    EXPERT = "expert"


class Language(str, enum.Enum):
    ENGLISH = "en"
    KANNADA = "kn"
    HINDI = "hi"
    TAMIL = "ta"
    TELUGU = "te"
    MARATHI = "mr"


class SoilType(str, enum.Enum):
    CLAY = "clay"
    SANDY = "sandy"
    LOAMY = "loamy"
    RED = "red"
    BLACK = "black"
    ALLUVIAL = "alluvial"
    LATERITE = "laterite"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    phone = Column(String(20), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    
    # Personal Information
    full_name = Column(String(255), nullable=False)
    profile_picture = Column(String(500), nullable=True)
    
    # Location
    village = Column(String(100), nullable=False)
    district = Column(String(100), nullable=False)
    state = Column(String(100), nullable=False)
    pincode = Column(String(10), nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    
    # Farm Details
    farm_size = Column(Float, nullable=False)  # in acres
    soil_type = Column(PGEnum(SoilType, name="soil_type_enum"), nullable=False)
    primary_crop = Column(String(100), nullable=True)
    secondary_crops = Column(Text, nullable=True)  # JSON string of crops
    
    # Preferences
    preferred_language = Column(PGEnum(Language, name="language_enum"), default=Language.ENGLISH)
    role = Column(PGEnum(UserRole, name="user_role_enum"), default=UserRole.FARMER)
    
    # Settings
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    receive_notifications = Column(Boolean, default=True)
    voice_assistant_enabled = Column(Boolean, default=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    last_login = Column(DateTime(timezone=True), nullable=True)
    
    # Additional Info
    farming_experience = Column(Integer, nullable=True)  # in years
    annual_income = Column(Float, nullable=True)
    irrigation_type = Column(String(50), nullable=True)  # drip, sprinkler, flood, etc.
    
    def __repr__(self):
        return f"<User(id={self.id}, email={self.email}, name={self.full_name})>"