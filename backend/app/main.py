from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import health, cultos

app = FastAPI(
    title="Calebe Church API",
    description="API institucional da Calebe Church",
    version="0.1.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://calebechurch.com.br",
        "https://www.calebechurch.com.br",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=False,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["Accept", "Content-Type"],
)

@app.api_route("/", methods=["GET", "HEAD"])
def read_root():
    return {"message": "API Calebe Funcionando"}

app.include_router(health.router)
app.include_router(cultos.router)
