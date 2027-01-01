# FreelanceOS

Freelance Intelligence OS: a conservative, human-approved workflow for prospect discovery, research, outreach, qualification and founder handoff.

## Structure
- `web/`: Next.js dashboard (Netlify)
- `backend/`: FastAPI service (Railway)

## Local development
Frontend:
```bash
cd web
npm install
npm run dev
```

Backend:
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Set `NEXT_PUBLIC_API_URL` to the backend URL when deploying the frontend. The backend exposes `/health` and versioned API routes under `/api/v1`.

## Safety defaults
- No outbound messages are sent automatically by this initial release.
- Outreach drafts require human approval.
- Pricing, contractual commitments and delivery promises require founder approval.
- Respect opt-outs and maintain a suppression list before enabling outreach integrations.
