import ExploradorMapa from "@/components/ExploradorMapa";
import { getLugares, getMunicipios, nombresMunicipio, puntosMapa } from "@/lib/datos";

export const metadata = {
  title: "Mapa 3D",
  description: "Recorre en 3D, con el relieve real de la sierra, los atractivos de la Sierra Gorda de Querétaro.",
};

export default async function PaginaMapa() {
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  const puntos = puntosMapa(lugares, nombresMunicipio(municipios));
  const conPuntos = municipios
    .filter((m) => puntos.some((p) => p.municipio === m.prefijo))
    .map(({ prefijo, nombre }) => ({ prefijo, nombre }));
  return <ExploradorMapa puntos={puntos} totalLugares={lugares.length} municipios={conPuntos} />;
}
