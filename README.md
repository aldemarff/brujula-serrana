# 🧭 Brújula Serrana

**Inventario Turístico de la Sierra Gorda de Querétaro**

🔗 **Sitio publicado:** https://brujula-serrana.vercel.app

🍃 **Base de datos en vivo:** https://brujula-serrana.vercel.app/base-de-datos

**Autor:** Aldemar Ferrusca Fortanel · **Asignatura:** Base de Datos en la Nube · **Profesor:** Juan Ibarra Pérez

Plataforma web escolar que reúne en un solo lugar el inventario turístico de la Sierra Gorda de Querétaro:
atractivos naturales, misiones franciscanas, hotelería, restaurantes, prestadores de servicios, rutas turísticas
y otros sitios de interés.

Incluye los cinco municipios de la Sierra Gorda: **Jalpan de Serra**, **Arroyo Seco**, **Landa de Matamoros**,
**San Joaquín** y **Pinal de Amoles**.

## Lo que contiene

- **139 lugares** registrados en **5 municipios**, cada uno con un código único (por ejemplo `JAL-010`).
- Cada registro indica si la información **ya fue verificada** y qué tan precisa es su **ubicación**
  (exacta, aproximada o de la localidad).
- Los 28 lugares de **Pinal de Amoles** vienen de fuentes oficiales: el sitio de Turismo Municipal
  ([pinaldeamoles.travel](https://pinaldeamoles.travel), con su lista de hospedajes certificados) y la Secretaría de
  Turismo de Querétaro ([queretaro.travel](https://queretaro.travel)). Las coordenadas son de OpenStreetMap.
- Los datos pendientes de confirmar se muestran con el aviso **"Por verificar"**. No se inventan horarios,
  costos ni teléfonos.
- **80 fotos de 40 lugares** y portadas de los 5 municipios, tomadas de **Wikimedia Commons** con licencias libres
  (Creative Commons o dominio público). Cada foto muestra su autor y licencia, y la lista completa está en
  `/acerca#creditos`.

## Páginas

| Página | Dirección | Qué muestra |
|---|---|---|
| Inicio | `/` | Buscador, cifras generales, municipios, categorías, "Imperdibles", rutas sugeridas y mapa 3D de la región |
| Explorar | `/explorar` | Filtros por municipio y categoría, búsqueda, orden y mapa lateral. Ejemplo: `/explorar?m=JAL&cat=Natural&q=rio&orden=nombre` |
| Municipio | `/municipio/JAL` | Portada del municipio (cifras, imperdibles, clima y rutas que pasan por ahí) y su inventario completo con filtros. |
| Ficha | `/lugar/JAL-010` | Galería de fotos con visor a pantalla completa, descripción, datos útiles, dirección, teléfono, horario, costo, calificación, mapa, clima en vivo, rutas de las que forma parte, "También en el municipio" y "Cerca de aquí" (lugares más cercanos con su distancia) |
| Rutas | `/rutas` | 6 recorridos sugeridos (las cinco misiones, ríos de Arroyo Seco, Jalpan a pie, Landa, San Joaquín y Pinal de Amoles) en un mapa, más las rutas comunitarias de Jalpan |
| Detalle de ruta | `/rutas/cinco-misiones` | Trazo real por carretera, paradas en orden con distancia y tiempo entre ellas, clima del punto de salida y botón para abrir la ruta en Google Maps |
| Mapa 3D | `/mapa` | Mapa con el relieve real de la sierra e imagen satelital. Filtros por categoría y municipio, búsqueda y "recorrido automático" que vuela de un lugar a otro. `/mapa?lugar=JAL-012` abre directo en un lugar |
| Mis lugares | `/mis-lugares` | Los lugares que guardaste con ♡, con su propio mapa 3D y **"Mi ruta"**: los ordena del más cercano al siguiente y abre el recorrido en Google Maps. Se guardan en tu navegador, sin cuenta |
| Acerca | `/acerca` | Objetivo, cómo está construido, avance del inventario por municipio y créditos de las fotos |
| Backend y servicios | `/backend` | Arquitectura, servicios en la nube, colecciones de la base, endpoints de la API y un probador en vivo |
| Base de datos | `/base-de-datos` | Panel en vivo de MongoDB Atlas: conexión, espacio usado del plan M0, colecciones con sus índices y reglas de validación, un documento real de cada una y 6 consultas que se ejecutan con un clic (con su plan de ejecución: si usó un índice o revisó toda la colección) |
| Autores | `/autores` | Semblanza del autor y profesor de la asignatura Base de Datos en la Nube |

**Otros detalles:**
- Animaciones: montañas en movimiento en la portada, contadores, secciones que aparecen al hacer scroll y efectos al pasar el mouse. Se desactivan si el sistema pide "reducir movimiento".
- En cada ficha: botones **Guardar**, **Compartir** y **Cómo llegar** (Google Maps).
- Página 404 amable, página de error y diseño responsive con menú ☰ en celular.
- Ícono propio, imagen para compartir en redes (`/opengraph-image`), `sitemap.xml` y `robots.txt`.
- En cada ficha, un formulario para **sugerir correcciones** (se guarda en MongoDB con `POST /api/sugerencias`).

## Backend

El backend corre en **Vercel** como funciones serverless de Next.js y lee/escribe en **MongoDB Atlas**.
Documentación y probador en vivo: **[/backend](https://brujula-serrana.vercel.app/backend)**.

### Base de datos

- **Script completo de la base:** [`base-de-datos/sierra_gorda.mongodb.js`](base-de-datos/sierra_gorda.mongodb.js).
  Crea las colecciones con su validación, inserta todos los datos y crea los índices (el equivalente en MongoDB de un `.sql`).
  ```bash
  mongosh "mongodb://localhost:27017" base-de-datos/sierra_gorda.mongodb.js
  ```
- **Modelo de datos, validación e índices:** [`base-de-datos/README.md`](base-de-datos/README.md).
- **Colecciones:** `municipios` (5), `lugares` (139), `rutas` (6) y `sugerencias`.

### API REST

| Método | Endpoint | Qué hace |
|---|---|---|
| GET | `/api` | Índice de la API |
| GET | `/api/salud` | Comprueba la conexión con MongoDB |
| GET | `/api/municipios` | Municipios con total de lugares y verificados |
| GET | `/api/municipios/{prefijo}` | Un municipio con conteos por categoría |
| GET | `/api/lugares` | Lugares con filtros: `municipio`, `categoria`, `q`, `verificados`, `con_fotos`, `orden`, `limite`, `pagina` |
| GET | `/api/lugares/{codigo}` | Ficha completa de un lugar y las rutas donde aparece |
| GET | `/api/rutas` | Rutas sugeridas (`?linea=1` incluye el trazo) |
| GET | `/api/rutas/{id}` | Una ruta con sus paradas y lugares |
| GET | `/api/cerca?lat=&lng=` | Lugares más cercanos a un punto, con su distancia |
| GET | `/api/estadisticas` | Cifras del inventario (agregaciones de MongoDB) |
| GET | `/api/panel` | Estado de la base en vivo (conexión, tamaño, colecciones, índices, validación). Con `?consulta=por-codigo` ejecuta una consulta de ejemplo y devuelve su plan (`explain`) |
| POST | `/api/sugerencias` | Guarda una sugerencia de corrección `{ codigo, campo, mensaje }` |

Ejemplo: `/api/lugares?municipio=ARS&categoria=Natural&orden=calificacion&limite=5`

### Servicios que usa

| Servicio | Para qué |
|---|---|
| **Vercel** (corre sobre Amazon Web Services) | Hosting del sitio y funciones serverless del backend |
| **MongoDB Atlas** (M0 gratis) | Base de datos en la nube |
| **GitHub** | Repositorio; cada push despliega en Vercel |
| **AWS Terrain Tiles** (Amazon S3, datos abiertos) | Relieve del mapa 3D |
| **OpenStreetMap** | Mapas 2D y calles |
| **Esri World Imagery** | Imagen satelital del mapa 3D |
| **Open-Meteo** (API) | Clima en vivo |
| **OSRM** (API) | Trazo, distancia y tiempo de las rutas |
| **Wikimedia Commons** | Fotos con licencias libres |
| **Google Maps** (solo enlaces) y **Google Fonts** | "Cómo llegar" y tipografías |

**No se usan** Oracle, Supabase, Firebase ni Azure. La primera versión usaba MySQL (archivos `.sql` en `datos/`)
y se migró a MongoDB, porque las fotos y las paradas de las rutas encajan mejor como documentos.

## Tecnologías

- **[Next.js 16](https://nextjs.org)** (React, App Router, Cache Components): las páginas se generan
  por adelantado para que carguen rápido.
- **[MongoDB](https://www.mongodb.com)** con el driver oficial `mongodb`:
  - En producción: **MongoDB Atlas** (plan gratuito M0), conectado desde el Marketplace de Vercel.
  - En desarrollo: MongoDB instalado localmente.
- **[Leaflet](https://leafletjs.com)** + **OpenStreetMap** para los mapas 2D.
- **[MapLibre GL](https://maplibre.org)** para el mapa 3D, con:
  - Relieve de los [Terrain Tiles públicos de AWS](https://registry.opendata.aws/terrain-tiles/).
  - Imagen satelital de Esri.
  - Su *worker* se copia a `public/maplibre/` con `scripts/copiar-worker-mapa.js`, que corre automáticamente después de `npm install`.
- **[OSRM](https://project-osrm.org)** (calculador de rutas libre de OpenStreetMap) para el trazo, distancia y tiempo de las rutas. Se calculan una vez con `node scripts/calcular-rutas.js` y se guardan en `datos/rutas.json`.
- **[Open-Meteo](https://open-meteo.com)** para el clima en vivo (gratis, sin clave).
- **CSS propio**, con las tipografías Fraunces e Inter (`next/font`).
- **[Vercel](https://vercel.com)** para publicar. Cada `git push` a `main` vuelve a desplegar el sitio.

## Estructura del proyecto

```
app/                  Páginas (Inicio, Explorar, Municipio, Ficha, Rutas, Mapa 3D, Mis lugares, Acerca, Backend, Base de datos, Autores, 404) y estilos
components/           Piezas reutilizables: tarjeta, mapa, menú, logo, vista de Explorar
app/api/              Backend: API REST (municipios, lugares, rutas, cerca, estadísticas, sugerencias)
base-de-datos/        Script completo de la base para mongosh, reglas de validación y modelo de datos
lib/mongodb.js        Conexión a MongoDB (un solo cliente reutilizado)
lib/api.js            Ayudantes de la API (respuestas, errores, validación)
lib/datos.js          Lectura de datos con caché ("use cache")
lib/categorias.js     Nombre del sitio, colores e íconos de las categorías
lib/consultas-panel.js  Consultas de ejemplo del panel /base-de-datos (lista cerrada, solo lectura)
lib/autores.js        Datos de la página Autores (semblanza y profesor)
scripts/seed.js       Carga datos/*.json en MongoDB (colecciones municipios, lugares y rutas)
scripts/calcular-rutas.js  Calcula el trazo de cada ruta con OSRM (necesita internet)
scripts/generar-script-bd.js  Genera base-de-datos/sierra_gorda.mongodb.js a partir de los JSON
datos/                municipios.json, lugares.json, rutas.json y la versión SQL original (referencia)
referencia/           Diseño aprobado (versión PHP y capturas)
```

## Cómo correrlo en tu computadora

**Requisitos:**
- [Node.js](https://nodejs.org) 20 o superior.
- [Git](https://git-scm.com).
- MongoDB local, o una URI de MongoDB Atlas.

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone https://github.com/aldemarff/brujula-serrana.git
   cd brujula-serrana
   npm install
   ```

2. **Crear el archivo `.env.local`** en la raíz del proyecto. Este archivo **no** se sube a GitHub.
   ```
   MONGODB_URI=mongodb://localhost:27017/sierra_gorda
   ```

3. **Cargar los datos** en la base `sierra_gorda`. El comando borra las colecciones y las vuelve a crear:
   ```bash
   npm run seed
   ```

4. **Iniciar el servidor de desarrollo** y abrir http://localhost:3000:
   ```bash
   npm run dev
   ```

### Otros comandos

| Comando | Qué hace |
|---|---|
| `npm run build` | Revisa la base (`seed.js --si-cambio`): la carga si está vacía, si los conteos no coinciden o si cambió el contenido de los JSON. Después genera la versión de producción |
| `npm run start` | Sirve la versión de producción ya construida |
| `npm run lint` | Revisa el código en busca de errores comunes |
| `node scripts/generar-script-bd.js` | Vuelve a generar el script completo de la base después de cambiar los datos |

## Publicación en Vercel

1. Se importó el repositorio en Vercel.
2. Se agregó la integración **MongoDB Atlas** (plan Free). La integración crea la variable `MONGODB_URI`.
3. En cada despliegue, `npm run build` carga los datos en Atlas si hace falta y genera las páginas.

Para actualizar el sitio basta con hacer `git push` a la rama `main`.

## Siguientes pasos

- Verificar en campo horarios, costos y teléfonos de los lugares marcados "Por verificar".
- Tomar fotografías propias de los lugares que aún no tienen (hoteles, restaurantes y rutas).
- Afinar las coordenadas que hoy usan el centro de la localidad (tomadas de OpenStreetMap, Wikidata o GeoNames)
  y ubicar los 16 lugares que aún no tienen un punto claro (rutas con varias comunidades o "todo el municipio").
- Completar los restaurantes de Landa de Matamoros y de Pinal de Amoles.

---

Proyecto escolar · Mapas © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).
