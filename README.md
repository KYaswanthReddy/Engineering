# PulseHub — Unified Social Media API Control Center

PulseHub is a MERN stack web application designed to centralize API management, health monitoring, rate-limit quotas, webhooks, and key controls for all your social media platforms (**Instagram**, **YouTube**, **X**, **LinkedIn**, **TikTok**, **Discord**, **Reddit**, and **Threads**) from a single home dashboard.

> This initial release ships the complete **Home Page** backed by a working Express REST API and MongoDB schema/seed layer, with separate folders for `frontend/`, `backend/`, and `database/`.

## Project Structure

```text
Engineering/
├── database/       # MongoDB connection, Mongoose schemas, seed data & CLI seed script
├── backend/        # Node.js + Express REST API server (MongoDB + demo-memory fallback)
└── frontend/       # React + Vite home page dashboard and interactive API console
```

## Quick Start

### 1. Database (MongoDB)

```bash
cd database
npm install
# Optional: set MONGO_URI (defaults to mongodb://127.0.0.1:27017/pulsehub)
npm run seed
```

### 2. Backend API (Port `5001`)

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

If MongoDB is running locally or `MONGO_URI` is configured, the backend connects via Mongoose and automatically seeds empty collections. If no MongoDB instance is reachable, it falls back gracefully to a seeded in-memory store and reports `"mode": "demo-memory"` on `/api/health` so the dashboard remains interactive immediately.

### 3. Frontend (Port `5173`)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies all `/api` requests to `http://localhost:5001`.

## Core Capabilities on the Home Page

- **Live KPI Overview**: Active connections, 24h request volume, average API latency, and aggregate quota headroom.
- **Unified Platform Grid**: Search and filter Instagram, YouTube, X, LinkedIn, TikTok, Discord, Reddit, and Threads integrations; pause/resume any API live.
- **Platform Inspector Drawer**: View OAuth scopes, run health pings, rotate masked synthetic keys, and adjust rate limits.
- **Connect New API Modal**: Register additional platform integrations without storing raw secret keys in plaintext (only masked hints and SHA-256 fingerprints are saved).
- **Interactive Telemetry & Quota Breakdown**: Hoverable 24-hour SVG traffic chart and per-platform quota bars.
- **Quick API Console**: Trigger live requests through the backend proxy and inspect formatted JSON responses with HTTP status and latency.
- **Webhook & Audit Stream**: Real-time feed recording toggles, pings, key rotations, and console calls.

## License

MIT — see [LICENSE](./LICENSE).
