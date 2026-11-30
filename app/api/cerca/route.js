// GET /api/cerca?lat=21.218&lng=-99.473&km=10&limite=10
// Lugares más cercanos a un punto, con su distancia en línea recta.
import { conBase, decimal, distanciaKm, entero, error, ok } from "@/lib/api";

export const GET = conBase(async (db, request) => {
  const p = request.nextUrl.searchParams;
  const lat = decimal(p.get("lat"));
  const lng = decimal(p.get("lng"));
  if (lat == null || lng == null || Math.abs(lat) > 90 || Math.abs(lng) > 180)
    return error("Faltan lat y lng válidos, ej. /api/cerca?lat=21.218&lng=-99.473");
  const km = entero(p.get("km"), { defecto: 15, min: 1, max: 200 });
  const limite = entero(p.get("limite"), { defecto: 10, min: 1, max: 50 });

  // Pedimos solo los lugares con coordenadas útiles y calculamos la distancia a cada uno.
  const conCoord = await db
    .collection("lugares")
    .find(
      { activo: 1, latitud: { $ne: null }, longitud: { $ne: null }, precision_coord: { $ne: "no_aplica" } },
      {
        projection: {
          _id: 0,
          codigo: 1,
          nombre: 1,
          categoria: 1,
          municipio: 1,
          localidad: 1,
          latitud: 1,
          longitud: 1,
          precision_coord: 1,
        },
      }
    )
    .toArray();

  const datos = conCoord
    .map((l) => ({ ...l, distancia_km: Math.round(distanciaKm(lat, lng, l.latitud, l.longitud) * 10) / 10 }))
    .filter((l) => l.distancia_km <= km)
    .sort((a, b) => a.distancia_km - b.distancia_km)
    .slice(0, limite);

  return ok({ punto: { lat, lng }, radio_km: km, total: datos.length, datos });
});
