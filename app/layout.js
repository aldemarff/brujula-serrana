import Link from "next/link";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Logo from "@/components/Logo";
import MenuNav from "@/components/MenuNav";
import AnimacionesScroll from "@/components/AnimacionesScroll";
import { getLugares, getMunicipios } from "@/lib/datos";
import { NOMBRE_SITIO, SUBTITULO_SITIO } from "@/lib/categorias";
import { URL_SITIO } from "@/lib/sitio";

// Tipografías: Fraunces para títulos e Inter para el texto.
const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  metadataBase: new URL(URL_SITIO),
  openGraph: { type: "website", locale: "es_MX", siteName: NOMBRE_SITIO },
  title: { default: `${NOMBRE_SITIO} · Sierra Gorda de Querétaro`, template: `%s · ${NOMBRE_SITIO}` },
  description:
    "Inventario turístico de la Sierra Gorda de Querétaro: atractivos naturales, misiones, hospedaje, restaurantes, prestadores de servicios y rutas.",
};

export default async function RootLayout({ children }) {
  // En el menú solo aparecen los municipios que ya tienen lugares registrados.
  const [municipios, lugares] = await Promise.all([getMunicipios(), getLugares()]);
  const conLugares = municipios.filter((m) => lugares.some((l) => l.municipio === m.prefijo));

  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <header className="barra">
          <div className="contenedor barra-in">
            <Logo />
            <MenuNav municipios={conLugares.map(({ prefijo, nombre }) => ({ prefijo, nombre }))} />
          </div>
        </header>
        <main>{children}</main>
        <footer className="pie">
          <div className="contenedor">
            <p>
              <strong>{NOMBRE_SITIO}</strong> · {SUBTITULO_SITIO}
            </p>
            <p className="pie-enlaces">
              <Link href="/backend">Backend y servicios</Link> · <Link href="/base-de-datos">Base de datos</Link> ·<a href="/api">API</a> ·{" "}
              <Link href="/acerca">Acerca del proyecto</Link> · <Link href="/autores">Autores</Link>
            </p>
            <p className="pie-nota">
              La información marcada como “Por verificar” está pendiente de confirmación en campo. Mapas ©
              OpenStreetMap.
            </p>
          </div>
        </footer>
        <AnimacionesScroll />
      </body>
    </html>
  );
}
