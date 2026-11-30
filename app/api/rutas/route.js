// GET /api/rutas  → rutas sugeridas (sin el trazo, que pesa mucho). Con ?linea=1 incluye el trazo.
import { conBase, ok } from "@/lib/api";

export const GET = conBase(async (db, request) => {
  const conLinea = request.nextUrl.searchParams.get("linea") === "1";
  const proyeccion = conLinea ? { _id: 0, orden: 0 } : { _id: 0, orden: 0, linea: 0, tramos: 0 };
  const datos = await db.collection("rutas").find({}, { projection: proyeccion }).sort({ orden: 1 }).toArray();
  return ok({ total: datos.length, datos });
});
