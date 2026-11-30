import Link from "next/link";
import { NOMBRE_SITIO } from "@/lib/categorias";
import { getLugares, getMunicipios, resumenMunicipios } from "@/lib/datos";

export const metadata = { title: "Acerca del proyecto" };

function Medidor({ etiqueta, valor, de, color }) {
  const pct = de ? Math.round((valor * 100) / de) : 0;
  return (
    <div className="medidor">
      <span>{etiqueta}</span>
      <div
        className="medidor-barra"
        role="progressbar"
        aria-label={etiqueta}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ width: `${pct}%`, "--c": color }} />
      </div>
      <b>{pct}%</b>
    </div>
  );
}

export default async function Acerca() {
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  const filas = resumenMunicipios(municipios, lugares);
  const total = lugares.length;
  const verificados = lugares.filter((l) => !l.por_verificar).length;
  const conCoord = filas.reduce((s, f) => s + f.conCoord, 0);

  return (
    <>
      <section className="cabecera sierra">
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / Acerca del proyecto
          </p>
          <h1>Acerca del proyecto</h1>
          <p className="cabecera-lema">{NOMBRE_SITIO} · Inventario turístico de la Sierra Gorda de Querétaro</p>
        </div>
      </section>

      <section className="contenedor seccion texto-proyecto" data-aparecer>
        <h2>Objetivo</h2>
        <p>
          Reunir en una sola plataforma web los atractivos naturales, misiones, hospedaje, restaurantes, prestadores de
          servicios y rutas turísticas de los municipios de la Sierra Gorda, para que visitantes y operadores encuentren
          información clara y ordenada.
        </p>
        <h2>Cómo está construido</h2>
        <ul>
          <li>
            <b>Base de datos:</b> MongoDB (Atlas en producción) con las colecciones <i>municipios</i> y <i>lugares</i>.
            Cada lugar tiene un código único (por ejemplo <b>JAL-010</b> o <b>SJO-007</b>).
          </li>
          <li>
            <b>Sitio web:</b> Next.js (React) publicado en Vercel; estilos CSS propios con animaciones; mapas 2D con
            Leaflet y OpenStreetMap, y un <Link href="/mapa">mapa 3D</Link> con MapLibre, imagen satelital y el
            relieve real de la sierra.
          </li>
          <li>
            <b>Calidad de datos:</b> cada registro indica si está verificado y qué tan precisa es su ubicación (exacta,
            aproximada o de localidad).
          </li>
          <li>
            <b>Backend:</b> una API REST propia (<code>/api/lugares</code>, <code>/api/rutas</code>,{" "}
            <code>/api/estadisticas</code>…) y la lista de servicios en la nube que usa el proyecto. Todo está explicado
            en <Link href="/backend">Backend y servicios</Link>.
          </li>
        </ul>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Avance del inventario</h2>
          <p>
            {total} lugares · {verificados} verificados · {conCoord} con coordenadas
          </p>
        </div>
        <div className="avance">
          {filas.map((f) => (
            <div key={f.prefijo} className="avance-fila">
              <div>
                <h3>{f.nombre}</h3>
                <small>{f.total ? `${f.total} lugares registrados` : "Pendiente de iniciar"}</small>
              </div>
              <div>
                {f.total ? (
                  <>
                    <Medidor etiqueta="Verificados" valor={f.verificados} de={f.total} color="#3f7d4e" />
                    <Medidor
                      etiqueta="Con ubicación"
                      valor={f.conCoord}
                      de={Math.max(1, f.total - f.sinUbicacion)}
                      color="#1f8a83"
                    />
                    <Medidor etiqueta="Con fotos" valor={f.conFoto} de={f.total} color="#b5651d" />
                  </>
                ) : (
                  <small>Se agregará en la siguiente etapa.</small>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contenedor seccion texto-proyecto" data-aparecer>
        <h2>Siguientes pasos</h2>
        <ul>
          <li>Verificar en campo horarios, costos y teléfonos de los lugares marcados “Por verificar”.</li>
          <li>Tomar fotografías propias de los lugares que aún no tienen (hoteles, restaurantes, rutas).</li>
          <li>Afinar coordenadas de los lugares que hoy usan el centro de la localidad.</li>
          <li>Completar restaurantes de Landa de Matamoros e iniciar Pinal de Amoles.</li>
        </ul>
      </section>

      <section className="contenedor seccion texto-proyecto" data-aparecer id="creditos">
        <h2>Créditos de las fotografías</h2>
        <p>
          Las fotos vienen de <a href="https://commons.wikimedia.org">Wikimedia Commons</a> y tienen licencias libres
          (Creative Commons o dominio público), que permiten usarlas citando al autor. Gracias a cada fotógrafo.
        </p>
        <ul className="creditos">
          {municipios
            .filter((m) => m.imagen_credito?.credito)
            .map((m) => (
              <li key={m.prefijo}>
                <b>{m.nombre}</b> (portada): {m.imagen_credito.credito} ·{" "}
                <a href={m.imagen_credito.pagina} target="_blank" rel="noopener noreferrer">
                  {m.imagen_credito.licencia}
                </a>
              </li>
            ))}
          {lugares
            .filter((l) => l.fotos?.some((f) => f.credito))
            .map((l) => (
              <li key={l.codigo}>
                <Link href={`/lugar/${l.codigo}`}>{l.nombre}</Link>:{" "}
                {l.fotos.map((f, i) => (
                  <span key={f.url}>
                    {i > 0 && "; "}
                    {f.credito} ·{" "}
                    <a href={f.pagina} target="_blank" rel="noopener noreferrer">
                      {f.licencia || "ver licencia"}
                    </a>
                  </span>
                ))}
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
