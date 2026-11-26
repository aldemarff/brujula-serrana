import Link from "next/link";
import { NOMBRE_SITIO } from "@/lib/categorias";

// Logo: una brújula con montañas dentro de un cuadro ocre.
export default function Logo() {
  return (
    <Link className="logo" href="/">
      <span className="logo-marca" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 4.5 14.2 12 12 19.5 9.8 12Z" fill="currentColor" stroke="none" opacity=".95" />
          <path d="M12 4.5 14.2 12H9.8Z" fill="#f2c48d" stroke="none" />
        </svg>
      </span>
      {NOMBRE_SITIO}
    </Link>
  );
}
