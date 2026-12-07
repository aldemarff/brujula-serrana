"use client";
// Panel de la base de datos (página /base-de-datos). Todo se pide en vivo a /api/panel.

import { useEffect, useState } from "react";

const fmtHora = (iso) => new Date(iso).toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const json = (v) => JSON.stringify(v, null, 2);

function Indice({ i }) {
  const campos = Object.entries(i.campos)
    .map(([k, v]) => (i.texto ? k : `${k}: ${v}`))
    .join(", ");
  const nombre = i.texto ? `texto (${i.nombre})` : `{ ${campos} }`;
  return (
    <li className={`chip-indice ${i.unico ? "unico" : ""} ${i.texto ? "texto" : ""}`}>
      <code>{i.nombre === "_id_" ? "{ _id }" : nombre}</code>
      {i.unico && <span>único</span>}
      {i.texto && <span>texto</span>}
      {i.nombre === "_id_" && <span>automático</span>}
    </li>
  );
}

function Coleccion({ c }) {
  const [verEjemplo, setVerEjemplo] = useState(false);
  return (
    <article className="caja panel-col">
      <header>
        <code className="panel-col-nombre">{c.nombre}</code>
        <strong>{c.documentos.toLocaleString("es-MX")}</strong>
        <small>{c.documentos === 1 ? "documento" : "documentos"}</small>
      </header>
      <h4>Índices ({c.indices.length})</h4>
      <ul className="lista-indices">
        {c.indices.map((i) => (
          <Indice key={i.nombre} i={i} />
        ))}
      </ul>
      <h4>Validación</h4>
      {c.validacion ? (
        <p className="panel-col-val">
          <span className="estado estado-ok">$jsonSchema</span> {c.validacion.campos} campos definidos · obligatorios:{" "}
          {c.validacion.obligatorios.map((o) => (
            <code key={o}>{o}</code>
          ))}
        </p>
      ) : (
        <p className="panel-col-val sin-datos">Sin reglas (colección interna)</p>
      )}
      {c.ejemplo && (
        <>
          <button type="button" className="boton boton-sec panel-btn" onClick={() => setVerEjemplo((v) => !v)} aria-expanded={verEjemplo}>
            {verEjemplo ? "Ocultar documento" : "Ver un documento real"}
          </button>
          {verEjemplo && <pre className="panel-pre">{json(c.ejemplo)}</pre>}
        </>
      )}
    </article>
  );
}

