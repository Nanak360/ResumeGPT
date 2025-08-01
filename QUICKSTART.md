# 🚀 Quick Start Guide

Get ResumeGPT up and running in minutes!

## Prerequisites

- **Python 3.8+** - [Download here](https://www.python.org/downloads/)
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)

## 🎯 One-Command Setup

Run the automated setup script:

```bash
./setup.sh
```

This will:
- ✅ Check prerequisites
- 📦 Install all dependencies
- 🔧 Create configuration files
- 🎉 Set up both backend and frontend

## 🔧 Manual Setup (Alternative)

### Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=your_key_here
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp env.example .env.local
```

## 🚀 Running the Application

### 1. Start the Backend

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

The API will be available at: `http://localhost:8000`

### 2. Start the Frontend

```bash
cd frontend
npm run dev
```

The app will be available at: `http://localhost:3000`

## 🎉 You're Ready!

1. Open `http://localhost:3000` in your browser
2. Upload a PDF resume
3. Select your target job role
4. Get instant AI-powered feedback!

## 📋 API Endpoints

- `GET /` - Health check
- `GET /health` - API status
- `POST /analyze` - Analyze resume (file upload)
- `POST /analyze-text` - Analyze resume text

## 🔧 Configuration

### Backend (.env)
```env
OPENAI_API_KEY=your_openai_api_key_here
HOST=0.0.0.0
PORT=8000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🐛 Troubleshooting

### Common Issues

**"Module not found" errors**
- Make sure you're in the virtual environment: `source venv/bin/activate`
- Reinstall dependencies: `pip install -r requirements.txt`

**"Port already in use"**
- Change the port: `uvicorn main:app --reload --port 8001`
- Update frontend config: `NEXT_PUBLIC_API_URL=http://localhost:8001`

**"OpenAI API key not found"**
- Check your `.env` file in the backend directory
- Ensure the key is valid and has credits

**"PDF parsing failed"**
- Ensure the PDF contains readable text (not just images)
- Try a different PDF format

## 📞 Support

If you encounter issues:
1. Check the console for error messages
2. Verify all prerequisites are installed
3. Ensure environment variables are set correctly
4. Check that both backend and frontend are running

## 🎯 Next Steps

- Customize the AI prompts in `backend/llm_analyzer.py`
- Add more job roles in `frontend/components/RoleSelector.tsx`
- Implement additional features like report downloads
- Deploy to production with proper environment setup 