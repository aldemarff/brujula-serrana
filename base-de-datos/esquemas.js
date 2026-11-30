// Esquemas de validación de las colecciones de MongoDB (base "sierra_gorda").
//
// MongoDB no obliga a tener columnas fijas como MySQL, pero con $jsonSchema le decimos
// qué campos son obligatorios y de qué tipo deben ser. Si alguien intenta guardar un
// documento que no cumple, MongoDB lo rechaza.
//
// Este archivo es la "fuente única": lo usan scripts/seed.js (al cargar los datos) y
// scripts/generar-script-bd.js (que arma base-de-datos/sierra_gorda.mongodb.js).

const texto = { bsonType: "string" };
const textoONulo = { bsonType: ["string", "null"] };
const numeroONulo = { bsonType: ["double", "int", "long", "null"] };
const banderaONula = { bsonType: ["int", "null"], enum: [0, 1, null] };

const CATEGORIAS = ["Natural", "Misión", "Hotelería", "Restaurante", "Prestador de servicios", "Ruta turística", "Otro"];
const PREFIJOS = ["JAL", "ARS", "LAN", "SJO", "PIN"];

const ESQUEMAS = {
  municipios: {
    bsonType: "object",
    required: ["nombre", "estado", "prefijo"],
    properties: {
      nombre: texto,
      estado: texto,
      prefijo: { bsonType: "string", enum: PREFIJOS, description: "Clave de 3 letras del municipio" },
      lema: textoONulo,
      imagen: textoONulo,
      imagen_credito: { bsonType: ["object", "null"] },
    },
  },

  lugares: {
    bsonType: "object",
    required: ["codigo", "municipio", "categoria", "nombre", "activo"],
    properties: {
      codigo: { bsonType: "string", pattern: "^[A-Z]{3}-[0-9]{3}$", description: "Ej. JAL-010 (único)" },
      municipio: { bsonType: "string", enum: PREFIJOS },
      categoria: { bsonType: "string", enum: CATEGORIAS },
      subcategoria: textoONulo,
      nombre: texto,
      localidad: textoONulo,
      descripcion: textoONulo,
      datos_utiles: textoONulo,
      direccion: textoONulo,
      telefono: textoONulo,
      horario: textoONulo,
      costo: textoONulo,
      entrada_gratuita: banderaONula,
      calificacion_google: { bsonType: ["double", "int", "null"], minimum: 0, maximum: 5 },
      num_resenas: numeroONulo,
      latitud: { bsonType: ["double", "int", "null"], minimum: -90, maximum: 90 },
      longitud: { bsonType: ["double", "int", "null"], minimum: -180, maximum: 180 },
      precision_coord: { bsonType: ["string", "null"], enum: ["exacta", "aproximada", "localidad", "pendiente", "no_aplica", null] },
      fuente_coord: textoONulo,
      mapa_url: textoONulo,
      fotos_url: textoONulo,
      por_verificar: banderaONula,
      activo: { bsonType: "int", enum: [0, 1] },
      fotos: { bsonType: "array", items: { bsonType: ["object", "string"] } },
    },
  },

  rutas: {
    bsonType: "object",
    required: ["id", "nombre", "modo", "paradas"],
    properties: {
      id: { bsonType: "string", pattern: "^[a-z0-9-]+$" },
      nombre: texto,
      resumen: textoONulo,
      modo: { bsonType: "string", enum: ["auto", "pie"] },
      color: textoONulo,
      icono: textoONulo,
      orden: { bsonType: ["int", "null"] },
      paradas: {
        bsonType: "array",
        minItems: 2,
        items: {
          bsonType: "object",
          required: ["codigos"],
          properties: { codigos: { bsonType: "array", minItems: 1, items: texto } },
        },
      },
      distancia_km: numeroONulo,
      duracion_min: numeroONulo,
      tramos: { bsonType: ["array", "null"] },
      linea: { bsonType: ["array", "null"] },
    },
  },

  // Sugerencias de corrección que mandan los visitantes desde la ficha de un lugar
  // (POST /api/sugerencias). No se guarda ningún dato personal.
  sugerencias: {
    bsonType: "object",
    required: ["codigo", "campo", "mensaje", "fecha", "estado"],
    properties: {
      codigo: { bsonType: "string", pattern: "^[A-Z]{3}-[0-9]{3}$" },
      campo: { bsonType: "string", enum: ["horario", "costo", "telefono", "direccion", "ubicacion", "fotos", "descripcion", "otro"] },
      mensaje: { bsonType: "string", minLength: 5, maxLength: 600 },
      fecha: { bsonType: "date" },
      estado: { bsonType: "string", enum: ["nueva", "revisada", "aplicada", "descartada"] },
    },
  },
};

// Índices de cada colección: aceleran las búsquedas y evitan claves repetidas.
const INDICES = {
  municipios: [{ llave: { prefijo: 1 }, opciones: { unique: true } }],
  lugares: [
    { llave: { codigo: 1 }, opciones: { unique: true } },
    { llave: { municipio: 1, categoria: 1 } },
    { llave: { nombre: "text", descripcion: "text", localidad: "text" }, opciones: { default_language: "spanish", name: "busqueda_texto" } },
  ],
  rutas: [{ llave: { id: 1 }, opciones: { unique: true } }],
  sugerencias: [{ llave: { codigo: 1, fecha: -1 } }],
};

if (typeof module !== "undefined") module.exports = { ESQUEMAS, INDICES, CATEGORIAS, PREFIJOS };
