"use client";
// Botones de la ficha: guardar en "Mis lugares", compartir y cómo llegar.

import { useState } from "react";
import { alternarFavorito, useFavoritos } from "@/lib/favoritos";

// usarCoords: solo cuando la ubicación es exacta o aproximada; si es "de la localidad",
// es mejor que Google busque por nombre para no mandar a la gente al centro del pueblo.
export default function AccionesLugar({ codigo, nombre, lat, lng, municipio, usarCoords }) {
  const favoritos = useFavoritos();
  const guardado = favoritos.includes(codigo);
  const [aviso, setAviso] = useState("");

  const destino =
    usarCoords && lat != null && lng != null
      ? `${lat},${lng}`
      : encodeURIComponent(`${nombre}, ${municipio}, Querétaro`);
  const urlRuta = `https://www.google.com/maps/dir/?api=1&destination=${destino}`;

  async function compartir() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: nombre, text: `${nombre} · Sierra Gorda de Querétaro`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setAviso("¡Enlace copiado!");
    } catch (e) {
      if (e?.name !== "AbortError") setAviso("No se pudo compartir");
    }
    setTimeout(() => setAviso(""), 2200);
  }

  return (
    <div className="acciones-lugar">
      <button
        type="button"
        className={`accion ${guardado ? "activa" : ""}`}
        aria-pressed={guardado}
        onClick={() => alternarFavorito(codigo)}
      >
        <span className="accion-ico" aria-hidden="true">
          {guardado ? "♥" : "♡"}
        </span>
        {guardado ? "Guardado" : "Guardar"}
      </button>
      <button type="button" className="accion" onClick={compartir}>
        <span className="accion-ico" aria-hidden="true">
          ↗
        </span>
        Compartir
      </button>
      <a className="accion" href={urlRuta} target="_blank" rel="noopener noreferrer">
        <span className="accion-ico" aria-hidden="true">
          🚗
        </span>
        Cómo llegar
      </a>
      <span className="accion-aviso" role="status" aria-live="polite">
        {aviso}
      </span>
    </div>
  );
}
