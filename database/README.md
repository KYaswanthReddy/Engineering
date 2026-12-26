# PulseHub Database Layer

Standalone MongoDB layer containing connection management, Mongoose schema factories, realistic initial seed data, and an idempotent CLI seed script.

## Structure

- `config/connection.js` — Shared MongoDB connection and graceful disconnect helpers.
- `schemas/platformSchema.js` — Social media API integration metadata, masked key hint, SHA-256 fingerprint, rate-limit quotas, scopes, and latency stats.
- `schemas/apiEventSchema.js` — Webhook deliveries, status toggles, health pings, key rotations, and console calls.
- `schemas/metricSnapshotSchema.js` — Hourly request volume, success/error counts, and latency aggregates for the 24h telemetry chart.
- `schemas/index.js` — Registers all models cleanly onto any Mongoose instance (preventing duplicate connection bugs when consumed by `backend/`).
- `seed/initialData.js` — Deterministic starter dataset for Instagram, YouTube, X, LinkedIn, TikTok, Discord, Reddit, and Threads.
- `seed/seed.js` — CLI runner (`npm run seed` or `npm run seed:reset`).

## Security Note

Raw social API secrets are **never** stored in MongoDB collections. Each platform document stores only:
- `keyHint`: a masked preview (e.g., `ig_live_•••••8f2a`)
- `keyFingerprint`: a SHA-256 digest prefix used for rotation auditing
