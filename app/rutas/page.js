import Link from "next/link";
import MapaRuta from "@/components/MapaRuta";
import { getLugares, getRutas } from "@/lib/datos";
import { armarRuta, formatoDuracion, TEXTO_MODO } from "@/lib/rutas";

export const metadata = {
  title: "Rutas sugeridas",
  description: "Recorridos por la Sierra Gorda de Querétaro: las cinco misiones, ríos de Arroyo Seco, Jalpan a pie y más.",
};

export default async function Rutas() {
  const [rutasDb, lugares] = await Promise.all([getRutas(), getLugares()]);
  const rutas = rutasDb.map((r) => armarRuta(r, lugares, { lineaLigera: true }));

  return (
    <>
      <section className="cabecera sierra">
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / Rutas
          </p>
          <h1>Rutas sugeridas</h1>
          <p className="cabecera-lema">
            {rutas.length} recorridos armados con los lugares del inventario, con su trazo real por carretera.
          </p>
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <MapaRuta rutas={rutas.map((r) => r.mapa)} numerar={false} className="mapa mapa-rutas-todas" />
        <ul className="leyenda-rutas" aria-label="Rutas en el mapa">
          {rutas.map((r) => (
            <li key={r.id} style={{ "--c": r.color }}>
              <Link href={`/rutas/${r.id}`}>{r.nombre}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="grid-rutas">
          {rutas.map((r) => {
            const portada = r.paradasDetalle.flatMap((p) => p.lugares).find((l) => l.fotos?.length)?.fotos[0];
            return (
              <Link key={r.id} href={`/rutas/${r.id}`} className="ruta-tarjeta" style={{ "--c": r.color }}>
                <div className="ruta-tarjeta-img">
                  {portada ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={portada.miniatura || portada.url} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">{r.icono}</span>
                  )}
                  <span className="ruta-modo">{r.modo === "pie" ? "🚶 A pie" : "🚗 En auto"}</span>
                </div>
                <div className="ruta-tarjeta-cuerpo">
                  <h2>
                    {r.icono} {r.nombre}
                  </h2>
                  <p>{r.resumen}</p>
                  <ul className="ruta-cifras">
                    <li>
                      <b>{r.paradasDetalle.length}</b> paradas
                    </li>
                    {r.distancia_km != null && (
                      <li>
                        <b>{r.distancia_km}</b> km
                      </li>
                    )}
                    {r.duracion_min != null && (
                      <li>
                        ≈ <b>{formatoDuracion(r.duracion_min)}</b> {TEXTO_MODO[r.modo]}
                      </li>
                    )}
                  </ul>
                  <ol className="ruta-mini-paradas">
                    {r.paradasDetalle.map((p) => (
                      <li key={p.numero}>{p.titulo}</li>
                    ))}
                  </ol>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="nota-mapa">
          Distancias y tiempos calculados con OSRM (OpenStreetMap), sin contar paradas. En los caminos de la sierra
          conviene sumar tiempo extra por curvas, clima y obras.
        </p>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Rutas comunitarias de Jalpan</h2>
          <p>Experiencias guiadas por las propias comunidades</p>
        </div>
        <ul className="cercanos">
          {lugares
            .filter((l) => l.categoria === "Ruta turística")
            .map((l) => (
              <li key={l.codigo}>
                <Link href={`/lugar/${l.codigo}`} style={{ "--cat": "#1f8a83" }}>
                  <span className="cercanos-img">
                    <span aria-hidden="true">🥾</span>
                  </span>
                  <span className="cercanos-texto">
                    <strong>{l.nombre}</strong>
                    <small>{l.localidad}</small>
                  </span>
                  <span className="cercanos-km">Ver ficha →</span>
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
