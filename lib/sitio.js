// Dirección pública del sitio. En Vercel se toma de la variable automática
// VERCEL_PROJECT_PRODUCTION_URL; en tu computadora, de localhost.
export const URL_SITIO = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
