// Portada de un municipio (/municipio/JAL): cifras, imperdibles, clima en vivo y
// rutas sugeridas que pasan por él. Debajo va el inventario completo (VistaExplorar).

import Link from "next/link";
import Clima from "@/components/Clima";
import Tarjeta from "@/components/Tarjeta";
import { CATEGORIAS } from "@/lib/categorias";
import { elegirImperdibles, getRutas, tieneCoordenadas } from "@/lib/datos";

// Mediana: el valor de en medio. Sirve como "centro" del municipio sin que
// un lugar lejano lo jale, como pasaría con el promedio.
function mediana(valores) {
  const v = [...valores].sort((a, b) => a - b);
  const mitad = Math.floor(v.length / 2);
  return v.length % 2 ? v[mitad] : (v[mitad - 1] + v[mitad]) / 2;
}

export default async function PortadaMunicipio({ muni, lugares, nombres }) {
  const rutas = await getRutas();
  const codigos = new Set(lugares.map((l) => l.codigo));
  const suyasRutas = rutas.filter((r) => r.paradas.some((p) => p.codigos.some((c) => codigos.has(c))));

  const ubicados = lugares.filter((l) => tieneCoordenadas(l) && l.precision_coord !== "no_aplica");
  const centro = ubicados.length
    ? { lat: mediana(ubicados.map((l) => l.latitud)), lng: mediana(ubicados.map((l) => l.longitud)) }
    : null;

  // Primero los verificados; si faltan, completamos con atractivos con foto (llevan su aviso "Por verificar").
  const imperdibles = elegirImperdibles(lugares, 3);
  if (imperdibles.length < 3) {
    const extra = lugares
      .filter((l) => ["Natural", "Misión"].includes(l.categoria) && !imperdibles.includes(l))
      .sort((a, b) => (b.fotos?.length ? 1 : 0) - (a.fotos?.length ? 1 : 0) || a.codigo.localeCompare(b.codigo));
    imperdibles.push(...extra.slice(0, 3 - imperdibles.length));
  }
  const cifras = [
    { valor: lugares.length, texto: "lugares" },
    { valor: lugares.filter((l) => !l.por_verificar).length, texto: "verificados" },
    { valor: ubicados.length, texto: "en el mapa" },
    { valor: lugares.filter((l) => l.fotos?.length).length, texto: "con fotos" },
  ];
  const porCategoria = CATEGORIAS.map((c) => ({
    ...c,
    total: lugares.filter((l) => l.categoria === c.nombre).length,
  })).filter((c) => c.total > 0);

  return (
    <section className="contenedor seccion portada-muni">
      <ul className="portada-cifras">
        {cifras.map((c) => (
          <li key={c.texto}>
            <strong>{c.valor}</strong>
            <span>{c.texto}</span>
          </li>
        ))}
      </ul>

      <ul className="portada-cats" aria-label="Lugares por categoría">
        {porCategoria.map((c) => (
          <li key={c.nombre} style={{ "--cat": c.color }}>
            <Link href={`/municipio/${muni.prefijo}?cat=${encodeURIComponent(c.nombre)}#inventario`}>
              <span aria-hidden="true">{c.icono}</span> {c.nombre} <b>{c.total}</b>
            </Link>
          </li>
        ))}
      </ul>

      <div className="portada-grid">
        <div>
          <div className="seccion-titulo">
            <h2>Imperdibles de {muni.nombre}</h2>
            <a href="#inventario">Ver todo el inventario ↓</a>
          </div>
          {imperdibles.length > 0 ? (
            <div className="grid-tarjetas portada-imperdibles">
              {imperdibles.map((l) => (
                <Tarjeta key={l.codigo} lugar={l} nombres={nombres} />
              ))}
            </div>
          ) : (
            <p className="vacio">Aún no hay atractivos verificados en este municipio.</p>
          )}
        </div>

        <aside className="portada-lateral">
          {centro && (
            <div className="caja">
              <Clima lat={centro.lat} lng={centro.lng} lugar={muni.nombre} />
            </div>
          )}
          {suyasRutas.length > 0 && (
            <div className="caja">
              <strong className="caja-titulo">Rutas que pasan por aquí</strong>
              <ul className="otras-rutas">
                {suyasRutas.map((r) => (
                  <li key={r.id} style={{ "--c": r.color }}>
                    <Link href={`/rutas/${r.id}`}>
                      {r.icono} {r.nombre}
                      <small className="portada-ruta-dato">
                        {r.distancia_km != null ? `${r.distancia_km} km · ` : ""}
                        {r.modo === "pie" ? "a pie" : "en auto"}
                      </small>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

/** Para municipios sin lugares todavía (Pinal de Amoles): aviso amable en vez de 404. */
export function MunicipioProximamente({ muni }) {
  return (
    <section className="contenedor seccion no-encontrado">
      <p className="proximamente-chip">Próximamente</p>
      <h2>Estamos preparando el inventario de {muni.nombre}</h2>
      <p>
        Este municipio se agregará en la siguiente etapa del proyecto. Mientras tanto, conoce los otros municipios de
        la Sierra Gorda.
      </p>
      <Link className="boton" href="/explorar">
        Explorar la región
      </Link>{" "}
      <Link className="boton boton-sec" href="/rutas">
        Ver rutas sugeridas
      </Link>
    </section>
  );
}
