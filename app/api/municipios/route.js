// GET /api/municipios  → los 5 municipios con cuántos lugares tiene cada uno.
import { conBase, ok } from "@/lib/api";

const activos = { $filter: { input: "$suyos", cond: { $eq: ["$$this.activo", 1] } } };

export const GET = conBase(async (db) => {
  // $lookup une cada municipio con sus lugares (como un JOIN de SQL) y luego los contamos.
  const datos = await db
    .collection("municipios")
    .aggregate([
      { $lookup: { from: "lugares", localField: "prefijo", foreignField: "municipio", as: "suyos" } },
      { $set: { suyos: activos } },
      {
        $project: {
          _id: 0,
          prefijo: 1,
          nombre: 1,
          estado: 1,
          lema: 1,
          imagen: 1,
          total_lugares: { $size: "$suyos" },
          verificados: { $size: { $filter: { input: "$suyos", cond: { $ne: ["$$this.por_verificar", 1] } } } },
        },
      },
      { $set: { estado_inventario: { $cond: [{ $gt: ["$total_lugares", 0] }, "activo", "proximamente"] } } },
      { $sort: { total_lugares: -1, nombre: 1 } },
    ])
    .toArray();
  return ok({ total: datos.length, datos });
});
