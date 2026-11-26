// Instrucciones para buscadores: /robots.txt
import { URL_SITIO } from "@/lib/sitio";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/mis-lugares"] },
    sitemap: `${URL_SITIO}/sitemap.xml`,
  };
}
