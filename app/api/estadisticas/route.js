// GET /api/estadisticas  → cifras del inventario calculadas por MongoDB (agregaciones).
import { conBase, ok } from "@/lib/api";

export const GET = conBase(async (db) => {
  const [[r], rutas, sugerencias] = await Promise.all([
    db
      .collection("lugares")
      .aggregate([
        { $match: { activo: 1 } },
        {
          // $facet corre varias agregaciones a la vez sobre los mismos documentos.
          $facet: {
            total: [{ $count: "n" }],
            verificados: [{ $match: { por_verificar: { $ne: 1 } } }, { $count: "n" }],
            con_coordenadas: [{ $match: { latitud: { $ne: null }, longitud: { $ne: null } } }, { $count: "n" }],
            con_fotos: [{ $match: { "fotos.0": { $exists: true } } }, { $count: "n" }],
            fotos: [{ $group: { _id: null, n: { $sum: { $size: { $ifNull: ["$fotos", []] } } } } }],
            por_categoria: [{ $group: { _id: "$categoria", total: { $sum: 1 } } }, { $sort: { total: -1 } }],
            por_municipio: [{ $group: { _id: "$municipio", total: { $sum: 1 } } }, { $sort: { total: -1 } }],
            por_precision: [{ $group: { _id: "$precision_coord", total: { $sum: 1 } } }, { $sort: { total: -1 } }],
            mejor_calificados: [
              { $match: { calificacion_google: { $ne: null } } },
              { $sort: { calificacion_google: -1, num_resenas: -1 } },
              { $limit: 5 },
              { $project: { _id: 0, codigo: 1, nombre: 1, calificacion_google: 1, num_resenas: 1 } },
            ],
          },
        },
      ])
      .toArray(),
    db.collection("rutas").countDocuments(),
    db.collection("sugerencias").countDocuments(),
  ]);

  const n = (arr) => arr[0]?.n ?? 0;
  const mapa = (arr) => Object.fromEntries(arr.map((x) => [x._id ?? "sin_dato", x.total]));
  return ok({
    datos: {
      lugares: n(r.total),
      verificados: n(r.verificados),
      con_coordenadas: n(r.con_coordenadas),
      con_fotos: n(r.con_fotos),
      fotos: n(r.fotos),
      rutas,
      sugerencias_recibidas: sugerencias,
      por_categoria: mapa(r.por_categoria),
      por_municipio: mapa(r.por_municipio),
      por_precision: mapa(r.por_precision),
      mejor_calificados: r.mejor_calificados,
    },
  });
});
