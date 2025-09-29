if (!process.env.VITE_SUPABASE_URL || !process.env.VITE_SUPABASE_ANON_KEY) {
  console.error('Missing VITE_* Supabase envs');
  process.exit(1);
}

const baseUrl = process.env.VITE_BASE_URL;
if (!baseUrl) {
  console.error('Missing VITE_BASE_URL');
  process.exit(1);
}

const normalized = baseUrl.replace(/[#/]+$/, '');

const allowedUrls = [
  'http://localhost:5173',        // local dev
  'https://staging.navryt.com',   // staging
  'https://navryt.com',           // production
  'https://www.navryt.com',       // production (www)
];

if (!allowedUrls.includes(normalized)) {
  console.error(
    `VITE_BASE_URL must be one of: ${allowedUrls.join(', ')} (without trailing slash or '#')`
  );
  process.exit(1);
}

console.log(` Using BASE_URL: ${normalized}`);
