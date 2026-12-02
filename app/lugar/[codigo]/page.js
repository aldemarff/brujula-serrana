import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Mapa from "@/components/Mapa";
import Tarjeta from "@/components/Tarjeta";
import AccionesLugar from "@/components/AccionesLugar";
import Galeria from "@/components/Galeria";
import Clima from "@/components/Clima";
import FormSugerencia from "@/components/FormSugerencia";
import { estiloCategoria, TEXTO_PRECISION } from "@/lib/categorias";
import {
  getLugar,
  getLugares,
  getMunicipios,
  getRutas,
  nombresMunicipio,
  puntosMapa,
  tieneCoordenadas,
} from "@/lib/datos";
import { distanciaKm } from "@/lib/mapa-utils";

// /lugar/JAL-010 → ficha de un lugar.

// Generamos todas las fichas por adelantado (HTML estático, carga instantánea).
export async function generateStaticParams() {
  const lugares = await getLugares();
  return lugares.map((l) => ({ codigo: l.codigo }));
}

export async function generateMetadata({ params }) {
  const { codigo } = await params;
  const l = await getLugar(codigo.toUpperCase());
  if (!l) return { title: "Lugar no encontrado" };
  const foto = l.fotos?.[0];
  return {
    title: l.nombre,
    description: l.descripcion?.slice(0, 160),
    // Al compartir el enlace en redes se ve la primera foto del lugar (si tiene).
    ...(foto?.url ? { openGraph: { images: [{ url: foto.url, width: foto.ancho, height: foto.alto }] } } : {}),
  };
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

// "Cerca de aquí": los lugares con ubicación más cercanos (de cualquier municipio), a menos de 25 km.
// No se usa si la ubicación es "pendiente" o "no aplica".
function cercanos(lugar, lugares, excluir, cuantos = 5) {
  if (!tieneCoordenadas(lugar) || !["exacta", "aproximada", "localidad"].includes(lugar.precision_coord)) return [];
  const aqui = { lat: lugar.latitud, lng: lugar.longitud };
  return lugares
    .filter((l) => l.codigo !== lugar.codigo && !excluir.has(l.codigo) && tieneCoordenadas(l))
    .map((l) => ({ l, km: distanciaKm(aqui, { lat: l.latitud, lng: l.longitud }) }))
    .filter((x) => x.km <= 25)
    .sort((a, b) => a.km - b.km || a.l.codigo.localeCompare(b.l.codigo))
    .slice(0, cuantos);
}

const textoDistancia = (km) => (km < 0.3 ? "en la misma zona" : km < 10 ? `a ${km.toFixed(1)} km` : `a ${Math.round(km)} km`);

async function Ficha({ params }) {
  const { codigo } = await params;
  const [lugar, lugares, municipios, rutas] = await Promise.all([
    getLugar(decodeURIComponent(codigo).toUpperCase()),
    getLugares(),
    getMunicipios(),
    getRutas(),
  ]);
  if (!lugar) notFound();
  const enRutas = rutas.filter((r) => r.paradas.some((p) => p.codigos.includes(lugar.codigo)));

  const nombres = nombresMunicipio(municipios);
  const municipio = nombres[lugar.municipio] ?? lugar.municipio;
  const { color, icono } = estiloCategoria(lugar.categoria);
  const fotos = (lugar.fotos ?? []).map((f) => (typeof f === "string" ? { url: f } : f)).filter((f) => f?.url);
  const cerca = relacionados(lugar, lugares);
  const vecinos = cercanos(lugar, lugares, new Set(cerca.map((c) => c.codigo)));
  const portada = fotos[0]?.url;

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
      <section
        className={`ficha-cabecera sierra ${portada ? "con-foto" : ""}`}
        style={{ "--cat": color, ...(portada ? { "--foto": `url("${portada}")` } : {}) }}
      >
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
            <Galeria fotos={fotos} nombre={lugar.nombre} />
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

          {vecinos.length > 0 && (
            <>
              <h2>Cerca de aquí</h2>
              <ul className="cercanos">
                {vecinos.map(({ l, km }) => {
                  const est = estiloCategoria(l.categoria);
                  const mini = l.fotos?.[0]?.miniatura || l.fotos?.[0]?.url;
                  return (
                    <li key={l.codigo}>
                      <Link href={`/lugar/${l.codigo}`} style={{ "--cat": est.color }}>
                        <span className="cercanos-img">
                          {mini ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={mini} alt="" loading="lazy" />
                          ) : (
                            <span aria-hidden="true">{est.icono}</span>
                          )}
                        </span>
                        <span className="cercanos-texto">
                          <strong>{l.nombre}</strong>
                          <small>
                            {est.icono} {l.categoria} · {nombres[l.municipio] ?? l.municipio}
                          </small>
                        </span>
                        <span className="cercanos-km">{textoDistancia(km)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="nota-mapa">
                Distancias en línea recta; varias ubicaciones son aproximadas (centro de la localidad).
              </p>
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
          {enRutas.length > 0 && (
            <div className="caja">
              <strong className="caja-titulo">Forma parte de</strong>
              <ul className="otras-rutas">
                {enRutas.map((r) => (
                  <li key={r.id} style={{ "--c": r.color }}>
                    <Link href={`/rutas/${r.id}`}>
                      {r.icono} {r.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tieneCoordenadas(lugar) && lugar.precision_coord !== "no_aplica" && (
            <div className="caja">
              <Clima lat={lugar.latitud} lng={lugar.longitud} />
            </div>
          )}
          <p className="codigo-ficha">
            Código de inventario: <b>{lugar.codigo}</b>
          </p>
          <FormSugerencia codigo={lugar.codigo} />
        </aside>
      </section>
    </>
  );
}
