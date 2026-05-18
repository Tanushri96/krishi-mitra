# KrishiMitra - Farmer Advisory Copilot 🌾

An intelligent AI-powered web application that provides personalized agricultural advice to farmers based on crop type, soil conditions, weather, pest issues, and location.

## Features

### 🌟 Core Features
1. **User Authentication** - Farmer signup/login with detailed profiles
2. **AI Chat Copilot** - Conversational chatbot for agricultural queries
3. **Weather Intelligence** - Live weather API integration with crop-specific recommendations
4. **Crop Recommendation Engine** - Suggests best crops based on soil, season, and region
5. **Disease Detection** - AI-powered image analysis for crop disease identification
6. **Market Price Dashboard** - Live mandi/market prices with historical trends
7. **Farming Calendar** - Personalized reminders for agricultural activities
8. **Voice Assistant** - Speech-to-text + text-to-speech for low-literacy farmers

### 🎨 UI/UX Features
- Modern, premium-looking interface
- Mobile-first responsive design
- Beautiful animations and transitions
- Smooth hover effects and loading states
- Clean card-based layouts with glassmorphism
- Interactive charts and weather cards
- Green agricultural theme with earthy gradients

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **shadcn/ui** - Modern component library
- **Recharts** - Interactive charts
- **Lucide React** - Icons

### Backend
- **FastAPI** - Python web framework
- **PostgreSQL** - Database
- **SQLAlchemy** - ORM
- **Pydantic** - Data validation
- **JWT** - Authentication

### AI/ML
- **OpenAI API** - Chat completions
- **Google Gemini API** - Alternative AI model
- **TensorFlow/PyTorch** - Disease detection model
- **OpenWeather API** - Weather data
- **Agmarknet API** - Market prices

## Project Structure

```
krishi-mitra/
├── frontend/          # Next.js application
├── backend/           # FastAPI application
├── ml-models/         # Disease detection models
├── docker/            # Docker configurations
└── docs/              # Documentation
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Python 3.11+
- PostgreSQL 14+
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/krishi-mitra.git
   cd krishi-mitra
   ```

2. **Set up Backend**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   cp .env.example .env
   # Update .env with your database and API keys
   uvicorn main:app --reload
   ```

3. **Set up Frontend**
   ```bash
   cd frontend
   npm install
   cp .env.example .env.local
   # Update .env.local with your API URLs
   npm run dev
   ```

4. **Initialize Database**
   ```bash
   cd backend
   alembic upgrade head
   ```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/krishimitra
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
OPENWEATHER_API_KEY=your_openweather_api_key
JWT_SECRET=your_jwt_secret_key
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WEATHER_API_KEY=your_openweather_api_key
```

## API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Deployment

### Docker Deployment
```bash
docker-compose up --build
```

### Manual Deployment
1. Build frontend: `npm run build`
2. Run backend with production settings
3. Set up Nginx/PM2 for production

## Features in Detail

### AI Chat Copilot
- Multilingual support (English, Kannada, Hindi)
- Context-aware responses
- Step-by-step agricultural guidance
- Scientific explanations in simple language

### Disease Detection
- Upload crop images
- AI-powered disease identification
- Treatment recommendations (organic + chemical)
- Prevention tips

### Weather Intelligence
- 7-day forecast with rain alerts
- Crop-specific weather advisories
- Temperature/humidity monitoring
- Historical weather patterns

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Farmers and agricultural experts
- Open source community
- AI/ML research community
- Weather and market data providers

## Contact

For questions or support, please open an issue on GitHub or contact the development team.

---

**KrishiMitra** - Empowering farmers with intelligent agricultural advice 🌱