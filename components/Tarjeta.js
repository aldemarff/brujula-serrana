import Link from "next/link";
import { estiloCategoria } from "@/lib/categorias";

function recortar(texto, max = 130) {
  if (!texto) return "";
  return texto.length > max ? texto.slice(0, max - 1).trimEnd() + "…" : texto;
}

/** Tarjeta de un lugar. `nombres` traduce el prefijo del municipio a su nombre completo. */
export default function Tarjeta({ lugar, nombres }) {
  const { color, icono } = estiloCategoria(lugar.categoria);
  const portada = lugar.fotos?.[0];
  const urlFoto = typeof portada === "string" ? portada : portada?.miniatura || portada?.url;

  return (
    <Link className="tarjeta" href={`/lugar/${lugar.codigo}`} style={{ "--cat": color }}>
      <div className={`tarjeta-img ${urlFoto ? "con-foto" : "sierra"}`}>
        {urlFoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={urlFoto} alt="" loading="lazy" />
        ) : (
          <span className="sin-foto" aria-hidden="true">
            {icono}
          </span>
        )}
        <span className="chip-cat">
          {icono} {lugar.categoria}
        </span>
      </div>
      <div className="tarjeta-cuerpo">
        <h3>{lugar.nombre}</h3>
        <p className="loc">
          {[lugar.localidad, nombres?.[lugar.municipio] ?? lugar.municipio].filter(Boolean).join(" · ")}
        </p>
        <p className="desc">{recortar(lugar.descripcion)}</p>
        <div className="tarjeta-pie">
          {lugar.calificacion_google ? <span className="rating">★ {lugar.calificacion_google}</span> : null}
          {lugar.por_verificar ? (
            <span className="chip-verif" title="Información por verificar">
              Por verificar
            </span>
          ) : null}
          <span className="codigo">{lugar.codigo}</span>
        </div>
      </div>
    </Link>
  );
}
