# VEGA STORE

## GitHub Pages
1. Make a repository and push everything in this folder (including `.github`) to the `main` branch.
2. Repository Settings > Pages > Source: **GitHub Actions**.
3. Supabase dashboard > Authentication > URL Configuration: add `https://USERNAME.github.io/REPO/**` to Redirect URLs, or Discord login will not return to the site.

## Images on Supabase Storage (optional)
`SUPABASE_SERVICE_KEY=your_service_role_key node tools/upload-to-supabase.mjs`, then commit and push.
Never commit or share the service role key.

## Website aur web app
- Website (default): `https://USERNAME.github.io/REPO/` ko browser mein kholein.
- Web app: "Install app" / "Add to Home Screen" karke icon se kholein (entry page `pwa.html`, ise delete na karein).
- Purana installed app ho to pehle uninstall karke dobara install karein.
- Installed app mein bhi website dekhni ho: URL ke aage `?web=1`.
- Browser mein app UI test karna ho: URL ke aage `?app=1`.

## Snow
Sirf web app ke main page par. Code `vg-snow.js` mein hai: flakes ki ginti `MAXF`, shake ki sensitivity `jolt>11`.

## Store (Lukit theme)
- Supabase: `store.sql` ek baar SQL Editor mein run karein (table `store_items`, RLS admin-only write).
- Admin panel > Manage Store: item add, edit, hide/show, delete. Har item ka post (Post text + Details) wahin se bharein.
- Web app > Store tab: home grid, item post, cart, favourites. Table khali ho to sample items dikhte hain.
- Preview bina database ke: `store-preview.html` kholein (`vg-store.js` isi folder mein honi chahiye).
