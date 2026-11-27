// Carga los datos de la carpeta datos/ en MongoDB.
// Uso:  npm run seed      (lee MONGODB_URI de .env.local)
// Cuidado: BORRA las colecciones "municipios" y "lugares" y las vuelve a crear.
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

const DB_NAME = "sierra_gorda";

// "Huella" de los datos: si cambia cualquier letra de los JSON, cambia la huella y se recarga.
const HUELLA = require("node:crypto")
  .createHash("sha256")
  .update(JSON.stringify({ municipios, lugares, rutas }))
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

    if (SOLO_SI_CAMBIO) {
      const [nm, nl, meta] = await Promise.all([
        db.collection("municipios").countDocuments(),
        db.collection("lugares").countDocuments(),
        db.collection("meta").findOne({ _id: "datos" }),
      ]);
      if (nm === municipios.length && nl === lugares.length && meta?.huella === HUELLA) {
        console.log(`✅ La base ya tiene ${nm} municipios y ${nl} lugares al día: no hace falta recargar.`);
        return;
      }
      console.log(`La base tiene ${nm} municipios y ${nl} lugares, pero los JSON cambiaron; se recarga...`);
    }

    // 1) Borrar lo que hubiera antes (si no existe la colección, no pasa nada).
    await db.collection("municipios").deleteMany({});
    await db.collection("lugares").deleteMany({});
    await db.collection("rutas").deleteMany({});

    // 2) Insertar los datos de los JSON (copias, para no modificar los objetos originales).
    const r1 = await db.collection("municipios").insertMany(municipios.map((m) => ({ ...m })));
    const r2 = await db.collection("lugares").insertMany(lugares.map((l) => ({ ...l })));
    const r3 = await db.collection("rutas").insertMany(rutas.map((r, orden) => ({ ...r, orden })));
    await db.collection("rutas").createIndex({ id: 1 }, { unique: true });

    // 3) Índices: hacen las búsquedas más rápidas y evitan códigos repetidos.
    await db.collection("municipios").createIndex({ prefijo: 1 }, { unique: true });
    await db.collection("lugares").createIndex({ codigo: 1 }, { unique: true });
    await db.collection("lugares").createIndex({ municipio: 1, categoria: 1 });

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
