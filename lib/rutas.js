// Ayudantes para las rutas sugeridas (/rutas). No consultan la base: solo arman los datos.

/** "173" → "2 h 53 min" */
export function formatoDuracion(min) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export const TEXTO_MODO = { auto: "en auto", pie: "caminando" };

/**
 * Une cada parada con sus lugares. La ubicación de la parada es la de su primer lugar.
 * @returns la ruta con `paradasDetalle` y `mapa` (lo mínimo que necesita el mapa del navegador)
 */
export function armarRuta(ruta, lugares, { lineaLigera = false } = {}) {
  const porCodigo = new Map(lugares.map((l) => [l.codigo, l]));
  const paradasDetalle = ruta.paradas
    .map((p, i) => {
      const suyos = p.codigos.map((c) => porCodigo.get(c)).filter(Boolean);
      const principal = suyos[0];
      if (!principal || principal.latitud == null) return null;
      return {
        numero: i + 1,
        lat: principal.latitud,
        lng: principal.longitud,
        titulo: principal.nombre,
        href: `/lugar/${principal.codigo}`,
        precision: principal.precision_coord,
        lugares: suyos,
        tramo: ruta.tramos?.[i] ?? null, // distancia y tiempo hasta la siguiente parada
      };
    })
    .filter(Boolean);

  // Para el mapa general basta con 1 de cada 3 puntos del trazo (pesa menos).
  const linea = lineaLigera ? (ruta.linea ?? []).filter((_, i, a) => i % 3 === 0 || i === a.length - 1) : ruta.linea ?? [];

  return {
    ...ruta,
    paradasDetalle,
    hayAproximadas: paradasDetalle.some((p) => !["exacta", "aproximada"].includes(p.precision)),
    mapa: {
      id: ruta.id,
      nombre: ruta.nombre,
      color: ruta.color,
      href: `/rutas/${ruta.id}`,
      linea,
      paradas: paradasDetalle.map(({ lat, lng, titulo, href }) => ({ lat, lng, titulo, href })),
    },
  };
}

/** Enlace para abrir la ruta completa en Google Maps (con paradas intermedias). */
export function urlGoogleMaps(ruta) {
  const pts = ruta.paradasDetalle.map((p) => `${p.lat},${p.lng}`);
  if (pts.length < 2) return null;
  const params = new URLSearchParams({
    api: "1",
    origin: pts[0],
    destination: pts.at(-1),
    travelmode: ruta.modo === "pie" ? "walking" : "driving",
  });
  if (pts.length > 2) params.set("waypoints", pts.slice(1, -1).join("|"));
  return `https://www.google.com/maps/dir/?${params}`;
}
