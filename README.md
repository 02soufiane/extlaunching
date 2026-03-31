# ExtLaunch Local Demo

A local-first Next.js demo of a browser extension discovery and launch platform.

## What is included

- Homepage with:
  - Extension of the Day
  - Live activity ticker
  - Countdown timer
  - Launching Today
  - Curated collections
  - Trending this month
  - Top makers
  - Newsletter signup
- Submit page for makers
- Maker dashboard with stats and chart
- Admin dashboard where submissions can be approved or rejected
- Extension detail page with comments and upvotes
- User switcher in the header to simulate maker/admin roles
- LocalStorage-only persistence for quick testing

## Important note

This version does **not** use a database, Neon, Auth.js, or Cloudflare R2.
Everything is stored in browser localStorage so you can test quickly on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`

## Deploy to Vercel

1. Push this folder to a new GitHub repository
2. Import the repo into Vercel
3. Deploy with default settings

No environment variables are required for this test version.

## Demo flow

- Default user is a maker
- Use the top-right user switcher to change between:
  - Sofian (maker)
  - Emma Chen (maker)
  - Admin
- Submit an extension from `/submit`
- Open `/admin` as Admin and approve or reject it
- Check `/dashboard` as the maker again

## Structure

- `app/` Next.js App Router pages
- `components/` reusable UI
- `lib/seed.ts` demo seed data
- `lib/storage.ts` localStorage data layer
- `lib/types.ts` app types

## Next step after testing

When you are ready, this can be upgraded to:

- Neon PostgreSQL
- Auth.js with Google and GitHub login
- Cloudflare R2 for uploaded icons
- Real API routes and server actions
- Scheduled launches and cron-driven featured items
