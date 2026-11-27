// Ayudantes compartidos por el mapa 2D (Leaflet) y el mapa 3D (MapLibre).

/** Distancia en kilómetros entre dos puntos (fórmula del haversine). */
export function distanciaKm(a, b) {
  const rad = (g) => (g * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export const CENTRO_SIERRA = { lat: 21.2, lng: -99.47 };

// Si varios puntos tienen exactamente las mismas coordenadas (p. ej. el centro del pueblo),
// los acomodamos en un pequeño círculo para que no queden encimados.
export function separarRepetidos(puntos) {
  const grupos = {};
  for (const p of puntos) {
    const k = `${p.lat.toFixed(5)},${p.lng.toFixed(5)}`;
    (grupos[k] ??= []).push(p);
  }
  return Object.values(grupos).flatMap((g) => {
    if (g.length < 2) return g;
    const r = 0.0012 + 0.00015 * g.length;
    return g.map((p, i) => {
      const a = (2 * Math.PI * i) / g.length;
      return { ...p, lat: p.lat + r * Math.sin(a), lng: p.lng + r * Math.cos(a) };
    });
  });
}

/** ¿El usuario pidió menos animaciones en su sistema? */
export function prefiereMenosMovimiento() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
