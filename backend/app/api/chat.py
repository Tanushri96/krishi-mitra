from fastapi import APIRouter, Depends, HTTPException, status, WebSocket, WebSocketDisconnect
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from typing import List, Optional
import json
import uuid
from datetime import datetime

from app.core.database import get_db
from app.models.user import User
from app.models.chat import ChatSession, ChatMessage
from app.schemas.chat import (
    ChatMessageCreate, ChatMessageResponse, ChatSessionCreate,
    ChatSessionResponse, ChatRequest, ChatResponse
)
from app.services.ai_chat import ai_chat_service
from app.services.auth import verify_token, get_user_by_id

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


# WebSocket connection manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: dict = {}

    async def connect(self, websocket: WebSocket, session_id: str):
        await websocket.accept()
        self.active_connections[session_id] = websocket

    def disconnect(self, session_id: str):
        if session_id in self.active_connections:
            del self.active_connections[session_id]

    async def send_message(self, message: dict, session_id: str):
        if session_id in self.active_connections:
            await self.active_connections[session_id].send_json(message)


manager = ConnectionManager()


@router.post("/sessions", response_model=ChatSessionResponse)
async def create_chat_session(
    session_data: ChatSessionCreate,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Create a new chat session"""
    try:
        # Verify token and get user
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        # Create session
        session = ChatSession(
            user_id=user.id,
            session_id=str(uuid.uuid4()),
            title=session_data.title or f"Chat {datetime.utcnow().strftime('%Y-%m-%d %H:%M')}",
            crop_type=session_data.crop_type,
            soil_type=session_data.soil_type,
            location=session_data.location,
            language=session_data.language or user.preferred_language
        )
        
        db.add(session)
        db.commit()
        db.refresh(session)
        
        return session
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create chat session: {str(e)}"
        )


@router.get("/sessions", response_model=List[ChatSessionResponse])
async def get_chat_sessions(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get all chat sessions for current user"""
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        sessions = db.query(ChatSession).filter(
            ChatSession.user_id == user.id,
            ChatSession.is_active == True
        ).order_by(ChatSession.updated_at.desc()).all()
        
        return sessions
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get chat sessions: {str(e)}"
        )


@router.get("/sessions/{session_id}", response_model=ChatSessionResponse)
async def get_chat_session(
    session_id: str,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get specific chat session with messages"""
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        session = db.query(ChatSession).filter(
            ChatSession.session_id == session_id,
            ChatSession.user_id == user.id
        ).first()
        
        if not session:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Chat session not found"
            )
        
        return session
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get chat session: {str(e)}"
        )


@router.delete("/sessions/{session_id}")
async def delete_chat_session(
    session_id: str,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Delete a chat session"""
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        session = db.query(ChatSession).filter(
            ChatSession.session_id == session_id,
            ChatSession.user_id == user.id
        ).first()
        
        if not session:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Chat session not found"
            )
        
        session.is_active = False
        db.commit()
        
        return {"message": "Chat session deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete chat session: {str(e)}"
        )


