import { MongoClient } from "mongodb";

// Nombre de la base de datos donde viven las colecciones "municipios" y "lugares".
export const DB_NAME = "sierra_gorda";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error(
    "Falta la variable de entorno MONGODB_URI. Revisa tu archivo .env.local (local) o las variables del proyecto en Vercel."
  );
}

// En Vercel cada petición puede ejecutarse en una función "serverless". Abrir una conexión
// nueva cada vez sería lento y agotaría las conexiones del plan gratuito de Atlas.
// Por eso guardamos la promesa del cliente en globalThis y la reutilizamos.
// (En desarrollo esto también evita abrir una conexión nueva cada vez que Next.js recarga el código.)
const globalParaMongo = globalThis;

if (!globalParaMongo._mongoClientPromise) {
  const client = new MongoClient(uri, { maxPoolSize: 10 });
  globalParaMongo._mongoClientPromise = client.connect();
}

const clientPromise = globalParaMongo._mongoClientPromise;

export default clientPromise;

/** Devuelve la base de datos lista para usar: `const db = await getDb();` */
export async function getDb() {
  const client = await clientPromise;
  return client.db(DB_NAME);
}
