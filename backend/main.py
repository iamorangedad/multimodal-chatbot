from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import base64
import io
from PIL import Image
import requests
import os
from typing import Optional
import json
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Multi-Modal Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str
    image_data: Optional[str] = None


class ChatResponse(BaseModel):
    response: str
    timestamp: str


class LLMClient:
    def __init__(self):
        self.on_premise_endpoint = os.getenv(
            "ON_PREMISE_LLM_ENDPOINT", "http://localhost:11434"
        )
        self.model_name = os.getenv("LLM_MODEL_NAME", "llava")
        self.timeout = int(os.getenv("LLM_TIMEOUT", "60"))

    def process_multimodal_request(
        self, text: str, image_data: Optional[str] = None
    ) -> str:
        try:
            # Mock response for testing
            if image_data:
                return f"Received your message: '{text}' with an image. I can see you've uploaded an image, but I'm currently in mock mode since the LLM service is not connected."
            else:
                return f"Received your message: '{text}'. I'm currently in mock mode since the LLM service is not connected."

        except Exception as e:
            return f"Error processing request: {str(e)}"


llm_client = LLMClient()


@app.get("/")
async def root():
    return {"message": "Multi-Modal Chatbot API is running"}


@app.get("/health")
async def health_check():
    try:
        response = requests.get(f"{llm_client.on_premise_endpoint}/api/tags", timeout=5)
        if response.status_code == 200:
            return {"status": "healthy", "llm_service": "connected"}
        else:
            return {"status": "degraded", "llm_service": "error"}
    except:
        return {"status": "unhealthy", "llm_service": "disconnected"}


@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        response_text = llm_client.process_multimodal_request(
            request.message, request.image_data
        )

        return ChatResponse(response=response_text, timestamp=str(datetime.now()))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/chat/upload", response_model=ChatResponse)
async def chat_with_upload(message: str = Form(...), image: UploadFile = File(None)):
    try:
        image_data = None

        if image and image.filename:
            image_content = await image.read()
            image_base64 = base64.b64encode(image_content).decode("utf-8")
            image_data = f"data:{image.content_type};base64,{image_base64}"

        response_text = llm_client.process_multimodal_request(message, image_data)

        return ChatResponse(response=response_text, timestamp=str(datetime.now()))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
