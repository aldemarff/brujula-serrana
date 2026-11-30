// Ayudantes para la API REST (carpeta app/api/). Todas las respuestas tienen la misma forma:
//   Éxito:  { ok: true, ...datos }
//   Error:  { ok: false, error: "mensaje" }   con su código HTTP (400, 404, 500...)

import { getDb } from "./mongodb";

// La API es pública y de solo lectura (salvo /api/sugerencias), así que cualquier sitio puede consultarla.
const CABECERAS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function ok(datos, estado = 200) {
  return Response.json({ ok: true, ...datos }, { status: estado, headers: CABECERAS });
}

export function error(mensaje, estado = 400) {
  return Response.json({ ok: false, error: mensaje }, { status: estado, headers: CABECERAS });
}

/** Respuesta a la "pregunta previa" (preflight) que hacen los navegadores antes de un POST desde otro sitio. */
export function opciones() {
  return new Response(null, { status: 204, headers: CABECERAS });
}

/**
 * Envuelve un manejador: abre la base y, si algo falla, responde 500 sin mostrar detalles internos.
 * Uso: export const GET = conBase(async (db, request, contexto) => ok({...}))
 */
export function conBase(manejador) {
  return async (request, contexto) => {
    try {
      const db = await getDb();
      return await manejador(db, request, contexto);
    } catch (err) {
      console.error("[api]", request.method, new URL(request.url).pathname, err);
      return error("Error interno del servidor", 500);
    }
  };
}

/** Lee un número entero de la URL dentro de un rango. */
export function entero(valor, { defecto, min, max }) {
  const n = Number.parseInt(valor ?? "", 10);
  if (Number.isNaN(n)) return defecto;
  return Math.min(max, Math.max(min, n));
}

/** Lee un número decimal; devuelve null si no es válido. */
export function decimal(valor) {
  const n = Number.parseFloat(valor ?? "");
  return Number.isFinite(n) ? n : null;
}

// Nunca mandamos el _id interno de Mongo.
export const SIN_ID = { _id: 0 };

// Campos de un lugar en los listados (la ficha completa está en /api/lugares/[codigo]).
export const CAMPOS_RESUMEN = {
  _id: 0,
  codigo: 1,
  nombre: 1,
  municipio: 1,
  categoria: 1,
  subcategoria: 1,
  localidad: 1,
  calificacion_google: 1,
  num_resenas: 1,
  latitud: 1,
  longitud: 1,
  precision_coord: 1,
  por_verificar: 1,
  foto: { $ifNull: [{ $arrayElemAt: ["$fotos.miniatura", 0] }, null] },
};

/** Distancia en km entre dos puntos (fórmula del haversine). */
export function distanciaKm(lat1, lng1, lat2, lng2) {
  const rad = (g) => (g * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}
