# Architectique Interiors

Luxury interiors, architecture, and project services built with TanStack Start.

## Development

You need Node.js and npm.

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and configure the Supabase values. Set `GOOGLE_MAPS_API_KEY` to a server-restricted Google Places API key to load Google reviews. This key is server-only and must not use a `VITE_` prefix.

Run `npm run build` to create the production build and `npm test` to run tests.
