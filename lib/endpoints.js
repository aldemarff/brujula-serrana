// Lista de endpoints de la API y de servicios externos del proyecto.
// La usan GET /api (índice en JSON) y la página /backend (documentación).

export const REPO = "https://github.com/aldemarff/brujula-serrana";

export const CAMPOS_SUGERENCIA = {
  horario: "Horario",
  costo: "Costo",
  telefono: "Teléfono",
  direccion: "Dirección",
  ubicacion: "Ubicación en el mapa",
  fotos: "Fotos",
  descripcion: "Descripción",
  otro: "Otro",
};

export const ENDPOINTS = [
  {
    metodo: "GET",
    ruta: "/api",
    descripcion: "Índice de la API: lista de endpoints.",
    ejemplo: "/api",
    archivo: "app/api/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/salud",
    descripcion: "Comprueba la conexión con MongoDB y cuenta los documentos.",
    ejemplo: "/api/salud",
    archivo: "app/api/salud/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/municipios",
    descripcion: "Municipios con su total de lugares y verificados ($lookup, como un JOIN).",
    ejemplo: "/api/municipios",
    archivo: "app/api/municipios/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/municipios/{prefijo}",
    descripcion: "Un municipio con sus conteos por categoría ($facet).",
    ejemplo: "/api/municipios/JAL",
    archivo: "app/api/municipios/[prefijo]/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/lugares",
    descripcion:
      "Lugares con filtros: municipio, categoria, q (búsqueda de texto), verificados, con_fotos, orden, limite y pagina.",
    ejemplo: "/api/lugares?municipio=ARS&categoria=Natural&orden=calificacion&limite=5",
    archivo: "app/api/lugares/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/lugares/{codigo}",
    descripcion: "Ficha completa de un lugar, con su municipio y las rutas donde aparece.",
    ejemplo: "/api/lugares/JAL-010",
    archivo: "app/api/lugares/[codigo]/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/rutas",
    descripcion: "Rutas sugeridas con distancia y duración. Con ?linea=1 incluye el trazo.",
    ejemplo: "/api/rutas",
    archivo: "app/api/rutas/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/rutas/{id}",
    descripcion: "Una ruta con sus paradas en orden y los datos de cada lugar.",
    ejemplo: "/api/rutas/cinco-misiones",
    archivo: "app/api/rutas/[id]/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/cerca",
    descripcion: "Lugares más cercanos a un punto (lat, lng), con su distancia en km.",
    ejemplo: "/api/cerca?lat=21.218&lng=-99.473&km=10&limite=5",
    archivo: "app/api/cerca/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/estadisticas",
    descripcion: "Cifras del inventario: por categoría, por municipio, precisión y mejor calificados.",
    ejemplo: "/api/estadisticas",
    archivo: "app/api/estadisticas/route.js",
  },
  {
    metodo: "GET",
    ruta: "/api/panel",
    descripcion:
      "Estado de la base en vivo: conexión, tamaño, colecciones, índices y validación. Con ?consulta=por-codigo ejecuta una consulta de ejemplo y devuelve su plan (explain).",
    ejemplo: "/api/panel?consulta=sin-indice",
    archivo: "app/api/panel/route.js",
  },
  {
    metodo: "POST",
    ruta: "/api/sugerencias",
    descripcion: "Guarda una sugerencia de corrección de un visitante. Cuerpo JSON: { codigo, campo, mensaje }.",
    ejemplo: "/api/sugerencias",
    cuerpo: { codigo: "JAL-010", campo: "horario", mensaje: "Abre de 9:00 a 18:00 todos los días" },
    archivo: "app/api/sugerencias/route.js",
  },
];

