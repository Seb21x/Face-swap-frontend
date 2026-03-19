from __future__ import annotations

from fastapi import APIRouter, File, UploadFile

from ..schemas import ApiStatus

router = APIRouter(prefix="/api/faceswap", tags=["faceswap"])


@router.post("/", summary="Faceswap demo (stub)")
async def faceswap(image1: UploadFile = File(...), image2: UploadFile = File(...)) -> ApiStatus:
    # Demo stub: w docelowej wersji tutaj zrobisz właściwą logikę faceswapa.
    # Walidacja plików/rozmiarów zostanie dodana w kolejnych iteracjach.
    return ApiStatus(
        status="ok",
        feature="faceswap",
        message="Demo stub: backend przyjął pliki i zwrócił przykładowy wynik.",
        result={
            "input_images": {"image1_filename": image1.filename, "image2_filename": image2.filename},
            "output": None,
        },
    )

