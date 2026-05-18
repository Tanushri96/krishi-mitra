from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.services.weather import weather_service
from app.services.auth import verify_token, get_user_by_id
from app.models.user import User
from app.models.agriculture import WeatherRecord
from app.schemas.weather import (
    CurrentWeatherResponse, WeatherForecastResponse,
    WeatherAlertResponse, CropWeatherAdviceRequest,
    CropWeatherAdviceResponse, LocationRequest
)

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


@router.get("/current", response_model=CurrentWeatherResponse)
async def get_current_weather(
    latitude: Optional[float] = None,
    longitude: Optional[float] = None,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get current weather for location"""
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
        
        # Use user's location if coordinates not provided
        if latitude is None or longitude is None:
            if user.latitude and user.longitude:
                latitude = user.latitude
                longitude = user.longitude
            else:
                # Default to approximate location based on state
                latitude, longitude = self._get_default_coordinates(user.state)
        
        # Get weather data
        weather_data = await weather_service.get_current_weather(
            latitude=latitude,
            longitude=longitude
        )
        
        # Save weather record
        weather_record = WeatherRecord(
            user_id=user.id,
            location=f"{user.village}, {user.district}",
            latitude=latitude,
            longitude=longitude,
            temperature=weather_data["temperature"],
            humidity=weather_data["humidity"],
            precipitation=weather_data.get("rainfall", 0),
            wind_speed=weather_data["wind_speed"],
            wind_direction=weather_data.get("wind_direction"),
            pressure=weather_data.get("pressure"),
            uv_index=weather_data.get("uv_index", 0),
            weather_condition=weather_data["condition"],
            weather_description=weather_data["description"]
        )
        
        db.add(weather_record)
        db.commit()
        
        return weather_data
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get weather data: {str(e)}"
        )


@router.get("/forecast", response_model=WeatherForecastResponse)
async def get_weather_forecast(
    latitude: Optional[float] = None,
    longitude: Optional[float] = None,
    days: int = 7,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get weather forecast for location"""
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
        
        # Use user's location if coordinates not provided
        if latitude is None or longitude is None:
            if user.latitude and user.longitude:
                latitude = user.latitude
                longitude = user.longitude
            else:
                latitude, longitude = self._get_default_coordinates(user.state)
        
        # Get forecast data
        forecast_data = await weather_service.get_weather_forecast(
            latitude=latitude,
            longitude=longitude,
            days=min(days, 14)  # Limit to 14 days
        )
        
        return forecast_data
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get weather forecast: {str(e)}"
        )


@router.get("/alerts", response_model=List[WeatherAlertResponse])
async def get_weather_alerts(
    latitude: Optional[float] = None,
    longitude: Optional[float] = None,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get weather alerts for location"""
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
        
        # Use user's location if coordinates not provided
        if latitude is None or longitude is None:
            if user.latitude and user.longitude:
                latitude = user.latitude
                longitude = user.longitude
            else:
                latitude, longitude = self._get_default_coordinates(user.state)
        
        # Get alerts
        alerts = await weather_service.get_weather_alerts(
            latitude=latitude,
            longitude=longitude
        )
        
        return alerts
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get weather alerts: {str(e)}"
        )


@router.post("/crop-advice", response_model=CropWeatherAdviceResponse)
async def get_crop_weather_advice(
    advice_request: CropWeatherAdviceRequest,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get crop-specific weather advice"""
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
        
        # Get current weather
        latitude = advice_request.latitude or user.latitude
        longitude = advice_request.longitude or user.longitude
        
        if latitude is None or longitude is None:
            latitude, longitude = self._get_default_coordinates(user.state)
        
        weather_data = await weather_service.get_current_weather(
            latitude=latitude,
            longitude=longitude
        )
        
        # Get crop advice
        advice = await weather_service.get_crop_weather_advice(
            crop=advice_request.crop,
            weather_data=weather_data,
            location=f"{user.village}, {user.district}"
        )
        
        return advice
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get crop weather advice: {str(e)}"
        )


@router.get("/history")
async def get_weather_history(
    days: int = 30,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get weather history for user"""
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
        
        # Get weather records
        from datetime import datetime, timedelta
        cutoff_date = datetime.utcnow() - timedelta(days=days)
        
        records = db.query(WeatherRecord).filter(
            WeatherRecord.user_id == user.id,
            WeatherRecord.recorded_at >= cutoff_date,
            WeatherRecord.is_forecast == False
        ).order_by(WeatherRecord.recorded_at.desc()).limit(100).all()
        
        # Format response
        history = []
        for record in records:
            history.append({
                "date": record.recorded_at.isoformat(),
                "temperature": record.temperature,
                "humidity": record.humidity,
                "precipitation": record.precipitation,
                "wind_speed": record.wind_speed,
                "condition": record.weather_condition,
                "location": record.location
            })
        
        return {
            "user_id": user.id,
            "location": f"{user.village}, {user.district}",
            "history_days": days,
            "records": history,
            "total_records": len(history)
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get weather history: {str(e)}"
        )


@router.post("/location")
async def update_user_location(
    location_request: LocationRequest,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Update user's location coordinates"""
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
        
        # Update user location
        user.latitude = location_request.latitude
        user.longitude = location_request.longitude
        db.commit()
        
        return {
            "message": "Location updated successfully",
            "latitude": user.latitude,
            "longitude": user.longitude
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update location: {str(e)}"
        )


@router.get("/summary")
async def get_weather_summary(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    """Get comprehensive weather summary"""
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
        
        # Get coordinates
        if user.latitude and user.longitude:
            latitude = user.latitude
            longitude = user.longitude
        else:
            latitude, longitude = self._get_default_coordinates(user.state)
        
        # Get all weather data
        current = await weather_service.get_current_weather(latitude, longitude)
        forecast = await weather_service.get_weather_forecast(latitude, longitude, days=3)
        alerts = await weather_service.get_weather_alerts(latitude, longitude)
        
        # Get crop advice if user has primary crop
        crop_advice = None
        if user.primary_crop:
            crop_advice = await weather_service.get_crop_weather_advice(
                crop=user.primary_crop,
                weather_data=current,
                location=f"{user.village}, {user.district}"
            )
        
        return {
            "current": current,
            "forecast": forecast,
            "alerts": alerts,
            "crop_advice": crop_advice,
            "user_location": {
                "village": user.village,
                "district": user.district,
                "state": user.state,
                "coordinates": {"latitude": latitude, "longitude": longitude}
            }
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get weather summary: {str(e)}"
        )


def _get_default_coordinates(self, state: str) -> tuple:
    """Get default coordinates for Indian state"""
    state_coordinates = {
        "karnataka": (12.9716, 77.5946),  # Bangalore
        "maharashtra": (19.0760, 72.8777),  # Mumbai
        "tamil nadu": (13.0827, 80.2707),  # Chennai
        "andhra pradesh": (17.3850, 78.4867),  # Hyderabad
        "kerala": (8.5241, 76.9366),  # Thiruvananthapuram
        "punjab": (31.1471, 75.3412),  # Ludhiana
        "gujarat": (23.0225, 72.5714),  # Ahmedabad
        "rajasthan": (26.9124, 75.7873),  # Jaipur
        "uttar pradesh": (26.8467, 80.9462),  # Lucknow
        "west bengal": (22.5726, 88.3639),  # Kolkata
    }
    
    return state_coordinates.get(state.lower(), (20.5937, 78.9629))  # Default to India center