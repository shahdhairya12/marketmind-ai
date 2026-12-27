# MarketMind AI

An independent Indian-market research workspace. The first milestone establishes a React + Vite + TypeScript frontend, Supabase client configuration, and a user-scoped database foundation.

## Stack

- React 18, Vite, TypeScript
- Supabase Auth + PostgreSQL (RLS)
- Recharts for dashboard visualisation
- Planned server-side services: Python FastAPI, Claude/OpenAI, MCP gateway, Dhan read-only integration

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` to connect a Supabase project. The dashboard can render without Supabase configured; account-backed features must remain disabled until configured.

## Supabase setup

Run `supabase/migrations/0001_initial_schema.sql` in the Supabase SQL editor or through the Supabase CLI. The migration creates user-owned watchlists, watchlist items, and research notes with Row Level Security enabled.

## Security boundaries

- Only the Supabase anon/publishable key may be used in the browser.
- Never put the Supabase service-role key, Dhan access token, or model API keys in `VITE_*` variables.
- Broker credentials and model calls belong in a trusted server-side API.
- The initial broker integration is read-only. No live order placement is included.
- Market figures currently shown in the dashboard are illustrative UI preview data, not live prices or investment recommendations.

## Roadmap

1. Frontend foundation and dashboard shell (current)
2. Supabase authentication and persisted watchlists
3. FastAPI service and market-data provider abstraction
4. Dhan OAuth/token lifecycle and read-only holdings/positions
5. AI research orchestration and MCP tools
6. Testing, observability, security review, and deployment
