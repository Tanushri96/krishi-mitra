import openai
import google.generativeai as genai
from typing import Optional, Dict, Any, List
import json
from datetime import datetime
import requests

from app.core.config import settings
from app.models.user import User
from app.models.chat import ChatSession, ChatMessage


class AIChatService:
    def __init__(self):
        self.openai_client = None
        self.gemini_client = None
        
        if settings.OPENAI_API_KEY:
            self.openai_client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
        
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            self.gemini_client = genai.GenerativeModel('gemini-pro')
    
    async def get_chat_response(
        self,
        user_message: str,
        user: User,
        session: Optional[ChatSession] = None,
        context: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """Get AI response for user message"""
        try:
            # Prepare context
            context_data = self._prepare_context(user, session, context)
            
            # Get response from available AI service
            if self.openai_client:
                response = await self._get_openai_response(user_message, context_data)
            elif self.gemini_client:
                response = await self._get_gemini_response(user_message, context_data)
            else:
                response = self._get_fallback_response(user_message, context_data)
            
            # Add metadata
            response['context'] = context_data
            response['timestamp'] = datetime.utcnow().isoformat()
            
            return response
            
        except Exception as e:
            return {
                'response': "I'm having trouble connecting to the AI service. Please try again later.",
                'language': user.preferred_language or 'en',
                'suggestions': [],
                'error': str(e)
            }
    
    def _prepare_context(
        self,
        user: User,
        session: Optional[ChatSession],
        context: Optional[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """Prepare context for AI response"""
        base_context = {
            'user': {
                'name': user.full_name,
                'location': {
                    'village': user.village,
                    'district': user.district,
                    'state': user.state
                },
                'farm': {
                    'size': user.farm_size,
                    'soil_type': user.soil_type,
                    'primary_crop': user.primary_crop
                },
                'language': user.preferred_language or 'en'
            },
            'timestamp': datetime.utcnow().isoformat(),
            'role': 'agricultural_expert'
        }
        
        if session:
            base_context['session'] = {
                'crop_type': session.crop_type,
                'soil_type': session.soil_type,
                'location': session.location
            }
        
        if context:
            base_context.update(context)
        
        return base_context
    
    async def _get_openai_response(
        self,
        user_message: str,
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Get response from OpenAI"""
        system_prompt = self._create_system_prompt(context)
        
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message}
        ]
        
        response = self.openai_client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=messages,
            temperature=0.7,
            max_tokens=500
        )
        
        content = response.choices[0].message.content
        
        return self._parse_ai_response(content, context)
    
    async def _get_gemini_response(
        self,
        user_message: str,
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Get response from Gemini"""
        system_prompt = self._create_system_prompt(context)
        full_prompt = f"{system_prompt}\n\nUser: {user_message}\n\nAssistant:"
        
        response = self.gemini_client.generate_content(full_prompt)
        content = response.text
        
        return self._parse_ai_response(content, context)
    
    def _get_fallback_response(
        self,
        user_message: str,
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Fallback response when no AI service is available"""
        # Simple rule-based responses for common questions
        common_responses = {
            'fertilizer': "For general crops, use balanced NPK fertilizer. For specific recommendations, please mention your crop type.",
            'water': "Most crops need 1-2 inches of water per week. Adjust based on soil type and weather.",
            'pest': "For organic pest control, use neem oil spray. For severe infestations, consult local agricultural officer.",
            'weather': "Check the weather section for detailed forecasts and crop-specific advice.",
            'price': "Market prices are available in the market dashboard section."
        }
        
        user_message_lower = user_message.lower()
        response = "I can help with agricultural advice. Please be specific about your crop, location, and problem for better assistance."
        
        for keyword, answer in common_responses.items():
            if keyword in user_message_lower:
                response = answer
                break
        
        return {
            'response': response,
            'language': context['user']['language'],
            'suggestions': ['Check weather', 'View market prices', 'Upload crop image'],
            'source': 'rule_based'
        }
    
    def _create_system_prompt(self, context: Dict[str, Any]) -> str:
        """Create system prompt for AI"""
        user_info = context['user']
        
        prompt = f"""You are KrishiMitra, an AI agricultural expert assistant for farmers in India.

User Information:
- Name: {user_info['name']}
- Location: {user_info['location']['village']}, {user_info['location']['district']}, {user_info['location']['state']}
- Farm: {user_info['farm']['size']} acres, {user_info['farm']['soil_type']} soil
- Primary crop: {user_info['farm']['primary_crop'] or 'Not specified'}
- Preferred language: {user_info['language']}

Instructions:
1. Provide practical, actionable advice in simple language
2. Consider local conditions and practices
3. Suggest both organic and chemical solutions when applicable
4. Explain scientific concepts simply
5. Be empathetic and supportive
6. If information is insufficient, ask clarifying questions
7. Provide step-by-step guidance when needed
8. Mention safety precautions
9. Suggest preventive measures
10. Reference local resources when possible

Format your response:
1. Main answer (clear and concise)
2. Steps/instructions (if applicable)
3. Scientific reasoning (simple explanation)
4. Safety notes (if applicable)
5. Next steps/suggestions

Always respond in {user_info['language']} language if possible, otherwise use English."""
        
        return prompt
    
    def _parse_ai_response(
        self,
        content: str,
        context: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Parse AI response into structured format"""
        # Extract suggestions from response
        suggestions = self._extract_suggestions(content)
        
        # Translate if needed (simplified - in production use translation API)
        translated_content = self._translate_if_needed(content, context['user']['language'])
        
        return {
            'response': content,
            'translated_response': translated_content,
            'language': context['user']['language'],
            'suggestions': suggestions,
            'source': 'ai'
        }
    
    def _extract_suggestions(self, content: str) -> List[str]:
        """Extract follow-up suggestions from response"""
        suggestions = []
        
        # Common agricultural suggestions
        common_suggestions = [
            'Check weather forecast',
            'View market prices',
            'Upload crop image for disease detection',
            'Set farming calendar reminder',
            'Consult local agricultural officer',
            'Test soil nutrients',
            'Check irrigation schedule',
            'Review pest control methods'
        ]
        
        # Add 2-3 relevant suggestions
        content_lower = content.lower()
        
        if any(word in content_lower for word in ['weather', 'rain', 'temperature']):
            suggestions.append('Check weather forecast')
        
        if any(word in content_lower for word in ['price', 'market', 'sell']):
            suggestions.append('View market prices')
        
        if any(word in content_lower for word in ['disease', 'pest', 'infection']):
            suggestions.append('Upload crop image for disease detection')
        
        if any(word in content_lower for word in ['schedule', 'calendar', 'reminder']):
            suggestions.append('Set farming calendar reminder')
        
        # Add generic suggestions if needed
        if len(suggestions) < 2:
            suggestions.extend(common_suggestions[:2])
        
        return suggestions[:3]  # Return max 3 suggestions
    
    def _translate_if_needed(self, text: str, target_language: str) -> Optional[str]:
        """Translate text if needed (simplified version)"""
        if target_language == 'en':
            return text
        
        # In production, integrate with translation API
        # For now, return None (frontend can handle translation)
        return None
    
    async def get_crop_recommendation(
        self,
        soil_type: str,
        season: str,
        region: str,
        water_availability: str
    ) -> Dict[str, Any]:
        """Get crop recommendations based on conditions"""
        # This would integrate with ML model or database
        # For now, return rule-based recommendations
        
        recommendations = {
            'clay': ['Rice', 'Wheat', 'Sugarcane', 'Cotton'],
            'sandy': ['Groundnut', 'Millet', 'Pulses', 'Vegetables'],
            'loamy': ['Maize', 'Soybean', 'Vegetables', 'Fruits'],
            'black': ['Cotton', 'Sugarcane', 'Wheat', 'Soybean'],
            'red': ['Millets', 'Pulses', 'Oilseeds', 'Tobacco']
        }
        
        suitable_crops = recommendations.get(soil_type.lower(), ['Mixed cropping recommended'])
        
        return {
            'recommended_crops': suitable_crops[:3],
            'soil_type': soil_type,
            'season': season,
            'region': region,
            'water_requirement': water_availability,
            'reasoning': f"Based on {soil_type} soil in {season} season for {region} region",
            'considerations': [
                'Check local market demand',
                'Consider crop rotation',
                'Test soil nutrients before planting'
            ]
        }
    
    async def get_disease_advice(
        self,
        crop: str,
        symptoms: List[str],
        image_url: Optional[str] = None
    ) -> Dict[str, Any]:
        """Get disease diagnosis and treatment advice"""
        # This would integrate with computer vision model
        # For now, return rule-based advice
        
        common_diseases = {
            'rice': ['Blast', 'Bacterial Blight', 'Sheath Blight'],
            'wheat': ['Rust', 'Smut', 'Powdery Mildew'],
            'tomato': ['Early Blight', 'Late Blight', 'Bacterial Spot'],
            'cotton': ['Boll Rot', 'Leaf Curl', 'Wilt']
        }
        
        crop_diseases = common_diseases.get(crop.lower(), ['General fungal infection'])
        
        return {
            'likely_diseases': crop_diseases,
            'symptoms': symptoms,
            'organic_treatment': [
                'Neem oil spray (2%) every 7-10 days',
                'Garlic-chili extract spray',
                'Proper spacing for air circulation',
                'Remove infected plants'
            ],
            'chemical_treatment': [
                'Consult local agricultural officer for specific fungicides',
                'Use recommended dosage only',
                'Follow safety precautions'
            ],
            'prevention': [
                'Use disease-resistant varieties',
                'Practice crop rotation',
                'Maintain proper irrigation',
                'Regular field monitoring'
            ],
            'severity': 'medium',
            'action_required': 'Monitor closely and treat if symptoms worsen'
        }


# Singleton instance
ai_chat_service = AIChatService()