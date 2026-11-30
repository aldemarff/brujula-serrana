// POST /api/sugerencias  → un visitante avisa que un dato está mal o falta.
// Cuerpo JSON: { "codigo": "JAL-010", "campo": "horario", "mensaje": "Abre de 9 a 18 h" }
// Se guarda en la colección "sugerencias" con estado "nueva" para revisarla después.
// No se guardan datos personales (ni nombre, ni correo, ni IP).
import { conBase, error, ok, opciones } from "@/lib/api";
import { CAMPOS_SUGERENCIA } from "@/lib/endpoints";

// Freno simple contra envíos repetidos: máximo 5 por minuto desde la misma conexión.
// (Vive en la memoria de cada función; es una protección básica, no perfecta.)
const recientes = new Map();
function demasiados(clave) {
  const ahora = Date.now();
  const lista = (recientes.get(clave) ?? []).filter((t) => ahora - t < 60_000);
  lista.push(ahora);
  recientes.set(clave, lista);
  if (recientes.size > 5000) recientes.clear();
  return lista.length > 5;
}

export const POST = conBase(async (db, request) => {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (demasiados(ip)) return error("Demasiados envíos. Espera un minuto e inténtalo de nuevo.", 429);

  let cuerpo;
  try {
    cuerpo = await request.json();
  } catch {
    return error("El cuerpo debe ser JSON");
  }

  // Campo trampa: las personas no lo ven; si viene lleno, casi seguro es un robot.
  if (cuerpo?.sitio_web) return ok({ mensaje: "Gracias" }, 201);

  const codigo = String(cuerpo?.codigo ?? "").toUpperCase();
  const campo = String(cuerpo?.campo ?? "");
  const mensaje = String(cuerpo?.mensaje ?? "").trim();

  if (!/^[A-Z]{3}-\d{3}$/.test(codigo)) return error("codigo no válido (ej. JAL-010)");
  if (!CAMPOS_SUGERENCIA[campo]) return error(`campo no válido. Usa: ${Object.keys(CAMPOS_SUGERENCIA).join(", ")}`);
  if (mensaje.length < 5 || mensaje.length > 600) return error("El mensaje debe tener entre 5 y 600 caracteres");

  const existe = await db.collection("lugares").countDocuments({ codigo }, { limit: 1 });
  if (!existe) return error(`No existe el lugar "${codigo}"`, 404);

  await db.collection("sugerencias").insertOne({ codigo, campo, mensaje, fecha: new Date(), estado: "nueva" });
  return ok({ mensaje: "¡Gracias! Revisaremos tu sugerencia." }, 201);
});

export const OPTIONS = opciones;
