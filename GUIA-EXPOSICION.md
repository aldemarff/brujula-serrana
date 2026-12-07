# Guía para exponer Brújula Serrana

Sitio: https://brujula-serrana.vercel.app · Repositorio: https://github.com/aldemarff/brujula-serrana

---

## 1. La idea en 30 segundos (para abrir)

> "Brújula Serrana es una plataforma web que reúne el inventario turístico de los 5 municipios de la
> Sierra Gorda de Querétaro: 139 lugares entre atractivos naturales, misiones, hoteles, restaurantes,
> prestadores de servicios y rutas. Los datos viven en una **base de datos en la nube (MongoDB Atlas)**,
> el sitio está publicado en **Vercel** y el código en **GitHub**. Cualquiera puede buscar un lugar,
> verlo en el mapa, ver fotos, clima y cómo llegar."

---

## 2. Cómo funciona (el camino de un dato)

```
 datos/*.json  ──(scripts/seed.js)──►  MongoDB Atlas (nube)
                                           │  colecciones: municipios, lugares, rutas, sugerencias
                                           ▼
                         Next.js en Vercel (servidor)
                         ├─ lib/mongodb.js   → abre UNA conexión y la reutiliza
                         ├─ lib/datos.js     → lee la base y guarda en caché unas horas
                         ├─ páginas (app/)   → arma el HTML
                         └─ API REST (app/api/) → responde JSON
                                           │
                                           ▼
                         Navegador del visitante (celular o compu)
                         └─ mapas Leaflet / MapLibre, clima Open-Meteo, fotos Wikimedia
```

Explícalo así, paso por paso:

1. **Los datos se capturan** en archivos JSON (`datos/lugares.json`, `municipios.json`, `rutas.json`).
   Cada lugar tiene un código único, por ejemplo `JAL-010` (JAL = Jalpan).
2. **El script `seed.js` los sube a MongoDB.** Antes de insertar, la base revisa cada documento con
   reglas de validación (`$jsonSchema`, en `base-de-datos/esquemas.js`) y crea índices, por ejemplo un
   índice **único** en `codigo` para que no se repita ningún lugar.
3. **La base vive en la nube**: MongoDB Atlas, plan gratuito M0. La dirección de conexión
   (`MONGODB_URI`) es secreta: está en `.env.local` en mi compu y en las variables de Vercel,
   **nunca en GitHub**.
4. **Vercel construye el sitio.** Cada vez que hago `git push`, Vercel descarga el código, corre
   `npm run build`, revisa si la base necesita datos (si cambiaron los JSON los vuelve a cargar solo) y
   genera las páginas.
5. **El visitante abre el sitio.** Las páginas ya vienen listas (rápidas). Para no consultar la base en
   cada visita, las lecturas se guardan en caché por horas.
6. **La API REST** (`/api/...`) permite consultar la base desde cualquier programa: devuelve JSON.
7. **Escritura en la base:** el formulario "Sugerir corrección" de cada ficha hace un
   `POST /api/sugerencias` y guarda un documento nuevo en la colección `sugerencias`.

---

## 3. Recorrido para la demostración (5–7 minutos)

| # | Dónde | Qué decir / mostrar |
|---|---|---|
| 1 | **Inicio** `/` | Cifras en vivo (lugares, verificados, en el mapa), tarjetas de los 5 municipios, buscador. |
| 2 | **Explorar** `/explorar` | Filtrar por municipio y categoría, buscar "río", ordenar por calificación. Mapa al lado. |
| 3 | **Ficha** de un lugar (ej. `/lugar/JAL-010`) | Galería con autor y licencia de cada foto, aviso "Por verificar", datos útiles, clima en vivo, "Cómo llegar", "Cerca de aquí". |
| 4 | **Rutas** `/rutas/cinco-misiones` | Trazo real por carretera con distancia y tiempo (calculado con OSRM). |
| 5 | **Mapa 3D** `/mapa` | Relieve real de la sierra con imagen satelital; "recorrido automático". |
| 6 | **Backend** `/backend` | Arquitectura, servicios en la nube y el **probador en vivo** de la API. |
| 7 | **API** directa | Abrir `/api/lugares?municipio=ARS&categoria=Natural&limite=5` → se ve el JSON que sale de MongoDB. |
| 8 | **Acerca** `/acerca` | Barras de avance: % verificados, % con ubicación, % con fotos por municipio. |
| 9 | **Autores** `/autores` | Semblanza y profesor de la asignatura. |

