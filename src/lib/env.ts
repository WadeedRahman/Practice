export function required(v: string | undefined, name: string) {
  if (!v) {
    const message = `Environment variable '${name}' is required but was not provided. Check your deployment configuration.`;
    console.error(message);
    throw new Error(message);
  }
  return v;
}

export const VITE_BASE_URL = (() => {
  const envUrl = import.meta.env.VITE_BASE_URL;
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  let rawUrl = envUrl || origin;

  try {
    rawUrl = new URL(rawUrl).toString();
  } catch {
    if (origin) {
      console.error(
        `VITE_BASE_URL ('${rawUrl}') is invalid; falling back to '${origin}'.`
      );
      rawUrl = origin;
    } else {
      const message = `VITE_BASE_URL ('${rawUrl}') is not a valid absolute URL.`;
      console.error(message);
      throw new Error(message);
    }
  }
  
  const sanitized = rawUrl.replace(/[#/]+$/, "");

  if (!envUrl) {
    console.warn(`VITE_BASE_URL is not set; using '${origin}'.`);
  }

  if (import.meta.env.PROD && sanitized !== "https://www.navryt.com") {
    console.warn(
      `VITE_BASE_URL is '${rawUrl}', expected 'https://www.navryt.com'.`
    );
  }

  return sanitized;
})();

export const VITE_SUPABASE_URL = required(
  import.meta.env.VITE_SUPABASE_URL,
  "VITE_SUPABASE_URL"
);
export const VITE_SUPABASE_ANON_KEY = required(
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  "VITE_SUPABASE_ANON_KEY"
);
