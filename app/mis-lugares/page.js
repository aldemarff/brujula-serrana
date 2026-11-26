import Link from "next/link";
import MisLugares from "@/components/MisLugares";
import { getLugares, getMunicipios, nombresMunicipio } from "@/lib/datos";

export const metadata = { title: "Mis lugares" };

export default async function PaginaMisLugares() {
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  // Solo mandamos al navegador los campos que usa la tarjeta.
  const ligeros = lugares.map((l) => ({
    codigo: l.codigo,
    nombre: l.nombre,
    categoria: l.categoria,
    localidad: l.localidad,
    municipio: l.municipio,
    descripcion: l.descripcion?.slice(0, 140),
    calificacion_google: l.calificacion_google,
    por_verificar: l.por_verificar,
    latitud: l.latitud,
    longitud: l.longitud,
    fotos: l.fotos,
  }));

  return (
    <>
      <section className="cabecera sierra">
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / Mis lugares
          </p>
          <h1>Mis lugares</h1>
          <p className="cabecera-lema">Tu lista para planear la visita a la Sierra Gorda</p>
        </div>
      </section>
      <section className="contenedor seccion">
        <MisLugares lugares={ligeros} nombres={nombresMunicipio(municipios)} />
      </section>
    </>
  );
}
