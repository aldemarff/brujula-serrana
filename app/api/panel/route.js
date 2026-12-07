// GET /api/panel                      → estado de la base en vivo: conexión, tamaño, colecciones, índices,
//                                        reglas de validación y un documento de ejemplo por colección.
// GET /api/panel?consulta=por-codigo  → ejecuta una de las consultas de lib/consultas-panel.js y devuelve
//                                        el resultado, el tiempo y el plan de ejecución (explain).
// Es de solo lectura y solo corre consultas de una lista cerrada.
import { connection } from "next/server";
import { conBase, error, ok } from "@/lib/api";
import { CONSULTAS, codigoDe, limpiarTermino } from "@/lib/consultas-panel";

const LIMITE_M0_MB = 512; // espacio del plan gratuito M0 de Atlas

// Cómo mostrar un documento de ejemplo de cada colección (sin campos enormes).
const MUESTRAS = {
  municipios: { filtro: { prefijo: "JAL" }, proyeccion: {} },
  lugares: { filtro: { codigo: "JAL-010" }, proyeccion: { fotos: { $slice: 1 } } },
  rutas: { filtro: {}, proyeccion: { linea: 0, tramos: 0 } },
};

function entorno() {
  const uri = process.env.MONGODB_URI ?? "";
  if (uri.startsWith("mongodb+srv://") || uri.includes(".mongodb.net")) return "MongoDB Atlas (nube)";
  if (/localhost|127\.0\.0\.1/.test(uri)) return "MongoDB local";
  return "MongoDB";
}

// Convierte ObjectId y fechas a texto para poder mandarlos como JSON.
function aJson(doc) {
  return JSON.parse(
    JSON.stringify(doc, (k, v) => (v && typeof v === "object" && v._bsontype === "ObjectId" ? `ObjectId("${v}")` : v))
  );
}

async function resumen(db) {
  const t0 = performance.now();
  await db.command({ ping: 1 });
  const ping_ms = Math.round(performance.now() - t0);

  const [info, stats, lista] = await Promise.all([
    db.command({ buildInfo: 1 }).catch(() => null),
    db.stats().catch(() => null),
    db.listCollections({}, { nameOnly: false }).toArray(),
  ]);

  const colecciones = await Promise.all(
    lista
      .filter((c) => c.type !== "view" && !c.name.startsWith("system."))
      .map(async (c) => {
        const col = db.collection(c.name);
        const muestra = MUESTRAS[c.name];
        const [documentos, indices, ejemplo] = await Promise.all([
          col.countDocuments(),
          col.indexes(),
          muestra ? col.findOne(muestra.filtro, { projection: muestra.proyeccion }) : null,
        ]);
        const esquema = c.options?.validator?.$jsonSchema;
        return {
          nombre: c.name,
          documentos,
          indices: indices.map((i) => ({
            nombre: i.name,
            campos: i.key,
            unico: !!i.unique,
            texto: !!i.textIndexVersion,
          })),
          validacion: esquema
            ? {
                obligatorios: esquema.required ?? [],
                campos: Object.keys(esquema.properties ?? {}).length,
                nivel: c.options.validationLevel ?? "strict",
                accion: c.options.validationAction ?? "error",
              }
            : null,
          ejemplo: ejemplo ? aJson(ejemplo) : null,
        };
      })
  );
  // Orden fijo: primero las colecciones principales.
  const ORDEN = ["municipios", "lugares", "rutas", "sugerencias", "meta"];
  colecciones.sort((a, b) => (ORDEN.indexOf(a.nombre) + 1 || 99) - (ORDEN.indexOf(b.nombre) + 1 || 99));

  const mb = (bytes) => (bytes == null ? null : Math.round((bytes / 1024 / 1024) * 100) / 100);
  return {
    conexion: {
      estado: "conectado",
      entorno: entorno(),
      version: info?.version ?? null,
      base: db.databaseName,
      ping_ms,
      consultado: new Date().toISOString(),
    },
    almacenamiento: stats
      ? {
          documentos: stats.objects,
          datos_mb: mb(stats.dataSize),
          disco_mb: mb(stats.storageSize),
          indices_mb: mb(stats.indexSize),
          limite_mb: entorno().includes("Atlas") ? LIMITE_M0_MB : null,
        }
      : null,
    colecciones,
  };
}

// Resume el plan de ejecución: qué etapas usó, qué índice y cuántos documentos revisó.
function resumirPlan(explain) {
  const etapas = [];
  let indice = null;
  const recorrer = (nodo) => {
    if (!nodo || typeof nodo !== "object") return;
    if (nodo.stage) etapas.push(nodo.stage);
    if (nodo.indexName && !indice) indice = nodo.indexName;
    for (const hijo of [nodo.inputStage, ...(nodo.inputStages ?? [])]) recorrer(hijo);
  };
  const plan = explain?.queryPlanner?.winningPlan;
  recorrer(plan?.queryPlan ?? plan);
  const ex = explain?.executionStats;
  return {
    etapas,
    indice,
    usa_indice: etapas.some((e) => e === "IXSCAN" || e === "TEXT_MATCH" || e === "TEXT" || e === "EXPRESS_IXSCAN"),
    docs_examinados: ex?.totalDocsExamined ?? null,
    llaves_examinadas: ex?.totalKeysExamined ?? null,
    devueltos: ex?.nReturned ?? null,
  };
}

async function ejecutar(db, consulta, termino) {
  const t0 = performance.now();
  let resultado;
  let plan = null;
  if (consulta.tipo === "find") {
    resultado = await consulta.cursor(db, termino).toArray();
    const ms = Math.round(performance.now() - t0);
    const explain = await consulta.cursor(db, termino).explain("executionStats").catch(() => null);
    plan = explain ? resumirPlan(explain) : null;
    return { resultado, ms, plan };
  }
  resultado = await db.collection(consulta.coleccion).aggregate(consulta.pipeline).toArray();
  return { resultado, ms: Math.round(performance.now() - t0), plan };
}

export const GET = conBase(async (db, request) => {
  await connection(); // siempre en vivo: nunca se guarda en caché
  const params = new URL(request.url).searchParams;
  const id = params.get("consulta");
  if (!id) return ok({ datos: await resumen(db) });

  const consulta = CONSULTAS.find((c) => c.id === id);
  if (!consulta) return error(`No existe la consulta "${id}". Opciones: ${CONSULTAS.map((c) => c.id).join(", ")}`, 404);
  const termino = limpiarTermino(params.get("q"));
  const { resultado, ms, plan } = await ejecutar(db, consulta, termino);
  return ok({
    consulta: id,
    codigo: codigoDe(consulta, termino),
    ms,
    total: resultado.length,
    plan,
    datos: aJson(resultado),
  });
});
