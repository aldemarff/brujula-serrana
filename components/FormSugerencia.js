"use client";
// "¿Algún dato está mal?": manda una sugerencia de corrección a POST /api/sugerencias.

import { useState } from "react";
import { CAMPOS_SUGERENCIA } from "@/lib/endpoints";

export default function FormSugerencia({ codigo }) {
  const [estado, setEstado] = useState("listo"); // listo | enviando | enviado | error
  const [mensajeError, setMensajeError] = useState("");

  async function enviar(e) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget));
    setEstado("enviando");
    try {
      const r = await fetch("/api/sugerencias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...datos, codigo }),
      });
      const json = await r.json();
      if (!json.ok) throw new Error(json.error);
      setEstado("enviado");
    } catch (err) {
      setMensajeError(err.message || "No se pudo enviar. Inténtalo más tarde.");
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return <p className="sugerencia-ok">✅ ¡Gracias! Revisaremos tu sugerencia.</p>;
  }

  return (
    <details className="sugerencia">
      <summary>¿Algún dato está mal o falta? Sugiere una corrección</summary>
      <form onSubmit={enviar}>
        <label htmlFor="sug-campo">¿Qué dato?</label>
        <select id="sug-campo" name="campo" defaultValue="horario">
          {Object.entries(CAMPOS_SUGERENCIA).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
        <label htmlFor="sug-mensaje">Tu sugerencia</label>
        <textarea id="sug-mensaje" name="mensaje" rows={3} minLength={5} maxLength={600} required placeholder="Ej. El horario cambió: ahora abre de 9 a 17 h" />
        {/* Campo trampa para robots: las personas no lo ven. */}
        <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" className="trampa" aria-hidden="true" />
        <small>No pedimos tu nombre ni tu correo.</small>
        {estado === "error" && <p className="sugerencia-error">{mensajeError}</p>}
        <button type="submit" className="boton" disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando…" : "Enviar sugerencia"}
        </button>
      </form>
    </details>
  );
}
