from fastapi import FastAPI
from .api.chat_routes import router as chat_router
from .core.config import settings


app = FastAPI(title="AI-Powered Todo Chatbot Backend")


@app.on_event("startup")
async def startup_event():
    # Initialize database
    from .services.database import init_db
    await init_db()


# Include routers
app.include_router(chat_router, prefix="/api/{user_id}")


@app.get("/")
def read_root():
    return {"message": "Welcome to the AI-Powered Todo Chatbot Backend!"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}