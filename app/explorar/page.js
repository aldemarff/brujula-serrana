import { Suspense } from "react";
import VistaExplorar, { CargandoExplorar } from "@/components/VistaExplorar";

export const metadata = { title: "Explorar" };

// /explorar?m=JAL&cat=Natural&q=texto&orden=nombre
// Los filtros vienen en la URL (searchParams). Como dependen de cada visita, la vista
// se envuelve en <Suspense>: Next.js muestra primero el esqueleto y luego los resultados.
export default function Explorar({ searchParams }) {
  return (
    <Suspense fallback={<CargandoExplorar />}>
      <ConFiltros searchParams={searchParams} />
    </Suspense>
  );
}

async function ConFiltros({ searchParams }) {
  const filtros = await searchParams;
  return <VistaExplorar filtros={filtros} />;
}
