from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime


class CurrentWeatherResponse(BaseModel):
    location: str
    temperature: float
    feels_like: float
    humidity: int
    pressure: Optional[int]
    wind_speed: float
    wind_direction: Optional[int]
    condition: str
    description: str
    icon: str
    visibility: int
    clouds: int
    sunrise: Optional[int]
    sunset: Optional[int]
    timestamp: str
    coordinates: Dict[str, float]
    note: Optional[str] = None


class WeatherForecastDay(BaseModel):
    date: str
    day: str
    temperature_min: float
    temperature_max: float
    condition: str
    rainfall: float
    humidity: int
    wind_speed: float


class WeatherForecastResponse(BaseModel):
    location: str
    forecast_days: int
    forecasts: List[WeatherForecastDay]
    timestamp: str
    note: Optional[str] = None


class WeatherAlertResponse(BaseModel):
    event: str
    description: str
    start: str
    end: str
    severity: str
    instructions: List[str]


class CropWeatherAdviceRequest(BaseModel):
    crop: str = Field(..., min_length=2, max_length=50)
    latitude: Optional[float] = None
    longitude: Optional[float] = None


class CropWeatherAdviceResponse(BaseModel):
    crop: str
    location: str
    current_conditions: Dict[str, Any]
    advice: List[str]
    warnings: List[str]
    recommended_actions: List[str]
    optimal_conditions: Dict[str, Any]
    timestamp: str


class LocationRequest(BaseModel):
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)


class WeatherHistoryRecord(BaseModel):
    date: str
    temperature: float
    humidity: int
    precipitation: float
    wind_speed: float
    condition: str
    location: str


class WeatherHistoryResponse(BaseModel):
    user_id: int
    location: str
    history_days: int
    records: List[WeatherHistoryRecord]
    total_records: int


class WeatherSummaryResponse(BaseModel):
    current: CurrentWeatherResponse
    forecast: WeatherForecastResponse
    alerts: List[WeatherAlertResponse]
    crop_advice: Optional[CropWeatherAdviceResponse]
    user_location: Dict[str, Any]


class RainfallData(BaseModel):
    date: str
    rainfall_mm: float
    probability: float


class RainfallForecastResponse(BaseModel):
    location: str
    forecast_days: int
    rainfall_data: List[RainfallData]
    total_rainfall: float
    advisory: str
    timestamp: str


class TemperatureTrend(BaseModel):
    date: str
    min_temp: float
    max_temp: float
    avg_temp: float


class TemperatureTrendResponse(BaseModel):
    location: str
    trend_days: int
    temperature_data: List[TemperatureTrend]
    trend: str  # rising, falling, stable
    advisory: str
    timestamp: str


class AgriculturalWeatherAlert(BaseModel):
    type: str  # frost, heatwave, heavy_rain, drought
    severity: str  # low, medium, high
    crop_impact: str
    recommended_actions: List[str]
    valid_from: str
    valid_to: str


class AgriculturalAlertsResponse(BaseModel):
    location: str
    alerts: List[AgriculturalWeatherAlert]
    timestamp: str


class IrrigationAdvice(BaseModel):
    crop: str
    current_soil_moisture: str  # dry, moist, wet
    recommended_irrigation: str  # none, light, moderate, heavy
    next_irrigation_time: str
    water_amount: str  # in mm or inches
    notes: List[str]


class IrrigationAdviceResponse(BaseModel):
    location: str
    crop: str
    advice: IrrigationAdvice
    weather_considerations: List[str]
    timestamp: str