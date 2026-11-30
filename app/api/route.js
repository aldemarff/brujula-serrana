// GET /api  → índice de la API: qué endpoints hay y cómo usarlos.
import { ENDPOINTS } from "@/lib/endpoints";

export function GET() {
  return Response.json({
    ok: true,
    nombre: "API de Brújula Serrana",
    descripcion: "Inventario turístico de la Sierra Gorda de Querétaro. Respuestas en JSON, datos desde MongoDB.",
    documentacion: "/backend",
    endpoints: ENDPOINTS.map(({ metodo, ruta, descripcion, ejemplo }) => ({ metodo, ruta, descripcion, ejemplo })),
  });
}
