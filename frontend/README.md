# Wine Quality Prediction

## Run locally

From the project root, install the Python dependencies and start the API:

```bash
python -m pip install -r requirements.txt
python -m uvicorn backend.main:app --reload --port 8000
```

In another terminal, run the frontend:

```bash
cd frontend
npm ci
npm run dev
```

The Vite development server proxies `/api` requests to the local FastAPI server.

## Deploy to Vercel

Import the repository into Vercel and keep the project root set to the repository root. The root `vercel.json` installs and builds the Vite app, serves its `frontend/dist` output, and routes `/api/*` requests to the FastAPI function. Python dependencies are listed in the root `requirements.txt`; the model artifacts are included from `backend/`.

The prediction endpoint is available at `/api/predict`. The legacy `/predict` endpoint remains available for local callers.
