# WISHORAA — Every Wish, Unforgettable (v2.0)

The next evolution of **Wishora** — the personalised New Year keepsake that unfolds with a 3D golden gift box, optional music, and instant share links.

**Wishoraa** turns any celebration into a keepsake: more occasions, live countdowns, a public Wish Wall, voice narration, QR sharing, and an admin console — all deployable on Vercel or Docker.

## Run locally

Requires [Node.js 20+](https://nodejs.org/) and [Bun](https://bun.sh/) (for audio generation).

```bash
npm install
cp .env.example .env.local        # fill in the variables below
npm run dev                       # http://localhost:3000
npm run typecheck && npm run build
npm test                          # unit tests (occasions, validation, greeting ids)
```

| Variable | Purpose |
|---|---|
| `WISHORAA_SUPABASE_URL` | Supabase project URL (server only) |
| `WISHORAA_SUPABASE_SERVICE_ROLE_KEY` | Service-role key (server only, never `NEXT_PUBLIC_`) |
| `WISHORAA_SITE_URL` | Public site URL, e.g. `https://wishoraa.app` – used for share links, Open Graph and metadata. Falls back to Vercel's production/preview URL if unset. |
| `WISHORAA_ADMIN_KEY` | Key for the `/admin` console (generate: `openssl rand -hex 24`) |

If the Supabase variables are missing, the API answers 503 with a friendly message and pages show the generic error screen; details go to the server log only.

## Database (Supabase → SQL Editor)

Run `supabase/schema.sql` once on a fresh project (it is idempotent). It creates the `greetings`, `deleted_greetings`, `reports` and `rate_limits` tables plus the shared rate-limit function. Migration `003_occasions_wishwall.sql` upgrades older deployments.

All tables have RLS enabled with no public policies and no grants for `anon`/`authenticated`; only server routes (service role) can read or write.

## New in v2.0 — Wishoraa

1. **Occasions & countdowns** — wishes now carry a celebration (`new-year`, `birthday`, `valentine`, `christmas`, `diwali`, `eid`, `mothers-day`, `fathers-day`, `anniversary`, `friendship`, `graduation`). Fixed-date celebrations render a live countdown; headings adapt per celebration.
2. **Public Wish Wall** — senders can publish wishes to `/explore`; the wall lists published wishes and each opens the full keepsake.
3. **Voice narration** — recipients can listen to the wish aloud via the Web Speech API (device-side only, never stored or sent anywhere).
4. **QR sharing** — the success screen renders a scannable QR code for the greeting link.
5. **Admin console** — `/admin?key=…` with stats, recent wishes and report triage (server actions to dismiss reports / remove wishes).
6. **Six new keepsakes** — Aurora Veil, Solar Flare, Emberlight, Starfall, Candlelight Waltz, Royal Dawn join the gallery.
7. **Custom audio upload** — users can upload their own music file (mobile friendly, max 10 MB) via `POST /api/audio`; it is stored in the Supabase Storage bucket `wishoraa-audio` and played for the recipient after they tap to open.

## Custom audio upload setup

Create a public storage bucket (one-time):
```sql
insert into storage.buckets (id, name, public) values ('wishoraa-audio', 'wishoraa-audio', true) on conflict do nothing;
```

Add to `.env.local`:
```
WISHORAA_SUPABASE_URL=...
WISHORAA_SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...   # same URL, public — used for the uploaded-audio player src
WISHORAA_SITE_URL=...
WISHORAA_ADMIN_KEY=...
```
`NEXT_PUBLIC_SUPABASE_URL` must be set so the browser can play uploaded tracks (falls back to the server var otherwise).

## Deploy

### Vercel
1. Push to GitHub → Vercel → Import. Framework preset: Next.js (no overrides).
2. Settings → Environment Variables: add the four variables above (Production + Preview).
3. Deploy. Add your domain under Settings → Domains, set `WISHORAA_SITE_URL` to it, redeploy.

### Docker
```bash
docker build -t wishoraa .
docker run -p 3000:3000 --env-file .env.local wishoraa
```

## Launch checklist
- [ ] `schema.sql` executed; env vars set; domain + `WISHORAA_SITE_URL` set
- [ ] `npm run typecheck`, `npm test` and `npm run build` pass
- [ ] Create a wish (published) and open the link, tap, confirm audio starts only after the tap
- [ ] Share via WhatsApp; check the link preview (WhatsApp/X cache previews – use their debuggers to refresh)
- [ ] Open `/explore` and confirm the published wish appears
- [ ] Check `/admin?key=<WISHORAA_ADMIN_KEY>` loads stats

## How it works
`/create` → `POST /api/greetings` (4 KB streaming body limit, server-side validation, shared rate limit) → `/success/[slug]` (copy, QR, WhatsApp, native share, delete) → `/w/[slug]` (intro → gift → reveal; music only after a tap; live countdown; voice narration) → `/explore` (public wall) → `/report/[slug]` (abuse reports).
