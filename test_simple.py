#!/usr/bin/env python3

from fastapi import FastAPI, Body
import uvicorn
import json

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "Simple test API is running"}


@app.post("/chat")
async def chat(message: str = Body(...)):
    return {"response": f"Received: {message}", "timestamp": "2024-01-01T00:00:00"}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
