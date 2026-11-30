// GET /api/lugares  → lista de lugares con filtros, búsqueda, orden y páginas.
//
// Parámetros (todos opcionales):
//   municipio=JAL           prefijo del municipio
//   categoria=Natural       Natural, Misión, Hotelería, Restaurante, Prestador de servicios, Ruta turística, Otro
//   q=cascada               búsqueda de texto (índice de texto en español, sin importar acentos)
//   verificados=1           solo los ya verificados
//   con_fotos=1             solo los que tienen fotos
//   orden=nombre            nombre | calificacion | codigo (por defecto: codigo; con q, por relevancia)
//   limite=20  pagina=1     paginación (límite máximo 100)
import { CAMPOS_RESUMEN, conBase, entero, error, ok } from "@/lib/api";
import { CATEGORIAS } from "@/lib/categorias";

const ORDENES = {
  codigo: { codigo: 1 },
  nombre: { nombre: 1 },
  calificacion: { calificacion_google: -1, num_resenas: -1, codigo: 1 },
};

export const GET = conBase(async (db, request) => {
  const p = request.nextUrl.searchParams;
  const filtro = { activo: 1 };

  const municipio = p.get("municipio")?.toUpperCase();
  if (municipio) {
    if (!/^[A-Z]{3}$/.test(municipio)) return error("municipio debe ser un prefijo de 3 letras, ej. JAL");
    filtro.municipio = municipio;
  }

  const categoria = p.get("categoria");
  if (categoria) {
    if (!CATEGORIAS.some((c) => c.nombre === categoria))
      return error(`categoria no válida. Usa una de: ${CATEGORIAS.map((c) => c.nombre).join(", ")}`);
    filtro.categoria = categoria;
  }

  const q = p.get("q")?.trim().slice(0, 80);
  if (q) filtro.$text = { $search: q };
  const verificados = p.get("verificados") === "1";
  const conFotos = p.get("con_fotos") === "1";
  if (verificados) filtro.por_verificar = { $ne: 1 };
  if (conFotos) filtro["fotos.0"] = { $exists: true };

  const ordenPedido = p.get("orden");
  if (ordenPedido && !ORDENES[ordenPedido]) return error(`orden no válido. Usa: ${Object.keys(ORDENES).join(", ")}`);
  const orden = ordenPedido ? ORDENES[ordenPedido] : q ? { relevancia: { $meta: "textScore" } } : ORDENES.codigo;

  const limite = entero(p.get("limite"), { defecto: 20, min: 1, max: 100 });
  const pagina = entero(p.get("pagina"), { defecto: 1, min: 1, max: 1000 });

  const proyeccion = q ? { ...CAMPOS_RESUMEN, relevancia: { $meta: "textScore" } } : CAMPOS_RESUMEN;
  const col = db.collection("lugares");
  const [total, datos] = await Promise.all([
    col.countDocuments(filtro),
    col
      .find(filtro, { projection: proyeccion })
      .sort(orden)
      .skip((pagina - 1) * limite)
      .limit(limite)
      .toArray(),
  ]);

  return ok({
    total,
    pagina,
    limite,
    paginas: Math.ceil(total / limite),
    filtros: { municipio: municipio ?? null, categoria: categoria ?? null, q: q ?? null, verificados, con_fotos: conFotos },
    datos,
  });
});
