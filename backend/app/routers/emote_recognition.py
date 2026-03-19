from __future__ import annotations

import random
from typing import List

from fastapi import APIRouter, File, UploadFile

from ..schemas import ApiStatus

router = APIRouter(prefix="/api/emote-recognition", tags=["emote recognition"])


EMOTES: List[str] = [
    "Hello",
    "Thanks",
    "Sorry",
    "Nice!",
    "Attack!",
    "Defend!",
]


@router.post("/", summary="Emote recognition demo (stub)")
async def emote_recognition(image: UploadFile = File(...)) -> ApiStatus:
    # Demo stub: zwracamy losowy emote.
    # W kolejnej wersji podłączysz model ML lub prostą detekcję.
    recognized = random.choice(EMOTES)
    return ApiStatus(
        status="ok",
        feature="emote-recognition",
        message="Demo stub: backend rozpoznał (symulacja).",
        result={"image_filename": image.filename, "recognized_emote": recognized},
    )

