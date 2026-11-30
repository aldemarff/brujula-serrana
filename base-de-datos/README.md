# Base de datos · `sierra_gorda` (MongoDB)

La base de datos de **Brújula Serrana** está en **MongoDB**. En producción usa **MongoDB Atlas** (plan gratuito M0,
conectado a Vercel) y para desarrollo, MongoDB instalado en la computadora.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| [`sierra_gorda.mongodb.js`](sierra_gorda.mongodb.js) | **Script completo de la base**. Crea las colecciones con su validación, inserta todos los datos y crea los índices. Es el equivalente en MongoDB de un `.sql` con `CREATE TABLE` + `INSERT` |
| [`esquemas.js`](esquemas.js) | Reglas de validación (`$jsonSchema`) e índices de cada colección. Es la fuente única que usan los otros dos scripts |
| [`../scripts/seed.js`](../scripts/seed.js) | Carga `datos/*.json` en MongoDB con Node.js (`npm run seed`). Corre solo en cada `npm run build`, también en Vercel |
| [`../datos/00_base_completa.sql`](../datos/00_base_completa.sql) | Versión original en MySQL (solo como referencia) |

## Cómo crear la base

**Opción A · con mongosh** (la terminal de MongoDB):

```bash
mongosh "mongodb://localhost:27017" base-de-datos/sierra_gorda.mongodb.js
```

También se puede abrir el archivo en **MongoDB Compass** (pestaña *mongosh*) o en la extensión de MongoDB para VS Code
y ejecutarlo con *Run All*.

**Opción B · con Node.js** (la que usa el proyecto):

```bash
npm run seed
```

Si cambias los JSON de `datos/` o `esquemas.js`, vuelve a generar el script completo con:

```bash
node scripts/generar-script-bd.js
```

## Modelo de datos

```
municipios (5)                 lugares (111)                       rutas (5)
─────────────                  ─────────────                       ─────────
prefijo  ◄─────────────────┐   codigo  (único, ej. JAL-010)  ◄──┐  id  (único, ej. cinco-misiones)
nombre                     └── municipio  (prefijo)            │  nombre, resumen, modo (auto/pie)
estado                         categoria, subcategoria         └─ paradas[].codigos[]
lema                           nombre, localidad, descripcion     distancia_km, duracion_min
imagen, imagen_credito         direccion, telefono, horario       tramos[], linea[]  (trazo OSRM)
                               costo, entrada_gratuita
                               calificacion_google, num_resenas
                               latitud, longitud, precision_coord   sugerencias
                               por_verificar, activo                ───────────
                               fotos[] {url, credito, licencia}     codigo → lugares.codigo
                                                                    campo, mensaje, fecha, estado
```

- **municipios**: los 5 municipios. `prefijo` (JAL, ARS, LAN, SJO, PIN) es la llave que usan los lugares.
- **lugares**: el inventario turístico. `municipio` guarda el prefijo del municipio (como una llave foránea).
  `categoria` solo acepta: Natural, Misión, Hotelería, Restaurante, Prestador de servicios, Ruta turística u Otro.
- **rutas**: recorridos sugeridos. Cada parada apunta a uno o más `codigo` de lugares.
- **sugerencias**: correcciones que mandan los visitantes desde la ficha de un lugar (`POST /api/sugerencias`).
  No guarda datos personales.

## Validación e índices

Cada colección tiene un validador `$jsonSchema`: campos obligatorios, tipos, valores permitidos (por ejemplo, el código
debe verse como `JAL-010` y la calificación ir de 0 a 5). MongoDB rechaza los documentos que no cumplen.

| Colección | Índice | Para qué |
|---|---|---|
| municipios | `prefijo` (único) | Que no se repita un municipio |
| lugares | `codigo` (único) | Que no se repita un código |
| lugares | `municipio + categoria` | Filtrar rápido en Explorar y en la API |
| lugares | texto en `nombre`, `descripcion`, `localidad` (español) | Búsqueda de la API (`/api/lugares?q=`) |
| rutas | `id` (único) | Que no se repita una ruta |
| sugerencias | `codigo + fecha` | Ver las sugerencias de un lugar, de la más nueva a la más vieja |
