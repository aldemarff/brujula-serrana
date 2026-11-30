// GET /api/municipios/JAL  → un municipio con sus conteos por categoría.
import { conBase, error, ok, SIN_ID } from "@/lib/api";

export const GET = conBase(async (db, _request, { params }) => {
  const prefijo = (await params).prefijo.toUpperCase();
  const municipio = await db.collection("municipios").findOne({ prefijo }, { projection: SIN_ID });
  if (!municipio) return error(`No existe el municipio "${prefijo}"`, 404);

  // $facet calcula varias cifras a la vez sobre los lugares del municipio.
  const [conteo] = await db
    .collection("lugares")
    .aggregate([
      { $match: { municipio: prefijo, activo: 1 } },
      {
        $facet: {
          total: [{ $count: "n" }],
          por_categoria: [{ $group: { _id: "$categoria", total: { $sum: 1 } } }, { $sort: { total: -1 } }],
          verificados: [{ $match: { por_verificar: { $ne: 1 } } }, { $count: "n" }],
          con_fotos: [{ $match: { "fotos.0": { $exists: true } } }, { $count: "n" }],
        },
      },
    ])
    .toArray();

  return ok({
    datos: {
      ...municipio,
      total_lugares: conteo.total[0]?.n ?? 0,
      verificados: conteo.verificados[0]?.n ?? 0,
      con_fotos: conteo.con_fotos[0]?.n ?? 0,
      por_categoria: Object.fromEntries(conteo.por_categoria.map((c) => [c._id, c.total])),
      enlaces: { lugares: `/api/lugares?municipio=${prefijo}`, pagina: `/municipio/${prefijo}` },
    },
  });
});
