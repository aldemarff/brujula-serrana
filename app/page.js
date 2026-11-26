import Link from "next/link";
import Mapa from "@/components/Mapa";
import Tarjeta from "@/components/Tarjeta";
import { CATEGORIAS, FONDOS_MUNICIPIO } from "@/lib/categorias";
import {
  getLugares,
  getMunicipios,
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
    .sort((a, b) => (b.calificacion_google ?? 0) - (a.calificacion_google ?? 0) || a.codigo.localeCompare(b.codigo));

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
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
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
        <div className="contenedor hero-in">
          <p className="eyebrow">Querétaro · Reserva de la Biosfera</p>
          <h1>
            Descubre la <em>Sierra Gorda</em>
          </h1>
          <p className="hero-sub">
            Misiones Patrimonio de la Humanidad, grutas, ríos turquesa y pueblos mágicos. Todo el inventario
            turístico en un solo lugar.
          </p>
          <form className="buscador" action="/explorar" method="get" role="search">
            <input type="search" name="q" placeholder="Busca una misión, una cueva, un hotel…" aria-label="Buscar" />
            <button type="submit">Buscar</button>
          </form>
          <div className="stats">
            <div>
              <strong>{lugares.length}</strong>
              <span>lugares</span>
            </div>
            <div>
              <strong>{municipiosActivos}</strong>
              <span>municipios</span>
            </div>
            <div>
              <strong>{verificados}</strong>
              <span>verificados</span>
            </div>
            <div>
              <strong>{enMapa}</strong>
              <span>en el mapa</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contenedor seccion">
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
              <div key={m.prefijo} className="muni muni-vacio" style={estilo}>
                {contenido}
              </div>
            ) : (
              <Link key={m.prefijo} className="muni" href={`/municipio/${m.prefijo}`} style={estilo}>
                {contenido}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="contenedor seccion">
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

      <section className="contenedor seccion">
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

      <section className="contenedor seccion">
        <div className="seccion-titulo">
          <h2>Mapa de la región</h2>
          <p>Solo lugares con coordenadas registradas</p>
        </div>
        <Mapa puntos={puntosMapa(lugares, nombres)} className="mapa mapa-grande" />
      </section>
    </>
  );
}
