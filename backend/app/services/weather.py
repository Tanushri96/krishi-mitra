import requests
from typing import Dict, Any, List, Optional
from datetime import datetime, timedelta
import json
from app.core.config import settings


class WeatherService:
    def __init__(self):
        self.api_key = settings.OPENWEATHER_API_KEY
        self.base_url = "https://api.openweathermap.org/data/2.5"
    
    async def get_current_weather(
        self,
        latitude: float,
        longitude: float,
        units: str = "metric"
    ) -> Dict[str, Any]:
        """Get current weather for location"""
        try:
            url = f"{self.base_url}/weather"
            params = {
                "lat": latitude,
                "lon": longitude,
                "appid": self.api_key,
                "units": units,
                "lang": "en"
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()
            
            return self._format_current_weather(data)
            
        except requests.exceptions.RequestException as e:
            return self._get_fallback_weather(latitude, longitude)
        except Exception as e:
            return self._get_fallback_weather(latitude, longitude)
    
    async def get_weather_forecast(
        self,
        latitude: float,
        longitude: float,
        days: int = 7,
        units: str = "metric"
    ) -> Dict[str, Any]:
        """Get weather forecast for location"""
        try:
            url = f"{self.base_url}/forecast"
            params = {
                "lat": latitude,
                "lon": longitude,
                "appid": self.api_key,
                "units": units,
                "lang": "en",
                "cnt": days * 8  # 3-hour intervals
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()
            
            return self._format_forecast(data, days)
            
        except requests.exceptions.RequestException as e:
            return self._get_fallback_forecast(latitude, longitude, days)
        except Exception as e:
            return self._get_fallback_forecast(latitude, longitude, days)
    
    async def get_weather_alerts(
        self,
        latitude: float,
        longitude: float
    ) -> List[Dict[str, Any]]:
        """Get weather alerts for location"""
        try:
            # OpenWeather One Call API includes alerts
            url = f"{self.base_url}/onecall"
            params = {
                "lat": latitude,
                "lon": longitude,
                "appid": self.api_key,
                "exclude": "minutely,hourly",
                "units": "metric"
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()
            
            alerts = data.get("alerts", [])
            return self._format_alerts(alerts)
            
        except:
            return []
    
    async def get_crop_weather_advice(
        self,
        crop: str,
        weather_data: Dict[str, Any],
        location: str
    ) -> Dict[str, Any]:
        """Get crop-specific weather advice"""
        crop_advice = {
            "rice": {
                "temperature": {"min": 20, "max": 35, "optimal": 25},
                "rainfall": {"min": 100, "max": 200, "optimal": 150},
                "humidity": {"min": 60, "max": 90, "optimal": 75}
            },
            "wheat": {
                "temperature": {"min": 10, "max": 25, "optimal": 20},
                "rainfall": {"min": 50, "max": 100, "optimal": 75},
                "humidity": {"min": 40, "max": 70, "optimal": 55}
            },
            "cotton": {
                "temperature": {"min": 20, "max": 35, "optimal": 30},
                "rainfall": {"min": 50, "max": 100, "optimal": 75},
                "humidity": {"min": 50, "max": 80, "optimal": 65}
            },
            "sugarcane": {
                "temperature": {"min": 20, "max": 35, "optimal": 30},
                "rainfall": {"min": 150, "max": 250, "optimal": 200},
                "humidity": {"min": 60, "max": 85, "optimal": 75}
            },
            "vegetables": {
                "temperature": {"min": 15, "max": 30, "optimal": 25},
                "rainfall": {"min": 25, "max": 50, "optimal": 40},
                "humidity": {"min": 50, "max": 80, "optimal": 65}
            }
        }
        
        crop_lower = crop.lower()
        advice_rules = crop_advice.get(crop_lower, crop_advice["vegetables"])
        
        current_temp = weather_data.get("temperature", 25)
        current_humidity = weather_data.get("humidity", 60)
        rainfall_forecast = weather_data.get("rainfall_forecast", 0)
        
        advice = []
        warnings = []
        actions = []
        
        # Temperature check
        if current_temp < advice_rules["temperature"]["min"]:
            advice.append(f"Temperature is low for {crop}. Consider using protective covers.")
            warnings.append("Low temperature risk")
        elif current_temp > advice_rules["temperature"]["max"]:
            advice.append(f"Temperature is high for {crop}. Ensure adequate irrigation.")
            warnings.append("High temperature risk")
        
        # Humidity check
        if current_humidity < advice_rules["humidity"]["min"]:
            advice.append(f"Low humidity may affect {crop} growth. Consider misting.")
        elif current_humidity > advice_rules["humidity"]["max"]:
            advice.append(f"High humidity may cause fungal diseases in {crop}. Ensure proper ventilation.")
            warnings.append("High humidity disease risk")
        
        # Rainfall advice
        if rainfall_forecast > advice_rules["rainfall"]["max"]:
            advice.append(f"Heavy rain forecasted. Ensure proper drainage for {crop}.")
            actions.append("Check drainage systems")
            warnings.append("Heavy rainfall warning")
        elif rainfall_forecast < advice_rules["rainfall"]["min"]:
            advice.append(f"Low rainfall expected. Schedule irrigation for {crop}.")
            actions.append("Plan irrigation schedule")
        
        # General advice based on weather
        if weather_data.get("condition") in ["rain", "thunderstorm"]:
            advice.append("Avoid pesticide spraying during rain.")
            actions.append("Postpone pesticide application")
        
        if weather_data.get("wind_speed", 0) > 20:  # km/h
            advice.append("Strong winds forecasted. Secure crops and structures.")
            actions.append("Secure farm structures")
        
        return {
            "crop": crop,
            "location": location,
            "current_conditions": {
                "temperature": current_temp,
                "humidity": current_humidity,
                "condition": weather_data.get("condition", "clear")
            },
            "advice": advice,
            "warnings": warnings,
            "recommended_actions": actions,
            "optimal_conditions": advice_rules,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    def _format_current_weather(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Format current weather data"""
        main = data.get("main", {})
        weather = data.get("weather", [{}])[0]
        wind = data.get("wind", {})
        
        return {
            "location": data.get("name", "Unknown"),
            "temperature": main.get("temp", 0),
            "feels_like": main.get("feels_like", 0),
            "humidity": main.get("humidity", 0),
            "pressure": main.get("pressure", 0),
            "wind_speed": wind.get("speed", 0),
            "wind_direction": wind.get("deg", 0),
            "condition": weather.get("main", "Clear"),
            "description": weather.get("description", "clear sky"),
            "icon": weather.get("icon", "01d"),
            "visibility": data.get("visibility", 10000),
            "clouds": data.get("clouds", {}).get("all", 0),
            "sunrise": data.get("sys", {}).get("sunrise", 0),
            "sunset": data.get("sys", {}).get("sunset", 0),
            "timestamp": datetime.utcnow().isoformat(),
            "coordinates": {
                "latitude": data.get("coord", {}).get("lat", 0),
                "longitude": data.get("coord", {}).get("lon", 0)
            }
        }
    
    def _format_forecast(
        self,
        data: Dict[str, Any],
        days: int
    ) -> Dict[str, Any]:
        """Format forecast data"""
        forecasts = []
        daily_data = {}
        
        for item in data.get("list", []):
            date = datetime.fromtimestamp(item["dt"]).date()
            if date not in daily_data:
                daily_data[date] = {
                    "temp_min": item["main"]["temp_min"],
                    "temp_max": item["main"]["temp_max"],
                    "conditions": [],
                    "rainfall": item.get("rain", {}).get("3h", 0)
                }
            else:
                daily_data[date]["temp_min"] = min(
                    daily_data[date]["temp_min"],
                    item["main"]["temp_min"]
                )
                daily_data[date]["temp_max"] = max(
                    daily_data[date]["temp_max"],
                    item["main"]["temp_max"]
                )
                daily_data[date]["rainfall"] += item.get("rain", {}).get("3h", 0)
            
            daily_data[date]["conditions"].append(
                item["weather"][0]["main"]
            )
        
        # Convert to list format
        for i, (date, values) in enumerate(daily_data.items()):
            if i >= days:
                break
            
            # Get most common condition
            conditions = values["conditions"]
            most_common = max(set(conditions), key=conditions.count)
            
            forecasts.append({
                "date": date.isoformat(),
                "day": date.strftime("%A"),
                "temperature_min": values["temp_min"],
                "temperature_max": values["temp_max"],
                "condition": most_common,
                "rainfall": values["rainfall"],
                "humidity": 70,  # Average
                "wind_speed": 10  # Average
            })
        
        return {
            "location": data.get("city", {}).get("name", "Unknown"),
            "forecast_days": days,
            "forecasts": forecasts,
            "timestamp": datetime.utcnow().isoformat()
        }
    
    def _format_alerts(self, alerts: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Format weather alerts"""
        formatted_alerts = []
        
        for alert in alerts:
            formatted_alerts.append({
                "event": alert.get("event", "Weather Alert"),
                "description": alert.get("description", ""),
                "start": datetime.fromtimestamp(alert.get("start", 0)).isoformat(),
                "end": datetime.fromtimestamp(alert.get("end", 0)).isoformat(),
                "severity": alert.get("severity", "moderate"),
                "instructions": self._get_alert_instructions(alert.get("event", ""))
            })
        
        return formatted_alerts
    
    def _get_alert_instructions(self, event: str) -> List[str]:
        """Get instructions for weather alerts"""
        instructions = {
            "rain": [
                "Check drainage systems",
                "Avoid pesticide spraying",
                "Harvest ripe crops if possible"
            ],
            "thunderstorm": [
                "Avoid open fields",
                "Unplug electrical equipment",
                "Secure loose objects"
            ],
            "heat": [
                "Increase irrigation frequency",
                "Provide shade for sensitive crops",
                "Water in early morning or evening"
            ],
            "cold": [
                "Use protective covers",
                "Apply mulch for insulation",
                "Water plants before frost"
            ],
            "wind": [
                "Secure farm structures",
                "Harvest vulnerable crops",
                "Check for fallen branches"
            ]
        }
        
        event_lower = event.lower()
        for key, value in instructions.items():
            if key in event_lower:
                return value
        
        return ["Take necessary precautions based on local conditions"]
    
    def _get_fallback_weather(
        self,
        latitude: float,
        longitude: float
    ) -> Dict[str, Any]:
        """Get fallback weather data when API fails"""
        return {
            "location": "Local Area",
            "temperature": 25.0,
            "feels_like": 26.0,
            "humidity": 65,
            "pressure": 1013,
            "wind_speed": 10.0,
            "wind_direction": 180,
            "condition": "Clear",
            "description": "clear sky",
            "icon": "01d",
            "visibility": 10000,
            "clouds": 20,
            "timestamp": datetime.utcnow().isoformat(),
            "coordinates": {"latitude": latitude, "longitude": longitude},
            "note": "Using fallback data - API may be unavailable"
        }
    
    def _get_fallback_forecast(
        self,
        latitude: float,
        longitude: float,
        days: int
    ) -> Dict[str, Any]:
        """Get fallback forecast data"""
        forecasts = []
        today = datetime.now().date()
        
        for i in range(days):
            date = today + timedelta(days=i)
            forecasts.append({
                "date": date.isoformat(),
                "day": date.strftime("%A"),
                "temperature_min": 20 + i,
                "temperature_max": 30 + i,
                "condition": ["Clear", "Clouds", "Rain"][i % 3],
                "rainfall": 0 if i % 3 != 2 else 5.0,
                "humidity": 65,
                "wind_speed": 10
            })
        
        return {
            "location": "Local Area",
            "forecast_days": days,
            "forecasts": forecasts,
            "timestamp": datetime.utcnow().isoformat(),
            "note": "Using fallback data - API may be unavailable"
        }


# Singleton instance
weather_service = WeatherService()