Consejo: abre las pestañas antes de empezar por si el internet de la escuela está lento.

---

## 4. Lo que más le interesa a la materia (BD en la nube)

- **¿Qué base usamos y por qué?** MongoDB (NoSQL, de documentos). Empezamos en MySQL (los `.sql` están en
  `datos/` como referencia) y migramos porque un lugar tiene **una lista de fotos** y una ruta tiene
  **una lista de paradas**: en MongoDB eso se guarda dentro del mismo documento, sin tablas extra.
- **¿Dónde está en la nube?** MongoDB Atlas (plan M0 gratuito), creada desde el Marketplace de Vercel.
  Vercel corre sobre Amazon Web Services.
- **Colecciones:** `municipios` (5), `lugares` (139), `rutas` (6), `sugerencias` y `meta` (guarda una
  "huella" sha256 de los datos para saber si cambiaron).
- **Validación:** cada colección tiene un `$jsonSchema` (campos obligatorios, tipos, categorías permitidas,
  latitud y longitud dentro de rango).
- **Índices:** único en `lugares.codigo` y `municipios.prefijo`; compuesto `{municipio, categoria}` para
  filtrar rápido; y un índice de **texto en español** (nombre, descripción, localidad) para el buscador.
- **Consultas con agregaciones:** `/api/estadisticas` usa el *aggregation pipeline* de MongoDB
  (`$group`, `$sum`) para contar lugares por municipio y categoría.
- **Conexión en serverless:** en Vercel cada visita puede abrir una función nueva; si cada una abriera una
  conexión se acabarían las del plan gratis. `lib/mongodb.js` guarda el cliente en `globalThis` y lo
  **reutiliza**.
- **Seguridad:** la contraseña de Atlas solo está en variables de entorno (marcada "Sensitive" en Vercel);
  `.env.local` está en `.gitignore`. Las sugerencias no piden datos personales.
- **Respaldo / script completo:** `base-de-datos/sierra_gorda.mongodb.js` recrea toda la base en
  `mongosh` (el equivalente al `.sql`).

---

## 5. Preguntas que te pueden hacer (y cómo responder)

- **¿De dónde salieron los datos?** De fuentes oficiales (pinaldeamoles.travel, queretaro.travel),
  Google Maps para calificaciones y OpenStreetMap para coordenadas. Lo no confirmado lleva "Por verificar";
  no inventamos horarios, costos ni teléfonos.
- **¿Las fotos tienen permiso?** Sí, todas son de Wikimedia Commons con licencia libre, y se cita autor y
  licencia (lista completa en `/acerca#creditos`).
- **¿Qué pasa si cambio un dato?** Edito el JSON, hago `git push` y Vercel vuelve a cargar la base y a
  publicar el sitio solo.
- **¿Cuánto cuesta?** $0: Vercel Hobby, Atlas M0, y APIs gratuitas (OpenStreetMap, Open-Meteo, OSRM).
- **¿Funciona en celular?** Sí, es responsive, con menú ☰.
- **¿Qué falta?** Verificar en campo, tomar fotos propias de hoteles y restaurantes, afinar coordenadas y
  completar restaurantes de Landa y Pinal.

---

## 6. Cierre (una frase)

> "En resumen: los datos turísticos de la Sierra Gorda quedaron en una base de datos en la nube,
> validada e indexada, que alimenta un sitio público y una API que cualquiera puede consultar."
