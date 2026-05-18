from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session
import secrets
import string

from app.core.config import settings
from app.models.user import User
from app.schemas.user import UserCreate


# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    """Hash a password using bcrypt"""
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash"""
    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create JWT access token"""
    to_encode = data.copy()
    
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire, "type": "access"})
    encoded_jwt = jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
    return encoded_jwt


def create_refresh_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create JWT refresh token"""
    to_encode = data.copy()
    
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    
    to_encode.update({"exp": expire, "type": "refresh"})
    encoded_jwt = jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
    return encoded_jwt


def verify_token(token: str) -> Optional[dict]:
    """Verify JWT token and return payload"""
    try:
        payload = jwt.decode(token, settings.JWT_SECRET_KEY, algorithms=[settings.JWT_ALGORITHM])
        return payload
    except JWTError:
        return None


def create_user(db: Session, user_data: UserCreate) -> User:
    """Create a new user in the database"""
    # Hash password
    hashed_password = hash_password(user_data.password)
    
    # Create user object
    user = User(
        email=user_data.email,
        phone=user_data.phone,
        password_hash=hashed_password,
        full_name=user_data.full_name,
        village=user_data.village,
        district=user_data.district,
        state=user_data.state,
        pincode=user_data.pincode,
        farm_size=user_data.farm_size,
        soil_type=user_data.soil_type.value,
        primary_crop=user_data.primary_crop,
        secondary_crops=str(user_data.secondary_crops) if user_data.secondary_crops else None,
        preferred_language=user_data.preferred_language.value,
        farming_experience=user_data.farming_experience,
        irrigation_type=user_data.irrigation_type,
        is_verified=False,
        receive_notifications=True,
        voice_assistant_enabled=False
    )
    
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate_user(db: Session, username: str, password: str) -> Optional[User]:
    """Authenticate user by email/phone and password"""
    # Try to find user by email or phone
    user = db.query(User).filter(
        (User.email == username) | (User.phone == username)
    ).first()
    
    if not user:
        return None
    
    if not verify_password(password, user.password_hash):
        return None
    
    return user


def generate_verification_token() -> str:
    """Generate a random verification token"""
    alphabet = string.ascii_letters + string.digits
    return ''.join(secrets.choice(alphabet) for _ in range(32))


async def send_verification_email(email: str, name: str) -> bool:
    """Send verification email to user"""
    # In production, implement email sending
    # For now, just print to console
    print(f"📧 Verification email sent to {email} for user {name}")
    return True


async def send_password_reset_email(email: str, name: str) -> bool:
    """Send password reset email to user"""
    # In production, implement email sending
    # For now, just print to console
    print(f"📧 Password reset email sent to {email} for user {name}")
    return True


def get_user_by_id(db: Session, user_id: int) -> Optional[User]:
    """Get user by ID"""
    return db.query(User).filter(User.id == user_id).first()


def get_user_by_email(db: Session, email: str) -> Optional[User]:
    """Get user by email"""
    return db.query(User).filter(User.email == email).first()


def update_user_last_login(db: Session, user_id: int) -> None:
    """Update user's last login timestamp"""
    user = db.query(User).filter(User.id == user_id).first()
    if user:
        user.last_login = datetime.utcnow()
        db.commit()