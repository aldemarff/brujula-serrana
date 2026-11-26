"use client";
// Se muestra si algo falla al cargar una página (por ejemplo, si la base de datos no responde).

import Link from "next/link";

export default function ErrorPagina({ reset }) {
  return (
    <section className="contenedor no-encontrado">
      <p className="grande" aria-hidden="true">
        ⛰️
      </p>
      <h1>Se nos atravesó una montaña</h1>
      <p>Algo falló al cargar esta página. Intenta de nuevo en unos segundos.</p>
      <button type="button" className="boton" onClick={() => reset()}>
        Reintentar
      </button>{" "}
      <Link className="boton boton-sec" href="/">
        Volver al inicio
      </Link>
    </section>
  );
}
