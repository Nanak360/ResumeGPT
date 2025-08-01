la = {
    "properties": {
        "strengths": [
            "Quantifiable achievements",
            "Strong action verbs",
            "Technical keywords",
        ],
        "weaknesses": [
            "Lack of specific metrics",
            "No relevant certifications",
            "Limited education details",
        ],
        "suggestions": [
            "Include more technical details",
            "Add relevant certifications",
            "Consider additional education or training",
        ],
        "missing_skills": [
            "Cloud computing experience",
            "DevOps skills",
            "Machine learning expertise",
        ],
        "resume_score": 72,
        "format_score": 18,
        "content_score": 24,
        "relevance_score": 22,
        "ats_score": 16,
        "summary": "This resume demonstrates strong technical skills and achievements, but could benefit from additional details and certifications to make it more competitive for a Senior Software Engineer role at Google.",
    }
}
s = '{"properties": {"strengths": ["Quantifiable achievements and impact", "Strong action verbs and technical keywords", "Relevant experience with Atlassian products"], "weaknesses": ["Lack of specific numbers and metrics", "Limited detail on project outcomes", "No clear career progression"], "suggestions": ["Include more specific numbers and metrics in bullet points", "Provide more detail on project outcomes and impact", "Consider adding a section for career progression and achievements beyond the current role"], "missing_skills": ["Cloud architecture experience", "Machine learning expertise"], "resume_score": 82, "format_score": 20, "content_score": 25, "relevance_score": 18, "ats_score": 15, "summary": "This resume demonstrates strong technical skills and relevant experience with Atlassian products. However, it could benefit from more quantifiable achievements, detailed project outcomes, and career progression information."}'
import json

print(json.loads(s))
{
    "properties": {
        "strengths": [
            "Quantifiable achievements and impact",
            "Strong action verbs and technical keywords",
            "Relevant experience for software engineer role",
        ],
        "weaknesses": [
            "Lack of specific numbers in some bullet points",
            "No clear career progression",
            "Some skills listed but not demonstrated",
        ],
        "suggestions": [
            "Add more specific numbers to quantify achievements",
            "Consider adding a project or personal website to showcase work",
            "Emphasize soft skills such as teamwork and communication",
        ],
        "missing_skills": [
            "Cloud architecture experience",
            "DevOps skills",
            "Experience with containerization",
        ],
        "resume_score": 82,
        "format_score": 18,
        "content_score": 28,
        "relevance_score": 22,
        "ats_score": 16,
        "summary": "This resume showcases strong technical skills and relevant experience for a software engineer role. However, it could benefit from more specific numbers to quantify achievements and clearer career progression.",
    }
}
