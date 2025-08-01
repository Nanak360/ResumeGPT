import os
import json
from typing import Dict, List, Any
import asyncio
from dotenv import load_dotenv
from loguru import logger
from langchain_community.chat_models import ChatOllama
from langchain_core.prompts import ChatPromptTemplate
from langchain.output_parsers.json import SimpleJsonOutputParser
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.prompts import PromptTemplate
from pydantic import BaseModel, Field, model_validator

# Load environment variables
load_dotenv()

# Submodel for score breakdown
class ScoreBreakdown(BaseModel):
    format_score: int = Field(description="Score for format and structure")
    content_score: int = Field(description="Score for content quality")
    relevance_score: int = Field(description="Score for role relevance")
    ats_score: int = Field(description="Score for ATS compatibility")

# Define the output schema for structured analysis
class ResumeAnalysis(BaseModel):
    strengths: List[str] = Field(
        description="List of 3-5 key strengths of this resume"
    )
    weaknesses: List[str] = Field(
        description="List of 3-5 areas that need improvement"
    )
    suggestions: List[str] = Field(
        description="List of 5-7 specific, actionable suggestions for improvement"
    )
    missing_skills: List[str] = Field(
        description="List of 3-5 skills that are commonly required for this role but missing from the resume"
    )
    resume_score: int = Field(
        ge=0, le=100, description="Overall resume score out of 100"
    )
    format_score: int = Field(
        ge=0, le=25, description="Score for format and structure"
    )
    content_score: int = Field(
        ge=0, le=30, description="Score for content quality"
    )
    relevance_score: int = Field(
        ge=0, le=25, description="Score for role relevance"
    )
    ats_score: int = Field(
        ge=0, le=20, description="Score for ATS compatibility"
    )
    summary: str = Field(
        description="A brief 2-3 sentence summary of the overall assessment"
    )

    @model_validator(mode="before")
    @classmethod
    def validate_score_totals(cls, values: dict) -> dict:
        total = (
            values.get("format_score", 0)
            + values.get("content_score", 0)
            + values.get("relevance_score", 0)
            + values.get("ats_score", 0)
        )
        if "resume_score" in values and values["resume_score"] != total:
            raise ValueError("resume_score must be the sum of the individual section scores.")
        return values
def convert_to_analysis_result(data: dict) -> dict:
    props = data.get("properties", {})
    
    return {
        "strengths": props.get("strengths", []),
        "weaknesses": props.get("weaknesses", []),
        "suggestions": props.get("suggestions", []),
        "missing_skills": props.get("missing_skills", []),
        "resume_score": props.get("resume_score", 0),
        "score_breakdown": {
            "format_score": props.get("format_score", 0),
            "content_score": props.get("content_score", 0),
            "relevance_score": props.get("relevance_score", 0),
            "ats_score": props.get("ats_score", 0),
        },
        "summary": props.get("summary", "")
    }
def get_langchain_client():
    """Initialize LangChain client for Ollama (llama3)"""
    try:
        # By default, Ollama runs at http://localhost:11434
        return ChatOllama(
            model="llama3.2",
            base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434"),
            temperature=0.3,
            max_tokens=2000,
        )
    except Exception as e:
        logger.error(f"Failed to initialize LangChain Ollama client: {str(e)}")
        raise ValueError(f"LangChain Ollama client initialization failed: {str(e)}")

