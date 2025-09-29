export function required(v: string | undefined, name: string) {
  if (!v) {
    const message = `Environment variable '${name}' is required but was not provided. Check your deployment configuration.`;
    console.error(message);
    throw new Error(message);
  }
  return v;
}

const sanitizeUrl = (rawUrl: string) => new URL(rawUrl).toString();

const ensureAbsoluteUrl = (value: string | undefined, fallbackPath: string) => {
  if (value) {
    try {
      return sanitizeUrl(value);
    } catch (error) {
      console.error(
        `Value '${value}' is not a valid absolute URL. Falling back to '${fallbackPath}'.`,
        error
      );
    }
  }

  const base = `${VITE_BASE_URL}/`;
  return new URL(fallbackPath.replace(/^\//, ""), base).toString();
};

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

  if (import.meta.env.PROD) {
    const expectedProdOrigins = new Set([
      "https://navryt.com",
      "https://www.navryt.com",
    ]);
    if (!expectedProdOrigins.has(sanitized)) {
      console.warn(
        `VITE_BASE_URL is '${rawUrl}', expected one of ${Array.from(expectedProdOrigins).join(', ')}.`
      );
    }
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

export const DASHBOARD_URL = ensureAbsoluteUrl(
  import.meta.env.VITE_DASHBOARD_URL,
  "/dashboard"
);

export const LOGIN_URL = ensureAbsoluteUrl(
  import.meta.env.VITE_LOGIN_URL,
  "/login"
);
