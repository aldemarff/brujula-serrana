import Link from "next/link";
import ProbarApi from "@/components/ProbarApi";
import { getLugares, getMunicipios, getRutas } from "@/lib/datos";
import { ENDPOINTS, NO_USADOS, REPO, SERVICIOS } from "@/lib/endpoints";

export const metadata = {
  title: "Backend y servicios",
  description: "Cómo funciona el backend de Brújula Serrana: base de datos MongoDB, API REST y servicios externos.",
};

const ARCHIVO = (ruta) => `${REPO}/blob/main/${ruta}`;

export default async function Backend() {
  const [municipios, lugares, rutas] = await Promise.all([getMunicipios(), getLugares(), getRutas()]);
  const colecciones = [
    { nombre: "municipios", total: municipios.length, llave: "prefijo (único)", desc: "Los 5 municipios de la Sierra Gorda" },
    { nombre: "lugares", total: lugares.length, llave: "codigo (único)", desc: "El inventario turístico" },
    { nombre: "rutas", total: rutas.length, llave: "id (único)", desc: "Recorridos sugeridos con su trazo" },
    { nombre: "sugerencias", total: null, llave: "codigo + fecha", desc: "Correcciones que mandan los visitantes" },
  ];

  return (
    <>
      <section className="cabecera sierra">
        <div className="contenedor">
          <p className="migas">
            <Link href="/">Inicio</Link> / Backend y servicios
          </p>
          <h1>Backend y servicios</h1>
          <p className="cabecera-lema">Base de datos, API REST y servicios en la nube que hacen funcionar el sitio</p>
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Arquitectura</h2>
          <p>Cómo viaja la información</p>
        </div>
        <div className="arquitectura">
          <div className="arq-col">
            <div className="arq-caja arq-cliente">
              <strong>🧑‍💻 Navegador</strong>
              <small>Páginas, mapas Leaflet y MapLibre, clima, “Mis lugares”</small>
            </div>
          </div>
          <div className="arq-flecha" aria-hidden="true">
            ⇄<small>HTTPS</small>
          </div>
          <div className="arq-col">
            <div className="arq-caja arq-servidor">
              <strong>▲ Vercel · Next.js 16</strong>
              <small>Páginas prerenderizadas (caché de 1 h)</small>
              <small>
                <b>API REST</b> /api/* (funciones serverless)
              </small>
              <small>lib/mongodb.js: un solo cliente reutilizado</small>
            </div>
          </div>
          <div className="arq-flecha" aria-hidden="true">
            ⇄<small>driver mongodb</small>
          </div>
          <div className="arq-col">
            <div className="arq-caja arq-bd">
              <strong>🍃 MongoDB Atlas</strong>
              <small>Base sierra_gorda</small>
              <small>4 colecciones con validación</small>
            </div>
          </div>
        </div>
        <div className="arq-externos">
          <p>
            <b>Desde el navegador:</b> OpenStreetMap · AWS Terrain Tiles · Esri · Open-Meteo · Wikimedia Commons
          </p>
          <p>
            <b>Al publicar:</b> GitHub → Vercel ejecuta <code>npm run build</code>, que carga los datos en Atlas si
            cambiaron (<code>scripts/seed.js</code>) y genera las páginas
          </p>
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Servicios que usa el proyecto</h2>
          <p>Todos en plan gratuito</p>
        </div>
        <div className="tabla-scroll">
          <table className="tabla">
            <thead>
              <tr>
                <th>Servicio</th>
                <th>Tipo</th>
                <th>Para qué se usa</th>
                <th>Dónde corre</th>
                <th>Plan</th>
              </tr>
            </thead>
            <tbody>
              {SERVICIOS.map((s) => (
                <tr key={s.nombre}>
                  <td>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      <b>{s.nombre}</b>
                    </a>
                    <small>{s.proveedor}</small>
                  </td>
                  <td>{s.tipo}</td>
                  <td>{s.uso}</td>
                  <td>
                    <span className="etiqueta-donde">{s.donde}</span>
                  </td>
                  <td>{s.plan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="subtitulo">Servicios que no se usan</h3>
        <ul className="no-usados">
          {NO_USADOS.map((s) => (
            <li key={s.nombre}>
              <b>{s.nombre}:</b> {s.porque}
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>Base de datos</h2>
          <p>
            MongoDB · base <code>sierra_gorda</code>
          </p>
        </div>
        <div className="grid-colecciones">
          {colecciones.map((c) => (
            <div key={c.nombre} className="caja coleccion">
              <code>{c.nombre}</code>
              {c.total != null && <strong>{c.total}</strong>}
              <span>{c.desc}</span>
              <small>Índice: {c.llave}</small>
            </div>
          ))}
        </div>
        <p className="nota-bd">
          Cada colección tiene reglas de validación (<code>$jsonSchema</code>): campos obligatorios, tipos y valores
          permitidos. Por ejemplo, el código debe verse como <code>JAL-010</code> y la categoría debe ser una de las 7.
        </p>
        <div className="botones-bd">
          <Link className="boton" href="/base-de-datos">
            🍃 Ver la base en vivo (panel)
          </Link>
          <a className="boton boton-sec" href={ARCHIVO("base-de-datos/sierra_gorda.mongodb.js")} target="_blank" rel="noopener noreferrer">
            📄 Script de la base (sierra_gorda.mongodb.js)
          </a>
          <a className="boton boton-sec" href={ARCHIVO("base-de-datos/esquemas.js")} target="_blank" rel="noopener noreferrer">
            Reglas de validación
          </a>
          <a className="boton boton-sec" href={ARCHIVO("scripts/seed.js")} target="_blank" rel="noopener noreferrer">
            Script de carga (seed.js)
          </a>
          <a className="boton boton-sec" href={ARCHIVO("base-de-datos/README.md")} target="_blank" rel="noopener noreferrer">
            Modelo de datos
          </a>
        </div>
      </section>

      <section className="contenedor seccion" data-aparecer>
        <div className="seccion-titulo">
          <h2>API REST</h2>
          <p>
            Respuestas en JSON · índice en{" "}
            <a href="/api" target="_blank" rel="noopener noreferrer">
              /api
            </a>
          </p>
        </div>
        <div className="tabla-scroll">
          <table className="tabla tabla-api">
            <thead>
              <tr>
                <th>Método</th>
                <th>Endpoint</th>
                <th>Qué hace</th>
                <th>Probar</th>
              </tr>
            </thead>
            <tbody>
              {ENDPOINTS.map((ep) => (
                <tr key={ep.metodo + ep.ruta}>
                  <td>
                    <span className={`metodo metodo-${ep.metodo.toLowerCase()}`}>{ep.metodo}</span>
                  </td>
                  <td>
                    <code>{ep.ruta}</code>
                    <small>
                      <a href={ARCHIVO(ep.archivo)} target="_blank" rel="noopener noreferrer">
                        {ep.archivo}
                      </a>
                    </small>
                  </td>
                  <td>{ep.descripcion}</td>
                  <td>
                    {ep.metodo === "GET" ? (
                      <a href={ep.ejemplo} target="_blank" rel="noopener noreferrer">
                        Abrir →
                      </a>
                    ) : (
                      <small>Usa el probador ↓</small>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="subtitulo">Pruébala aquí</h3>
        <ProbarApi endpoints={ENDPOINTS.map(({ metodo, ruta, descripcion, ejemplo, cuerpo }) => ({ metodo, ruta, descripcion, ejemplo, cuerpo }))} />

        <h3 className="subtitulo">Cómo responde</h3>
        <ul className="texto-proyecto lista-api">
          <li>
            Éxito: <code>{`{ "ok": true, "total": 6, "datos": [ ... ] }`}</code>
          </li>
          <li>
            Error: <code>{`{ "ok": false, "error": "No existe el lugar \\"JAL-999\\"" }`}</code> con su código HTTP (400
            datos inválidos, 404 no existe, 429 demasiados envíos, 500 error del servidor).
          </li>
          <li>Valida cada parámetro antes de consultar la base y nunca devuelve el _id interno de MongoDB.</li>
          <li>
            La búsqueda <code>q</code> usa un índice de texto en español: encuentra “misión” aunque escribas “mision”.
          </li>
          <li>
            <code>POST /api/sugerencias</code> tiene un campo trampa contra robots y un límite de 5 envíos por minuto. No
            guarda datos personales.
          </li>
        </ul>
      </section>
    </>
  );
}