def create_analysis_prompt() -> PromptTemplate:
    """Create a structured prompt template for resume analysis"""
    parser = PydanticOutputParser(pydantic_object=ResumeAnalysis)
    prompt = PromptTemplate(
        template="""You are an expert technical recruiter and resume reviewer with deep knowledge of hiring best practices, ATS systems, and industry standards.\n\n
                    You are analyzing a resume for the position: \"{job_role}\"\n\n \n
                    RESUME CONTENT:\n{resume_text} \n
                    \n\nPlease provide a comprehensive analysis following these guidelines:\n
                    1. Focus on quantifiable achievements and impact\n
                    2. Consider ATS (Applicant Tracking System) compatibility\n
                    3. Evaluate relevance to the specific job role\n
                    4. Look for strong action verbs and technical keywords\n
                    5. Assess overall structure and readability\n
                    6. Consider industry standards and best practices\n\n
                    Score the resume out of 100 based on:\n
                        - Format and structure (25 points)\n
                        - Content quality and achievements (30 points)\n
                        - Relevance to target role (25 points)\n
                        - ATS compatibility (20 points)\n\n
                    You need to provide the following fields in the JSON format:
                        strengths, weaknesses, suggestions, missing_skills, resume_score, format_score, content_score, relevance_score, ats_score, summary
                    Provide your analysis in the specified JSON format.\n
                    Response Format: {format_instructions} \n
                    You need to make sure that you do not add anything more apart from whatever is mentioned in Response Format. \n\n
                    Make sure the response:
                        - Is strictly valid JSON \n
                        - Does not exceed three recommendations \n
                        - Does not add any additional commentary or explanation beyond the specified JSON keys \n
                    """,
        input_variables=["job_role", "resume_text"],
        partial_variables={"format_instructions": parser.get_format_instructions()},
    )
    logger.info(f"Prompt ==>> {prompt}")
    return prompt, parser

async def analyze_resume(resume_text: str, job_role: str) -> Dict[str, Any]:
    """
    Analyze resume using LangChain (Ollama/llama3) and return structured feedback
    """
    logger.info(f"Analyzing resume for role: {job_role} (Ollama/llama3)")
    try:
        # Initialize LangChain components
        llm = get_langchain_client()
        prompt, parser = create_analysis_prompt()
        json_parser = SimpleJsonOutputParser()
        # Create the chain
        chain = prompt | llm | json_parser
        # Execute the analysis
        logger.info("Calling Ollama (llama3) for resume analysis...")
        result = await chain.ainvoke({
            "resume_text": resume_text,
            "job_role": job_role,
            "return_only_outputs": True
        })
        print(type(result), 'result ==>>>>>> ', result)   
        return convert_to_analysis_result(result)
    except Exception as e:
        logger.exception(f"Error during Ollama (llama3) analysis: {str(e)}")
        # Fallback to a basic analysis if AI call fails
        return create_fallback_analysis(resume_text, job_role, str(e))

def create_fallback_analysis(resume_text: str, job_role: str, error_message: str = "") -> Dict[str, Any]:
    """
    Create a fallback analysis when AI analysis fails
    """
    logger.warning(f"Using fallback analysis due to error: {error_message}")
    # Basic analysis based on text length and content
    text_length = len(resume_text)
    word_count = len(resume_text.split())
    # Simple scoring based on content length
    if word_count > 500:
        base_score = 75
    elif word_count > 300:
        base_score = 65
    else:
        base_score = 50
    return {
        "strengths": [
            "Resume contains relevant content",
            "Basic structure is present"
        ],
        "weaknesses": [
            "Unable to perform detailed AI analysis",
            "Consider uploading a different PDF format"
        ],
        "suggestions": [
            "Ensure your PDF contains readable text (not just images)",
            "Try converting your resume to a different PDF format",
            "Consider using a text-based resume format"
        ],
        "missing_skills": [
            "Unable to analyze missing skills due to processing error"
        ],
        "resume_score": base_score,
        "score_breakdown": ScoreBreakdown(
            format_score=base_score,
            content_score=base_score,
            relevance_score=base_score,
            ats_score=base_score
        ).model_dump(),
        "summary": 'Please try again with a different resume format.',
        "error": error_message if error_message else None
    }

async def test_analysis():
    """
    Test function for the analyzer
    """
    test_resume = """
    John Doe
    Software Engineer
    
    EXPERIENCE
    Senior Developer at Tech Corp (2020-2023)
    - Developed web applications using React and Node.js
    - Improved system performance by 25%
    - Led a team of 3 developers
    
    EDUCATION
    BS Computer Science, University of Technology
    """
    test_role = "Senior Software Engineer at Google"
    result = await analyze_resume(test_resume, test_role)
    print(json.dumps(result, indent=2))

if __name__ == "__main__":
    asyncio.run(test_analysis()) 