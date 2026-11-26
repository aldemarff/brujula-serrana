// Datos fijos que se usan en varias páginas (sin base de datos).

export const NOMBRE_SITIO = "Brújula Serrana";
export const SUBTITULO_SITIO = "Inventario Turístico de la Sierra Gorda de Querétaro";

// Orden, color e ícono de cada categoría (igual que la versión de referencia).
export const CATEGORIAS = [
  { nombre: "Natural", color: "#3f7d4e", icono: "🌿" },
  { nombre: "Misión", color: "#b5651d", icono: "⛪" },
  { nombre: "Hotelería", color: "#2f6f8f", icono: "🛏️" },
  { nombre: "Restaurante", color: "#c0392b", icono: "🍽️" },
  { nombre: "Prestador de servicios", color: "#6c5b9e", icono: "🧭" },
  { nombre: "Ruta turística", color: "#1f8a83", icono: "🥾" },
  { nombre: "Otro", color: "#7a6a55", icono: "📍" },
];

const OTRO = CATEGORIAS[CATEGORIAS.length - 1];

export function estiloCategoria(nombre) {
  return CATEGORIAS.find((c) => c.nombre === nombre) ?? OTRO;
}

export function ordenCategoria(nombre) {
  const i = CATEGORIAS.findIndex((c) => c.nombre === nombre);
  return i === -1 ? CATEGORIAS.length : i;
}

// Color de fondo de cada municipio mientras no haya foto.
export const FONDOS_MUNICIPIO = {
  JAL: "#b5651d",
  ARS: "#1f8a83",
  LAN: "#3f7d4e",
  SJO: "#6c5b9e",
  PIN: "#2f6f8f",
};

export const TEXTO_PRECISION = {
  exacta: "Ubicación exacta",
  aproximada: "Ubicación aproximada",
  localidad: "Ubicación de la localidad (aprox.)",
};
