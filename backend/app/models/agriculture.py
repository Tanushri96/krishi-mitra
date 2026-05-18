from sqlalchemy import Column, Integer, String, DateTime, Float, Text, ForeignKey, Boolean, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..core.database import Base


class Crop(Base):
    __tablename__ = "crops"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    scientific_name = Column(String(200), nullable=True)
    local_names = Column(JSON, nullable=True)  # Local names in different languages
    
    # Growing conditions
    suitable_soil_types = Column(JSON, nullable=True)
    suitable_climates = Column(JSON, nullable=True)
    growing_season = Column(String(100), nullable=True)  # kharif, rabi, zaid, etc.
    growing_duration = Column(Integer, nullable=True)  # in days
    
    # Requirements
    water_requirement = Column(String(50), nullable=True)  # low, medium, high
    sunlight_requirement = Column(String(50), nullable=True)
    temperature_range = Column(String(100), nullable=True)  # "20-30°C"
    
    # Yield and economics
    average_yield = Column(String(100), nullable=True)  # "2-3 tons/acre"
    market_price_range = Column(String(100), nullable=True)
    profit_potential = Column(String(50), nullable=True)  # low, medium, high
    
    # Additional info
    description = Column(Text, nullable=True)
    cultivation_tips = Column(Text, nullable=True)
    common_pests = Column(JSON, nullable=True)
    common_diseases = Column(JSON, nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class Disease(Base):
    __tablename__ = "diseases"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    crop_id = Column(Integer, ForeignKey("crops.id"), nullable=False)
    
    # Symptoms
    symptoms = Column(Text, nullable=False)
    visual_description = Column(Text, nullable=True)
    
    # Causes
    causative_agent = Column(String(200), nullable=True)  # fungus, bacteria, virus, etc.
    favorable_conditions = Column(Text, nullable=True)
    
    # Treatment
    organic_treatment = Column(Text, nullable=True)
    chemical_treatment = Column(Text, nullable=True)
    prevention_methods = Column(Text, nullable=True)
    
    # Severity
    severity_level = Column(String(50), nullable=True)  # low, medium, high
    spread_rate = Column(String(50), nullable=True)
    
    # Images
    sample_images = Column(JSON, nullable=True)  # URLs to sample images
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    crop = relationship("Crop")


class WeatherRecord(Base):
    __tablename__ = "weather_records"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    location = Column(String(200), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    
    # Weather data
    temperature = Column(Float, nullable=False)  # in Celsius
    humidity = Column(Float, nullable=False)  # percentage
    precipitation = Column(Float, nullable=False)  # in mm
    wind_speed = Column(Float, nullable=False)  # in km/h
    wind_direction = Column(String(20), nullable=True)
    pressure = Column(Float, nullable=True)  # in hPa
    uv_index = Column(Float, nullable=True)
    
    # Conditions
    weather_condition = Column(String(100), nullable=False)  # clear, cloudy, rain, etc.
    weather_description = Column(String(200), nullable=True)
    
    # Forecast
    is_forecast = Column(Boolean, default=False)
    forecast_date = Column(DateTime(timezone=True), nullable=True)
    
    # Crop impact
    crop_impact = Column(String(200), nullable=True)
    advisory = Column(Text, nullable=True)
    
    recorded_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User")


class MarketPrice(Base):
    __tablename__ = "market_prices"
    
    id = Column(Integer, primary_key=True, index=True)
    crop_name = Column(String(100), nullable=False, index=True)
    market_name = Column(String(200), nullable=False)
    district = Column(String(100), nullable=False)
    state = Column(String(100), nullable=False)
    
    # Price data
    min_price = Column(Float, nullable=False)  # per quintal
    max_price = Column(Float, nullable=False)
    modal_price = Column(Float, nullable=False)
    
    # Quantity
    arrival_quantity = Column(Float, nullable=True)  # in quintals
    
    # Date
    price_date = Column(DateTime(timezone=True), nullable=False)
    
    # Source
    source = Column(String(100), default="agmarknet")
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class FarmingActivity(Base):
    __tablename__ = "farming_activities"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    crop_id = Column(Integer, ForeignKey("crops.id"), nullable=True)
    
    # Activity details
    activity_type = Column(String(100), nullable=False)  # sowing, watering, fertilizing, etc.
    activity_date = Column(DateTime(timezone=True), nullable=False)
    description = Column(Text, nullable=True)
    
    # Status
    status = Column(String(50), default="pending")  # pending, completed, missed
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Reminders
    reminder_sent = Column(Boolean, default=False)
    reminder_date = Column(DateTime(timezone=True), nullable=True)
    
    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    user = relationship("User")
    crop = relationship("Crop")