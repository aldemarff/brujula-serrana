import Link from "next/link";
import { NOMBRE_SITIO } from "@/lib/categorias";
import { AUTORES, ESCUELA, PROFESOR } from "@/lib/autores";

export const metadata = { title: "Autores y semblanza" };

// Iniciales para el círculo cuando no hay foto (ej. "Juan Pérez" → "JP").
function iniciales(nombre) {
  return nombre
    .replace(/[\[\]]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

function Avatar({ nombre, foto }) {
  return foto ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="autor-foto" src={foto} alt={`Foto de ${nombre}`} />
  ) : (
    <span className="autor-foto autor-iniciales" aria-hidden="true">
      {iniciales(nombre)}
    </span>
  );
}

export default function Autores() {
  return (
    <>
      <section className="cabecera sierra">
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / Autores
          </p>
          <h1>Autores y semblanza</h1>
          <p className="cabecera-lema">
            {[NOMBRE_SITIO, ESCUELA.institucion || "Proyecto de Base de Datos en la Nube"].join(" · ")}
          </p>
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>{AUTORES.length > 1 ? "Quiénes lo hicimos" : "Quién lo hizo"}</h2>
          <p>{[ESCUELA.carrera, ESCUELA.grupo, ESCUELA.periodo].filter(Boolean).join(" · ")}</p>
        </div>
        <div className="autores">
          {AUTORES.map((a) => (
            <article key={a.nombre} className="caja autor">
              <Avatar nombre={a.nombre} foto={a.foto} />
              <div>
                <h3>{a.nombre}</h3>
                <p className="autor-rol">{a.rol}</p>
                {a.semblanza.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {a.contacto && (
                  <p>
                    <a href={a.contacto} target="_blank" rel="noopener noreferrer">
                      {a.contacto.replace(/^https?:\/\//, "")}
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Profesor</h2>
        </div>
        <article className="caja autor profesor">
          <Avatar nombre={PROFESOR.nombre} />
          <div>
            <p className="autor-rol">{PROFESOR.titulo}</p>
            <h3>{PROFESOR.nombre}</h3>
            <p>
              Asignatura: <b>{PROFESOR.asignatura}</b>
            </p>
            {PROFESOR.nota && <p>{PROFESOR.nota}</p>}
          </div>
        </article>
      </section>

      <section className="contenedor seccion texto-proyecto" data-aparecer>
        <p>
          ¿Quieres saber cómo funciona la plataforma? Lee <Link href="/acerca">Acerca del proyecto</Link> y{" "}
          <Link href="/backend">Backend y servicios</Link>.
        </p>
      </section>
    </>
  );
}
