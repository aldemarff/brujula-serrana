import Link from "next/link";
import PanelBase from "@/components/PanelBase";
import { CONSULTAS } from "@/lib/consultas-panel";

export const metadata = {
  title: "Panel de la base de datos",
  description: "Estado en vivo de la base de datos MongoDB Atlas de Brújula Serrana: colecciones, índices, validación y consultas.",
};

export default function PaginaBaseDeDatos() {
  // Al componente del navegador solo le pasamos los textos de cada consulta (no el código que la ejecuta).
  const consultas = CONSULTAS.map((c) => ({
    id: c.id,
    titulo: c.titulo,
    explicacion: c.explicacion,
    conTermino: !!c.conTermino,
    codigo: typeof c.codigo === "string" ? c.codigo : null,
    codigoPlantilla: typeof c.codigo === "function" ? c.codigo("__T__") : null,
  }));

  return (
    <>
      <section className="cabecera sierra">
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / Base de datos
          </p>
          <h1>Panel de la base de datos</h1>
          <p className="cabecera-lema">
            Lo que hay ahora mismo en MongoDB: conexión, colecciones, índices, reglas de validación y consultas en vivo
          </p>
        </div>
      </section>

      <PanelBase consultas={consultas} />

      <section className="contenedor seccion texto-proyecto">
        <p>
          Todo lo de esta página se pide a <a href="/api/panel">/api/panel</a> cada vez que la abres, así que siempre muestra
          el estado real de la base. Para ver la arquitectura completa y todos los endpoints, visita{" "}
          <Link href="/backend">Backend y servicios</Link>.
        </p>
      </section>
    </>
  );
}
