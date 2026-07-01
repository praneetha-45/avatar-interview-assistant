# 3D Avatar English Interview Assistant

This project provides a real-time interview practice assistant using a Ready Player Me 3D avatar with lip sync.

- Backend: Flask, MongoDB, service stubs (STT Whisper, Coqui TTS, grammar, aligner, semantic, moderation, Gemini)
- Frontend: React + Vite, Three.js + @react-three/fiber/drei, Ready Player Me avatar loader, basic recording and scoring UI

## Monorepo Structure
```
avatar-assistant/
  backend/
    app/
      main.py
      routes/
        session.py
        check.py
      services/
        stt.py
        tts.py
        grammar.py
        aligner.py
        semantic.py
        gemini_client.py
        moderation.py
      db/
        mongo.py
    requirements.txt
  frontend/
    index.html
    vite.config.js
    package.json
    src/
      main.jsx
      App.jsx
      api/
        apiClient.js
        webrtc.js
      components/
        AvatarScene.jsx
        InterviewPanel.jsx
        ScoreReport.jsx
```

## Setup

### Backend
1. Create a Python venv and install deps:
```
python -m venv .venv
. .venv/Scripts/activate
pip install -r avatar-assistant/backend/requirements.txt
```
2. Set environment variables (create `.env` at repo root or set in shell):
```
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=avatar_assistant
PORT=8000
```
3. Run:
```
python avatar-assistant/backend/app/main.py
```

### Frontend
1. Install Node.js LTS.
2. Install deps:
```
cd avatar-assistant/frontend
npm install
```
3. Start dev server:
```
npm run dev
```

Frontend dev server proxies API to http://localhost:8000.

## Notes
- STT, TTS, WebRTC, and Gemini integrations are placeholders; wire them to your actual services.
- For viseme-based lip sync, map the `tts.visemes` timeline to your avatar blendshape names.
- For better pronunciation scoring, integrate a proper forced aligner.