function TablaResultado({ filas }) {
  if (!filas.length) return <p className="sin-datos">La consulta no devolvió documentos.</p>;
  const columnas = [...new Set(filas.flatMap((f) => Object.keys(f)))];
  const celda = (v) => (v == null ? "—" : typeof v === "number" ? Math.round(v * 100) / 100 : String(v));
  return (
    <div className="tabla-scroll">
      <table className="tabla">
        <thead>
          <tr>
            {columnas.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f, n) => (
            <tr key={n}>
              {columnas.map((c) => (
                <td key={c}>{celda(f[c])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Consultas({ consultas }) {
  const [id, setId] = useState(consultas[0].id);
  const [termino, setTermino] = useState("cascada");
  const [res, setRes] = useState(null);
  const [cargando, setCargando] = useState(false);
  const actual = consultas.find((c) => c.id === id);

  async function ejecutar(e) {
    e?.preventDefault();
    setCargando(true);
    try {
      const url = `/api/panel?consulta=${id}${actual.conTermino ? `&q=${encodeURIComponent(termino)}` : ""}`;
      const r = await (await fetch(url)).json();
      setRes(r.ok ? r : { error: r.error });
    } catch {
      setRes({ error: "No se pudo conectar con el servidor." });
    } finally {
      setCargando(false);
    }
  }

  function elegir(nuevo) {
    setId(nuevo);
    setRes(null);
  }

  const codigo = res?.codigo ?? (actual.conTermino ? actual.codigoPlantilla.replace('"__T__"', JSON.stringify(termino || "cascada")) : actual.codigo);

  return (
    <div className="panel-consultas">
      <div className="panel-tabs" role="tablist" aria-label="Consultas de ejemplo">
        {consultas.map((c, n) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === id}
            className={c.id === id ? "activa" : undefined}
            onClick={() => elegir(c.id)}
          >
            <span>{n + 1}</span> {c.titulo}
          </button>
        ))}
      </div>

      <form className="caja panel-consulta" onSubmit={ejecutar} role="tabpanel">
        <h3>{actual.titulo}</h3>
        <p>{actual.explicacion}</p>
        {actual.conTermino && (
          <label className="panel-termino">
            Palabra a buscar:{" "}
            <input value={termino} maxLength={40} onChange={(e) => (setTermino(e.target.value), setRes(null))} />
          </label>
        )}
        <pre className="panel-pre panel-codigo">{codigo}</pre>
        <button type="submit" className="boton panel-btn" disabled={cargando}>
          {cargando ? "Ejecutando…" : "▶ Ejecutar en MongoDB"}
        </button>

        {res?.error && <p className="estado estado-error">{res.error}</p>}
        {res && !res.error && (
          <div className="panel-res" aria-live="polite">
            <div className="panel-metricas">
              <span>
                <b>{res.total}</b> {res.total === 1 ? "documento" : "documentos"}
              </span>
              <span>
                <b>{res.ms}</b> ms
              </span>
              {res.plan && (
                <>
                  <span className={res.plan.usa_indice ? "met-ok" : "met-alerta"}>
                    {res.plan.usa_indice ? `✓ Usó el índice ${res.plan.indice ?? ""}` : "⚠ Sin índice: revisó toda la colección"}
                  </span>
                  <span>
                    <b>{res.plan.docs_examinados}</b> docs examinados
                  </span>
                </>
              )}
            </div>
            {res.plan && (
              <p className="panel-plan">
                Plan de ejecución (<code>explain</code>): {res.plan.etapas.slice().reverse().join(" → ")}
              </p>
            )}
            <TablaResultado filas={res.datos} />
          </div>
        )}
      </form>
    </div>
  );
}

export default function PanelBase({ consultas }) {
  const [datos, setDatos] = useState(null);
  const [fallo, setFallo] = useState(false);
  const [cargando, setCargando] = useState(true);

  const [vez, setVez] = useState(0); // al subir este número se vuelve a consultar

  // Pide el estado a la API cada vez que cambia "vez" (al abrir la página y con el botón Actualizar).
  useEffect(() => {
    const control = new AbortController();
    fetch("/api/panel", { cache: "no-store", signal: control.signal })
      .then((r) => r.json())
      .then((r) => {
        if (!r.ok) throw new Error(r.error);
        setDatos(r.datos);
        setFallo(false);
        setCargando(false);
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setFallo(true);
        setCargando(false);
      });
    return () => control.abort();
  }, [vez]);

  function actualizar() {
    setCargando(true);
    setVez((v) => v + 1);
  }

  const con = datos?.conexion;
  const alm = datos?.almacenamiento;
  const pctUso = alm?.limite_mb ? Math.max(0.5, ((alm.disco_mb + alm.indices_mb) * 100) / alm.limite_mb) : null;

  return (
    <>
      <section className="contenedor seccion">
        <div className="seccion-titulo">
          <h2>Estado de la conexión</h2>
          <button type="button" className="boton boton-sec panel-btn" onClick={actualizar} disabled={cargando}>
            {cargando ? "Consultando…" : "↻ Actualizar"}
          </button>
        </div>
        {fallo ? (
          <p className="caja estado-error">No se pudo conectar con la base de datos. Intenta de nuevo en un momento.</p>
        ) : !con ? (
          <p className="caja panel-cargando">Conectando con MongoDB…</p>
        ) : (
          <div className="panel-estado">
            <div className="caja panel-dato panel-vivo">
              <small>Estado</small>
              <strong>
                <span className="punto-vivo" aria-hidden="true" /> Conectado
              </strong>
              <span>{con.entorno}</span>
            </div>
            <div className="caja panel-dato">
              <small>Base de datos</small>
              <strong>
                <code>{con.base}</code>
              </strong>
              <span>MongoDB {con.version?.split("-")[0] ?? ""}</span>
            </div>
            <div className="caja panel-dato">
              <small>Tiempo de respuesta (ping)</small>
              <strong>{con.ping_ms} ms</strong>
              <span>del servidor web a la base</span>
            </div>
            <div className="caja panel-dato">
              <small>Consultado</small>
              <strong>{fmtHora(con.consultado)}</strong>
              <span>datos en vivo, sin caché</span>
            </div>
          </div>
        )}
      </section>

      {alm && (
        <section className="contenedor seccion">
          <div className="seccion-titulo">
            <h2>Almacenamiento</h2>
            <p>{alm.limite_mb ? `Plan gratuito M0 · ${alm.limite_mb} MB disponibles` : "Base local de pruebas"}</p>
          </div>
          <div className="panel-estado">
            <div className="caja panel-dato">
              <small>Documentos en total</small>
              <strong>{alm.documentos.toLocaleString("es-MX")}</strong>
            </div>
            <div className="caja panel-dato">
              <small>Tamaño de los datos</small>
              <strong>{alm.datos_mb} MB</strong>
            </div>
            <div className="caja panel-dato">
              <small>En disco (comprimido)</small>
              <strong>{alm.disco_mb} MB</strong>
            </div>
            <div className="caja panel-dato">
              <small>Índices</small>
              <strong>{alm.indices_mb} MB</strong>
            </div>
          </div>
          {pctUso != null && (
            <div className="caja panel-uso">
              <div className="medidor-barra" role="progressbar" aria-label="Espacio usado" aria-valuenow={Math.round(pctUso)} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${pctUso}%`, "--c": "#1f8a83" }} />
              </div>
              <small>
                Se usa {(alm.disco_mb + alm.indices_mb).toFixed(2)} MB de {alm.limite_mb} MB ({pctUso.toFixed(1)}%). Cabrían
                miles de lugares más.
              </small>
            </div>
          )}
        </section>
      )}

      {datos && (
        <section className="contenedor seccion">
          <div className="seccion-titulo">
            <h2>Colecciones</h2>
            <p>Leídas en este momento con listCollections, countDocuments e indexes</p>
          </div>
          <div className="panel-cols">
            {datos.colecciones.map((c) => (
              <Coleccion key={c.nombre} c={c} />
            ))}
          </div>
        </section>
      )}

      <section className="contenedor seccion">
        <div className="seccion-titulo">
          <h2>Consultas en vivo</h2>
          <p>Elige una, ejecútala y mira cómo responde MongoDB</p>
        </div>
        <Consultas consultas={consultas} />
      </section>
    </>
  );
}
