"use client";
// Menú de navegación. En celular se abre y cierra con el botón ☰.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function MenuNav({ municipios }) {
  const [abierto, setAbierto] = useState(false);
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
        {municipios.map((m) => (
          <Link key={m.prefijo} href={`/municipio/${m.prefijo}`} aria-current={actual(`/municipio/${m.prefijo}`)}>
            {m.nombre}
          </Link>
        ))}
        <Link href="/acerca" aria-current={actual("/acerca")}>
          Acerca del proyecto
        </Link>
        <Link href="/explorar" className="nav-cta" aria-current={actual("/explorar")}>
          Explorar todo
        </Link>
      </nav>
    </div>
  );
}