// Servicios y APIs externas que usa el proyecto. "donde": servidor, navegador o al preparar los datos.
export const SERVICIOS = [
  {
    nombre: "Vercel",
    tipo: "Hosting y funciones serverless",
    uso: "Publica el sitio y ejecuta el backend (las rutas /api/* corren como funciones serverless). Cada push a GitHub vuelve a desplegar.",
    proveedor: "Vercel (su infraestructura corre sobre Amazon Web Services)",
    plan: "Hobby (gratis)",
    donde: "Servidor",
    url: "https://vercel.com",
  },
  {
    nombre: "MongoDB Atlas",
    tipo: "Base de datos en la nube (NoSQL)",
    uso: "Guarda municipios, lugares, rutas y sugerencias. Se conectó desde el Marketplace de Vercel, que crea la variable MONGODB_URI.",
    proveedor: "MongoDB, Inc.",
    plan: "M0 (gratis)",
    donde: "Servidor",
    url: "https://www.mongodb.com/atlas",
  },
  {
    nombre: "GitHub",
    tipo: "Repositorio de código",
    uso: "Guarda el código y su historial. Vercel toma de aquí cada versión nueva.",
    proveedor: "GitHub (Microsoft)",
    plan: "Gratis",
    donde: "Desarrollo",
    url: REPO,
  },
  {
    nombre: "AWS Terrain Tiles",
    tipo: "Datos abiertos de Amazon Web Services",
    uso: "Relieve (elevación) del terreno para el mapa 3D. Se descargan de Amazon S3.",
    proveedor: "Amazon Web Services · Registry of Open Data",
    plan: "Gratis, sin clave",
    donde: "Navegador",
    url: "https://registry.opendata.aws/terrain-tiles/",
  },
  {
    nombre: "OpenStreetMap",
    tipo: "Mapas",
    uso: "Mosaicos del mapa 2D (Leaflet) y de la capa de calles del mapa 3D.",
    proveedor: "Fundación OpenStreetMap",
    plan: "Gratis, sin clave",
    donde: "Navegador",
    url: "https://www.openstreetmap.org",
  },
  {
    nombre: "Esri World Imagery",
    tipo: "Imagen satelital",
    uso: "Capa satelital del mapa 3D.",
    proveedor: "Esri (ArcGIS Online)",
    plan: "Gratis, sin clave",
    donde: "Navegador",
    url: "https://www.arcgis.com",
  },
  {
    nombre: "Open-Meteo",
    tipo: "API de clima",
    uso: "Clima actual y pronóstico de 4 días en fichas, rutas y municipios.",
    proveedor: "Open-Meteo",
    plan: "Gratis, sin clave",
    donde: "Navegador",
    url: "https://open-meteo.com",
  },
  {
    nombre: "OSRM",
    tipo: "API de rutas por carretera",
    uso: "Calcula el trazo, la distancia y el tiempo de cada ruta sugerida. Se consulta una vez con scripts/calcular-rutas.js y el resultado se guarda en la base.",
    proveedor: "Project OSRM (OpenStreetMap)",
    plan: "Gratis, sin clave",
    donde: "Al preparar los datos",
    url: "https://project-osrm.org",
  },
  {
    nombre: "Wikimedia Commons",
    tipo: "Banco de imágenes libres",
    uso: "Fotos de los lugares y portadas de municipios, con autor y licencia.",
    proveedor: "Fundación Wikimedia",
    plan: "Licencias libres",
    donde: "Navegador",
    url: "https://commons.wikimedia.org",
  },
  {
    nombre: "Google Maps",
    tipo: "Enlaces de navegación",
    uso: "Botones “Cómo llegar” y “Abrir en Google Maps”. Solo son enlaces: no se usa la API de pago ni una clave.",
    proveedor: "Google",
    plan: "Gratis (solo enlaces)",
    donde: "Navegador",
    url: "https://www.google.com/maps",
  },
  {
    nombre: "Google Fonts",
    tipo: "Tipografías",
    uso: "Fraunces e Inter. next/font las descarga al construir el sitio y las sirve desde Vercel.",
    proveedor: "Google",
    plan: "Gratis",
    donde: "Al construir",
    url: "https://fonts.google.com",
  },
];

// Servicios que se consideraron pero NO se usan, y por qué.
export const NO_USADOS = [
  {
    nombre: "Oracle Database / Oracle Cloud",
    porque: "Es una base relacional pensada para empresas. Para este proyecto basta un plan gratuito que se conecta directo a Vercel.",
  },
  {
    nombre: "Supabase (PostgreSQL)",
    porque:
      "Es una buena alternativa, pero se eligió MongoDB porque los lugares tienen listas (fotos, paradas de rutas) que encajan mejor como documentos.",
  },
  {
    nombre: "MySQL",
    porque: "Se usó en la primera versión (archivos .sql en datos/). Al pasar a Next.js en Vercel se migró a MongoDB Atlas.",
  },
  {
    nombre: "Firebase / Azure / Google Cloud",
    porque: "No hizo falta. Vercel ya ofrece el hosting y las funciones del backend.",
  },
];
