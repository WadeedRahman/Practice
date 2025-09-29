import fs from "node:fs";
import path from "node:path";

const loadLocalEnv = () => {
  const candidates = [".env.local", ".env"];

  for (const candidate of candidates) {
    const absolute = path.resolve(candidate);
    if (!fs.existsSync(absolute)) {
      continue;
    }

    const lines = fs.readFileSync(absolute, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        continue;
      }

      const equalsIndex = trimmed.indexOf("=");
      if (equalsIndex === -1) {
        continue;
      }

      const key = trimmed.slice(0, equalsIndex).trim();
      if (!key || process.env[key]) {
        continue;
      }

      const rawValue = trimmed.slice(equalsIndex + 1).trim();
      const value = rawValue.replace(/^['"]|['"]$/g, "");
      process.env[key] = value;
    }

    break;
  }
};

loadLocalEnv();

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
