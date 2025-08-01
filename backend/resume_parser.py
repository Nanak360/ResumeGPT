import fitz  # PyMuPDF
import io
from typing import Optional
from loguru import logger

async def extract_text_from_pdf(file) -> str:
    """
    Extract text content from a PDF file
    
    Args:
        file: UploadFile object from FastAPI
        
    Returns:
        str: Extracted text from the PDF
    """
    try:
        # Read the uploaded file content
        content = await file.read()
        logger.info(f"Read {len(content)} bytes from uploaded PDF.")
        
        # Open the PDF document
        doc = fitz.open(stream=content, filetype="pdf")
        logger.info(f"Opened PDF with {len(doc)} pages.")
        
        text_content = []
        
        # Extract text from each page
        for page_num in range(len(doc)):
            page = doc.load_page(page_num)
            text = page.get_text()
            logger.debug(f"Extracted {len(text)} characters from page {page_num+1}.")
            text_content.append(text)
        
        # Close the document
        doc.close()
        
        # Join all text content
        full_text = "\n".join(text_content)
        
        # Clean up the text
        cleaned_text = clean_extracted_text(full_text)
        logger.info(f"Total cleaned text length: {len(cleaned_text)} characters.")
        
        return cleaned_text
        
    except Exception as e:
        logger.exception(f"Failed to extract text from PDF: {str(e)}")
        raise Exception(f"Failed to extract text from PDF: {str(e)}")

def clean_extracted_text(text: str) -> str:
    """
    Clean and normalize extracted text
    
    Args:
        text: Raw extracted text
        
    Returns:
        str: Cleaned text
    """
    if not text:
        return ""
    
    # Remove excessive whitespace
    lines = text.split('\n')
    cleaned_lines = []
    
    for line in lines:
        # Remove leading/trailing whitespace
        line = line.strip()
        
        # Skip empty lines
        if not line:
            continue
            
        # Remove excessive spaces within lines
        line = ' '.join(line.split())
        
        cleaned_lines.append(line)
    
    # Join lines back together
    cleaned_text = '\n'.join(cleaned_lines)
    
    return cleaned_text

def extract_text_from_pdf_sync(file_path: str) -> str:
    """
    Synchronous version for testing purposes
    
    Args:
        file_path: Path to the PDF file
        
    Returns:
        str: Extracted text from the PDF
    """
    try:
        doc = fitz.open(file_path)
        
        text_content = []
        
        for page_num in range(len(doc)):
            page = doc.load_page(page_num)
            text = page.get_text()
            text_content.append(text)
        
        doc.close()
        
        full_text = "\n".join(text_content)
        cleaned_text = clean_extracted_text(full_text)
        
        return cleaned_text
        
    except Exception as e:
        raise Exception(f"Failed to extract text from PDF: {str(e)}") 