from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from dotenv import load_dotenv
from resume_parser import extract_text_from_pdf
from llm_analyzer import analyze_resume
from pydantic import BaseModel
from typing import Optional
from loguru import logger

# Load environment variables
load_dotenv()

# Configure logging
LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO").upper()
logger.remove()
logger.add(
    sink=lambda msg: print(msg, end=""),
    level=LOG_LEVEL,
    format="<green>{time:YYYY-MM-DD HH:mm:ss}</green> | <level>{level: <8}</level> | <cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - <level>{message}</level>"
)
logger.info(f"Logging initialized at {LOG_LEVEL} level.")

app = FastAPI(
    title="ResumeGPT API",
    description="AI-powered resume analysis and feedback",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalysisRequest(BaseModel):
    resume_text: str
    job_role: str

@app.get("/")
async def root():
    logger.info("Root endpoint hit.")
    return {"message": "ResumeGPT API is running! 🧠"}

@app.get("/health")
async def health_check():
    logger.info("Health check endpoint hit.")
    return {"status": "healthy", "message": "ResumeGPT API is operational"}

@app.post("/analyze")
async def analyze_resume_endpoint(
    file: UploadFile = File(...),
    job_role: str = Form(...)
):
    """
    Analyze a resume PDF and provide AI-powered feedback
    """
    logger.info(f"/analyze called with file: {file.filename}, job_role: {job_role}")
    try:
        # Validate file type
        if not file.filename.lower().endswith('.pdf'):
            logger.warning(f"Rejected file (not PDF): {file.filename}")
            raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
        # Extract text from PDF
        resume_text = await extract_text_from_pdf(file)
        logger.info(f"Extracted text from PDF: {len(resume_text)} characters")
        
        if not resume_text.strip():
            logger.warning(f"No text extracted from PDF: {file.filename}")
            raise HTTPException(status_code=400, detail="Could not extract text from PDF. Please ensure the PDF contains readable text.")
        
        # Analyze resume with AI
        analysis_result = await analyze_resume(resume_text, job_role)
        logger.info(f"AI analysis completed for file: {file.filename}")
        
        return JSONResponse(content=analysis_result)
        
    except Exception as e:
        logger.exception(f"Error in /analyze: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.post("/analyze-text")
async def analyze_resume_text(request: AnalysisRequest):
    """
    Analyze resume text directly (without file upload)
    """
    logger.info("/analyze-text called.")
    try:
        analysis_result = await analyze_resume(request.resume_text, request.job_role)
        logger.info("AI analysis completed for /analyze-text.")
        return JSONResponse(content=analysis_result)
        
    except Exception as e:
        logger.exception(f"Error in /analyze-text: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    logger.info("Starting ResumeGPT backend with Uvicorn...")
    uvicorn.run(app, host="0.0.0.0", port=8000) 