// MapLibre (el mapa 3D) usa un "web worker": un archivo aparte que dibuja el mapa en
// segundo plano. Next.js no lo copia solo, así que este script lo pone en public/maplibre/
// para que el navegador lo pueda descargar en /maplibre/maplibre-gl-worker.mjs.
// Se ejecuta automáticamente después de "npm install" (script "postinstall").

const fs = require("node:fs");
const path = require("node:path");

const origen = path.join(__dirname, "..", "node_modules", "maplibre-gl", "dist", "maplibre-gl-worker.mjs");
const destinoDir = path.join(__dirname, "..", "public", "maplibre");

if (!fs.existsSync(origen)) {
  console.log("ℹ️  maplibre-gl aún no está instalado; no se copia el worker.");
  process.exit(0);
}
fs.mkdirSync(destinoDir, { recursive: true });
fs.copyFileSync(origen, path.join(destinoDir, "maplibre-gl-worker.mjs"));
console.log("✅ Worker del mapa 3D copiado a public/maplibre/");
