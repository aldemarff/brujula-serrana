// Calcula el trazo, la distancia y el tiempo de cada ruta de datos/rutas.json usando OSRM
// (el calculador de rutas libre de OpenStreetMap). Guarda el resultado en el mismo archivo.
//
// Uso (necesita internet):  node scripts/calcular-rutas.js
// Después:                  git push  →  el build de Vercel recarga los datos en Atlas.
//
// Cada parada usa la ubicación de su primer lugar. Los tiempos son estimaciones de OSRM
// sin contar paradas; en la sierra conviene sumar tiempo extra por curvas y clima.

const fs = require("node:fs");
const path = require("node:path");

const ARCHIVO = path.join(__dirname, "..", "datos", "rutas.json");
const lugares = require(path.join(__dirname, "..", "datos", "lugares.json"));
const porCodigo = Object.fromEntries(lugares.map((l) => [l.codigo, l]));

const SERVIDOR = {
  auto: "https://router.project-osrm.org/route/v1/driving",
  pie: "https://routing.openstreetmap.de/routed-foot/route/v1/foot",
};
const redondear = (n) => Math.round(n * 1e5) / 1e5;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const rutas = JSON.parse(fs.readFileSync(ARCHIVO, "utf8"));
  for (const ruta of rutas) {
    const puntos = ruta.paradas.map((p) => {
      const l = porCodigo[p.codigos[0]];
      if (!l || l.latitud == null) throw new Error(`${ruta.id}: ${p.codigos[0]} no tiene coordenadas`);
      return [l.longitud, l.latitud];
    });
    const url = `${SERVIDOR[ruta.modo]}/${puntos.map((p) => p.join(",")).join(";")}?overview=full&geometries=geojson`;
    const r = await fetch(url, { headers: { "User-Agent": "brujula-serrana (proyecto escolar)" } });
    const j = await r.json();
    if (j.code !== "Ok") throw new Error(`${ruta.id}: OSRM respondió ${j.code}`);
    const [mejor] = j.routes;
    // Quitamos puntos casi repetidos para que el archivo no pese tanto.
    const linea = [];
    for (const [lng, lat] of mejor.geometry.coordinates) {
      const p = [redondear(lat), redondear(lng)];
      const u = linea.at(-1);
      if (!u || Math.abs(u[0] - p[0]) + Math.abs(u[1] - p[1]) > 0.0004) linea.push(p);
    }
    ruta.distancia_km = Math.round(mejor.distance / 100) / 10;
    ruta.duracion_min = Math.round(mejor.duration / 60);
    ruta.tramos = mejor.legs.map((t) => ({ km: Math.round(t.distance / 100) / 10, min: Math.round(t.duration / 60) }));
    ruta.linea = linea;
    ruta.fuente_trazo = "OSRM / OpenStreetMap";
    console.log(`✅ ${ruta.nombre}: ${ruta.distancia_km} km, ~${ruta.duracion_min} min, ${linea.length} puntos`);
    await esperar(1500);
  }
  // Cada punto [lat, lng] en una sola línea para que el archivo sea legible.
  const texto = JSON.stringify(rutas, null, 2).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g, "[$1, $2]");
  fs.writeFileSync(ARCHIVO, texto + "\n", "utf8");
}

main().catch((e) => {
  console.error("❌", e.message);
  process.exit(1);
});
