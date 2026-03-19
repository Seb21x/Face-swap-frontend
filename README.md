# Clash Royale - Demo Features (FastAPI + React)

Uruchomienie (Docker):

1. `docker compose up --build`
2. Frontend: http://localhost:8080
3. Backend: http://localhost:8000

## Co jest wdrożone

- Strona główna z wyborem funkcji.
- `FaceSwap` (UI + stub backendu): endpoint `POST /api/faceswap/`.
- `Emote Recognition` (UI + stub backendu): endpoint `POST /api/emote-recognition/`.

## Rozszerzanie

Dodawanie nowej funkcji:

1. Dopisz router w `backend/app/routers/...py`.
2. Dodaj wpis do listy w `backend/app/main.py` w `/api/features`.
3. Dodaj nową stronę w React `frontend/src/pages/...tsx` i trasę w `frontend/src/App.tsx`.

