"use client";
// Probador de la API en vivo (página /backend): eliges un endpoint, lo mandas y ves la respuesta JSON.

import { useState } from "react";

export default function ProbarApi({ endpoints }) {
  const [indice, setIndice] = useState(0);
  const [url, setUrl] = useState(endpoints[0].ejemplo);
  const [cuerpo, setCuerpo] = useState("");
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);

  const actual = endpoints[indice];
  const esPost = actual.metodo === "POST";

  function elegir(i) {
    setIndice(i);
    setUrl(endpoints[i].ejemplo);
    setCuerpo(endpoints[i].cuerpo ? JSON.stringify(endpoints[i].cuerpo, null, 2) : "");
    setResultado(null);
  }

  async function enviar(e) {
    e.preventDefault();
    if (!url.startsWith("/api")) {
      setResultado({ estado: 0, ms: 0, texto: "La dirección debe empezar con /api" });
      return;
    }
    setCargando(true);
    const inicio = performance.now();
    try {
      const r = await fetch(url, esPost ? { method: "POST", headers: { "Content-Type": "application/json" }, body: cuerpo } : {});
      const texto = await r.text();
      let bonito = texto;
      try {
        bonito = JSON.stringify(JSON.parse(texto), null, 2);
      } catch {}
      setResultado({ estado: r.status, ms: Math.round(performance.now() - inicio), texto: bonito });
    } catch {
      setResultado({ estado: 0, ms: 0, texto: "No se pudo conectar con el servidor." });
    } finally {
      setCargando(false);
    }
  }

  const largo = resultado?.texto.length ?? 0;
  const LIMITE = 6000;

  return (
    <form className="probador caja" onSubmit={enviar}>
      <div className="probador-fila">
        <label className="sr-only" htmlFor="probador-endpoint">
          Endpoint
        </label>
        <select id="probador-endpoint" value={indice} onChange={(e) => elegir(Number(e.target.value))}>
          {endpoints.map((ep, i) => (
            <option key={ep.ruta + ep.metodo} value={i}>
              {ep.metodo} {ep.ruta}
            </option>
          ))}
        </select>
      </div>
      <div className="probador-fila">
        <span className={`metodo metodo-${actual.metodo.toLowerCase()}`}>{actual.metodo}</span>
        <label className="sr-only" htmlFor="probador-url">
          Dirección
        </label>
        <input id="probador-url" value={url} onChange={(e) => setUrl(e.target.value)} spellCheck={false} />
        <button type="submit" className="boton" disabled={cargando}>
          {cargando ? "Enviando…" : "Enviar"}
        </button>
      </div>
      {esPost && (
        <>
          <label className="probador-etiqueta" htmlFor="probador-cuerpo">
            Cuerpo (JSON) · se guardará de verdad en la colección <code>sugerencias</code>
          </label>
          <textarea id="probador-cuerpo" rows={5} value={cuerpo} onChange={(e) => setCuerpo(e.target.value)} spellCheck={false} />
        </>
      )}
      <p className="probador-desc">{actual.descripcion}</p>
      {resultado && (
        <div className="probador-resultado" aria-live="polite">
          <p>
            <span className={`estado ${resultado.estado >= 200 && resultado.estado < 300 ? "estado-ok" : "estado-error"}`}>
              HTTP {resultado.estado || "—"}
            </span>{" "}
            <small>
              {resultado.ms} ms · {(largo / 1024).toFixed(1)} KB
            </small>
          </p>
          <pre>
            {resultado.texto.slice(0, LIMITE)}
            {largo > LIMITE && "\n… (respuesta recortada; ábrela en otra pestaña para verla completa)"}
          </pre>
        </div>
      )}
    </form>
  );
}
