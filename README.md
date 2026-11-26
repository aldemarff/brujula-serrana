# 🧭 Brújula Serrana

**Inventario Turístico de la Sierra Gorda de Querétaro**

🔗 **Sitio publicado:** https://brujula-serrana.vercel.app

Plataforma web escolar que reúne en un solo lugar el inventario turístico de la Sierra Gorda de Querétaro:
atractivos naturales, misiones franciscanas, hotelería, restaurantes, prestadores de servicios, rutas turísticas
y otros sitios de interés.

Incluye los municipios de **Jalpan de Serra**, **Arroyo Seco**, **Landa de Matamoros** y **San Joaquín**
(**Pinal de Amoles** aparece como "Próximamente").

## Lo que contiene

- **111 lugares** registrados en **4 municipios**, cada uno con un código único (por ejemplo `JAL-010`).
- Cada registro indica si la información **ya fue verificada** y qué tan precisa es su **ubicación**
  (exacta, aproximada o de la localidad).
- Los datos pendientes de confirmar se muestran con el aviso **"Por verificar"**. No se inventan horarios,
  costos ni teléfonos.

## Páginas

| Página | Dirección | Qué muestra |
|---|---|---|
| Inicio | `/` | Buscador, cifras generales, municipios, categorías, "Imperdibles" y mapa de la región |
| Explorar | `/explorar` | Filtros por municipio y categoría, búsqueda, orden y mapa lateral. Ejemplo: `/explorar?m=JAL&cat=Natural&q=rio&orden=nombre` |
| Municipio | `/municipio/JAL` | La vista de Explorar fija en un municipio |
| Ficha | `/lugar/JAL-010` | Descripción, datos útiles, dirección, teléfono, horario, costo, calificación, mapa y lugares cercanos |
| Acerca | `/acerca` | Objetivo, cómo está construido y avance del inventario por municipio |

También tiene una página 404 amable, diseño responsive con menú ☰ en celular y la ruta `/api/salud`,
que confirma la conexión con la base de datos.

## Tecnologías

- **[Next.js 16](https://nextjs.org)** (React, App Router, Cache Components): las páginas se generan
  por adelantado para que carguen rápido.
- **[MongoDB](https://www.mongodb.com)** con el driver oficial `mongodb`:
  - En producción: **MongoDB Atlas** (plan gratuito M0), conectado desde el Marketplace de Vercel.
  - En desarrollo: MongoDB instalado localmente.
- **[Leaflet](https://leafletjs.com)** + **OpenStreetMap** para los mapas.
- **CSS propio**, con las tipografías Fraunces e Inter (`next/font`).
- **[Vercel](https://vercel.com)** para publicar. Cada `git push` a `main` vuelve a desplegar el sitio.

## Estructura del proyecto

```
app/                  Páginas (Inicio, Explorar, Municipio, Ficha, Acerca, 404) y estilos
components/           Piezas reutilizables: tarjeta, mapa, menú, logo, vista de Explorar
lib/mongodb.js        Conexión a MongoDB (un solo cliente reutilizado)
lib/datos.js          Lectura de datos con caché ("use cache")
lib/categorias.js     Nombre del sitio, colores e íconos de las categorías
scripts/seed.js       Carga datos/*.json en MongoDB
datos/                municipios.json, lugares.json y la versión SQL original (referencia)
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
| `npm run build` | Revisa la base (`seed.js --si-cambio`): la carga si está vacía o si los conteos no coinciden con los JSON. Después genera la versión de producción |
| `npm run start` | Sirve la versión de producción ya construida |
| `npm run lint` | Revisa el código en busca de errores comunes |

## Publicación en Vercel

1. Se importó el repositorio en Vercel.
2. Se agregó la integración **MongoDB Atlas** (plan Free). La integración crea la variable `MONGODB_URI`.
3. En cada despliegue, `npm run build` carga los datos en Atlas si hace falta y genera las páginas.

Para actualizar el sitio basta con hacer `git push` a la rama `main`.

## Siguientes pasos

- Verificar en campo horarios, costos y teléfonos de los lugares marcados "Por verificar".
- Tomar y registrar fotografías de cada lugar.
- Afinar las coordenadas que hoy usan el centro de la localidad.
- Completar los restaurantes de Landa de Matamoros e iniciar Pinal de Amoles.

---

Proyecto escolar · Mapas © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).
