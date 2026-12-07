// Consultas de ejemplo que se pueden ejecutar en vivo desde la página /base-de-datos.
// Solo se permiten estas (lista cerrada): el visitante elige una, el servidor la corre en MongoDB
// y devuelve el resultado, el tiempo y el "plan de ejecución" (si usó un índice o revisó toda la colección).
//
// "codigo" es el texto que se muestra en pantalla, escrito como se teclearía en mongosh.

const TEXTO_MAX = 40;

export function limpiarTermino(valor) {
  const t = String(valor ?? "").trim().slice(0, TEXTO_MAX);
  return t || "cascada";
}

export const CONSULTAS = [
  {
    id: "por-codigo",
    titulo: "Buscar un lugar por su código",
    tipo: "find",
    explicacion:
      "Busca un solo documento por su código. Como existe un índice único en codigo, MongoDB va directo al documento (IXSCAN) sin revisar los demás.",
    codigo: `db.lugares.findOne(
  { codigo: "JAL-010" },
  { _id: 0, codigo: 1, nombre: 1, categoria: 1, localidad: 1 }
)`,
    cursor: (db) =>
      db
        .collection("lugares")
        .find({ codigo: "JAL-010" }, { projection: { _id: 0, codigo: 1, nombre: 1, categoria: 1, localidad: 1 } })
        .limit(1),
  },
  {
    id: "sin-indice",
    titulo: "Buscar por localidad (sin índice)",
    tipo: "find",
    explicacion:
      "El campo localidad no tiene índice, así que MongoDB tiene que revisar TODOS los documentos de la colección (COLLSCAN). Compara los documentos examinados con la consulta anterior.",
    codigo: `db.lugares.find(
  { localidad: "Concá" },
  { _id: 0, codigo: 1, nombre: 1, categoria: 1 }
)`,
    cursor: (db) =>
      db.collection("lugares").find({ localidad: "Concá" }, { projection: { _id: 0, codigo: 1, nombre: 1, categoria: 1 } }),
  },
  {
    id: "filtro-compuesto",
    titulo: "Filtrar por municipio y categoría",
    tipo: "find",
    explicacion:
      "Usa el índice compuesto { municipio, categoria }: con un solo índice resuelve los dos filtros. Es la consulta que hace la página Explorar.",
    codigo: `db.lugares.find(
  { municipio: "ARS", categoria: "Natural" },
  { _id: 0, codigo: 1, nombre: 1, localidad: 1 }
).sort({ nombre: 1 })`,
    cursor: (db) =>
      db
        .collection("lugares")
        .find({ municipio: "ARS", categoria: "Natural" }, { projection: { _id: 0, codigo: 1, nombre: 1, localidad: 1 } })
        .sort({ nombre: 1 }),
  },
  {
    id: "texto",
    titulo: "Búsqueda de texto en español",
    tipo: "find",
    conTermino: true,
    explicacion:
      "Usa el índice de texto (nombre, descripción y localidad, en español). Ignora acentos y mayúsculas, y ordena por relevancia (textScore). Cambia la palabra y vuelve a ejecutar.",
    codigo: (t) => `db.lugares.find(
  { $text: { $search: ${JSON.stringify(t)} } },
  { _id: 0, codigo: 1, nombre: 1, relevancia: { $meta: "textScore" } }
).sort({ relevancia: { $meta: "textScore" } }).limit(8)`,
    cursor: (db, t) =>
      db
        .collection("lugares")
        .find({ $text: { $search: t } }, { projection: { _id: 0, codigo: 1, nombre: 1, relevancia: { $meta: "textScore" } } })
        .sort({ relevancia: { $meta: "textScore" } })
        .limit(8),
  },
  {
    id: "por-municipio",
    titulo: "Lugares por municipio (agregación + $lookup)",
    tipo: "aggregate",
    explicacion:
      "Una tubería de agregación: agrupa los lugares por municipio ($group), cuenta los verificados y une cada grupo con su municipio ($lookup, el equivalente a un JOIN de SQL).",
    codigo: `db.lugares.aggregate([
  { $group: {
      _id: "$municipio",
      lugares: { $sum: 1 },
      verificados: { $sum: { $cond: [{ $eq: ["$por_verificar", 1] }, 0, 1] } }
  } },
  { $lookup: { from: "municipios", localField: "_id",
               foreignField: "prefijo", as: "m" } },
  { $project: { _id: 0, prefijo: "$_id", municipio: { $first: "$m.nombre" },
                lugares: 1, verificados: 1 } },
  { $sort: { lugares: -1 } }
])`,
    pipeline: [
      {
        $group: {
          _id: "$municipio",
          lugares: { $sum: 1 },
          verificados: { $sum: { $cond: [{ $eq: ["$por_verificar", 1] }, 0, 1] } },
        },
      },
      { $lookup: { from: "municipios", localField: "_id", foreignField: "prefijo", as: "m" } },
      { $project: { _id: 0, prefijo: "$_id", municipio: { $first: "$m.nombre" }, lugares: 1, verificados: 1 } },
      { $sort: { lugares: -1 } },
    ],
    coleccion: "lugares",
  },
  {
    id: "fotos-licencias",
    titulo: "Fotos por licencia ($unwind de un arreglo)",
    tipo: "aggregate",
    explicacion:
      "Las fotos se guardan DENTRO de cada lugar, como un arreglo. $unwind separa ese arreglo en un documento por foto para poder contarlas por licencia. En SQL esto necesitaría otra tabla.",
    codigo: `db.lugares.aggregate([
  { $unwind: "$fotos" },
  { $group: { _id: "$fotos.licencia", fotos: { $sum: 1 },
              lugares: { $addToSet: "$codigo" } } },
  { $project: { _id: 0, licencia: "$_id", fotos: 1,
                lugares: { $size: "$lugares" } } },
  { $sort: { fotos: -1 } }
])`,
    pipeline: [
      { $unwind: "$fotos" },
      { $group: { _id: "$fotos.licencia", fotos: { $sum: 1 }, lugares: { $addToSet: "$codigo" } } },
      { $project: { _id: 0, licencia: "$_id", fotos: 1, lugares: { $size: "$lugares" } } },
      { $sort: { fotos: -1 } },
    ],
    coleccion: "lugares",
  },
];

/** Texto de la consulta para mostrar en pantalla. */
export function codigoDe(consulta, termino) {
  return typeof consulta.codigo === "function" ? consulta.codigo(limpiarTermino(termino)) : consulta.codigo;
}
