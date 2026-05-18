from pydantic import BaseModel, EmailStr, Field, validator
from typing import Optional, List
from datetime import datetime
from enum import Enum


class UserRole(str, Enum):
    FARMER = "farmer"
    ADMIN = "admin"
    EXPERT = "expert"


class Language(str, Enum):
    ENGLISH = "en"
    KANNADA = "kn"
    HINDI = "hi"
    TAMIL = "ta"
    TELUGU = "te"
    MARATHI = "mr"


class SoilType(str, Enum):
    CLAY = "clay"
    SANDY = "sandy"
    LOAMY = "loamy"
    RED = "red"
    BLACK = "black"
    ALLUVIAL = "alluvial"
    LATERITE = "laterite"


class UserBase(BaseModel):
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=15)
    full_name: str = Field(..., min_length=2, max_length=255)
    
    # Location
    village: str = Field(..., min_length=2, max_length=100)
    district: str = Field(..., min_length=2, max_length=100)
    state: str = Field(..., min_length=2, max_length=100)
    pincode: str = Field(..., min_length=6, max_length=10)
    
    # Farm details
    farm_size: float = Field(..., gt=0, description="Farm size in acres")
    soil_type: SoilType
    primary_crop: Optional[str] = None
    secondary_crops: Optional[List[str]] = None
    
    # Preferences
    preferred_language: Language = Language.ENGLISH
    farming_experience: Optional[int] = Field(None, ge=0, le=100)
    irrigation_type: Optional[str] = None


class UserCreate(UserBase):
    password: str = Field(..., min_length=8, max_length=100)


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    profile_picture: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None
    farm_size: Optional[float] = None
    soil_type: Optional[SoilType] = None
    primary_crop: Optional[str] = None
    secondary_crops: Optional[List[str]] = None
    preferred_language: Optional[Language] = None
    farming_experience: Optional[int] = None
    irrigation_type: Optional[str] = None
    voice_assistant_enabled: Optional[bool] = None
    receive_notifications: Optional[bool] = None


class UserLogin(BaseModel):
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    password: str = Field(..., min_length=8)
    
    @validator('email', 'phone')
    def check_credentials(cls, v, values):
        if not values.get('email') and not values.get('phone'):
            raise ValueError('Either email or phone must be provided')
        return v


class UserResponse(UserBase):
    id: int
    role: UserRole
    is_active: bool
    is_verified: bool
    voice_assistant_enabled: bool
    receive_notifications: bool
    created_at: datetime
    updated_at: Optional[datetime]
    last_login: Optional[datetime]
    
    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: int
    email: str
    role: UserRole


class PasswordResetRequest(BaseModel):
    email: EmailStr


class PasswordReset(BaseModel):
    token: str
    new_password: str = Field(..., min_length=8, max_length=100)


class ChangePassword(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=8, max_length=100)