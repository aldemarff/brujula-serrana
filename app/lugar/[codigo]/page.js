import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Mapa from "@/components/Mapa";
import Tarjeta from "@/components/Tarjeta";
import AccionesLugar from "@/components/AccionesLugar";
import { estiloCategoria, TEXTO_PRECISION } from "@/lib/categorias";
import { getLugar, getLugares, getMunicipios, nombresMunicipio, puntosMapa, tieneCoordenadas } from "@/lib/datos";

// /lugar/JAL-010 → ficha de un lugar.

// Generamos las 111 fichas por adelantado (HTML estático, carga instantánea).
export async function generateStaticParams() {
  const lugares = await getLugares();
  return lugares.map((l) => ({ codigo: l.codigo }));
}

export async function generateMetadata({ params }) {
  const { codigo } = await params;
  const l = await getLugar(codigo.toUpperCase());
  if (!l) return { title: "Lugar no encontrado" };
  return { title: l.nombre, description: l.descripcion?.slice(0, 160) };
}

export default function PaginaLugar({ params }) {
  return (
    <Suspense fallback={<p className="contenedor cargando">Cargando ficha…</p>}>
      <Ficha params={params} />
    </Suspense>
  );
}

// "También en <municipio>": primero de la misma categoría, luego naturales y misiones.
function relacionados(lugar, lugares, cuantos = 3) {
  const prioridad = (l) => (l.categoria === lugar.categoria ? 0 : ["Natural", "Misión"].includes(l.categoria) ? 1 : 2);
  return lugares
    .filter((l) => l.municipio === lugar.municipio && l.codigo !== lugar.codigo)
    .sort((a, b) => prioridad(a) - prioridad(b) || a.codigo.localeCompare(b.codigo))
    .slice(0, cuantos);
}

async function Ficha({ params }) {
  const { codigo } = await params;
  const [lugar, lugares, municipios] = await Promise.all([
    getLugar(decodeURIComponent(codigo).toUpperCase()),
    getLugares(),
    getMunicipios(),
  ]);
  if (!lugar) notFound();

  const nombres = nombresMunicipio(municipios);
  const municipio = nombres[lugar.municipio] ?? lugar.municipio;
  const { color, icono } = estiloCategoria(lugar.categoria);
  const fotos = (lugar.fotos ?? []).map((f) => (typeof f === "string" ? { url: f } : f)).filter((f) => f?.url);
  const cerca = relacionados(lugar, lugares);

  // Solo mostramos los datos que existen (no inventamos horarios, costos ni teléfonos).
  const datos = [
    ["Dirección", lugar.direccion],
    ["Teléfono", lugar.telefono],
    ["Horario", lugar.horario],
    ["Costo", lugar.costo],
    ["Entrada", lugar.entrada_gratuita == null ? null : lugar.entrada_gratuita ? "Gratuita" : "Con costo"],
    [
      "Calificación Google",
      lugar.calificacion_google
        ? `★ ${lugar.calificacion_google}${lugar.num_resenas ? ` (${lugar.num_resenas} reseñas)` : ""}`
        : null,
    ],
  ].filter(([, v]) => v != null && v !== "");

  return (
    <>
      <section className="ficha-cabecera sierra" style={{ "--cat": color }}>
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / <Link href={`/municipio/${lugar.municipio}`}>{municipio}</Link> /{" "}
            <Link href={`/municipio/${lugar.municipio}?cat=${encodeURIComponent(lugar.categoria)}`}>
              {lugar.categoria}
            </Link>
          </p>
          <span className="chip-cat chip-cat-grande">
            {icono} {lugar.categoria}
            {lugar.subcategoria ? ` · ${lugar.subcategoria}` : ""}
          </span>
          <h1>{lugar.nombre}</h1>
          <p className="ficha-loc">
            📍 {[lugar.localidad, municipio].filter(Boolean).join(", ")}
          </p>
          {lugar.por_verificar ? (
            <p className="aviso">⚠️ Parte de esta información está pendiente de verificar en campo.</p>
          ) : null}
          <AccionesLugar
            codigo={lugar.codigo}
            nombre={lugar.nombre}
            municipio={municipio}
            lat={lugar.latitud}
            lng={lugar.longitud}
            usarCoords={["exacta", "aproximada"].includes(lugar.precision_coord)}
          />
        </div>
      </section>

      <section className="contenedor ficha">
        <article>
          {fotos.length ? (
            <div className="galeria">
              {fotos.map((f, i) => (
                <figure key={i}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.url} alt={f.descripcion || lugar.nombre} loading="lazy" />
                  {f.credito && <figcaption>Foto: {f.credito}</figcaption>}
                </figure>
              ))}
            </div>
          ) : (
            <div className="galeria-vacia sierra" style={{ "--cat": color }}>
              <span aria-hidden="true">{icono}</span>
              <p>Fotos próximamente</p>
            </div>
          )}

          <h2>Acerca de</h2>
          <p className="ficha-desc" style={{ whiteSpace: "pre-line" }}>
            {lugar.descripcion || "Descripción pendiente."}
          </p>
          {lugar.datos_utiles && (
            <div className="tip">
              <strong>Datos útiles</strong>
              <p style={{ whiteSpace: "pre-line" }}>{lugar.datos_utiles}</p>
            </div>
          )}

          {cerca.length > 0 && (
            <>
              <h2>También en {municipio}</h2>
              <div className="grid-tarjetas grid-3">
                {cerca.map((c) => (
                  <Tarjeta key={c.codigo} lugar={c} nombres={nombres} />
                ))}
              </div>
            </>
          )}
        </article>

        <aside className="ficha-lateral">
          <div className="caja">
            {datos.length ? (
              <dl className="datos">
                {datos.map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt>{k}</dt>
                    <dd>{k === "Teléfono" ? <a href={`tel:${String(v).replace(/[^\d+]/g, "")}`}>{v}</a> : v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="sin-datos">Aún no hay datos de contacto u horario.</p>
            )}
            {lugar.mapa_url && (
              <a className="boton" href={lugar.mapa_url} target="_blank" rel="noopener noreferrer">
                Abrir en Google Maps
              </a>
            )}
            {lugar.fotos_url?.startsWith("http") && (
              <a className="boton boton-sec" href={lugar.fotos_url} target="_blank" rel="noopener noreferrer">
                Ver fotos / fuente
              </a>
            )}
          </div>
          {tieneCoordenadas(lugar) && (
            <div className="caja">
              <Mapa puntos={puntosMapa([lugar], nombres)} zoom={14} className="mapa mapa-ficha" />
              <p className="nota-mapa">
                {TEXTO_PRECISION[lugar.precision_coord] ?? ""}
                {lugar.fuente_coord ? ` · ${lugar.fuente_coord}` : ""}
              </p>
              <Link className="boton boton-sec" href={`/mapa?lugar=${encodeURIComponent(lugar.codigo)}`}>
                ⛰️ Ver en el mapa 3D
              </Link>
            </div>
          )}
          <p className="codigo-ficha">
            Código de inventario: <b>{lugar.codigo}</b>
          </p>
        </aside>
      </section>
    </>
  );
}