@router.post("/message", response_model=ChatResponse)
async def send_chat_message(
    chat_request: ChatRequest,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Send a chat message and get AI response"""
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        # Get or create session
        session = None
        if chat_request.session_id:
            session = db.query(ChatSession).filter(
                ChatSession.session_id == chat_request.session_id,
                ChatSession.user_id == user.id
            ).first()
        
        if not session:
            # Create new session
            session = ChatSession(
                user_id=user.id,
                session_id=str(uuid.uuid4()),
                title=chat_request.message[:50] + "..." if len(chat_request.message) > 50 else chat_request.message,
                crop_type=chat_request.context.get('crop_type') if chat_request.context else None,
                soil_type=chat_request.context.get('soil_type') if chat_request.context else None,
                location=chat_request.context.get('location') if chat_request.context else None,
                language=user.preferred_language
            )
            db.add(session)
            db.commit()
            db.refresh(session)
        
        # Save user message
        user_message = ChatMessage(
            session_id=session.id,
            role="user",
            content=chat_request.message,
            context_data=chat_request.context
        )
        db.add(user_message)
        
        # Get AI response
        ai_response = await ai_chat_service.get_chat_response(
            user_message=chat_request.message,
            user=user,
            session=session,
            context=chat_request.context
        )
        
        # Save AI response
        ai_message = ChatMessage(
            session_id=session.id,
            role="assistant",
            content=ai_response['response'],
            translated_content=ai_response.get('translated_response'),
            model_used=ai_response.get('source', 'ai'),
            context_data=ai_response.get('context')
        )
        db.add(ai_message)
        
        # Update session
        session.updated_at = datetime.utcnow()
        db.commit()
        
        return {
            "session_id": session.session_id,
            "message": ai_response['response'],
            "translated_message": ai_response.get('translated_response'),
            "suggestions": ai_response.get('suggestions', []),
            "context": ai_response.get('context', {}),
            "timestamp": ai_response.get('timestamp')
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to process chat message: {str(e)}"
        )


@router.get("/sessions/{session_id}/messages", response_model=List[ChatMessageResponse])
async def get_chat_messages(
    session_id: str,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get all messages for a chat session"""
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        session = db.query(ChatSession).filter(
            ChatSession.session_id == session_id,
            ChatSession.user_id == user.id
        ).first()
        
        if not session:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Chat session not found"
            )
        
        messages = db.query(ChatMessage).filter(
            ChatMessage.session_id == session.id
        ).order_by(ChatMessage.created_at.asc()).all()
        
        return messages
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get chat messages: {str(e)}"
        )


@router.post("/crop-recommendation")
async def get_crop_recommendation(
    soil_type: str,
    season: str,
    region: str,
    water_availability: str = "medium",
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get crop recommendations based on conditions"""
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        recommendations = await ai_chat_service.get_crop_recommendation(
            soil_type=soil_type,
            season=season,
            region=region,
            water_availability=water_availability
        )
        
        return recommendations
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get crop recommendations: {str(e)}"
        )


@router.post("/disease-advice")
async def get_disease_advice(
    crop: str,
    symptoms: List[str],
    image_url: Optional[str] = None,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get disease diagnosis and treatment advice"""
    try:
        payload = verify_token(token)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )
        
        user_id = payload.get("sub")
        user = get_user_by_id(db, int(user_id))
        
        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found or inactive"
            )
        
        advice = await ai_chat_service.get_disease_advice(
            crop=crop,
            symptoms=symptoms,
            image_url=image_url
        )
        
        return advice
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get disease advice: {str(e)}"
        )


# WebSocket endpoint for real-time chat
@router.websocket("/ws/{session_id}")
async def websocket_chat(
    websocket: WebSocket,
    session_id: str,
    token: Optional[str] = None
):
    """WebSocket endpoint for real-time chat"""
    try:
        # For simplicity, skipping token verification in WebSocket
        # In production, implement proper authentication
        
        await manager.connect(websocket, session_id)
        
        try:
            while True:
                # Receive message from client
                data = await websocket.receive_json()
                message_type = data.get("type")
                
                if message_type == "chat_message":
                    # Process chat message
                    user_message = data.get("message", "")
                    
                    # Send typing indicator
                    await manager.send_message({
                        "type": "typing",
                        "session_id": session_id
                    }, session_id)
                    
                    # Simulate AI response (in production, call AI service)
                    ai_response = {
                        "type": "chat_response",
                        "message": f"Received your message: {user_message}. This is a simulated response.",
                        "session_id": session_id,
                        "timestamp": datetime.utcnow().isoformat()
                    }
                    
                    await manager.send_message(ai_response, session_id)
                    
                elif message_type == "ping":
                    await manager.send_message({
                        "type": "pong",
                        "session_id": session_id
                    }, session_id)
                    
        except WebSocketDisconnect:
            manager.disconnect(session_id)
            
    except Exception as e:
        print(f"WebSocket error: {e}")
        manager.disconnect(session_id)