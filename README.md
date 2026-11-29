# Rumah AI Affiliate Studio MVP

Starter PWA/frontend and Supabase backend starter. This is an early MVP, not a finished 3D office or automatic MP4 renderer.

## Quick setup
1. Install Node.js 20+ and run `npm install`, then `npm run dev`.
2. Copy `.env.example` to `.env.local` and add Supabase URL and publishable key.
3. Run `supabase/migrations/001_init.sql` in the Supabase SQL Editor.
4. Configure the `affiliate-generate` Supabase Edge Function with `GEMINI_API_KEY`, `SUPABASE_URL`, and `SUPABASE_ANON_KEY` secrets, then deploy it with Supabase CLI.

The app is a responsive PWA scaffold with a virtual office-inspired dashboard, 10 agent cards, a mission form, and a storyboard-generation function. It is not yet a 3D scene or video renderer.
