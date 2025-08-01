# ResumeGPT 🧠

**Instant resume feedback tailored to your dream role using AI.**

ResumeGPT is an AI-powered resume analysis tool that provides personalized feedback, scoring, and improvement suggestions based on your target job role.

## ✨ Features

- 📄 **PDF Resume Upload** - Drag-and-drop or file picker support
- 🎯 **Role-Based Analysis** - Tailored feedback for specific job titles
- 🤖 **AI-Powered Feedback** - Comprehensive analysis using LLM
- 📊 **Resume Scoring** - Multiple scoring metrics (format, relevance, ATS-readiness)
- 💡 **Actionable Suggestions** - Specific improvement tips
- 🎨 **Modern UI** - Clean, responsive interface built with Next.js and TailwindCSS

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- Python 3.8+
- OpenAI API key (or compatible LLM provider)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ResumeGPT
   ```

2. **Set up the backend**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Set up the frontend**
   ```bash
   cd frontend
   npm install
   ```

4. **Configure environment variables**
   ```bash
   # Backend (.env)
   OPENAI_API_KEY=your_openai_api_key_here
   
   # Frontend (.env.local)
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

5. **Run the application**
   ```bash
   # Terminal 1 - Backend
   cd backend
   uvicorn main:app --reload --port 8000
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
ResumeGPT/
├── backend/                 # FastAPI backend
│   ├── main.py             # API entrypoint
│   ├── resume_parser.py    # PDF parsing logic
│   ├── llm_analyzer.py     # AI analysis logic
│   └── requirements.txt    # Python dependencies
├── frontend/               # Next.js frontend
│   ├── pages/              # Next.js pages
│   ├── components/         # React components
│   ├── styles/             # CSS styles
│   └── public/             # Static assets
└── README.md              # This file
```

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **PyMuPDF** - PDF parsing and text extraction
- **OpenAI API** - LLM for resume analysis
- **Pydantic** - Data validation

### Frontend
- **Next.js 14** - React framework
- **TailwindCSS** - Utility-first CSS
- **ShadCN/UI** - Component library
- **TypeScript** - Type safety

## 📋 API Endpoints

- `POST /analyze` - Analyze resume with role context
- `GET /health` - Health check endpoint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- OpenAI for providing the LLM capabilities
- The open-source community for the amazing tools and libraries 