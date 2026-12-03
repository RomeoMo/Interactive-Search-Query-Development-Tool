from fastapi import FastAPI

from app.search import router as search_router

app = FastAPI()

app.include_router(search_router)


@app.get("/health")
def health():
    return {"status": "ok"}