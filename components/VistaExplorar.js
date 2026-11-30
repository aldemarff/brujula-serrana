// Vista de "Explorar": cabecera, buscador, filtros por categoría, orden, tarjetas y mapa.
// La usan /explorar y /municipio/[prefijo].

import Link from "next/link";
import Mapa from "@/components/Mapa";
import Tarjeta from "@/components/Tarjeta";
import SelectOrden from "@/components/SelectOrden";
import PortadaMunicipio from "@/components/PortadaMunicipio";
import { CATEGORIAS, estiloCategoria, ordenCategoria } from "@/lib/categorias";
import { getLugares, getMunicipios, nombresMunicipio, puntosMapa, tieneCoordenadas } from "@/lib/datos";

const ORDENES = {
  categoria: "Categoría",
  nombre: "Nombre (A–Z)",
  calificacion: "Mejor calificados",
  verificados: "Verificados primero",
};

// Quita acentos y mayúsculas para que "mision" encuentre "Misión".
const normalizar = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const unValor = (v) => (Array.isArray(v) ? v[0] : v) ?? "";

function ordenar(lista, orden) {
  const porCategoria = (a, b) =>
    ordenCategoria(a.categoria) - ordenCategoria(b.categoria) || a.codigo.localeCompare(b.codigo);
  const copia = [...lista];
  if (orden === "nombre") return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  if (orden === "calificacion")
    return copia.sort(
      (a, b) =>
        (b.calificacion_google ?? -1) - (a.calificacion_google ?? -1) ||
        (b.num_resenas ?? 0) - (a.num_resenas ?? 0) ||
        porCategoria(a, b)
    );
  if (orden === "verificados") return copia.sort((a, b) => (a.por_verificar ? 1 : 0) - (b.por_verificar ? 1 : 0) || porCategoria(a, b));
  return copia.sort(porCategoria);
}

/**
 * @param prefijoFijo  Si viene (p. ej. "JAL"), la vista es la de ese municipio: /municipio/JAL
 * @param filtros      { m, cat, q, orden } leídos de la URL
 */
