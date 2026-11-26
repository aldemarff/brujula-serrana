"use client";
// Lista de lugares guardados por el visitante (en su navegador) + su mapa 3D.

import Link from "next/link";
import { useMemo } from "react";
import Tarjeta from "@/components/Tarjeta";
import Mapa3D from "@/components/Mapa3D";
import { alternarFavorito, quitarTodos, useFavoritos } from "@/lib/favoritos";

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
