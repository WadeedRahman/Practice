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
if (normalized !== 'https://www.navryt.com') {
  console.error(
    "VITE_BASE_URL must be 'https://www.navryt.com' without trailing slash or '#'",
  );
  process.exit(1);
}
