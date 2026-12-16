/**
 * Public address of the website (no trailing slash).
 * NEXT_PUBLIC_SITE_URL wins (set it once you have your own domain). On Vercel without it,
 * the project's production address is used; locally it falls back to localhost.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/+$/, "");
