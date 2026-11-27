import Link from "next/link";
import Mapa3D from "@/components/Mapa3D";
import Tarjeta from "@/components/Tarjeta";
import Contador from "@/components/Contador";
import Montanas from "@/components/Montanas";
import { CATEGORIAS, FONDOS_MUNICIPIO } from "@/lib/categorias";
import {
  getLugares,
  getMunicipios,
  getRutas,
  nombresMunicipio,
  puntosMapa,
  resumenMunicipios,
  tieneCoordenadas,
} from "@/lib/datos";

// "Imperdibles": atractivos verificados (naturales, misiones y otros), con la mejor
// calificación primero, alternando municipios para que no salgan todos de uno solo.
function elegirImperdibles(lugares, cuantos = 6) {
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

export default async function Inicio() {
  const [municipios, lugares, rutas] = await Promise.all([getMunicipios(), getLugares(), getRutas()]);
  const resumen = resumenMunicipios(municipios, lugares);
  const nombres = nombresMunicipio(municipios);
  const categorias = CATEGORIAS.map((c) => ({
    ...c,
    total: lugares.filter((l) => l.categoria === c.nombre).length,
  }))
    .filter((c) => c.total > 0)
    .sort((a, b) => b.total - a.total);

  const verificados = lugares.filter((l) => !l.por_verificar).length;
  const enMapa = lugares.filter(tieneCoordenadas).length;
  const municipiosActivos = resumen.filter((m) => m.total > 0).length;

  return (
    <>
      <section className="hero">
        <Montanas />
        <div className="contenedor hero-in">
          <p className="eyebrow entrada" style={{ "--d": "0ms" }}>
            Querétaro · Reserva de la Biosfera
          </p>
          <h1 className="entrada" style={{ "--d": "120ms" }}>
            Descubre la <em>Sierra Gorda</em>
          </h1>
          <p className="hero-sub entrada" style={{ "--d": "240ms" }}>
            Misiones Patrimonio de la Humanidad, grutas, ríos turquesa y pueblos mágicos. Todo el inventario
            turístico en un solo lugar.
          </p>
          <form className="buscador entrada" style={{ "--d": "360ms" }} action="/explorar" method="get" role="search">
            <input type="search" name="q" placeholder="Busca una misión, una cueva, un hotel…" aria-label="Buscar" />
            <button type="submit">Buscar</button>
          </form>
          <div className="stats entrada" style={{ "--d": "480ms" }}>
            <div>
              <Contador valor={lugares.length} />
              <span>lugares</span>
            </div>
            <div>
              <Contador valor={municipiosActivos} />
              <span>municipios</span>
            </div>
            <div>
              <Contador valor={verificados} />
              <span>verificados</span>
            </div>
            <div>
              <Contador valor={enMapa} />
              <span>en el mapa</span>
            </div>
          </div>
          <Link href="/mapa" className="hero-mapa entrada" style={{ "--d": "600ms" }}>
            <span aria-hidden="true">⛰️</span> Recorre la sierra en el mapa 3D →
          </Link>
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Municipios</h2>
          <p>Elige por dónde empezar</p>
        </div>
        <div className="grid-municipios">
          {resumen.map((m) => {
            const vacio = m.total === 0;
            const estilo = {
              "--fondo": FONDOS_MUNICIPIO[m.prefijo] ?? "#7a6a55",
              ...(m.imagen ? { backgroundImage: `url('${m.imagen}')` } : {}),
            };
            const contenido = (
              <>
                <span className="sierra-capa sierra" aria-hidden="true" />
                <span className="muni-prefijo" aria-hidden="true">
                  {m.prefijo}
                </span>
                <div className="muni-info">
                  <h3>{m.nombre}</h3>
                  {vacio ? (
                    <p>
                      <span className="proximamente-chip">Próximamente</span>
                    </p>
                  ) : (
                    <>
                      <p>{m.lema || "Querétaro"}</p>
                      <ul className="muni-cifras">
                        <li>
                          <b>{m.total}</b> lugares
                        </li>
                        {m.misiones > 0 && <li title="Misiones">⛪ {m.misiones}</li>}
                        <li title="Naturales">🌿 {m.naturales}</li>
                        <li title="Hotelería">🛏️ {m.hoteles}</li>
                      </ul>
                    </>
                  )}
                </div>
              </>
            );
            return vacio ? (
              <div key={m.prefijo} className={`muni muni-vacio ${m.imagen ? "con-foto" : ""}`} style={estilo}>
                {contenido}
              </div>
            ) : (
              <Link key={m.prefijo} className={`muni ${m.imagen ? "con-foto" : ""}`} href={`/municipio/${m.prefijo}`} style={estilo}>
                {contenido}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>¿Qué quieres hacer?</h2>
        </div>
        <div className="cats">
          {categorias.map((c) => (
            <Link
              key={c.nombre}
              className="cat"
              href={`/explorar?cat=${encodeURIComponent(c.nombre)}`}
              style={{ "--cat": c.color }}
            >
              <span className="cat-ico">{c.icono}</span>
              <span>{c.nombre}</span>
              <small>{c.total}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Imperdibles</h2>
          <Link href="/explorar">Ver todos →</Link>
        </div>
        <div className="grid-tarjetas">
          {elegirImperdibles(lugares).map((l) => (
            <Tarjeta key={l.codigo} lugar={l} nombres={nombres} />
          ))}
        </div>
      </section>

      {rutas.length > 0 && (
        <section className="contenedor seccion" data-aparecer>
          <div className="seccion-titulo">
            <h2>Rutas sugeridas</h2>
            <p>
              Recorridos listos para seguir · <Link href="/rutas">ver todas →</Link>
            </p>
          </div>
          <ul className="otras-rutas rutas-inicio">
            {rutas.map((r) => (
              <li key={r.id} style={{ "--c": r.color }}>
                <Link href={`/rutas/${r.id}`}>
                  <span className="rutas-inicio-ico" aria-hidden="true">
                    {r.icono}
                  </span>
                  <span>
                    <strong>{r.nombre}</strong>
                    <small>
                      {r.paradas.length} paradas
                      {r.distancia_km != null ? ` · ${r.distancia_km} km` : ""}
                      {r.modo === "pie" ? " · a pie" : " · en auto"}
                    </small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>La sierra en 3D</h2>
          <Link href="/mapa">Abrir el mapa completo →</Link>
        </div>
        <div className="mapa3d-inicio">
          <Mapa3D puntos={puntosMapa(lugares, nombres)} className="mapa3d" rotarAlInicio />
          <Link href="/mapa" className="mapa3d-accion boton">
            ⛰️ Explorar en 3D
          </Link>
        </div>
        <p className="nota-mapa">
          Relieve real del terreno. Arrastra para mover, clic derecho (o dos dedos) para girar e inclinar. Solo se
          muestran los {enMapa} lugares con coordenadas registradas.
        </p>
      </section>
    </>
  );
}
