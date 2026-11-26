import { getDb } from "@/lib/mongodb";

// Ruta de diagnóstico: /api/salud
// Sirve para comprobar (en local o en Vercel) que la app sí llega a MongoDB.
export async function GET() {
  try {
    const db = await getDb();
    const [municipios, lugares] = await Promise.all([
      db.collection("municipios").countDocuments(),
      db.collection("lugares").countDocuments(),
    ]);
    return Response.json({ ok: true, municipios, lugares });
  } catch (err) {
    return Response.json({ ok: false, error: "No se pudo conectar a MongoDB" }, { status: 500 });
  }
}
