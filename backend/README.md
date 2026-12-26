# Live Public Visitor Locations Setup

`visitors.html` stays strictly honest and displays no fake data until `VISITORS_API_URL` in `script.js` points to a live backend returning:

```json
{
  "total": 128,
  "updatedAt": "2026-12-26T16:50:00Z",
  "locations": [
    { "city": "Bengaluru", "country": "IN", "countryCode": "IN", "lat": 12.9, "lon": 77.6, "count": 42 }
  ]
}
```

## Option A — Cloudflare Worker + KV (free tier, ~2 min)
1. Create a KV namespace in Cloudflare named `VISITORS`.
2. Create a new Worker and paste `backend/visitors-worker.js`.
3. Under **Settings → Bindings**, bind your KV namespace with variable name `VISITORS`.
4. Deploy and copy your Worker URL (for example `https://esihsi-visitors.<subdomain>.workers.dev/visitors`).
5. Paste that URL into `const VISITORS_API_URL = '...';` at the top of `script.js` and push to `main`.

## Option B — Google Cloud (Firestore + Cloud Run)
Connect **Google Cloud** in Antigravity and ask to deploy the visitor counter; the same JSON contract plugs straight into `VISITORS_API_URL`.
