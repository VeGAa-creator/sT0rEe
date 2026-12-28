# VEGA STORE

## GitHub Pages
1. Make a repository and push everything in this folder (including `.github`) to the `main` branch.
2. Repository Settings > Pages > Source: **GitHub Actions**.
3. Supabase dashboard > Authentication > URL Configuration: add `https://USERNAME.github.io/REPO/**` to Redirect URLs, or Discord login will not return to the site.

## Images on Supabase Storage (optional)
`SUPABASE_SERVICE_KEY=your_service_role_key node tools/upload-to-supabase.mjs`, then commit and push.
Never commit or share the service role key.
