// Arma base-de-datos/sierra_gorda.mongodb.js: un solo archivo que crea la base completa
// (colecciones con validación, índices y TODOS los datos). Es el equivalente en MongoDB
// de un archivo .sql con CREATE TABLE + INSERT.
//
// Uso:  node scripts/generar-script-bd.js
// Vuelve a correrlo cada vez que cambien los JSON de datos/ o base-de-datos/esquemas.js.

const fs = require("node:fs");
const path = require("node:path");

const raiz = path.join(__dirname, "..");
const leer = (archivo) => JSON.parse(fs.readFileSync(path.join(raiz, "datos", archivo), "utf8"));
const { ESQUEMAS, INDICES } = require(path.join(raiz, "base-de-datos", "esquemas.js"));

const municipios = leer("municipios.json");
const lugares = leer("lugares.json");
const rutas = leer("rutas.json").map((r, orden) => ({ ...r, orden }));

const js = (valor) => JSON.stringify(valor, null, 2);

// En mongosh, un número como 21 se guardaría como double. Para que coincida con el
// esquema (y con lo que carga seed.js), los campos enteros se envuelven en NumberInt().
const ENTEROS = new Set(["activo", "por_verificar", "entrada_gratuita", "num_resenas", "orden"]);
function conEnteros(texto) {
  return texto.replace(/"(\w+)": (-?\d+)(,?)$/gm, (todo, campo, num, coma) =>
    ENTEROS.has(campo) ? `"${campo}": NumberInt(${num})${coma}` : todo
  );
}

const salida = `// =====================================================================
//  Brújula Serrana · Base de datos "sierra_gorda" (MongoDB)
//  Inventario Turístico de la Sierra Gorda de Querétaro
// ---------------------------------------------------------------------
//  Archivo GENERADO por scripts/generar-script-bd.js — no lo edites a mano.
//  Generado: ${new Date().toISOString().slice(0, 10)}
//
//  Qué hace (equivale a un .sql con CREATE TABLE + INSERT):
//    1. Borra la base "sierra_gorda" si ya existía.
//    2. Crea las colecciones municipios, lugares, rutas y sugerencias,
//       cada una con reglas de validación ($jsonSchema).
//    3. Inserta ${municipios.length} municipios, ${lugares.length} lugares y ${rutas.length} rutas.
//    4. Crea los índices (códigos únicos y búsqueda de texto en español).
//
//  Cómo correrlo (necesitas mongosh: https://www.mongodb.com/try/download/shell):
//    Local:  mongosh "mongodb://localhost:27017" base-de-datos/sierra_gorda.mongodb.js
//    Atlas:  mongosh "mongodb+srv://USUARIO:CONTRASEÑA@cluster.xxxxx.mongodb.net" base-de-datos/sierra_gorda.mongodb.js
//  También se puede abrir en MongoDB Compass (pestaña "mongosh") o en la
//  extensión de MongoDB para VS Code y ejecutarlo con "Run All".
// =====================================================================

const base = db.getSiblingDB("sierra_gorda");
base.dropDatabase();

// ---------- 1) Colecciones con validación ----------
const ESQUEMAS = ${js(ESQUEMAS)};

for (const [nombre, esquema] of Object.entries(ESQUEMAS)) {
  base.createCollection(nombre, {
    validator: { $jsonSchema: esquema },
    validationLevel: "strict",
    validationAction: "error",
  });
}

// ---------- 2) Datos ----------
base.municipios.insertMany(${conEnteros(js(municipios))});

base.lugares.insertMany(${conEnteros(js(lugares))});

base.rutas.insertMany(${conEnteros(js(rutas))});

// ---------- 3) Índices ----------
const INDICES = ${js(INDICES)};

for (const [nombre, lista] of Object.entries(INDICES)) {
  for (const { llave, opciones } of lista) base.getCollection(nombre).createIndex(llave, opciones || {});
}

// ---------- 4) Resumen ----------
print("Base sierra_gorda creada:");
print("  municipios: " + base.municipios.countDocuments());
print("  lugares:    " + base.lugares.countDocuments());
print("  rutas:      " + base.rutas.countDocuments());

// ---------- Consultas de ejemplo (descoméntalas para probarlas) ----------
// Lugares naturales de Jalpan:
//   base.lugares.find({ municipio: "JAL", categoria: "Natural" }, { _id: 0, codigo: 1, nombre: 1 })
// Búsqueda de texto:
//   base.lugares.find({ $text: { $search: "cascada" } }, { _id: 0, nombre: 1 })
// Lugares por municipio y categoría:
//   base.lugares.aggregate([{ $group: { _id: { m: "$municipio", c: "$categoria" }, total: { $sum: 1 } } }, { $sort: { "_id.m": 1 } }])
// Mejor calificados:
//   base.lugares.find({ calificacion_google: { $ne: null } }).sort({ calificacion_google: -1 }).limit(5)
`;

const destino = path.join(raiz, "base-de-datos", "sierra_gorda.mongodb.js");
fs.writeFileSync(destino, salida);
console.log(`✅ Script generado: base-de-datos/sierra_gorda.mongodb.js (${(salida.length / 1024).toFixed(0)} KB)`);
