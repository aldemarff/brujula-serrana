// Mapa del sitio para buscadores (Google, Bing): /sitemap.xml
import { getLugares, getMunicipios } from "@/lib/datos";
import { URL_SITIO } from "@/lib/sitio";

export default async function sitemap() {
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  const fijas = ["", "/explorar", "/mapa", "/acerca"].map((ruta) => ({
    url: `${URL_SITIO}${ruta}`,
    changeFrequency: "weekly",
    priority: ruta === "" ? 1 : 0.8,
  }));
  const munis = municipios
    .filter((m) => lugares.some((l) => l.municipio === m.prefijo))
    .map((m) => ({ url: `${URL_SITIO}/municipio/${m.prefijo}`, changeFrequency: "weekly", priority: 0.7 }));
  const fichas = lugares.map((l) => ({ url: `${URL_SITIO}/lugar/${l.codigo}`, changeFrequency: "monthly", priority: 0.6 }));
  return [...fijas, ...munis, ...fichas];
}
