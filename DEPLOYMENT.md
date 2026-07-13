# FlowPilot deployment guide

## Vercel + Supabase
1. Create a Supabase project.
2. Run migrations in `supabase/migrations/`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Deploy `frontend/` to Vercel.
5. Configure auth redirect URLs and password reset URLs in Supabase.

## Docker
1. Build the frontend with Vite.
2. Serve the `dist/` output with Nginx or a static container.
3. Inject runtime environment variables during build or deployment.
