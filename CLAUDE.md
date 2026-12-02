# Proyecto: Inventario Turístico de la Sierra Gorda de Querétaro

Plataforma web escolar que muestra el inventario turístico (atractivos naturales, misiones,
hotelería, restaurantes, prestadores de servicios, rutas y otros) de los municipios de la
Sierra Gorda: Jalpan de Serra, Arroyo Seco, Landa de Matamoros y San Joaquín
y Pinal de Amoles (agregado el 2026-12-02 con 28 lugares PIN-001…PIN-028 de pinaldeamoles.travel y queretaro.travel). Se entrega al profesor como un link publicado + repositorio de GitHub.

Responde siempre en español. El usuario es estudiante: explica cada paso en lenguaje sencillo
y dile exactamente qué comando correr o qué botón presionar.

## Decisiones ya tomadas
- **Stack:** Next.js (App Router, JavaScript o TypeScript) + MongoDB (driver oficial `mongodb`) + Vercel.
- **Base en producción:** MongoDB Atlas, plan gratuito M0, creada desde la integración de MongoDB Atlas en el Marketplace de Vercel.
- **Base local para pruebas:** el usuario tiene MongoDB instalado en Windows → `mongodb://localhost:27017`.
- La conexión va en la variable de entorno `MONGODB_URI` (archivo `.env.local`, que NO se sube a GitHub). Base: `sierra_gorda`.
- En serverless, reutilizar el cliente de Mongo (patrón de cliente global en `lib/mongodb.js`).
- Next.js 16 con Cache Components: las lecturas están en `lib/datos.js` con `"use cache"` + `cacheLife("hours")`,
  y las páginas filtran en memoria. Las páginas se prerenderizan en el build, así que **`npm run build` necesita
  `MONGODB_URI` con datos ya cargados**. Por eso `npm run build` corre antes `node scripts/seed.js --si-cambio`, que carga
  los JSON si la base está vacía, los conteos no coinciden o cambió su contenido (huella sha256 en la colección `meta`) (así Vercel llena Atlas solo; la URI de Atlas es "Sensitive"
  y no se puede copiar desde el panel). Tras cambiar los datos, redeploy.
- **Nombre del proyecto: Brújula Serrana** (elegido por el usuario el 2026-11-26). Úsalo en logo, títulos y README.

## Datos (carpeta `datos/`)
- `rutas.json`: rutas sugeridas {id, nombre, resumen, modo (auto/pie), color, icono, paradas[{codigos}]} + campos calculados
  por `node scripts/calcular-rutas.js` (OSRM): distancia_km, duracion_min, tramos, linea. Si cambias paradas, vuelve a correrlo.
- Fotos: `lugares.fotos` = [{url, miniatura, ancho, alto, credito, licencia, pagina, fuente}] de Wikimedia Commons
  (licencias libres, revisadas a mano). `municipios.imagen` + `imagen_credito`. No usar fotos de otro lugar.
- `municipios.json`: 5 municipios {nombre, estado, prefijo (JAL, ARS, LAN, SJO, PIN), lema, imagen}.
- `lugares.json`: 139 lugares. Campos: codigo (único, ej. JAL-010), municipio (prefijo), categoria
  (Natural, Misión, Hotelería, Restaurante, Prestador de servicios, Ruta turística, Otro), subcategoria,
  nombre, localidad, descripcion, datos_utiles, direccion, telefono, horario, costo, entrada_gratuita (1/0/null),
  calificacion_google, num_resenas, latitud, longitud, precision_coord (exacta, aproximada, localidad,
  pendiente, no_aplica), fuente_coord, mapa_url, fotos_url, por_verificar (1/0), activo, fotos (arreglo vacío).
- `*.sql`: versión MySQL original (solo referencia).
- `base-de-datos/`: `esquemas.js` (validación $jsonSchema + índices, lo usa seed.js), `sierra_gorda.mongodb.js` (script completo
  para mongosh, GENERADO con `node scripts/generar-script-bd.js`; regenerarlo si cambian los JSON o esquemas) y README del modelo.
