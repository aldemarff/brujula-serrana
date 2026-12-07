// Datos de la página /autores (semblanza y profesor).
// ✏️ EDITA AQUÍ. Los campos que dejes vacíos ("") no se muestran en la página.
// Foto (opcional): guarda la imagen en /public/autores/ (ej. public/autores/foto.jpg)
// y escribe foto: "/autores/foto.jpg". Si la dejas en null, se muestran tus iniciales.

export const ESCUELA = {
  institucion: "",
  carrera: "",
  grupo: "Clase ITI-07-BDN-IT01SMJ-26",
  periodo: "Ciclo escolar 2026",
};

export const AUTORES = [
  {
    nombre: "Aldemar Ferrusca Fortanel",
    rol: "Desarrollo web, base de datos en la nube e investigación turística",
    foto: null,
    semblanza: [
      "Soy estudiante y cursé la asignatura de Base de Datos en la Nube, donde desarrollé Brújula Serrana como proyecto final. Me interesa la tecnología como una herramienta para resolver problemas reales y dar a conocer lo que tenemos cerca.",
      "Elegí la Sierra Gorda de Querétaro porque es una región con una riqueza natural y cultural enorme —sus misiones franciscanas, ríos, cascadas y comunidades— cuya información turística suele estar dispersa. Mi objetivo fue reunirla en un solo lugar, ordenada y fácil de consultar desde cualquier celular.",
      "Con este proyecto aprendí a diseñar y validar una base de datos en MongoDB, a llevarla a la nube con MongoDB Atlas, a construir una API REST y a publicar un sitio web completo con Next.js, Vercel y GitHub. También aprendí a cuidar la calidad de los datos: citar fuentes, respetar licencias y marcar lo que todavía falta verificar.",
      "Me gustaría seguir desarrollando proyectos que unan la tecnología con el turismo y el desarrollo de las comunidades.",
    ],
    contacto: "https://github.com/aldemarff",
  },
];

export const PROFESOR = {
  nombre: "Juan Ibarra Pérez",
  titulo: "Profesor de la asignatura",
  asignatura: "Base de Datos en la Nube",
  nota: "Asesor del proyecto Brújula Serrana.",
};
