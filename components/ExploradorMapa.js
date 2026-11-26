"use client";
// Página /mapa: panel con filtros y lista + mapa 3D. Todo ocurre en el navegador,
// así que filtrar es instantáneo.

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Mapa3D from "@/components/Mapa3D";
import { CATEGORIAS, estiloCategoria } from "@/lib/categorias";

const normalizar = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export default function ExploradorMapa({ puntos, totalLugares, municipios }) {
  const categoriasPresentes = useMemo(
    () => CATEGORIAS.filter((c) => puntos.some((p) => p.categoria === c.nombre)),
    [puntos]
  );
  const [activas, setActivas] = useState(() => new Set(categoriasPresentes.map((c) => c.nombre)));
  const [muni, setMuni] = useState("");
  const [q, setQ] = useState("");
  const [capa, setCapa] = useState("satelite");
  const [relieve3D, setRelieve3D] = useState(true);
  const [seleccionado, setSeleccionado] = useState(null);
  const [recorrido, setRecorrido] = useState(false);

  const visibles = useMemo(() => {
    const buscado = normalizar(q);
    return puntos.filter(
      (p) =>
        activas.has(p.categoria) &&
        (!muni || p.municipio === muni) &&
        (!buscado || normalizar(`${p.nombre} ${p.lugar}`).includes(buscado))
    );
  }, [puntos, activas, muni, q]);

  // Recorrido automático: vuela de un lugar a otro cada 6.5 segundos.
  useEffect(() => {
    if (!recorrido || visibles.length === 0) return;
    const id = setInterval(() => {
      setSeleccionado((actual) => {
        const i = visibles.findIndex((p) => p.codigo === actual);
        return visibles[(i + 1) % visibles.length].codigo;
      });
    }, 6500);
    return () => clearInterval(id);
  }, [recorrido, visibles]);

  function alternarRecorrido() {
    if (!recorrido && visibles.length) {
      // Empieza por el lugar seleccionado (si está visible) o por el primero.
      if (!visibles.some((p) => p.codigo === seleccionado)) setSeleccionado(visibles[0].codigo);
    }
    setRecorrido((v) => !v);
  }

  const alternar = (nombre) =>
    setActivas((prev) => {
      const s = new Set(prev);
      s.has(nombre) ? s.delete(nombre) : s.add(nombre);
      return s;
    });

  return (
    <div className="mapa-pagina">
      <aside className="mapa-panel">
        <div className="mapa-panel-cabeza">
          <h1>Mapa 3D</h1>
          <p>
            {puntos.length} de {totalLugares} lugares tienen ubicación registrada.
          </p>
        </div>

        <input
          className="mapa-buscar"
          type="search"
          placeholder="Buscar en el mapa…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar en el mapa"
        />

        <select className="mapa-select" value={muni} onChange={(e) => setMuni(e.target.value)} aria-label="Municipio">
          <option value="">Todos los municipios</option>
          {municipios.map((m) => (
            <option key={m.prefijo} value={m.prefijo}>
              {m.nombre}
            </option>
          ))}
        </select>

        <div className="mapa-chips" role="group" aria-label="Categorías">
          {categoriasPresentes.map((c) => (
            <button
              key={c.nombre}
              type="button"
              className={`chip ${activas.has(c.nombre) ? "activo" : ""}`}
              style={{ "--cat": c.color }}
              aria-pressed={activas.has(c.nombre)}
              onClick={() => alternar(c.nombre)}
            >
              {c.icono} {c.nombre}
            </button>
          ))}
        </div>

        <div className="mapa-controles">
          <div className="segmentado" role="group" aria-label="Fondo del mapa">
            <button type="button" aria-pressed={capa === "satelite"} onClick={() => setCapa("satelite")}>
              🛰️ Satélite
            </button>
            <button type="button" aria-pressed={capa === "calles"} onClick={() => setCapa("calles")}>
              🗺️ Calles
            </button>
          </div>
          <div className="segmentado" role="group" aria-label="Relieve">
            <button type="button" aria-pressed={relieve3D} onClick={() => setRelieve3D(true)}>
              ⛰️ 3D
            </button>
            <button type="button" aria-pressed={!relieve3D} onClick={() => setRelieve3D(false)}>
              ▭ 2D
            </button>
          </div>
          <button
            type="button"
            className={`boton-recorrido ${recorrido ? "activo" : ""}`}
            onClick={alternarRecorrido}
            disabled={visibles.length === 0}
          >
            {recorrido ? "⏸ Detener recorrido" : "▶ Recorrido automático"}
          </button>
        </div>

        <ul className="mapa-lista">
          {visibles.map((p) => {
            const { color, icono } = estiloCategoria(p.categoria);
            return (
              <li key={p.codigo}>
                <button
                  type="button"
                  className={seleccionado === p.codigo ? "activo" : ""}
                  style={{ "--cat": color }}
                  onClick={() => {
                    setRecorrido(false);
                    setSeleccionado(p.codigo);
                  }}
                >
                  <span className="mapa-lista-ico">{icono}</span>
                  <span>
                    <strong>{p.nombre}</strong>
                    <small>{p.lugar}</small>
                  </span>
                </button>
              </li>
            );
          })}
          {visibles.length === 0 && <li className="mapa-vacio">Ningún lugar coincide con los filtros.</li>}
        </ul>
        <p className="nota-mapa">
          ¿No ves un lugar? Algunos aún no tienen coordenadas, y muchos usan el centro de su localidad. <Link href="/explorar">Ver todos en la lista →</Link>
        </p>
      </aside>

      <Mapa3D
        puntos={visibles}
        seleccionado={seleccionado}
        capa={capa}
        relieve3D={relieve3D}
        seleccionDesdeUrl
        onSeleccion={(c) => {
          setRecorrido(false);
          setSeleccionado(c);
        }}
        className="mapa3d mapa3d-pagina"
      />
    </div>
  );
}
