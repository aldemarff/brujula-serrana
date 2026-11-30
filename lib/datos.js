// Funciones para leer la base de datos. Todas las páginas usan estas funciones.
//
// "use cache" le dice a Next.js que guarde el resultado por un rato (cacheLife "hours").
// Así no consultamos MongoDB en cada visita: el inventario cambia poco y las páginas
// pueden generarse como HTML estático, que carga muy rápido.
// Si cambias los datos con "npm run seed", vuelve a desplegar (o espera) para verlos.

import { cacheLife } from "next/cache";
import { getDb } from "./mongodb";
import { ordenCategoria } from "./categorias";

// Quitamos el _id de Mongo: es un objeto especial que no se puede mandar a las páginas.
const SIN_ID = { projection: { _id: 0 } };

export async function getMunicipios() {
  "use cache";
  cacheLife("hours");
  const db = await getDb();
  return db.collection("municipios").find({}, SIN_ID).toArray();
}

export async function getLugares() {
  "use cache";
  cacheLife("hours");
  const db = await getDb();
  const lugares = await db.collection("lugares").find({ activo: 1 }, SIN_ID).toArray();
  // Orden base: por categoría y luego por código.
  return lugares.sort(
    (a, b) => ordenCategoria(a.categoria) - ordenCategoria(b.categoria) || a.codigo.localeCompare(b.codigo)
  );
}

export async function getRutas() {
  "use cache";
  cacheLife("hours");
  const db = await getDb();
  return db.collection("rutas").find({}, SIN_ID).sort({ orden: 1 }).toArray();
}

export async function getLugar(codigo) {
  const lugares = await getLugares();
  return lugares.find((l) => l.codigo === codigo) ?? null;
}

// ---------- Ayudantes (no consultan la base, solo calculan) ----------

export function tieneCoordenadas(l) {
  return l.latitud != null && l.longitud != null;
}

/** Municipios con su conteo de lugares por categoría, ordenados de más a menos lugares. */
export function resumenMunicipios(municipios, lugares) {
  return municipios
    .map((m, i) => {
      const suyos = lugares.filter((l) => l.municipio === m.prefijo);
      const cuenta = (cat) => suyos.filter((l) => l.categoria === cat).length;
      return {
        ...m,
        orden: i,
        total: suyos.length,
        naturales: cuenta("Natural"),
        misiones: cuenta("Misión"),
        hoteles: cuenta("Hotelería"),
        restaurantes: cuenta("Restaurante"),
        verificados: suyos.filter((l) => !l.por_verificar).length,
        conCoord: suyos.filter(tieneCoordenadas).length,
        sinUbicacion: suyos.filter((l) => l.precision_coord === "no_aplica").length,
        conFoto: suyos.filter((l) => l.fotos?.length).length,
      };
    })
    .sort((a, b) => b.total - a.total || a.orden - b.orden);
}

/** Nombre completo del municipio a partir del prefijo (JAL → Jalpan de Serra). */
export function nombresMunicipio(municipios) {
  return Object.fromEntries(municipios.map((m) => [m.prefijo, m.nombre]));
}

/** Datos mínimos que necesita el mapa para dibujar cada punto. */
export function puntosMapa(lugares, nombres) {
  return lugares.filter(tieneCoordenadas).map((l) => ({
    lat: l.latitud,
    lng: l.longitud,
    nombre: l.nombre,
    codigo: l.codigo,
    categoria: l.categoria,
    municipio: l.municipio,
    lugar: [l.localidad, nombres?.[l.municipio]].filter(Boolean).join(", "),
    foto: l.fotos?.[0]?.miniatura || l.fotos?.[0]?.url || null,
  }));
}

// "Imperdibles": atractivos verificados (naturales, misiones y otros), con la mejor
// calificación primero, alternando municipios para que no salgan todos de uno solo.
export function elegirImperdibles(lugares, cuantos = 6) {
  const candidatos = lugares
    .filter(
      (l) =>
        ["Natural", "Misión", "Otro"].includes(l.categoria) &&
        !l.por_verificar &&
        l.precision_coord !== "no_aplica"
    )
    .sort(
      (a, b) =>
        (b.fotos?.length ? 1 : 0) - (a.fotos?.length ? 1 : 0) || // primero los que tienen foto
        (b.calificacion_google ?? 0) - (a.calificacion_google ?? 0) ||
        a.codigo.localeCompare(b.codigo)
    );

  const porMunicipio = {};
  for (const l of candidatos) (porMunicipio[l.municipio] ??= []).push(l);
  const colas = Object.values(porMunicipio);
  const elegidos = [];
  while (elegidos.length < cuantos && colas.some((c) => c.length)) {
    for (const c of colas) if (c.length && elegidos.length < cuantos) elegidos.push(c.shift());
  }
  return elegidos;
}
