import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import VistaExplorar, { CargandoExplorar } from "@/components/VistaExplorar";
import { MunicipioProximamente } from "@/components/PortadaMunicipio";
import { getLugares, getMunicipios } from "@/lib/datos";

// /municipio/JAL  → misma vista que Explorar, pero fija en un municipio.

// Le decimos a Next.js qué municipios existen para generar sus páginas por adelantado.
export async function generateStaticParams() {
  const municipios = await getMunicipios();
  return municipios.map((m) => ({ prefijo: m.prefijo }));
}

export async function generateMetadata({ params }) {
  const { prefijo } = await params;
  const p = prefijo.toUpperCase();
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  const muni = municipios.find((m) => m.prefijo === p);
  if (!muni) return { title: "Página no encontrada" };
  if (!lugares.some((l) => l.municipio === p)) return { title: `${muni.nombre} (próximamente)` };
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
  const muni = municipios.find((m) => m.prefijo === p);
  // Si el municipio no existe, página 404.
  if (!muni) notFound();
  // Si aún no tiene lugares (Pinal de Amoles), aviso de "Próximamente" con su portada.
  if (!lugares.some((l) => l.municipio === p)) return <Proximamente muni={muni} />;
  return <VistaExplorar prefijoFijo={p} filtros={filtros} />;
}

function Proximamente({ muni }) {
  const credito = muni.imagen_credito;
  return (
    <>
      <section
        className={`cabecera sierra ${muni.imagen ? "con-foto" : ""}`}
        style={muni.imagen ? { "--foto": `url("${muni.imagen}")` } : undefined}
      >
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / {muni.nombre}
          </p>
          <h1>{muni.nombre}</h1>
          <p className="cabecera-lema">{muni.estado}</p>
        </div>
        {credito?.credito && (
          <a className="credito-foto" href={credito.pagina} target="_blank" rel="noopener noreferrer">
            Foto: {credito.credito} · {credito.licencia}
          </a>
        )}
      </section>
      <MunicipioProximamente muni={muni} />
    </>
  );
}