- Backend: API REST en `app/api/*` (ayudantes en `lib/api.js`, lista de endpoints y servicios en `lib/endpoints.js`),
  documentada en la página `/backend`. `POST /api/sugerencias` guarda en la colección `sugerencias` (sin datos personales).
- Hay que crear `scripts/seed.js` que cargue ambos JSON a Mongo (borra y vuelve a insertar; índice único en `lugares.codigo`).
  Correr con `node scripts/seed.js` usando `MONGODB_URI`.

## Páginas a construir (igual que la versión de referencia)
1. **Inicio** `/`: hero con buscador y cifras (lugares, municipios, verificados, en el mapa), tarjetas de municipios
   con conteos (Pinal de Amoles "Próximamente"), chips de categorías, "Imperdibles" y mapa de la región.
2. **Explorar** `/explorar?m=JAL&cat=Natural&q=texto&orden=nombre`: filtros por municipio y categoría, búsqueda,
   orden (categoría, nombre A–Z, mejor calificados, verificados primero), tarjetas y mapa lateral.
   `/municipio/[prefijo]` puede reutilizar la misma vista.
3. **Ficha** `/lugar/[codigo]`: cabecera con categoría y localidad, aviso "Por verificar", galería (o "Fotos próximamente"),
   descripción, datos útiles, caja con dirección/teléfono/horario/costo/entrada/calificación, botón "Abrir en Google Maps",
   mapa con nota de precisión, y "También en <municipio>".
4. **Acerca del proyecto** `/acerca`: objetivo, cómo está construido, barras de avance por municipio
   (% verificados, % con ubicación, % con fotos) y siguientes pasos.
- Mapa: Leaflet + OpenStreetMap (react-leaflet o Leaflet cargado en el cliente, sin SSR). Separar en círculo los puntos con
  coordenadas idénticas.
- Responsive, con menú ☰ en celular. Página 404 amable.

## Diseño (ver `referencia/`)
- `referencia/vista_previa.html` (abrir en el navegador) y `referencia/version-php/` contienen el diseño aprobado.
  Copia sus estilos (`version-php/assets/css/estilo.css`) como base.
- Colores: tierra #2b2118, texto #3a2f25, suave #7a6a55, línea #e7dccb, crema #faf6ef, ocre #b5651d, turquesa #1f8a83.
- Categorías: Natural #3f7d4e, Misión #b5651d, Hotelería #2f6f8f, Restaurante #c0392b,
  Prestador de servicios #6c5b9e, Ruta turística #1f8a83, Otro #7a6a55.
- Tipografías: Fraunces (títulos) + Inter (texto), vía `next/font/google`.
- Siluetas de montañas como ilustración en cabeceras y tarjetas mientras no haya fotos.

## Plan de trabajo
1. Verificar herramientas: `node -v` (≥ 20), `git --version`, `npm -v`.
2. Crear el proyecto Next.js en esta carpeta, instalar `mongodb` y `leaflet`.
3. `lib/mongodb.js`, `scripts/seed.js`, cargar datos en Mongo local y probar con `npm run dev`.
4. Construir las 4 páginas con el diseño de referencia.
5. `git init`, `.gitignore` (node_modules, .env*), primer commit; crear repositorio en GitHub y hacer push.
6. Vercel: importar el repo, agregar la integración MongoDB Atlas (M0 gratis), confirmar `MONGODB_URI`,
   correr el seed contra Atlas y desplegar.
7. Actualizar README.md con descripción, tecnologías, link publicado y cómo correrlo.

## Reglas
- Nunca subas `.env.local` ni contraseñas a GitHub.
- Los datos marcados `por_verificar` se muestran con aviso; no inventes horarios, costos ni teléfonos.
- Antes de comandos que instalan cosas o publican, explícale al usuario qué hacen.
