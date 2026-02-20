# AI Health Strategist

🏥 Your Personal AI Health Strategist - Preventive Health Made Simple

## Overview

AI Health Strategist is a full-stack application that provides AI-powered health analysis and personalized recommendations. It uses Google Gemini API to analyze lifestyle data and provide comprehensive health insights.

## Features

- **Health Risk Indicators** - BMI, sleep, stress, hydration, and activity scores
- **Daily Optimization Plan** - Personalized daily schedule
- **Weekly Fitness Plan** - Custom workout routines
- **Nutritional Adjustments** - Calorie and macro recommendations
- **Long-Term Health Projection** - Future health predictions

## Tech Stack

- **Backend**: NestJS + TypeScript
- **Frontend**: React + Vite + Tailwind CSS
- **AI**: Google Gemini API
- **Container**: Docker

## Prerequisites

- Node.js 20+
- Docker & Docker Compose
- Gemini API Key (optional - falls back to algorithmic analysis)

## Getting Started

### 1. Clone and Install

```
bash
# Install all dependencies
npm run install:all

# Or manually
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment

Create a `.env` file in the project root:

```
env
GEMINI_API_KEY=your-gemini-api-key-here
```

Get your Gemini API key from: https://aistudio.google.com/app/apikey

### 3. Run Locally

```
bash
# Run both frontend and backend
npm run dev

# Or separately
npm run dev:backend  # http://localhost:3001
npm run dev:frontend # http://localhost:5173
```

### 4. Run with Docker

```
bash
# Build and run
npm run docker:build
npm run docker:up

# Or with docker-compose
docker-compose up -d
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/health/analyze` | Analyze health data |
| GET | `/api/health/status` | Check AI service status |
| GET | `/api` | Swagger API documentation |

## Project Structure

```
ai-health-strategist/
├── backend/
│   ├── src/
│   │   ├── ai/           # AI service module
│   │   ├── health/       # Health analysis module
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── package.json
└── README.md
```

## Usage

1. Open http://localhost:5173
2. Fill in your health information
3. Click "Get Your Health Analysis"
4. View your personalized health recommendations

## Fallback Mode

If no Gemini API key is provided, the application uses algorithmic fallback to generate health recommendations based on established health metrics.

## License

MIT
