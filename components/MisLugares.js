"use client";
// Lista de lugares guardados por el visitante (en su navegador) + su mapa 3D.

import Link from "next/link";
import { useMemo } from "react";
import Tarjeta from "@/components/Tarjeta";
import Mapa3D from "@/components/Mapa3D";
import { alternarFavorito, quitarTodos, useFavoritos } from "@/lib/favoritos";
import { distanciaKm } from "@/lib/mapa-utils";

export default function MisLugares({ lugares, nombres }) {
  const codigos = useFavoritos();
  const guardados = useMemo(
    () => codigos.map((c) => lugares.find((l) => l.codigo === c)).filter(Boolean),
    [codigos, lugares]
  );
  const puntos = useMemo(
    () =>
      guardados
        .filter((l) => l.latitud != null && l.longitud != null)
        .map((l) => ({
          lat: l.latitud,
          lng: l.longitud,
          nombre: l.nombre,
          codigo: l.codigo,
          categoria: l.categoria,
          lugar: [l.localidad, nombres[l.municipio]].filter(Boolean).join(", "),
        })),
    [guardados, nombres]
  );

  // "Armar mi ruta": ordena los lugares guardados yendo siempre al más cercano que falte
  // (empezando por el que está más al sur) y abre el recorrido en Google Maps.
  const miRuta = useMemo(() => {
    const unicos = [];
    for (const p of puntos) if (!unicos.some((u) => u.lat === p.lat && u.lng === p.lng)) unicos.push(p);
    if (unicos.length < 2) return null;
    const pendientes = [...unicos].sort((a, b) => a.lat - b.lat);
    const orden = [pendientes.shift()];
    while (pendientes.length && orden.length < 10) {
      const ultimo = orden.at(-1);
      let mejor = 0;
      pendientes.forEach((p, i) => {
        if (distanciaKm(ultimo, p) < distanciaKm(ultimo, pendientes[mejor])) mejor = i;
      });
      orden.push(pendientes.splice(mejor, 1)[0]);
    }
    const txt = (p) => `${p.lat},${p.lng}`;
    const params = new URLSearchParams({ api: "1", origin: txt(orden[0]), destination: txt(orden.at(-1)), travelmode: "driving" });
    if (orden.length > 2) params.set("waypoints", orden.slice(1, -1).map(txt).join("|"));
    const km = orden.slice(1).reduce((s, p, i) => s + distanciaKm(orden[i], p), 0);
    return { orden, url: `https://www.google.com/maps/dir/?${params}`, km, recortada: unicos.length > 10 };
  }, [puntos]);

  if (guardados.length === 0) {
    return (
      <div className="vacio vacio-grande">
        <p className="vacio-ico" aria-hidden="true">
          ♡
        </p>
        <h2>Aún no guardas ningún lugar</h2>
        <p>
          Abre la ficha de cualquier lugar y presiona <b>♡ Guardar</b>. Tu lista se queda en este navegador, sin
          necesidad de cuenta.
        </p>
        <Link className="boton" href="/explorar">
          Explorar lugares
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="barra-filtros">
        <p className="resultado">
          {guardados.length} lugar{guardados.length === 1 ? "" : "es"} guardado{guardados.length === 1 ? "" : "s"}
        </p>
        <button
          type="button"
          className="boton-texto"
          onClick={() => window.confirm("¿Quitar todos los lugares guardados?") && quitarTodos()}
        >
          Quitar todos
        </button>
      </div>
      {puntos.length > 0 && <Mapa3D puntos={puntos} className="mapa3d mapa3d-mis" />}
      {miRuta && (
        <div className="mi-ruta">
          <div>
            <strong>🧭 Mi ruta</strong>
            <ol>
              {miRuta.orden.map((p) => (
                <li key={p.codigo}>{p.nombre}</li>
              ))}
            </ol>
            <small>
              Orden sugerido yendo siempre al lugar más cercano (≈ {Math.round(miRuta.km)} km en línea recta).
              {miRuta.recortada ? " Google Maps acepta hasta 10 paradas: se usan las 10 primeras." : ""}
            </small>
          </div>
          <a className="boton" href={miRuta.url} target="_blank" rel="noopener noreferrer">
            Abrir en Google Maps
          </a>
        </div>
      )}
      <div className="grid-tarjetas mis-tarjetas">
        {guardados.map((l) => (
          <div key={l.codigo} className="mis-tarjeta">
            <Tarjeta lugar={l} nombres={nombres} />
            <button
              type="button"
              className="quitar"
              onClick={() => alternarFavorito(l.codigo)}
              aria-label={`Quitar ${l.nombre} de mis lugares`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
