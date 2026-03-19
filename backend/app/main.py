from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import emote_recognition_router, faceswap_router
from .schemas import Feature

app = FastAPI(title="Clash Royale - Feature API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health() -> dict:
    return {"status": "ok"}


@app.get("/api/features")
async def features() -> list[Feature]:
    # Rejestr funkcji: łatwo dopisać kolejne moduły (nowa strona + nowy router).
    return [
        Feature(
            id="faceswap",
            title="FaceSwap",
            description="Podmień twarze (demo UI + stub backendu).",
            frontend_path="/faceswap",
        ),
        Feature(
            id="emote-recognition",
            title="Clash Royale Emote Recognition",
            description="Rozpoznawanie emota z obrazu (demo UI + stub backendu).",
            frontend_path="/emote-recognition",
        ),
    ]


app.include_router(faceswap_router)
app.include_router(emote_recognition_router)

