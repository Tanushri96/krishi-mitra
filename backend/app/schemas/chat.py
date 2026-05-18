from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum


class ChatMessageRole(str, Enum):
    USER = "user"
    ASSISTANT = "assistant"
    SYSTEM = "system"


class ChatSessionCreate(BaseModel):
    title: Optional[str] = None
    crop_type: Optional[str] = None
    soil_type: Optional[str] = None
    location: Optional[str] = None
    language: Optional[str] = "en"


class ChatSessionResponse(BaseModel):
    id: int
    session_id: str
    user_id: int
    title: Optional[str]
    crop_type: Optional[str]
    soil_type: Optional[str]
    location: Optional[str]
    language: str
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime]
    
    class Config:
        from_attributes = True


class ChatMessageCreate(BaseModel):
    session_id: Optional[str] = None
    role: ChatMessageRole
    content: str
    context: Optional[Dict[str, Any]] = None


class ChatMessageResponse(BaseModel):
    id: int
    session_id: int
    role: str
    content: str
    translated_content: Optional[str]
    model_used: Optional[str]
    tokens_used: Optional[int]
    response_time: Optional[float]
    context_data: Optional[Dict[str, Any]]
    created_at: datetime
    
    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    session_id: Optional[str] = None
    context: Optional[Dict[str, Any]] = None


class ChatResponse(BaseModel):
    session_id: str
    message: str
    translated_message: Optional[str]
    suggestions: List[str]
    context: Optional[Dict[str, Any]]
    timestamp: Optional[str]


class CropRecommendationRequest(BaseModel):
    soil_type: str
    season: str
    region: str
    water_availability: str = "medium"


class CropRecommendationResponse(BaseModel):
    recommended_crops: List[str]
    soil_type: str
    season: str
    region: str
    water_requirement: str
    reasoning: str
    considerations: List[str]


class DiseaseAdviceRequest(BaseModel):
    crop: str
    symptoms: List[str]
    image_url: Optional[str] = None


class DiseaseAdviceResponse(BaseModel):
    likely_diseases: List[str]
    symptoms: List[str]
    organic_treatment: List[str]
    chemical_treatment: List[str]
    prevention: List[str]
    severity: str
    action_required: str


class WebSocketMessage(BaseModel):
    type: str
    session_id: str
    message: Optional[str] = None
    data: Optional[Dict[str, Any]] = None


class ChatHistoryResponse(BaseModel):
    sessions: List[ChatSessionResponse]
    total_sessions: int
    total_messages: int


class VoiceChatRequest(BaseModel):
    audio_url: str
    session_id: Optional[str] = None
    language: str = "en"


class VoiceChatResponse(BaseModel):
    text: str
    audio_url: Optional[str]
    session_id: str
    message: str
    suggestions: List[str]