export default async function VistaExplorar({ prefijoFijo, filtros }) {
  const [municipios, todos] = await Promise.all([getMunicipios(), getLugares()]);
  const nombres = nombresMunicipio(municipios);

  const m = prefijoFijo ?? unValor(filtros.m).toUpperCase();
  const cat = unValor(filtros.cat);
  const q = unValor(filtros.q).trim();
  const orden = ORDENES[unValor(filtros.orden)] ? unValor(filtros.orden) : "categoria";
  const muni = municipios.find((x) => x.prefijo === m) ?? null;

  // 1) Filtrar por municipio  2) por categoría  3) por texto
  const delMunicipio = muni ? todos.filter((l) => l.municipio === muni.prefijo) : todos;
  let lugares = cat ? delMunicipio.filter((l) => l.categoria === cat) : delMunicipio;
  if (q) {
    const buscado = normalizar(q);
    lugares = lugares.filter((l) =>
      [l.nombre, l.descripcion, l.localidad, l.subcategoria, l.codigo].some((campo) =>
        normalizar(campo).includes(buscado)
      )
    );
  }
  lugares = ordenar(lugares, orden);

  // Chips de categoría con su conteo dentro del municipio actual.
  const cats = CATEGORIAS.map((c) => ({ ...c, total: delMunicipio.filter((l) => l.categoria === c.nombre).length })).filter(
    (c) => c.total > 0
  );

  // Construye el enlace de un filtro conservando los demás.
  const base = muni && prefijoFijo ? `/municipio/${muni.prefijo}` : "/explorar";
  const urlFiltro = (cambios) => {
    const p = { m: prefijoFijo ? null : muni?.prefijo, cat, q, orden: orden === "categoria" ? null : orden, ...cambios };
    const qs = new URLSearchParams(Object.entries(p).filter(([, v]) => v)).toString();
    return qs ? `${base}?${qs}` : base;
  };

  const puntos = puntosMapa(lugares, nombres);
  const ocultos = { m: prefijoFijo ? null : muni?.prefijo, cat };

  return (
    <>
      <section
        className={`cabecera sierra ${muni?.imagen ? "con-foto" : ""}`}
        style={muni?.imagen ? { "--foto": `url("${muni.imagen}")` } : undefined}
      >
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / {muni ? muni.nombre : "Explorar"}
          </p>
          <h1>{muni ? muni.nombre : "Toda la Sierra Gorda"}</h1>
          {muni?.lema && <p className="cabecera-lema">{muni.lema}</p>}
        </div>
        {muni?.imagen_credito?.credito && (
          <a className="credito-foto" href={muni.imagen_credito.pagina} target="_blank" rel="noopener noreferrer">
            Foto: {muni.imagen_credito.credito} · {muni.imagen_credito.licencia}
          </a>
        )}
      </section>

      {prefijoFijo && muni && <PortadaMunicipio muni={muni} lugares={delMunicipio} nombres={nombres} />}

      <section className="contenedor filtros" id="inventario">
        {prefijoFijo && muni && <h2 className="titulo-inventario">Todo el inventario de {muni.nombre}</h2>}
        <form className="buscador buscador-chico" action={base} method="get" role="search">
          {Object.entries({ ...ocultos, orden: orden === "categoria" ? null : orden }).map(
            ([k, v]) => v && <input key={k} type="hidden" name={k} value={v} />
          )}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder={`Buscar en ${muni ? muni.nombre : "toda la región"}…`}
            aria-label="Buscar"
          />
          <button type="submit">Buscar</button>
        </form>
        <div className="chips">
          <Link className={`chip ${!cat ? "activo" : ""}`} href={urlFiltro({ cat: null })}>
            Todo
          </Link>
          {cats.map((c) => (
            <Link
              key={c.nombre}
              className={`chip ${cat === c.nombre ? "activo" : ""}`}
              style={{ "--cat": c.color }}
              href={urlFiltro({ cat: c.nombre })}
            >
              {c.icono} {c.nombre} <small>{c.total}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="contenedor explorar">
        <div>
          <div className="barra-filtros">
            <p className="resultado">
              {lugares.length} resultado{lugares.length === 1 ? "" : "s"}
              {q && ` para “${q}”`}
              {cat && ` en ${estiloCategoria(cat).icono} ${cat}`}
            </p>
            <form className="orden" action={base} method="get">
              {Object.entries({ ...ocultos, q }).map(([k, v]) => v && <input key={k} type="hidden" name={k} value={v} />)}
              <label htmlFor="orden">Ordenar por</label>
              <SelectOrden valor={orden} opciones={ORDENES} />
              <noscript>
                <button>Aplicar</button>
              </noscript>
            </form>
          </div>
          {lugares.length === 0 ? (
            <div className="vacio">
              No encontramos lugares con esos filtros. <Link href={urlFiltro({ q: null, cat: null })}>Quitar filtros</Link>
            </div>
          ) : (
            <div className="grid-tarjetas">
              {lugares.map((l) => (
                <Tarjeta key={l.codigo} lugar={l} nombres={nombres} />
              ))}
            </div>
          )}
        </div>
        <aside className="explorar-mapa">
          <Mapa puntos={puntos} />
          <p className="nota-mapa">
            {lugares.filter(tieneCoordenadas).length} de {lugares.length} con coordenadas
          </p>
        </aside>
      </section>
    </>
  );
}

/** Lo que se ve mientras carga la vista (forma aproximada de la página). */
export function CargandoExplorar() {
  return (
    <>
      <section className="cabecera sierra">
        <div className="contenedor">
          <p className="migas">Inicio / Explorar</p>
          <h1>Cargando…</h1>
        </div>
      </section>
      <section className="contenedor explorar" aria-busy="true">
        <div className="grid-tarjetas">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="esqueleto" style={{ height: 300 }} />
          ))}
        </div>
        <div className="esqueleto mapa" />
      </section>
    </>
  );
}
