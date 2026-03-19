from __future__ import annotations

from typing import Any, Dict, Literal, Optional

from pydantic import BaseModel, Field


class Feature(BaseModel):
    id: str = Field(..., description="Internal feature id")
    title: str
    description: str
    frontend_path: str = Field(..., description="Route on the frontend, e.g. /faceswap")


class ApiStatus(BaseModel):
    status: Literal["ok", "error"]
    feature: Optional[str] = None
    message: str
    result: Optional[Dict[str, Any]] = None

