import logging
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agent import get_safari_response

# Show the agent's warnings and errors (e.g. a failed OpenAI call) in the server console.
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")

app = FastAPI(title="Yala Safari AI Assistant API", version="1.0.0")

# Enable Cross-Origin Resource Sharing for React Vite frontend
allowed_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: list[ChatMessage]

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "Yala Safari AI Naturalist Agent"}

@app.post("/api/chat")
def chat(request: ChatRequest):
    if not request.messages:
        raise HTTPException(status_code=400, detail="Message thread cannot be empty.")
    
    history = [{"role": m.role, "content": m.content} for m in request.messages]
    result = get_safari_response(history)
    return {
        "status": "success",
        "reply": result["reply"],
        "action": result["action"],
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8001))
    uvicorn.run("main:app", host="127.0.0.1", port=port, reload=True)
