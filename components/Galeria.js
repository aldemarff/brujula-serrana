"use client";
// Galería de fotos de una ficha: una foto grande, miniaturas y un visor a pantalla completa
// (flechas del teclado, Esc para cerrar). Cada foto muestra su autor y licencia.

import { useEffect, useRef, useState } from "react";

function Credito({ foto }) {
  if (!foto?.credito) return null;
  return (
    <>
      Foto: {foto.credito}
      {foto.licencia ? ` · ${foto.licencia}` : ""}
      {foto.pagina ? (
        <>
          {" · "}
          <a href={foto.pagina} target="_blank" rel="noopener noreferrer">
            {foto.fuente || "fuente"}
          </a>
        </>
      ) : null}
    </>
  );
}

export default function Galeria({ fotos, nombre }) {
  const [actual, setActual] = useState(0);
  const [abierta, setAbierta] = useState(false);
  const dialogo = useRef(null);
  const total = fotos.length;
  const mover = (paso) => setActual((i) => (i + paso + total) % total);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (abierta && !d.open) d.showModal();
    if (!abierta && d.open) d.close();
  }, [abierta]);

  const foto = fotos[actual];

  return (
    <div className="galeria2">
      <figure className="galeria2-principal">
        <button type="button" className="galeria2-abrir" onClick={() => setAbierta(true)} aria-label="Ver foto en grande">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={foto.url}
            src={foto.url}
            alt={`${nombre} (foto ${actual + 1} de ${total})`}
            width={foto.ancho}
            height={foto.alto}
            fetchPriority={actual === 0 ? "high" : undefined}
          />
          <span className="galeria2-lupa" aria-hidden="true">
            ⤢
          </span>
        </button>
        <figcaption>
          <Credito foto={foto} />
        </figcaption>
      </figure>

      {total > 1 && (
        <div className="galeria2-miniaturas" role="group" aria-label="Más fotos">
          {fotos.map((f, i) => (
            <button
              key={f.url}
              type="button"
              className={i === actual ? "activa" : ""}
              aria-label={`Ver foto ${i + 1}`}
              aria-pressed={i === actual}
              onClick={() => setActual(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.miniatura || f.url} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogo}
        className="visor"
        onClose={() => setAbierta(false)}
        onClick={(e) => e.target === e.currentTarget && setAbierta(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") mover(1);
          if (e.key === "ArrowLeft") mover(-1);
        }}
        aria-label={`Fotos de ${nombre}`}
      >
        <button type="button" className="visor-cerrar" onClick={() => setAbierta(false)} aria-label="Cerrar">
          ✕
        </button>
        {total > 1 && (
          <button type="button" className="visor-flecha izq" onClick={() => mover(-1)} aria-label="Foto anterior">
            ‹
          </button>
        )}
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={foto.url} alt={nombre} />
          <figcaption>
            <span>
              {actual + 1} / {total}
            </span>{" "}
            <Credito foto={foto} />
          </figcaption>
        </figure>
        {total > 1 && (
          <button type="button" className="visor-flecha der" onClick={() => mover(1)} aria-label="Foto siguiente">
            ›
          </button>
        )}
      </dialog>
    </div>
  );
}
