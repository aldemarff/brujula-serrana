import Link from "next/link";

export const metadata = { title: "Página no encontrada" };

// Página 404 amable: se muestra cuando la dirección no existe.
export default function NoEncontrado() {
  return (
    <section className="contenedor no-encontrado">
      <p className="grande">404</p>
      <h1>Este sendero no lleva a ningún lado</h1>
      <p>
        La página que buscas no existe o cambió de lugar. Pero la Sierra Gorda tiene mucho más por descubrir.
      </p>
      <Link className="boton" href="/explorar">
        Explorar lugares
      </Link>{" "}
      <Link className="boton boton-sec" href="/">
        Volver al inicio
      </Link>
    </section>
  );
}
