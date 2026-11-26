// Carga los datos de la carpeta datos/ en MongoDB.
// Uso:  npm run seed      (lee MONGODB_URI de .env.local)
// Cuidado: BORRA las colecciones "municipios" y "lugares" y las vuelve a crear.
//
// Modo automático:  node scripts/seed.js --si-cambio
// Lo usa "npm run build" (también en Vercel). Solo recarga si la base está vacía o si
// la cantidad de lugares/municipios no coincide con los JSON. Si no hay MONGODB_URI, no hace nada.

const SOLO_SI_CAMBIO = process.argv.includes("--si-cambio");

const path = require("node:path");
const { MongoClient } = require("mongodb");

const municipios = require(path.join(__dirname, "..", "datos", "municipios.json"));
const lugares = require(path.join(__dirname, "..", "datos", "lugares.json"));

const DB_NAME = "sierra_gorda";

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
      const [nm, nl] = await Promise.all([
        db.collection("municipios").countDocuments(),
        db.collection("lugares").countDocuments(),
      ]);
      if (nm === municipios.length && nl === lugares.length) {
        console.log(`✅ La base ya tiene ${nm} municipios y ${nl} lugares: no hace falta recargar.`);
        return;
      }
      console.log(`La base tiene ${nm} municipios y ${nl} lugares; se recarga desde los JSON...`);
    }

    // 1) Borrar lo que hubiera antes (si no existe la colección, no pasa nada).
    await db.collection("municipios").deleteMany({});
    await db.collection("lugares").deleteMany({});

    // 2) Insertar los datos de los JSON.
    const r1 = await db.collection("municipios").insertMany(municipios);
    const r2 = await db.collection("lugares").insertMany(lugares);

    // 3) Índices: hacen las búsquedas más rápidas y evitan códigos repetidos.
    await db.collection("municipios").createIndex({ prefijo: 1 }, { unique: true });
    await db.collection("lugares").createIndex({ codigo: 1 }, { unique: true });
    await db.collection("lugares").createIndex({ municipio: 1, categoria: 1 });

    console.log(`✅ ${r1.insertedCount} municipios y ${r2.insertedCount} lugares cargados en "${DB_NAME}".`);
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("❌ Error al cargar los datos:", err.message);
  process.exit(1);
});
