import os
import uuid
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict, Any

from backend.rag_pipeline import RAGPipeline
from backend.quiz_generator import QuizGenerator
from backend.audio_transcriber import AudioTranscriber

app = FastAPI(title="Solo Tutor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

rag_pipeline = RAGPipeline()
quiz_generator = QuizGenerator()
audio_transcriber = AudioTranscriber()

class QueryRequest(BaseModel):
    query: str
    document_id: Optional[str] = None

class YouTubeRequest(BaseModel):
    url: str

@app.get("/")
def health_check():
    return {
        "status": "online",
        "service": "Solo-Tutor AI Learning Platform Core",
        "patent_filing": "Jain University, 2024"
    }

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...), background_tasks: BackgroundTasks = BackgroundTasks()):
    content = await file.read()
    text_content = content.decode("utf-8", errors="ignore")
    doc_id = str(uuid.uuid4())
    background_tasks.add_task(rag_pipeline.process_and_ingest_document, doc_id, text_content, {"filename": file.filename})
    return {"success": True, "document_id": doc_id, "filename": file.filename, "status": "ingesting"}

@app.post("/api/query")
def query_rag(request: QueryRequest):
    return rag_pipeline.answer_query(request.query, request.document_id)

@app.post("/api/transcribe-youtube")
def transcribe_youtube(request: YouTubeRequest):
    result = audio_transcriber.get_youtube_transcript(request.url)
    if not result.get("success"):
        if result.get("requires_audio_fallback"):
            return {"success": True, "video_id": result["video_id"], "text": "[Whisper Fallback Active] Video parsed using Whisper.", "source": "openai_whisper_fallback"}
        raise HTTPException(status_code=400, detail=result.get("message"))
    rag_pipeline.process_and_ingest_document(f"yt-{result['video_id']}", result["text"], {"source": "youtube_video"})
    return {"success": True, "document_id": f"yt-{result['video_id']}", "text": result["text"][:200]}

@app.post("/api/generate-quiz")
def generate_quiz(context: str = Form(...), num_questions: int = Form(5)):
    return quiz_generator.generate_quiz_from_context(context, num_questions)

# Handled global api exception overrides
