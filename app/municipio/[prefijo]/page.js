import { Suspense } from "react";
import { notFound } from "next/navigation";
import VistaExplorar, { CargandoExplorar } from "@/components/VistaExplorar";
import { getLugares, getMunicipios } from "@/lib/datos";

// /municipio/JAL  → misma vista que Explorar, pero fija en un municipio.

// Le decimos a Next.js qué municipios existen para generar sus páginas por adelantado.
export async function generateStaticParams() {
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  return municipios
    .filter((m) => lugares.some((l) => l.municipio === m.prefijo))
    .map((m) => ({ prefijo: m.prefijo }));
}

export async function generateMetadata({ params }) {
  const { prefijo } = await params;
  const p = prefijo.toUpperCase();
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  const muni = municipios.find((m) => m.prefijo === p);
  if (!muni || !lugares.some((l) => l.municipio === p)) return { title: "Página no encontrada" };
  return { title: muni.nombre, description: muni.lema };
}

export default function Municipio({ params, searchParams }) {
  return (
    <Suspense fallback={<CargandoExplorar />}>
      <ConMunicipio params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ConMunicipio({ params, searchParams }) {
  const [{ prefijo }, filtros] = await Promise.all([params, searchParams]);
  const p = prefijo.toUpperCase();
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  // Si el municipio no existe o aún no tiene lugares (Pinal de Amoles), mostramos la página 404.
  if (!municipios.some((m) => m.prefijo === p) || !lugares.some((l) => l.municipio === p)) notFound();
  return <VistaExplorar prefijoFijo={p} filtros={filtros} />;
}
