"use client";
// Menú de navegación. En celular se abre y cierra con el botón ☰.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useFavoritos } from "@/lib/favoritos";

export default function MenuNav({ municipios }) {
  const [abierto, setAbierto] = useState(false);
  const favoritos = useFavoritos();
  const ruta = usePathname();

  const actual = (href) => (ruta === href ? "page" : undefined);

  return (
    <div className={abierto ? "menu-abierto" : undefined}>
      <button
        className="menu-btn"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={abierto}
        onClick={() => setAbierto((v) => !v)}
      >
        {abierto ? "✕" : "☰"}
      </button>
      {/* Al tocar cualquier enlace, el menú se cierra. */}
      <nav className="nav" onClick={(e) => e.target.closest("a") && setAbierto(false)}>
        <Link href="/" aria-current={actual("/")}>
          Inicio
        </Link>
        {/* En computadora: menú desplegable al pasar el mouse. En celular: lista normal. */}
        <div className={`nav-grupo ${ruta.startsWith("/municipio/") ? "actual" : ""}`}>
          <button type="button" className="nav-grupo-btn" aria-haspopup="true">
            Municipios <span aria-hidden="true">▾</span>
          </button>
          <div className="nav-sub">
            {municipios.map((m) => (
              <Link key={m.prefijo} href={`/municipio/${m.prefijo}`} aria-current={actual(`/municipio/${m.prefijo}`)}>
                <span className="nav-sub-pref">{m.prefijo}</span> {m.nombre}
              </Link>
            ))}
          </div>
        </div>
        <Link href="/rutas" aria-current={ruta.startsWith("/rutas") ? "page" : undefined}>
          Rutas
        </Link>
        <Link href="/mapa" aria-current={actual("/mapa")}>
          Mapa 3D
        </Link>
        <Link href="/acerca" aria-current={actual("/acerca")}>
          Acerca del proyecto
        </Link>
        <Link href="/autores" aria-current={actual("/autores")}>
          Autores
        </Link>
        <Link href="/mis-lugares" className="nav-favs" aria-current={actual("/mis-lugares")} title="Mis lugares">
          <span aria-hidden="true">♥</span>
          <span className="nav-favs-texto">Mis lugares</span>
          {favoritos.length > 0 && <span className="nav-favs-num">{favoritos.length}</span>}
        </Link>
        <Link href="/explorar" className="nav-cta" aria-current={actual("/explorar")}>
          Explorar todo
        </Link>
      </nav>
    </div>
  );
}
