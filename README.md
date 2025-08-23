# Navryt-Main (Vite + React + Tailwind)

## Local dev
npm install
npm run dev

## Build
npm run build

## Netlify
Build command: npm run build
Publish directory: dist

## Supabase Auth setup

1. Create a [Supabase](https://supabase.com) project.
2. Copy the project URL and anon key from **Project Settings → API**.
3. On Netlify, set environment variables `SUPABASE_URL` and `SUPABASE_ANON_KEY` with those values.
4. For local development you can define them in HTML using:

   ```html
   <script>
     window.SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co'
     window.SUPABASE_ANON_KEY = 'YOUR_ANON_KEY'
   </script>
   ```

   (do **not** commit service keys).

### Testing the flow 

1. Visit /login and request a sign-in link.
2. Click the link in the email to land on /auth/callback.
3. Then it check user already has boarding data or not, if user has boarding data it will redirect user to /dashboard page.
4. If user don't have boarding data, it will redirect the user to boarding page, where user will fill the details and then go to dashbord page.
3. You should be redirected to / and the navbar should show your email with a “Sign out” option.
4. Test
