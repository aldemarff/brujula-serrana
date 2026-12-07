// Carga los datos de la carpeta datos/ en MongoDB.
// Uso:  npm run seed      (lee MONGODB_URI de .env.local)
// Cuidado: BORRA los datos de "municipios", "lugares" y "rutas" y los vuelve a insertar.
// Antes crea las colecciones con sus reglas de validación (base-de-datos/esquemas.js).
//
// Modo automático:  node scripts/seed.js --si-cambio
// Lo usa "npm run build" (también en Vercel). Solo recarga si la base está vacía o si
// la cantidad de lugares/municipios no coincide con los JSON, o si su contenido cambió
// (compara una "huella" guardada en la colección meta). Si no hay MONGODB_URI, no hace nada.

const SOLO_SI_CAMBIO = process.argv.includes("--si-cambio");

const path = require("node:path");
const { MongoClient } = require("mongodb");

const municipios = require(path.join(__dirname, "..", "datos", "municipios.json"));
const lugares = require(path.join(__dirname, "..", "datos", "lugares.json"));
const rutas = require(path.join(__dirname, "..", "datos", "rutas.json"));
// Reglas de validación ($jsonSchema) e índices de cada colección.
const { ESQUEMAS, INDICES } = require(path.join(__dirname, "..", "base-de-datos", "esquemas.js"));

const DB_NAME = "sierra_gorda";

// "Huella" de los datos: si cambia cualquier letra de los JSON, cambia la huella y se recarga.
const HUELLA = require("node:crypto")
  .createHash("sha256")
  .update(JSON.stringify({ municipios, lugares, rutas, ESQUEMAS, INDICES }))
  .digest("hex");

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    if (SOLO_SI_CAMBIO) {
      console.log("ℹ️  Sin MONGODB_URI en el entorno: se omite la carga automática de datos.");
      return;
    }
    console.error("❌ Falta MONGODB_URI. Corre: npm run seed  (usa .env.local)");
    process.exit(1);
  }

  // Para no imprimir contraseñas, solo mostramos el servidor, no la URI completa.
  const servidor = uri.replace(/\/\/[^@]*@/, "//***@").split("?")[0];
  console.log(`Conectando a ${servidor} ...`);

  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(DB_NAME);

    // Colecciones que ya existen y si tienen sus reglas de validación.
    const info = await db.listCollections({}, { nameOnly: false }).toArray();
    const existentes = new Set(info.map((c) => c.name));
    const sinValidacion = Object.keys(ESQUEMAS).filter(
      (n) => existentes.has(n) && !info.find((c) => c.name === n)?.options?.validator
    );

    if (SOLO_SI_CAMBIO) {
      const [nm, nl, meta] = await Promise.all([
        db.collection("municipios").countDocuments(),
        db.collection("lugares").countDocuments(),
        db.collection("meta").findOne({ _id: "datos" }),
      ]);
      const alDia = nm === municipios.length && nl === lugares.length && meta?.huella === HUELLA;
      if (alDia && sinValidacion.length === 0) {
        console.log(`✅ La base ya tiene ${nm} municipios y ${nl} lugares al día: no hace falta recargar.`);
        return;
      }
      console.log(
        alDia
          ? `Faltan las reglas de validación en: ${sinValidacion.join(", ")}; se recarga...`
          : `La base tiene ${nm} municipios y ${nl} lugares, pero los JSON cambiaron; se recarga...`
      );
    }

    // 1) Crear cada colección con su validación (o actualizarla si ya existe).
    for (const [nombre, esquema] of Object.entries(ESQUEMAS)) {
      const validacion = { validator: { $jsonSchema: esquema }, validationLevel: "strict", validationAction: "error" };
      try {
        if (existentes.has(nombre)) await db.command({ collMod: nombre, ...validacion });
        else await db.createCollection(nombre, validacion);
      } catch (err) {
        // En Atlas, el usuario que crea la integración de Vercel puede no tener permiso de collMod.
        // Como los datos de estas colecciones se vuelven a insertar abajo, la borramos y la creamos
        // de nuevo ya con sus reglas. "sugerencias" NUNCA se borra (son datos de los visitantes).
        if (nombre !== "sugerencias") {
          try {
            await db.collection(nombre).drop();
            await db.createCollection(nombre, validacion);
            console.log(`ℹ️  "${nombre}" se volvió a crear con sus reglas de validación.`);
            continue;
          } catch (err2) {
            err = err2;
          }
        }
        console.warn(`⚠️  No se pudo aplicar la validación a "${nombre}": ${err.message}`);
      }
    }

    // 2) Borrar lo que hubiera antes (las sugerencias de los visitantes NO se borran).
    await db.collection("municipios").deleteMany({});
    await db.collection("lugares").deleteMany({});
    await db.collection("rutas").deleteMany({});

    // 3) Insertar los datos de los JSON (copias, para no modificar los objetos originales).
    const r1 = await db.collection("municipios").insertMany(municipios.map((m) => ({ ...m })));
    const r2 = await db.collection("lugares").insertMany(lugares.map((l) => ({ ...l })));
    const r3 = await db.collection("rutas").insertMany(rutas.map((r, orden) => ({ ...r, orden })));

    // Índices: hacen las búsquedas más rápidas y evitan códigos repetidos.
    for (const [nombre, lista] of Object.entries(INDICES)) {
      for (const { llave, opciones } of lista) await db.collection(nombre).createIndex(llave, opciones ?? {});
    }

    // 4) Guardar la huella para saber, en el siguiente build, si los datos cambiaron.
    await db.collection("meta").updateOne({ _id: "datos" }, { $set: { huella: HUELLA, fecha: new Date() } }, { upsert: true });

    console.log(
      `✅ ${r1.insertedCount} municipios, ${r2.insertedCount} lugares y ${r3.insertedCount} rutas cargados en "${DB_NAME}".`
    );
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("❌ Error al cargar los datos:", err.message);
  process.exit(1);
});
