// GET /api/rutas/cinco-misiones  → una ruta con sus paradas en orden y los datos de cada lugar.
import { conBase, error, ok } from "@/lib/api";

export const GET = conBase(async (db, request, { params }) => {
  const { id } = await params;
  const conLinea = request.nextUrl.searchParams.get("linea") === "1";

  const [ruta] = await db
    .collection("rutas")
    .aggregate([
      { $match: { id } },
      // Traemos los lugares de todas las paradas en una sola consulta (como un JOIN).
      {
        $lookup: {
          from: "lugares",
          let: {
            codigos: { $reduce: { input: "$paradas.codigos", initialValue: [], in: { $concatArrays: ["$$value", "$$this"] } } },
          },
          pipeline: [
            { $match: { $expr: { $in: ["$codigo", "$$codigos"] } } },
            { $project: { _id: 0, codigo: 1, nombre: 1, categoria: 1, localidad: 1, latitud: 1, longitud: 1 } },
          ],
          as: "lugares",
        },
      },
      { $project: conLinea ? { _id: 0, orden: 0 } : { _id: 0, orden: 0, linea: 0 } },
    ])
    .toArray();

  if (!ruta) return error(`No existe la ruta "${id}"`, 404);

  const porCodigo = new Map(ruta.lugares.map((l) => [l.codigo, l]));
  const { lugares: _lugares, paradas, tramos, ...resto } = ruta;
  return ok({
    datos: {
      ...resto,
      paradas: paradas.map((p, i) => ({
        numero: i + 1,
        lugares: p.codigos.map((c) => porCodigo.get(c)).filter(Boolean),
        hasta_la_siguiente: tramos?.[i] ?? null,
      })),
      pagina: `/rutas/${id}`,
    },
  });
});
