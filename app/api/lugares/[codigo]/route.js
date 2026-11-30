// GET /api/lugares/JAL-010  → ficha completa de un lugar, con su municipio y las rutas donde aparece.
import { conBase, error, ok, SIN_ID } from "@/lib/api";

export const GET = conBase(async (db, _request, { params }) => {
  const codigo = (await params).codigo.toUpperCase();
  if (!/^[A-Z]{3}-\d{3}$/.test(codigo)) return error("El código debe verse como JAL-010");

  const lugar = await db.collection("lugares").findOne({ codigo, activo: 1 }, { projection: SIN_ID });
  if (!lugar) return error(`No existe el lugar "${codigo}"`, 404);

  const [municipio, rutas] = await Promise.all([
    db.collection("municipios").findOne({ prefijo: lugar.municipio }, { projection: { _id: 0, prefijo: 1, nombre: 1 } }),
    db
      .collection("rutas")
      .find({ "paradas.codigos": codigo }, { projection: { _id: 0, id: 1, nombre: 1, modo: 1 } })
      .toArray(),
  ]);

  return ok({ datos: { ...lugar, municipio_info: municipio, rutas, pagina: `/lugar/${codigo}` } });
});
