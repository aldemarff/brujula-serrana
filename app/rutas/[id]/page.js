import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import MapaRuta from "@/components/MapaRuta";
import Clima from "@/components/Clima";
import { estiloCategoria } from "@/lib/categorias";
import { getLugares, getMunicipios, getRutas, nombresMunicipio } from "@/lib/datos";
import { armarRuta, formatoDuracion, TEXTO_MODO, urlGoogleMaps } from "@/lib/rutas";

// /rutas/cinco-misiones → detalle de una ruta: mapa con el trazo, paradas en orden y tramos.

export async function generateStaticParams() {
  const rutas = await getRutas();
  return rutas.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const ruta = (await getRutas()).find((r) => r.id === id);
  if (!ruta) return { title: "Ruta no encontrada" };
  return { title: ruta.nombre, description: ruta.resumen };
}

export default function PaginaRuta({ params }) {
  return (
    <Suspense fallback={<p className="contenedor cargando">Cargando ruta…</p>}>
      <DetalleRuta params={params} />
    </Suspense>
  );
}

async function DetalleRuta({ params }) {
  const { id } = await params;
  const [rutas, lugares, municipios] = await Promise.all([getRutas(), getLugares(), getMunicipios()]);
  const base = rutas.find((r) => r.id === id);
  if (!base) notFound();

  const ruta = armarRuta(base, lugares);
  const nombres = nombresMunicipio(municipios);
  const google = urlGoogleMaps(ruta);
  const portada = ruta.paradasDetalle.flatMap((p) => p.lugares).find((l) => l.fotos?.length)?.fotos[0]?.url;
  const otras = rutas.filter((r) => r.id !== id);
  const inicio = ruta.paradasDetalle[0];

  return (
    <>
      <section
        className={`ficha-cabecera sierra ${portada ? "con-foto" : ""}`}
        style={{ "--cat": ruta.color, ...(portada ? { "--foto": `url("${portada}")` } : {}) }}
      >
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / <Link href="/rutas">Rutas</Link>
          </p>
          <span className="chip-cat chip-cat-grande">
            {ruta.modo === "pie" ? "🚶 Ruta a pie" : "🚗 Ruta en auto"}
          </span>
          <h1>
            {ruta.icono} {ruta.nombre}
          </h1>
          <p className="ficha-loc">{ruta.resumen}</p>
          <ul className="ruta-cifras ruta-cifras-grandes">
            <li>
              <b>{ruta.paradasDetalle.length}</b> paradas
            </li>
            {ruta.distancia_km != null && (
              <li>
                <b>{ruta.distancia_km} km</b> de recorrido
              </li>
            )}
            {ruta.duracion_min != null && (
              <li>
                ≈ <b>{formatoDuracion(ruta.duracion_min)}</b> {TEXTO_MODO[ruta.modo]}
              </li>
            )}
          </ul>
          {google && (
            <div className="acciones-lugar">
              <a className="boton" href={google} target="_blank" rel="noopener noreferrer">
                🧭 Abrir ruta en Google Maps
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="contenedor ficha">
        <article>
          <h2>Paradas</h2>
          <ol className="itinerario">
            {ruta.paradasDetalle.map((p, i) => (
              <li key={p.numero} style={{ "--c": ruta.color }}>
                <span className="itinerario-num">{p.numero}</span>
                <div className="itinerario-cuerpo">
                  {p.lugares.map((l, j) => {
                    const est = estiloCategoria(l.categoria);
                    const foto = l.fotos?.[0];
                    return (
                      <Link key={l.codigo} href={`/lugar/${l.codigo}`} className={`itinerario-lugar ${j ? "secundario" : ""}`}>
                        {j === 0 && foto ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={foto.miniatura || foto.url} alt="" loading="lazy" />
                        ) : null}
                        <span>
                          <small style={{ color: est.color }}>
                            {est.icono} {l.categoria}
                            {j > 0 ? " · también aquí" : ""}
                          </small>
                          <strong>{l.nombre}</strong>
                          {j === 0 && (
                            <span className="itinerario-loc">
                              📍 {[l.localidad, nombres[l.municipio]].filter(Boolean).join(", ")}
                            </span>
                          )}
                          {j === 0 && l.por_verificar ? <span className="chip-verif">Por verificar</span> : null}
                        </span>
                      </Link>
                    );
                  })}
                  {p.lugares[0]?.datos_utiles && (
                    <p className="itinerario-tip">💡 {p.lugares[0].datos_utiles}</p>
                  )}
                </div>
                {p.tramo && i < ruta.paradasDetalle.length - 1 && (
                  <p className="itinerario-tramo">
                    {ruta.modo === "pie" ? "🚶" : "🚗"} {p.tramo.km} km · ≈ {formatoDuracion(p.tramo.min)} hasta la
                    siguiente parada
                  </p>
                )}
              </li>
            ))}
          </ol>
          <p className="nota-mapa">
            Distancias y tiempos calculados con OSRM (OpenStreetMap), sin contar paradas.
            {ruta.hayAproximadas
              ? " Algunas paradas usan el centro de su localidad, así que el punto exacto puede variar."
              : ""}{" "}
            Revisa horarios y accesos en cada ficha antes de salir.
          </p>
        </article>

        <aside className="ficha-lateral">
          <div className="caja caja-mapa-ruta">
            <MapaRuta rutas={[ruta.mapa]} />
          </div>
          {inicio && (
            <div className="caja">
              <Clima lat={inicio.lat} lng={inicio.lng} lugar={inicio.titulo} />
            </div>
          )}
          {otras.length > 0 && (
            <div className="caja">
              <strong className="caja-titulo">Otras rutas</strong>
              <ul className="otras-rutas">
                {otras.map((r) => (
                  <li key={r.id} style={{ "--c": r.color }}>
                    <Link href={`/rutas/${r.id}`}>
                      {r.icono} {r.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </>
  );
}
