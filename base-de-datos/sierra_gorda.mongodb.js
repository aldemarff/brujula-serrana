// =====================================================================
//  Brújula Serrana · Base de datos "sierra_gorda" (MongoDB)
//  Inventario Turístico de la Sierra Gorda de Querétaro
// ---------------------------------------------------------------------
//  Archivo GENERADO por scripts/generar-script-bd.js — no lo edites a mano.
//  Generado: 2026-12-02
//
//  Qué hace (equivale a un .sql con CREATE TABLE + INSERT):
//    1. Borra la base "sierra_gorda" si ya existía.
//    2. Crea las colecciones municipios, lugares, rutas y sugerencias,
//       cada una con reglas de validación ($jsonSchema).
//    3. Inserta 5 municipios, 139 lugares y 6 rutas.
//    4. Crea los índices (códigos únicos y búsqueda de texto en español).
//
//  Cómo correrlo (necesitas mongosh: https://www.mongodb.com/try/download/shell):
//    Local:  mongosh "mongodb://localhost:27017" base-de-datos/sierra_gorda.mongodb.js
//    Atlas:  mongosh "mongodb+srv://USUARIO:CONTRASEÑA@cluster.xxxxx.mongodb.net" base-de-datos/sierra_gorda.mongodb.js
//  También se puede abrir en MongoDB Compass (pestaña "mongosh") o en la
//  extensión de MongoDB para VS Code y ejecutarlo con "Run All".
// =====================================================================

const base = db.getSiblingDB("sierra_gorda");
base.dropDatabase();

// ---------- 1) Colecciones con validación ----------
const ESQUEMAS = {
  "municipios": {
    "bsonType": "object",
    "required": [
      "nombre",
      "estado",
      "prefijo"
    ],
    "properties": {
      "nombre": {
        "bsonType": "string"
      },
      "estado": {
        "bsonType": "string"
      },
      "prefijo": {
        "bsonType": "string",
        "enum": [
          "JAL",
          "ARS",
          "LAN",
          "SJO",
          "PIN"
        ],
        "description": "Clave de 3 letras del municipio"
      },
      "lema": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "imagen": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "imagen_credito": {
        "bsonType": [
          "object",
          "null"
        ]
      }
    }
  },
  "lugares": {
    "bsonType": "object",
    "required": [
      "codigo",
      "municipio",
      "categoria",
      "nombre",
      "activo"
    ],
    "properties": {
      "codigo": {
        "bsonType": "string",
        "pattern": "^[A-Z]{3}-[0-9]{3}$",
        "description": "Ej. JAL-010 (único)"
      },
      "municipio": {
        "bsonType": "string",
        "enum": [
          "JAL",
          "ARS",
          "LAN",
          "SJO",
          "PIN"
        ]
      },
      "categoria": {
        "bsonType": "string",
        "enum": [
          "Natural",
          "Misión",
          "Hotelería",
          "Restaurante",
          "Prestador de servicios",
          "Ruta turística",
          "Otro"
        ]
      },
      "subcategoria": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "nombre": {
        "bsonType": "string"
      },
      "localidad": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "descripcion": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "datos_utiles": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "direccion": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "telefono": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "horario": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "costo": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "entrada_gratuita": {
        "bsonType": [
          "int",
          "null"
        ],
        "enum": [
          0,
          1,
          null
        ]
      },
      "calificacion_google": {
        "bsonType": [
          "double",
          "int",
          "null"
        ],
        "minimum": 0,
        "maximum": 5
      },
      "num_resenas": {
        "bsonType": [
          "double",
          "int",
          "long",
          "null"
        ]
      },
      "latitud": {
        "bsonType": [
          "double",
          "int",
          "null"
        ],
        "minimum": -90,
        "maximum": 90
      },
      "longitud": {
        "bsonType": [
          "double",
          "int",
          "null"
        ],
        "minimum": -180,
        "maximum": 180
      },
      "precision_coord": {
        "bsonType": [
          "string",
          "null"
        ],
        "enum": [
          "exacta",
          "aproximada",
          "localidad",
          "pendiente",
          "no_aplica",
          null
        ]
      },
      "fuente_coord": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "mapa_url": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "fotos_url": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "por_verificar": {
        "bsonType": [
          "int",
          "null"
        ],
        "enum": [
          0,
          1,
          null
        ]
      },
      "activo": {
        "bsonType": "int",
        "enum": [
          0,
          1
        ]
      },
      "fotos": {
        "bsonType": "array",
        "items": {
          "bsonType": [
            "object",
            "string"
          ]
        }
      }
    }
  },
  "rutas": {
    "bsonType": "object",
    "required": [
      "id",
      "nombre",
      "modo",
      "paradas"
    ],
    "properties": {
      "id": {
        "bsonType": "string",
        "pattern": "^[a-z0-9-]+$"
      },
      "nombre": {
        "bsonType": "string"
      },
      "resumen": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "modo": {
        "bsonType": "string",
        "enum": [
          "auto",
          "pie"
        ]
      },
      "color": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "icono": {
        "bsonType": [
          "string",
          "null"
        ]
      },
      "orden": {
        "bsonType": [
          "int",
          "null"
        ]
      },
      "paradas": {
        "bsonType": "array",
        "minItems": 2,
        "items": {
          "bsonType": "object",
          "required": [
            "codigos"
          ],
          "properties": {
            "codigos": {
              "bsonType": "array",
              "minItems": 1,
              "items": {
                "bsonType": "string"
              }
            }
          }
        }
      },
      "distancia_km": {
        "bsonType": [
          "double",
          "int",
          "long",
          "null"
        ]
      },
      "duracion_min": {
        "bsonType": [
          "double",
          "int",
          "long",
          "null"
        ]
      },
      "tramos": {
        "bsonType": [
          "array",
          "null"
        ]
      },
      "linea": {
        "bsonType": [
          "array",
          "null"
        ]
      }
    }
  },
  "sugerencias": {
    "bsonType": "object",
    "required": [
      "codigo",
      "campo",
      "mensaje",
      "fecha",
      "estado"
    ],
    "properties": {
      "codigo": {
        "bsonType": "string",
        "pattern": "^[A-Z]{3}-[0-9]{3}$"
      },
      "campo": {
        "bsonType": "string",
        "enum": [
          "horario",
          "costo",
          "telefono",
          "direccion",
          "ubicacion",
          "fotos",
          "descripcion",
          "otro"
        ]
      },
      "mensaje": {
        "bsonType": "string",
        "minLength": 5,
        "maxLength": 600
      },
      "fecha": {
        "bsonType": "date"
      },
      "estado": {
        "bsonType": "string",
        "enum": [
          "nueva",
          "revisada",
          "aplicada",
          "descartada"
        ]
      }
    }
  }
};

for (const [nombre, esquema] of Object.entries(ESQUEMAS)) {
  base.createCollection(nombre, {
    validator: { $jsonSchema: esquema },
    validationLevel: "strict",
    validationAction: "error",
  });
}

// ---------- 2) Datos ----------
base.municipios.insertMany([
  {
    "nombre": "Jalpan de Serra",
    "estado": "Querétaro",
    "prefijo": "JAL",
    "lema": "Pueblo Mágico entre misiones, presa y sierra",
    "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/OverlookJalpan.JPG/960px-OverlookJalpan.JPG",
    "imagen_credito": {
      "credito": "AlejandroLinaresGarcia",
      "licencia": "CC BY-SA 4.0",
      "pagina": "https://commons.wikimedia.org/wiki/File:OverlookJalpan.JPG",
      "fuente": "Wikimedia Commons"
    }
  },
  {
    "nombre": "Arroyo Seco",
    "estado": "Querétaro",
    "prefijo": "ARS",
    "lema": "Guacamayas, ríos y la misión más pequeña",
    "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/PlazaChurchArroyoSecoQRO.JPG/960px-PlazaChurchArroyoSecoQRO.JPG",
    "imagen_credito": {
      "credito": "AlejandroLinaresGarcia",
      "licencia": "CC BY-SA 4.0",
      "pagina": "https://commons.wikimedia.org/wiki/File:PlazaChurchArroyoSecoQRO.JPG",
      "fuente": "Wikimedia Commons"
    }
  },
  {
    "nombre": "Landa de Matamoros",
    "estado": "Querétaro",
    "prefijo": "LAN",
    "lema": "Dos misiones, café de altura y fósiles marinos",
    "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/960px-Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
    "imagen_credito": {
      "credito": "Elisa.saga",
      "licencia": "CC BY-SA 4.0",
      "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_Landa_de_Matamoros,_Quer%C3%A9taro,_M%C3%A9xico.jpg",
      "fuente": "Wikimedia Commons"
    }
  },
  {
    "nombre": "San Joaquín",
    "estado": "Querétaro",
    "prefijo": "SJO",
    "lema": "La Catedral del Huapango, grutas y bosque",
    "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/San_Joaqu%C3%ADn%2C_Quer%C3%A9taro.jpg/960px-San_Joaqu%C3%ADn%2C_Quer%C3%A9taro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "imagen_credito": {
      "credito": "A01703787 Edith",
      "licencia": "CC0",
      "pagina": "https://commons.wikimedia.org/wiki/File:San_Joaqu%C3%ADn,_Quer%C3%A9taro.jpg",
      "fuente": "Wikimedia Commons"
    }
  },
  {
    "nombre": "Pinal de Amoles",
    "estado": "Querétaro",
    "prefijo": "PIN",
    "lema": "Puerta del Cielo: cascadas, cañones y mar de nubes",
    "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/ChurchPinalAmoles.JPG/960px-ChurchPinalAmoles.JPG",
    "imagen_credito": {
      "credito": "AlejandroLinaresGarcia",
      "licencia": "CC BY-SA 4.0",
      "pagina": "https://commons.wikimedia.org/wiki/File:ChurchPinalAmoles.JPG",
      "fuente": "Wikimedia Commons"
    }
  }
]);

base.lugares.insertMany([
  {
    "codigo": "ARS-001",
    "municipio": "ARS",
    "categoria": "Natural",
    "subcategoria": null,
    "nombre": "Sótano del Barro",
    "localidad": "Santa María de los Cocos",
    "descripcion": "Sima (dolina) considerada la 2ª más grande del mundo por volumen (~15 millones m³), ~410 m de profundidad y boca de ~500 m. Refugio de la mayor colonia de guacamaya verde (Ara militaris) del país y zona núcleo de la Reserva de la Biosfera Sierra Gorda.",
    "datos_utiles": "Solo con guía certificado. Caminata ~7 km que inicia 3:30–4:00 h para ver el vuelo de las guacamayas al amanecer; descenso prohibido. A ~35 km al NO de Jalpan.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.32851,
    "longitud": -99.65306,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Santa María de los Cocos (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=S%C3%B3tano%20del%20Barro%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.nationalgeographicla.com/exploradores/2018/09/mexico-expedicion-al-sotano-del-barro-el-santuario-de-las-guacamayas-verde-del-golfo",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/S%C3%B3tano_de_Barro.jpg/1280px-S%C3%B3tano_de_Barro.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/S%C3%B3tano_de_Barro.jpg/500px-S%C3%B3tano_de_Barro.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Elias Padilla",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:S%C3%B3tano_de_Barro.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Sotano_de_las_guacamayas_%288047904737%29.jpg/1280px-Sotano_de_las_guacamayas_%288047904737%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Sotano_de_las_guacamayas_%288047904737%29.jpg/500px-Sotano_de_las_guacamayas_%288047904737%29.jpg",
        "ancho": 1280,
        "alto": 1927,
        "credito": "Pavel Kirillov from St.Petersburg, Russia",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Sotano_de_las_guacamayas_(8047904737).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Vista_del_S%C3%B3tano_de_Barro%2C_Qro%2C_M%C3%A9xico.jpg/1280px-Vista_del_S%C3%B3tano_de_Barro%2C_Qro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Vista_del_S%C3%B3tano_de_Barro%2C_Qro%2C_M%C3%A9xico.jpg/500px-Vista_del_S%C3%B3tano_de_Barro%2C_Qro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 720,
        "credito": "Flores 1299",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Vista_del_S%C3%B3tano_de_Barro,_Qro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-002",
    "municipio": "ARS",
    "categoria": "Natural",
    "subcategoria": null,
    "nombre": "Paraje Las Adjuntas",
    "localidad": "Arroyo Seco",
    "descripcion": "Parque natural donde se unen los ríos Santa María y Ayutla sin mezclarse, por su diferencia de temperatura y color. Ideal para nadar, acampar y convivencia familiar.",
    "datos_utiles": "Servicios limitados; conviene llevar sillas y sombrillas.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.54903,
    "longitud": -99.68923,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Arroyo Seco (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Paraje%20Las%20Adjuntas%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://queretaro.travel/en/?p=3897",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Las_Adjuntas%2C_Arroyo_Seco.jpg",
        "miniatura": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Las_Adjuntas%2C_Arroyo_Seco.jpg",
        "ancho": 970,
        "alto": 390,
        "credito": "Asomarte",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Las_Adjuntas,_Arroyo_Seco.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Las_Adjuntas.jpg/1280px-Las_Adjuntas.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Las_Adjuntas.jpg/500px-Las_Adjuntas.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Isabel A01706197",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Las_Adjuntas.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-003",
    "municipio": "ARS",
    "categoria": "Natural",
    "subcategoria": null,
    "nombre": "Árbol Milenario de Concá",
    "localidad": "Concá",
    "descripcion": "Sabino (ahuehuete) de los más antiguos y grandes de México, junto a la zona de manantiales; símbolo natural y espiritual de Concá.",
    "datos_utiles": "Acceso cercano a la Misión y a los manantiales de Concá.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=%C3%81rbol%20Milenario%20de%20Conc%C3%A1%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.mexicodesconocido.com.mx/arroyo-seco-queretaro.html",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/%C3%81rbol_milenario_de_Arroyo_Seco_%28Quer%C3%A9taro%29.jpg/1280px-%C3%81rbol_milenario_de_Arroyo_Seco_%28Quer%C3%A9taro%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/%C3%81rbol_milenario_de_Arroyo_Seco_%28Quer%C3%A9taro%29.jpg/500px-%C3%81rbol_milenario_de_Arroyo_Seco_%28Quer%C3%A9taro%29.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:%C3%81rbol_milenario_de_Arroyo_Seco_(Quer%C3%A9taro).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/%C3%81rbol_milenario_en_Arroyo_Seco.jpg/1280px-%C3%81rbol_milenario_en_Arroyo_Seco.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/%C3%81rbol_milenario_en_Arroyo_Seco.jpg/500px-%C3%81rbol_milenario_en_Arroyo_Seco.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Isabel A01706197",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:%C3%81rbol_milenario_en_Arroyo_Seco.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-004",
    "municipio": "ARS",
    "categoria": "Natural",
    "subcategoria": null,
    "nombre": "Manantiales / Alberca de Concá",
    "localidad": "Concá",
    "descripcion": "Manantiales de aguas templadas con pozas cristalinas color turquesa y pequeñas caídas de agua, rodeados de vegetación tropical y serrana.",
    "datos_utiles": "Zona de baño y descanso junto al Árbol Milenario.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Manantiales%20%2F%20Alberca%20de%20Conc%C3%A1%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://programadestinosmexico.com/es/arquitectura-colonial/mision-de-conca-sierra-gorda-queretaro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-005",
    "municipio": "ARS",
    "categoria": "Natural",
    "subcategoria": null,
    "nombre": "Río Ayutla",
    "localidad": "Ayutla",
    "descripcion": "Río emblemático del municipio, con paisajes naturales y zona de cabañas, ecoturismo y actividades acuáticas.",
    "datos_utiles": "Cerca del Sótano del Barro (~5 km).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.38975,
    "longitud": -99.58528,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Ayutla (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=R%C3%ADo%20Ayutla%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=R%C3%ADo%20Ayutla%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/R%C3%ADo_Ayutla_Arroyo_Seco_Conc%C3%A1.jpg/1280px-R%C3%ADo_Ayutla_Arroyo_Seco_Conc%C3%A1.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/R%C3%ADo_Ayutla_Arroyo_Seco_Conc%C3%A1.jpg/500px-R%C3%ADo_Ayutla_Arroyo_Seco_Conc%C3%A1.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Isabel A01706197",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:R%C3%ADo_Ayutla_Arroyo_Seco_Conc%C3%A1.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/R%C3%ADo_Ayutla.jpg/1280px-R%C3%ADo_Ayutla.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/R%C3%ADo_Ayutla.jpg/500px-R%C3%ADo_Ayutla.jpg",
        "ancho": 1280,
        "alto": 720,
        "credito": "Diana.resendiz",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:R%C3%ADo_Ayutla.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-006",
    "municipio": "ARS",
    "categoria": "Natural",
    "subcategoria": null,
    "nombre": "Reserva de la Biosfera Sierra Gorda (porción Arroyo Seco)",
    "localidad": "Todo el municipio",
    "descripcion": "Área natural protegida (decretada en 1997) que abarca todo el municipio; alberga diversos ecosistemas y es el eje del ecoturismo regional.",
    "datos_utiles": "Zona núcleo en el municipio: Sótano del Barro.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Reserva%20de%20la%20Biosfera%20Sierra%20Gorda%20(porci%C3%B3n%20Arroyo%20Seco)%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Reserva%20de%20la%20Biosfera%20Sierra%20Gorda%20(porci%C3%B3n%20Arroyo%20Seco)%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "ancho": 1280,
        "alto": 720,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_(M%C3%A9xico).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-007",
    "municipio": "ARS",
    "categoria": "Misión",
    "subcategoria": null,
    "nombre": "Misión de San Miguel Concá",
    "localidad": "Concá",
    "descripcion": "Misión franciscana declarada Patrimonio de la Humanidad (UNESCO, 2003). Construida 1754–1758; la primera concluida y la más pequeña de las cinco; dedicada a San Miguel Arcángel, con fachada barroca mestiza rica en elementos indígenas. \"Concá\" (pame) significa \"conmigo\".",
    "datos_utiles": "Horario aprox. L–D 9:00–18:00. Restaurada en 2026.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Misi%C3%B3n%20de%20San%20Miguel%20Conc%C3%A1%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://visitmexico.com/en/destino/2458/mision-de-conca-queretaro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Fachada_de_la_Misi%C3%B3n_Conc%C3%A1_%28Quer%C3%A9taro%29.jpg/1280px-Fachada_de_la_Misi%C3%B3n_Conc%C3%A1_%28Quer%C3%A9taro%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Fachada_de_la_Misi%C3%B3n_Conc%C3%A1_%28Quer%C3%A9taro%29.jpg/500px-Fachada_de_la_Misi%C3%B3n_Conc%C3%A1_%28Quer%C3%A9taro%29.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Fachada_de_la_Misi%C3%B3n_Conc%C3%A1_(Quer%C3%A9taro).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg/1280px-Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg/500px-Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Entrance_to_the_mission_church_in_Conc%C3%A1%2C_Arroyo_Seco%2C_Quer%C3%A9taro%2C_Mexico.jpg/1280px-Entrance_to_the_mission_church_in_Conc%C3%A1%2C_Arroyo_Seco%2C_Quer%C3%A9taro%2C_Mexico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Entrance_to_the_mission_church_in_Conc%C3%A1%2C_Arroyo_Seco%2C_Quer%C3%A9taro%2C_Mexico.jpg/500px-Entrance_to_the_mission_church_in_Conc%C3%A1%2C_Arroyo_Seco%2C_Quer%C3%A9taro%2C_Mexico.jpg",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Entrance_to_the_mission_church_in_Conc%C3%A1,_Arroyo_Seco,_Quer%C3%A9taro,_Mexico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-008",
    "municipio": "ARS",
    "categoria": "Hotelería",
    "subcategoria": null,
    "nombre": "Hotel Misión Concá (Misión Concá Sierra Gorda Queretana)",
    "localidad": "Arroyo Seco",
    "descripcion": "Hotel 3★ con spa, alberca, restaurante y bar.",
    "datos_utiles": "Carr. 57 Jalpan–Río Verde km 32, C.P. 76140. WiFi. Calif. ~8.4/10.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.54903,
    "longitud": -99.68923,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Arroyo Seco (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20Misi%C3%B3n%20Conc%C3%A1%20(Misi%C3%B3n%20Conc%C3%A1%20Sierra%20Gorda%20Queretana)%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.expedia.com/Hotel.h2425573.Hotel-Information",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-009",
    "municipio": "ARS",
    "categoria": "Hotelería",
    "subcategoria": null,
    "nombre": "Hotel Hacienda Concá",
    "localidad": "Concá",
    "descripcion": "Hotel 3★ con alberca exterior, spa, restaurante y bar; a 1 min de la Misión de Concá.",
    "datos_utiles": "Carr. 57 Jalpan–Río Verde km 32, Concá, C.P. 76410.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20Hacienda%20Conc%C3%A1%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://be.hotels.com/ho3930967872/",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-010",
    "municipio": "ARS",
    "categoria": "Hotelería",
    "subcategoria": null,
    "nombre": "Suites Concá",
    "localidad": "Concá",
    "descripcion": "Aparthotel con departamentos con balcón o patio, WiFi, aire acondicionado y estacionamiento.",
    "datos_utiles": "C.P. 76410.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Suites%20Conc%C3%A1%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://uk.hotels.com/ho4269650016/suites-conca/",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-011",
    "municipio": "ARS",
    "categoria": "Restaurante",
    "subcategoria": null,
    "nombre": "La Palapa Concá",
    "localidad": "Concá",
    "descripcion": "Restaurante local en la zona de Concá, cerca de la Misión.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=La%20Palapa%20Conc%C3%A1%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=La%20Palapa%20Conc%C3%A1%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-012",
    "municipio": "ARS",
    "categoria": "Restaurante",
    "subcategoria": null,
    "nombre": "Las Caballerizas",
    "localidad": "Concá / Arroyo Seco",
    "descripcion": "Establecimiento de comida local.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Las%20Caballerizas%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Las%20Caballerizas%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-013",
    "municipio": "ARS",
    "categoria": "Restaurante",
    "subcategoria": null,
    "nombre": "El Columpio",
    "localidad": "Concá",
    "descripcion": "Establecimiento de comida local.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=El%20Columpio%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=El%20Columpio%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-014",
    "municipio": "ARS",
    "categoria": "Restaurante",
    "subcategoria": null,
    "nombre": "Taquería \"Balderas\"",
    "localidad": "Concá",
    "descripcion": "Taquería local.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Taquer%C3%ADa%20%22Balderas%22%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Taquer%C3%ADa%20%22Balderas%22%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-015",
    "municipio": "ARS",
    "categoria": "Restaurante",
    "subcategoria": null,
    "nombre": "La Luz Roja",
    "localidad": "Concá",
    "descripcion": "Establecimiento de comida local.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=La%20Luz%20Roja%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=La%20Luz%20Roja%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-016",
    "municipio": "ARS",
    "categoria": "Restaurante",
    "subcategoria": null,
    "nombre": "Torito",
    "localidad": "Concá",
    "descripcion": "Establecimiento de comida local.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.44377,
    "longitud": -99.63591,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Concá (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Torito%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Torito%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-017",
    "municipio": "ARS",
    "categoria": "Prestador de servicios",
    "subcategoria": null,
    "nombre": "Albergue ecoturístico Santa María de los Cocos",
    "localidad": "Santa María de los Cocos",
    "descripcion": "Albergue comunitario y punto de partida para la caminata guiada al Sótano del Barro.",
    "datos_utiles": "Hospedaje básico y guías locales.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.32851,
    "longitud": -99.65306,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Santa María de los Cocos (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Albergue%20ecotur%C3%ADstico%20Santa%20Mar%C3%ADa%20de%20los%20Cocos%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://matadornetwork.com/es/visita-al-sotano-del-barro-en-queretaro/",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-018",
    "municipio": "ARS",
    "categoria": "Prestador de servicios",
    "subcategoria": null,
    "nombre": "Guías certificados / Cabaña Las Guacamayas (Sótano del Barro)",
    "localidad": "Santa María de los Cocos",
    "descripcion": "Guías locales para el recorrido al amanecer y avistamiento de guacamaya verde; hospedaje en cabaña.",
    "datos_utiles": "Reservación previa recomendada.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.32851,
    "longitud": -99.65306,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Santa María de los Cocos (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Gu%C3%ADas%20certificados%20%2F%20Caba%C3%B1a%20Las%20Guacamayas%20(S%C3%B3tano%20del%20Barro)%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=S%C3%B3tano%20del%20Barro%20Caba%C3%B1a%20las%20Guacamayas%20Arroyo%20Seco",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-019",
    "municipio": "ARS",
    "categoria": "Prestador de servicios",
    "subcategoria": null,
    "nombre": "Cabañas junto al río Ayutla",
    "localidad": "Ayutla",
    "descripcion": "Cabañas de ecoturismo junto al río, a ~5 km del Sótano del Barro.",
    "datos_utiles": "Descanso y contacto con la naturaleza.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.38975,
    "longitud": -99.58528,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Ayutla (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Caba%C3%B1as%20junto%20al%20r%C3%ADo%20Ayutla%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Caba%C3%B1as%20junto%20al%20r%C3%ADo%20Ayutla%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-020",
    "municipio": "ARS",
    "categoria": "Otro",
    "subcategoria": null,
    "nombre": "Plaza principal y templo de la cabecera",
    "localidad": "Arroyo Seco (cabecera)",
    "descripcion": "Centro del pueblo: plaza y parroquia; punto de servicios y de partida de recorridos por el municipio.",
    "datos_utiles": "Coord. aprox. 21.5472, -99.6883.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.5472,
    "longitud": -99.6883,
    "precision_coord": "aproximada",
    "fuente_coord": "Docx Arroyo Seco",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Plaza%20principal%20y%20templo%20de%20la%20cabecera%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Plaza%20principal%20y%20templo%20de%20la%20cabecera%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/PlazaChurchArroyoSecoQRO.JPG/1280px-PlazaChurchArroyoSecoQRO.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/PlazaChurchArroyoSecoQRO.JPG/500px-PlazaChurchArroyoSecoQRO.JPG",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:PlazaChurchArroyoSecoQRO.JPG",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/KioskArroyoSecoQRO.JPG/1280px-KioskArroyoSecoQRO.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/KioskArroyoSecoQRO.JPG/500px-KioskArroyoSecoQRO.JPG",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:KioskArroyoSecoQRO.JPG",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-021",
    "municipio": "ARS",
    "categoria": "Otro",
    "subcategoria": null,
    "nombre": "Ruta de las Misiones Franciscanas (puerta de entrada)",
    "localidad": "Arroyo Seco",
    "descripcion": "Arroyo Seco es punto de partida para recorrer las cinco misiones franciscanas de la Sierra Gorda: Concá, Jalpan, Landa, Tancoyol y Tilaco.",
    "datos_utiles": "Las misiones son Patrimonio de la Humanidad (UNESCO, 2003).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.54903,
    "longitud": -99.68923,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Arroyo Seco (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Ruta%20de%20las%20Misiones%20Franciscanas%20(puerta%20de%20entrada)%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Ruta%20de%20las%20Misiones%20Franciscanas%20(puerta%20de%20entrada)%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg/1280px-Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg/500px-Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_Franciscana_de_Conc%C3%A1_-_Sierra_Gorda_de_Quer%C3%A9taro.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "ARS-022",
    "municipio": "ARS",
    "categoria": "Otro",
    "subcategoria": null,
    "nombre": "Fiesta de Nuestra Señora de Guadalupe",
    "localidad": "Arroyo Seco",
    "descripcion": "Festividad tradicional del 12 de diciembre, principal celebración religiosa del municipio.",
    "datos_utiles": "Fecha fija: 12 de diciembre.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.54903,
    "longitud": -99.68923,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Arroyo Seco (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Fiesta%20de%20Nuestra%20Se%C3%B1ora%20de%20Guadalupe%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.google.com/search?tbm=isch&q=Fiesta%20de%20Nuestra%20Se%C3%B1ora%20de%20Guadalupe%20Arroyo%20Seco%20Quer%C3%A9taro",
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "ARS-023",
    "municipio": "ARS",
    "categoria": "Otro",
    "subcategoria": null,
    "nombre": "Ex Hacienda La Gata",
    "localidad": "Ejido El Rayo (cercano)",
    "descripcion": "Sitio histórico con torre de capilla y restos de la troje; atractivo cercano a la cabecera municipal.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Ex%20Hacienda%20La%20Gata%20Arroyo%20Seco%20Quer%C3%A9taro",
    "fotos_url": "https://www.minube.com/tips/actualidad/secretos-por-descubrir-que-ver-en-el-fascinante-arroyo-seco",
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-001",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Presa / humedal",
    "nombre": "Presa Jalpan",
    "localidad": "Jalpan (a 1.5 km del centro)",
    "descripcion": "Humedal reconocido como Sitio Ramsar desde 2004 y refugio de aves migratorias. Paseos en lancha, kayak, pesca deportiva, malecón y parque recreativo.",
    "datos_utiles": "Actividades desde $100 MXN (costo reportado). Horarios por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": "Actividades desde $100 MXN (reportado)",
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.206779,
    "longitud": -99.473811,
    "precision_coord": "aproximada",
    "fuente_coord": "Presa Jalpan (Sygic Travel; Ramsar 21°12′N 99°28′30″W)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Presa+Jalpan%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/OverlookJalpan.JPG/1280px-OverlookJalpan.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/OverlookJalpan.JPG/500px-OverlookJalpan.JPG",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:OverlookJalpan.JPG",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/OverlookJalpanQRO3.JPG/1280px-OverlookJalpanQRO3.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/OverlookJalpanQRO3.JPG/500px-OverlookJalpanQRO3.JPG",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:OverlookJalpanQRO3.JPG",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-002",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Cueva",
    "nombre": "Cueva del Puente de Dios",
    "localidad": "Jalpan (a ~3 km)",
    "descripcion": "Cueva larga que sigue el curso del río que alimenta la presa; semiabierta, con caídas de agua y pozas color turquesa. Se puede llegar caminando por la orilla de la presa.",
    "datos_utiles": "Se recomienda ir con guía; llevar traje de baño y zapatos para agua. Costo y horario por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cueva+del+Puente+de+Dios%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-003",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Cueva",
    "nombre": "Cueva del Agua",
    "localidad": "Verde Valle",
    "descripcion": "Cueva con pozas de agua, más de seis salas y estalactitas y estalagmitas de gran tamaño (algunas de más de 25 m), con una abertura en el techo por donde entra la luz. Considerada uno de los escenarios más impresionantes de la Sierra Gorda.",
    "datos_utiles": "Acceso por veredas en el bosque (~30 min a pie desde Verde Valle), de preferencia con guía. Las fuentes difieren en la distancia desde la cabecera (más de 3 h según una de ellas); verificar ruta.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.51361,
    "longitud": -99.17222,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Valle Verde (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cueva+del+Agua%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-004",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Cueva",
    "nombre": "Cueva del Diablo",
    "localidad": "Carrizal de los Sánchez",
    "descripcion": "Cueva asociada a una leyenda local que da origen a su nombre; se visita con guía local, incluso en recorridos nocturnos en cuatrimoto.",
    "datos_utiles": "A ~8 km de Jalpan. Contratar con operador turístico. Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.15905,
    "longitud": -99.46107,
    "precision_coord": "localidad",
    "fuente_coord": "Localidad Carrizal de los Sánchez (GeoNames)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cueva+del+Diablo%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-005",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Cueva",
    "nombre": "Cueva del Aguacate",
    "localidad": "Jalpan (municipio)",
    "descripcion": "Caverna de la Sierra Gorda para exploración guiada con guía profesional.",
    "datos_utiles": "Contratar con operador turístico. Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cueva+del+Aguacate%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-006",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Cueva",
    "nombre": "Cueva de la Diosa Cachum",
    "localidad": "Jalpan (municipio)",
    "descripcion": "Cueva donde el pueblo pame veneraba a Cachum, deidad madre del sol, la lluvia y las cosechas.",
    "datos_utiles": "A ~11 km de Jalpan. Exploración guiada con guía profesional. Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cueva+de+la+Diosa+Cachum%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-007",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Río",
    "nombre": "Río Jalpan y Río Santa María",
    "localidad": "Jalpan (municipio)",
    "descripcion": "Ríos de la región con paisajes serranos, paseos y actividades acuáticas en temporada.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=R%C3%ADo+Jalpan+y+R%C3%ADo+Santa+Mar%C3%ADa%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Rio_Jalpan%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Jalpan_River%2C_Quer%C3%A9taro_%2823914077944%29.jpg/1280px-Rio_Jalpan%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Jalpan_River%2C_Quer%C3%A9taro_%2823914077944%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Rio_Jalpan%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Jalpan_River%2C_Quer%C3%A9taro_%2823914077944%29.jpg/500px-Rio_Jalpan%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Jalpan_River%2C_Quer%C3%A9taro_%2823914077944%29.jpg",
        "ancho": 1280,
        "alto": 853,
        "credito": "Comisión Mexicana de Filmaciones from México D. F., México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Rio_Jalpan,_Sierra_Gorda,_Quer%C3%A9taro-_Jalpan_River,_Quer%C3%A9taro_(23914077944).jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-008",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Mirador / senderismo",
    "nombre": "Los Charcos y mirador del Río Extoraz",
    "localidad": "Los Charcos",
    "descripcion": "Comunidad de Jalpan con senderismo y observación de flora y fauna, además de miradores al Río Extoraz.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.12889,
    "longitud": -99.43167,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Los Charcos (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Los+Charcos+y+mirador+del+R%C3%ADo+Extoraz%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-009",
    "municipio": "JAL",
    "categoria": "Natural",
    "subcategoria": "Área natural protegida",
    "nombre": "Reserva de la Biosfera Sierra Gorda (porción Jalpan)",
    "localidad": "Todo el municipio",
    "descripcion": "Área natural protegida decretada en 1997, con más de 383 mil hectáreas (Conanp). Jalpan se ubica dentro de la reserva: senderismo, ciclismo de montaña, observación de aves, recorridos en cuatrimoto.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Reserva+de+la+Biosfera+Sierra+Gorda+%28porci%C3%B3n+Jalpan%29%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "ancho": 1280,
        "alto": 720,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_(M%C3%A9xico).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-010",
    "municipio": "JAL",
    "categoria": "Misión",
    "subcategoria": "Misión franciscana",
    "nombre": "Misión de Santiago de Jalpan",
    "localidad": "Jalpan (cabecera)",
    "descripcion": "Construida por los franciscanos entre 1751 y 1758; la primera de las cinco misiones fundadas por fray Junípero Serra en la Sierra Gorda. Fachada color ocre con simbolismo indígena. Patrimonio de la Humanidad (UNESCO, 2003).",
    "datos_utiles": "Frente a la plaza principal. Entrada gratuita (reportado). Horario de culto por verificar.",
    "direccion": "Frente a la plaza principal, Centro",
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.2171,
    "longitud": -99.4737,
    "precision_coord": "exacta",
    "fuente_coord": "Placa en el atrio de la Misión (HMdb 109947)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Misi%C3%B3n+de+Santiago+de+Jalpan%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Misi%C3%B3n_de_Jalpan_de_Serra_%28Quer%C3%A9taro%29.jpg/1280px-Misi%C3%B3n_de_Jalpan_de_Serra_%28Quer%C3%A9taro%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Misi%C3%B3n_de_Jalpan_de_Serra_%28Quer%C3%A9taro%29.jpg/500px-Misi%C3%B3n_de_Jalpan_de_Serra_%28Quer%C3%A9taro%29.jpg",
        "ancho": 1280,
        "alto": 1706,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_Jalpan_de_Serra_(Quer%C3%A9taro).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 1920,
        "credito": "Lucy.Orozco",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Fachada,_Mision_de_Santiago_de_Jalpan,_Jalpan,_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Misi%C3%B3n_de_Santiago_Ap%C3%B3stol%2C_Jalpan%2C_Quer%C3%A9taro_%2823915473294%29.jpg/1280px-Misi%C3%B3n_de_Santiago_Ap%C3%B3stol%2C_Jalpan%2C_Quer%C3%A9taro_%2823915473294%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Misi%C3%B3n_de_Santiago_Ap%C3%B3stol%2C_Jalpan%2C_Quer%C3%A9taro_%2823915473294%29.jpg/500px-Misi%C3%B3n_de_Santiago_Ap%C3%B3stol%2C_Jalpan%2C_Quer%C3%A9taro_%2823915473294%29.jpg",
        "ancho": 1280,
        "alto": 1920,
        "credito": "Comisión Mexicana de Filmaciones from México D. F., México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_Santiago_Ap%C3%B3stol,_Jalpan,_Quer%C3%A9taro_(23915473294).jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-011",
    "municipio": "JAL",
    "categoria": "Misión",
    "subcategoria": "Misión franciscana",
    "nombre": "Misión de Nuestra Señora de la Luz de Tancoyol",
    "localidad": "Tancoyol",
    "descripcion": "Misión franciscana de la Sierra Gorda, también parte del conjunto UNESCO, ubicada en la comunidad de Tancoyol, municipio de Jalpan.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.39905,
    "longitud": -99.3299,
    "precision_coord": "exacta",
    "fuente_coord": "Placa UNESCO de la Misión de Tancoyol (HMdb 120824)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Misi%C3%B3n+de+Nuestra+Se%C3%B1ora+de+la+Luz+de+Tancoyol%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/MissionTanyocol2.JPG/1280px-MissionTanyocol2.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/MissionTanyocol2.JPG/500px-MissionTanyocol2.JPG",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:MissionTanyocol2.JPG",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Misi%C3%B3n_de_Tancoyol.JPG/1280px-Misi%C3%B3n_de_Tancoyol.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Misi%C3%B3n_de_Tancoyol.JPG/500px-Misi%C3%B3n_de_Tancoyol.JPG",
        "ancho": 1280,
        "alto": 853,
        "credito": "Alexialef",
        "licencia": "CC BY-SA 3.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_Tancoyol.JPG",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-012",
    "municipio": "JAL",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel Los Ángeles Sierra Gorda",
    "localidad": "Jalpan (Centro)",
    "descripcion": "Hotel céntrico con alberca.",
    "datos_utiles": "Mariano Matamoros 9, Centro. Tel. 441 296 1679. Recepción 24 horas. Google: 4.0 (340 reseñas).",
    "direccion": "Mariano Matamoros 9, Centro",
    "telefono": "441 296 1679",
    "horario": "Recepción 24 horas",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4,
    "num_resenas": NumberInt(340),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel+Los+%C3%81ngeles+Sierra+Gorda%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-013",
    "municipio": "JAL",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hacienda Jalpan",
    "localidad": "Jalpan (Centro)",
    "descripcion": "Hotel con jardín, alberca y restaurante, frente a la plaza principal.",
    "datos_utiles": "Fray Junípero Serra s/n, Centro. Tel. 441 277 7267. Google: 4.5 (22 reseñas).",
    "direccion": "Fray Junípero Serra s/n, Centro",
    "telefono": "441 277 7267",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.5,
    "num_resenas": NumberInt(22),
    "latitud": 21.2175,
    "longitud": -99.4735,
    "precision_coord": "aproximada",
    "fuente_coord": "Jardín principal, entre la Misión y el Museo (HMdb)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hacienda+Jalpan%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-014",
    "municipio": "JAL",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel y Restaurante Villas del Sol",
    "localidad": "Salida de Jalpan (carr. a Xilitla)",
    "descripcion": "Hotel con alberca y restaurante.",
    "datos_utiles": "Carretera San Juan del Río–Xilitla, salida de Jalpan. Tel. 441 107 5551. Recepción 24 horas. Google: 4.2 (275 reseñas).",
    "direccion": "Carretera San Juan del Río–Xilitla, salida de Jalpan",
    "telefono": "441 107 5551",
    "horario": "Recepción 24 horas",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.2,
    "num_resenas": NumberInt(275),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel+y+Restaurante+Villas+del+Sol%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-015",
    "municipio": "JAL",
    "categoria": "Hotelería",
    "subcategoria": "Glamping",
    "nombre": "Río Hotel & Glamping",
    "localidad": "Col. Ortigas",
    "descripcion": "Habitaciones tipo glamping junto a un río y estanque; con aire acondicionado.",
    "datos_utiles": "Morelos, col. Ortigas. Tel. 441 152 0354. Google: 4.3 (71 reseñas).",
    "direccion": "Morelos, col. Ortigas",
    "telefono": "441 152 0354",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.3,
    "num_resenas": NumberInt(71),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=R%C3%ADo+Hotel+%26+Glamping%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-016",
    "municipio": "JAL",
    "categoria": "Hotelería",
    "subcategoria": "Alojamiento",
    "nombre": "Kali Secreto",
    "localidad": "El Panteón",
    "descripcion": "Alojamiento con alberca y check-in autónomo.",
    "datos_utiles": "Camino a La Presa, El Panteón. Tel. 441 110 0807. Google: 4.6 (74 reseñas).",
    "direccion": "Camino a La Presa, El Panteón",
    "telefono": "441 110 0807",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.6,
    "num_resenas": NumberInt(74),
    "latitud": 21.206779,
    "longitud": -99.473811,
    "precision_coord": "localidad",
    "fuente_coord": "Presa Jalpan / El Panteón (Sygic Travel)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Kali+Secreto%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-017",
    "municipio": "JAL",
    "categoria": "Hotelería",
    "subcategoria": "Cabañas",
    "nombre": "Cabañas de Sierra Gorda Ecotours",
    "localidad": "El Panteón (La Presa)",
    "descripcion": "Cabañas y hospedaje rural de la operadora de ecoturismo.",
    "datos_utiles": "La Presa s/n, El Panteón. Tel. 729 547 7776. Diario 9:00–20:00. Google: 4.6 (97 reseñas).",
    "direccion": "La Presa s/n, El Panteón",
    "telefono": "729 547 7776",
    "horario": "Diario 9:00–20:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.6,
    "num_resenas": NumberInt(97),
    "latitud": 21.206779,
    "longitud": -99.473811,
    "precision_coord": "localidad",
    "fuente_coord": "Presa Jalpan / El Panteón (Sygic Travel)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Caba%C3%B1as+de+Sierra+Gorda+Ecotours%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-018",
    "municipio": "JAL",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "La Terraza Hotel",
    "localidad": "Jalpan (carretera federal 120, km 183)",
    "descripcion": "Hotel 3★ con jardín, terraza, cafetería, alberca (con chapoteadero), restaurante de cocina mexicana, WiFi, aire acondicionado y agua embotellada. Algunas reseñas lo ubican fuera del centro y señalan áreas de mejora en limpieza de la alberca.",
    "datos_utiles": "A ~4 km de la Misión de Jalpan (6 min en auto). C.P. 76340. Teléfono y horario por verificar.",
    "direccion": "Carretera federal 120, km 183, C.P. 76340",
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=La+Terraza+Hotel%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-019",
    "municipio": "JAL",
    "categoria": "Restaurante",
    "subcategoria": "Restaurante",
    "nombre": "La Casita de Alex",
    "localidad": "Jalpan (Col. Solidaridad)",
    "descripcion": "Cocina mexicana y mariscos, con terraza y vista a la sierra; destaca el molcajete.",
    "datos_utiles": "Calle Sonora, col. Solidaridad. Tel. 441 101 6583. Diario 9:00–22:00. Google: 4.7 (527 reseñas).",
    "direccion": "Calle Sonora, col. Solidaridad",
    "telefono": "441 101 6583",
    "horario": "Diario 9:00–22:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.7,
    "num_resenas": NumberInt(527),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=La+Casita+de+Alex%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-020",
    "municipio": "JAL",
    "categoria": "Restaurante",
    "subcategoria": "Restaurante",
    "nombre": "Comedor Meztli",
    "localidad": "Jalpan (carretera federal km 3+400)",
    "descripcion": "Cocina regional en un jardín.",
    "datos_utiles": "Tel. 441 137 1228. Mié–vie 13:00–21:00; dom 12:00–19:00; cerrado lun, mar y sáb. Google: 4.8 (154 reseñas).",
    "direccion": "Carretera federal km 3+400",
    "telefono": "441 137 1228",
    "horario": "Mié–vie 13:00–21:00; dom 12:00–19:00; cerrado lun, mar y sáb",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.8,
    "num_resenas": NumberInt(154),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Comedor+Meztli%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-021",
    "municipio": "JAL",
    "categoria": "Restaurante",
    "subcategoria": "Restaurante",
    "nombre": "La Parrilla",
    "localidad": "Jalpan (carr. San Juan del Río–Xilitla km 183)",
    "descripcion": "Cortes, mariscos y platillos mexicanos.",
    "datos_utiles": "Tel. 441 110 3376. Lun–sáb 8:00–20:00; dom 8:00–18:30. Google: 4.6 (62 reseñas).",
    "direccion": null,
    "telefono": "441 110 3376",
    "horario": "Lun–sáb 8:00–20:00; dom 8:00–18:30",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.6,
    "num_resenas": NumberInt(62),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=La+Parrilla%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-022",
    "municipio": "JAL",
    "categoria": "Restaurante",
    "subcategoria": "Restaurante",
    "nombre": "Tapanco's Restaurant",
    "localidad": "Arroyo de las Cañas",
    "descripcion": "Comida mexicana.",
    "datos_utiles": "Carretera Jalpan–Río Verde km 2. Tel. 441 212 8269. Lun–sáb 8:00–20:00; dom 8:00–19:00. Google: 4.6 (282 reseñas; opiniones variadas).",
    "direccion": "Carretera Jalpan–Río Verde km 2",
    "telefono": "441 212 8269",
    "horario": "Lun–sáb 8:00–20:00; dom 8:00–19:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.6,
    "num_resenas": NumberInt(282),
    "latitud": 21.23167,
    "longitud": -99.47972,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Arroyo de las Cañas (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Tapanco%27s+Restaurant%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-023",
    "municipio": "JAL",
    "categoria": "Restaurante",
    "subcategoria": "Restaurante / bar",
    "nombre": "El Comandante Restaurante",
    "localidad": "Jalpan (col. San Francisco)",
    "descripcion": "Pizzas, hamburguesas, desayunos y bar.",
    "datos_utiles": "Justo Sierra, col. San Francisco. Tel. 441 105 2651. Lun–vie 8:30–23:00; sáb y dom 15:00–23:00. Google: 4.6 (41 reseñas).",
    "direccion": "Justo Sierra, col. San Francisco",
    "telefono": "441 105 2651",
    "horario": "Lun–vie 8:30–23:00; sáb y dom 15:00–23:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.6,
    "num_resenas": NumberInt(41),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=El+Comandante+Restaurante%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-024",
    "municipio": "JAL",
    "categoria": "Restaurante",
    "subcategoria": "Restaurante",
    "nombre": "Restaurante Villas del Sol",
    "localidad": "Salida de Jalpan (carr. a Xilitla)",
    "descripcion": "Restaurante dentro del hotel del mismo nombre.",
    "datos_utiles": "Tel. 441 107 5551.",
    "direccion": "Carretera San Juan del Río–Xilitla, salida de Jalpan",
    "telefono": "441 107 5551",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Restaurante+Villas+del+Sol%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-025",
    "municipio": "JAL",
    "categoria": "Prestador de servicios",
    "subcategoria": "Agencia de viajes",
    "nombre": "Aventúrate Sierra Gorda",
    "localidad": "Jalpan (Centro)",
    "descripcion": "Agencia y centro de información turística; tours a Cuatro Palos, Puente de Dios y Cascada Chuveje, con transporte.",
    "datos_utiles": "Independencia s/n, Centro. Tel. 441 103 3129. Diario 9:00–17:00. Google: 4.7 (39 reseñas).",
    "direccion": "Independencia s/n, Centro",
    "telefono": "441 103 3129",
    "horario": "Diario 9:00–17:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.7,
    "num_resenas": NumberInt(39),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Avent%C3%BArate+Sierra+Gorda%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-026",
    "municipio": "JAL",
    "categoria": "Prestador de servicios",
    "subcategoria": "Operadora de ecoturismo",
    "nombre": "Sierra Gorda Ecotours",
    "localidad": "El Panteón (La Presa)",
    "descripcion": "Operadora de ecoturismo con tours de uno a cuatro días y cabañas; apoya a comunidades locales y a la conservación.",
    "datos_utiles": "La Presa s/n, El Panteón. Tel. 729 547 7776. Diario 9:00–20:00. Google: 4.6 (97 reseñas).",
    "direccion": "La Presa s/n, El Panteón",
    "telefono": "729 547 7776",
    "horario": "Diario 9:00–20:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.6,
    "num_resenas": NumberInt(97),
    "latitud": 21.206779,
    "longitud": -99.473811,
    "precision_coord": "localidad",
    "fuente_coord": "Presa Jalpan / El Panteón (Sygic Travel)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Sierra+Gorda+Ecotours%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-027",
    "municipio": "JAL",
    "categoria": "Prestador de servicios",
    "subcategoria": "Tour operadora",
    "nombre": "Corazón de la Sierra Tour Operadora",
    "localidad": "Jalpan (Centro)",
    "descripcion": "Tours guiados a Cuatro Palos, Chuveje y otros sitios.",
    "datos_utiles": "Miguel Hidalgo, Centro. Tel. 442 283 6467. Diario 9:00–17:00. Google: 5.0 (2 reseñas).",
    "direccion": "Miguel Hidalgo, Centro",
    "telefono": "442 283 6467",
    "horario": "Diario 9:00–17:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 5,
    "num_resenas": NumberInt(2),
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Coraz%C3%B3n+de+la+Sierra+Tour+Operadora%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-028",
    "municipio": "JAL",
    "categoria": "Prestador de servicios",
    "subcategoria": "Actividades acuáticas",
    "nombre": "Tripee Sierra Gorda",
    "localidad": "El Panteón (malecón de La Presa)",
    "descripcion": "Paseos en lancha y actividades en la presa.",
    "datos_utiles": "Avenida Principal La Presa, malecón. Tel. 441 212 9319. Sáb y dom 10:00–17:00. Google: 4.6 (5 reseñas).",
    "direccion": "Avenida Principal La Presa, malecón, El Panteón",
    "telefono": "441 212 9319",
    "horario": "Sáb y dom 10:00–17:00",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": 4.6,
    "num_resenas": NumberInt(5),
    "latitud": 21.206779,
    "longitud": -99.473811,
    "precision_coord": "localidad",
    "fuente_coord": "Presa Jalpan / El Panteón (Sygic Travel)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Tripee+Sierra+Gorda%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-029",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Zona arqueológica",
    "nombre": "Zona Arqueológica de Tancama",
    "localidad": "Tancama (a 13–15 km de la cabecera)",
    "descripcion": "Sitio huasteco con edificios en terrazas alrededor de tres plazas (El Mirador, Santiago y La Promesa); las fuentes reportan entre 42 y 62 estructuras. Su nombre significa “cerro de fuego” o “lugar del pedernal”. Vestigio del comercio prehispánico del cinabrio.",
    "datos_utiles": "Km 190 de la carretera Jalpan–Landa de Matamoros (desviación a Tancama). Entrada gratuita (reportado). Horario por verificar (INAH).",
    "direccion": "Km 190 de la carretera Jalpan–Landa de Matamoros (desviación a Tancama)",
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.160283,
    "longitud": -99.397133,
    "precision_coord": "exacta",
    "fuente_coord": "Placa Plaza del Mirador, Tancama (HMdb 120765)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Zona+Arqueol%C3%B3gica+de+Tancama%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Zona_Arqueol%C3%B3gica_Tancama%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Tacama_Arqueologic_Zone_%2C_Quer%C3%A9taro_%2824516055556%29.jpg/1280px-Zona_Arqueol%C3%B3gica_Tancama%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Tacama_Arqueologic_Zone_%2C_Quer%C3%A9taro_%2824516055556%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Zona_Arqueol%C3%B3gica_Tancama%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Tacama_Arqueologic_Zone_%2C_Quer%C3%A9taro_%2824516055556%29.jpg/500px-Zona_Arqueol%C3%B3gica_Tancama%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Tacama_Arqueologic_Zone_%2C_Quer%C3%A9taro_%2824516055556%29.jpg",
        "ancho": 1280,
        "alto": 850,
        "credito": "Comisión Mexicana de Filmaciones from México D. F., México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Zona_Arqueol%C3%B3gica_Tancama,_Sierra_Gorda,_Quer%C3%A9taro-_Tacama_Arqueologic_Zone_,_Quer%C3%A9taro_(24516055556).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Ruinas_de_Tancama.JPG/1280px-Ruinas_de_Tancama.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Ruinas_de_Tancama.JPG/500px-Ruinas_de_Tancama.JPG",
        "ancho": 1280,
        "alto": 960,
        "credito": "Andreadcv",
        "licencia": "CC BY-SA 3.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Ruinas_de_Tancama.JPG",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Tancama.JPG/1280px-Tancama.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Tancama.JPG/500px-Tancama.JPG",
        "ancho": 1280,
        "alto": 850,
        "credito": "Heimlich",
        "licencia": "CC BY-SA 3.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Tancama.JPG",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-030",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Museo",
    "nombre": "Museo Histórico de la Sierra Gorda",
    "localidad": "Jalpan (Centro)",
    "descripcion": "Edificio de 1576 (antiguo fuerte y prisión); museo desde 1991 con ocho salas: historia regional, misiones franciscanas, Reserva de la Biosfera y cultura pame.",
    "datos_utiles": "Fray Junípero Serra No. 1, Centro, a un costado de la plaza principal. Entrada gratuita. Mar–dom, aprox. 9:00–15:00 (las fuentes varían); cierra lunes.",
    "direccion": "Fray Junípero Serra No. 1, Centro (a un costado de la plaza principal)",
    "telefono": null,
    "horario": "Mar–dom, aprox. 9:00–15:00 (cierra lunes; las fuentes varían)",
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.21805,
    "longitud": -99.4737,
    "precision_coord": "exacta",
    "fuente_coord": "Placa del Museo Histórico (HMdb / Historical Marker Project)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Museo+Hist%C3%B3rico+de+la+Sierra+Gorda%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Museo_Historico_de_la_Sierra_Gorda%2C_Jalpan..jpg/1280px-Museo_Historico_de_la_Sierra_Gorda%2C_Jalpan..jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Museo_Historico_de_la_Sierra_Gorda%2C_Jalpan..jpg/500px-Museo_Historico_de_la_Sierra_Gorda%2C_Jalpan..jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Elias Padilla",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Museo_Historico_de_la_Sierra_Gorda,_Jalpan..jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Fachada_Museo_Historico_de_la_Sierra_Gorda.jpg/1280px-Fachada_Museo_Historico_de_la_Sierra_Gorda.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Fachada_Museo_Historico_de_la_Sierra_Gorda.jpg/500px-Fachada_Museo_Historico_de_la_Sierra_Gorda.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "A01376748 Eric",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Fachada_Museo_Historico_de_la_Sierra_Gorda.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-031",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Centro histórico",
    "nombre": "Plaza principal y centro histórico",
    "localidad": "Jalpan (cabecera)",
    "descripcion": "Plaza rodeada de edificios históricos, como el antiguo edificio de correos, y de la misión. Punto de partida de los recorridos.",
    "datos_utiles": "Acceso libre.",
    "direccion": null,
    "telefono": null,
    "horario": "Acceso libre",
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.2175,
    "longitud": -99.4735,
    "precision_coord": "aproximada",
    "fuente_coord": "Jardín principal, entre la Misión y el Museo (HMdb)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Plaza+principal+y+centro+hist%C3%B3rico%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Quiosco_Jalpan_de_Serra.jpg",
        "miniatura": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Quiosco_Jalpan_de_Serra.jpg",
        "ancho": 768,
        "alto": 1024,
        "credito": "Pau Carrillo",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Quiosco_Jalpan_de_Serra.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/FrailePlazaJalpan3.JPG/1280px-FrailePlazaJalpan3.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/FrailePlazaJalpan3.JPG/500px-FrailePlazaJalpan3.JPG",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:FrailePlazaJalpan3.JPG",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-032",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Ruta turística",
    "nombre": "Ruta de las Misiones Franciscanas",
    "localidad": "Jalpan y municipios vecinos",
    "descripcion": "Circuito de las cinco misiones: Jalpan, Landa de Matamoros, Concá, Tilaco y Tancoyol. Existen rutas culturales guiadas que incluyen Misión Jalpan, Concá y Tancama.",
    "datos_utiles": "Contratar con los operadores turísticos de este inventario. Patrimonio de la Humanidad (UNESCO, 2003).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Ruta+de+las+Misiones+Franciscanas%2C+Jalpan+de+Serra%2C+Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Fachada%2C_Mision_de_Santiago_de_Jalpan%2C_Jalpan%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 1920,
        "credito": "Lucy.Orozco",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Fachada,_Mision_de_Santiago_de_Jalpan,_Jalpan,_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-033",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Información general",
    "nombre": "Declaratoria de Pueblo Mágico",
    "localidad": "Jalpan (cabecera)",
    "descripcion": "Jalpan de Serra pertenece al programa Pueblos Mágicos desde 2010.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/OverlookJalpanQRO3.JPG/1280px-OverlookJalpanQRO3.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/OverlookJalpanQRO3.JPG/500px-OverlookJalpanQRO3.JPG",
        "ancho": 1280,
        "alto": 857,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:OverlookJalpanQRO3.JPG",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-034",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Fiesta / evento",
    "nombre": "Fiesta de San Francisco de Asís",
    "localidad": "Jalpan",
    "descripcion": "Festividad que se celebra cada 4 de octubre (registrada por Sectur).",
    "datos_utiles": "Anual. Fecha fija: 4 de octubre.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-035",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Fiesta / evento",
    "nombre": "Fiesta del Santo Niño de Jalpan",
    "localidad": "Jalpan",
    "descripcion": "Festividad que se celebra cada 6 de enero.",
    "datos_utiles": "Anual. Fecha fija: 6 de enero.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-036",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Fiesta / evento",
    "nombre": "Fiesta patronal de Santiago Apóstol",
    "localidad": "Jalpan",
    "descripcion": "Fiesta en honor al santo patrono, el 25 de julio.",
    "datos_utiles": "Anual; fecha por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-037",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Gastronomía",
    "nombre": "Gastronomía regional",
    "localidad": "Jalpan y comunidades",
    "descripcion": "Tacos de cecina enchilada, barbacoa, chicharrón prensado, queso de bola y atoles de maíz de teja y de guayabilla.",
    "datos_utiles": "Con restaurantes y fondas locales.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-038",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Artesanía",
    "nombre": "Artesanías",
    "localidad": "Jalpan (Centro)",
    "descripcion": "Productos artesanales de la región; cada comunidad del municipio tiene su especialidad.",
    "datos_utiles": "Se adquieren en el centro de Jalpan. Puntos de venta por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Artesanias_Jalpan_de_Serra.jpg/1280px-Artesanias_Jalpan_de_Serra.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Artesanias_Jalpan_de_Serra.jpg/500px-Artesanias_Jalpan_de_Serra.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "A01337320Rosa",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Artesanias_Jalpan_de_Serra.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-039",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Cómo llegar",
    "nombre": "Cómo llegar a Jalpan",
    "localidad": "Jalpan (cabecera)",
    "descripcion": "Desde la Terminal de Autobuses de Querétaro hay corridas diarias a Jalpan (3 a 4 horas). En auto, por la carretera federal 120 San Juan del Río–Xilitla.",
    "datos_utiles": "Aeropuerto Intercontinental de Querétaro a ~178 km.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Carretera_Jalpan_de_Serra%2C_QRO_%2C_M%C3%A9xico.jpg/1280px-Carretera_Jalpan_de_Serra%2C_QRO_%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Carretera_Jalpan_de_Serra%2C_QRO_%2C_M%C3%A9xico.jpg/500px-Carretera_Jalpan_de_Serra%2C_QRO_%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 368,
        "credito": "Renata Frias",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Carretera_Jalpan_de_Serra,_QRO_,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "JAL-040",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Senderismo",
    "nombre": "Ruta del Pulque",
    "localidad": "Laguna de Pitzquintla, Mohonera, Manzanillos y Moctezumas",
    "descripcion": "Caminata por los paisajes de la Laguna de Pitzquintla, Mohonera, Manzanillos y Moctezumas, con demostración del raspado tradicional del maguey y la extracción del aguamiel. Termina con una degustación al aire libre de platillos típicos y de temporada, preparados con productos cosechados por las propias familias anfitrionas.",
    "datos_utiles": "Senderismo. Distancia: de 5 a 20 km. Duración: de 3 a 8 horas. Dificultad: de 1 a 4 estrellas de 5, con recorridos adaptables a todos los niveles. Material: calzado y ropa adecuados, hidratación y snacks. Incluye degustación.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": "Catálogo Turismo Comunitario 2026",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Pitzquintla%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-041",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Ciclismo de montaña y senderismo",
    "nombre": "Ruta Pachol",
    "localidad": "Tancama y San Vicente (El Embocadero, Rincón de Tancama)",
    "descripcion": "Recorrido a pie o en bicicleta por un camino viejo hacia la Zona Arqueológica de Tancama, pasando por comunidades como El Embocadero y Rincón de Tancama. Se observa la elaboración artesanal de los pacholes y se come una degustación de sopes y tostadas de comida tradicional. Puede iniciar en Tancama o en San Vicente.",
    "datos_utiles": "Ciclismo de montaña y senderismo. Distancias: de 10 a 20 km y de 30 a 40 km, según la modalidad. Duración: de 3 a 5 horas. Dificultad: principiante a intermedio. Material: bicicleta en buen estado, casco, calzado y ropa adecuados, hidratación. Incluye degustación.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": "Catálogo Turismo Comunitario 2026",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Zona%20Arqueol%C3%B3gica%20de%20Tancama",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-042",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Senderismo",
    "nombre": "Ruta Tének",
    "localidad": "La Cercada",
    "descripcion": "Camino por un bosque templado de encinos y quirambales hasta La Cercada, la única comunidad tének del municipio, a la que solo se llega caminando. Los habitantes comparten su comida tradicional (como el bolim), sus saberes de medicina tradicional, sus bordados tének y su lengua indígena.",
    "datos_utiles": "Senderismo. Distancia: 10 km. Duración: de 3 a 10 horas, de 1 a 2 días. Dificultad: de 3 a 5 estrellas de 5. Acceso solo a pie. Material: calzado y ropa adecuados, hidratación y snacks.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.4925,
    "longitud": -99.14917,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad La Cercada (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=La%20Cercada%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-043",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Senderismo",
    "nombre": "Ruta Xi’iui (La Palma / La Misión)",
    "localidad": "Los Jasso o Tancoyol hasta el Río Santa María",
    "descripcion": "Travesía de nivel avanzado de dos días, desde Los Jasso o Tancoyol hasta el Río Santa María, donde se puede nadar en aguas turquesa y acampar a la orilla del río. Incluye la práctica del tejido artesanal en palma con familias de Los Jasso, Las Nuevas Flores o Rincón de Tancoyol.",
    "datos_utiles": "Senderismo. Distancia: 20 km. Duración: de 8 a 14 horas, de 1 a 2 días. Dificultad: avanzada (de 4 a 5 estrellas de 5). Incluye acampar junto al río. Material: calzado y ropa adecuados, hidratación, comida y snacks.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": "Catálogo Turismo Comunitario 2026",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Tancoyol%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-044",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Senderismo",
    "nombre": "Ruta del Barro",
    "localidad": "Soledad de Guadalupe",
    "descripcion": "Inmersión en la artesanía del barro en Soledad de Guadalupe: se conoce el proceso completo de elaboración, se caminan los senderos del pueblo y se disfruta de gastronomía tradicional, conviviendo con las familias que han heredado este oficio. Pensada para todo público.",
    "datos_utiles": "Senderismo. Distancia: 5 km. Duración: de 5 a 8 horas según la ficha del catálogo (el texto menciona una jornada de diez horas; verificar). Dificultad: para todo público. Material: calzado y ropa adecuados, hidratación y snacks.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.34833,
    "longitud": -99.26556,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Soledad de Guadalupe (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Soledad%20de%20Guadalupe%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-045",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Senderismo",
    "nombre": "Ruta Herbolaria",
    "localidad": "Carrizal de los Sánchez o El Fraile",
    "descripcion": "Caminata que combina senderismo con el arte de la medicina tradicional. Puede hacerse en Carrizal de los Sánchez con Doña Vale o en El Fraile con Theotl Meztly. Se aprende a elaborar remedios naturales y se cierra con una degustación de platillos típicos de la región.",
    "datos_utiles": "Senderismo. Distancia: de 5 a 10 km. Duración: de 3 a 8 horas. Dificultad: de 2 a 4 estrellas de 5. Material: calzado y ropa adecuados, hidratación y snacks. Incluye degustación.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.15905,
    "longitud": -99.46107,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Carrizal de los Sánchez (GeoNames)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Carrizal%20de%20los%20S%C3%A1nchez%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-046",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Ciclismo de montaña y senderismo",
    "nombre": "Ruta del Agua",
    "localidad": "Purísima de Arista y Jalpan de Serra",
    "descripcion": "Travesía de nivel intermedio por los paisajes de Purísima de Arista y Jalpan de Serra. Incluye un picnic en el paraje El Sabinal, la visita a las ruinas de la Exhacienda San Francisco en El Rayo y gastronomía local. El recorrido completo es de unos 15 km.",
    "datos_utiles": "Ciclismo de montaña y senderismo. Distancia: de 5 a 15 km. Duración: de 3 a 8 horas. Dificultad: intermedia. Material: bicicleta en buen estado, casco, calzado y ropa adecuados, hidratación.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": "Catálogo Turismo Comunitario 2026",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Pur%C3%ADsima%20de%20Arista%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-047",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Circuito",
    "nombre": "Circuito El Madroño",
    "localidad": "El Madroño",
    "descripcion": "Circuito en la comunidad de El Madroño, a más de 1,200 msnm, con clima agradable casi todo el año, por lo que se puede hacer en cualquier mes. Permite senderismo, observación de aves y un paseo por un bosque de liquidámbar y encino, con alimentos preparados con productos de temporada.",
    "datos_utiles": "Senderismo. Distancia: de 5 a 10 km (circuito). Duración: de 3 a 8 horas. Altitud: más de 1,200 msnm. Material: calzado y ropa adecuados, hidratación y snacks. Incluye alimentos de temporada.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": "Catálogo Turismo Comunitario 2026",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=El%20Madro%C3%B1o%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-048",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Circuito",
    "nombre": "Circuito Puerto de Ánimas",
    "localidad": "Presa Jalpan / Misión de Santiago de Jalpan",
    "descripcion": "El circuito más cercano a la cabecera municipal: sale de la Presa Jalpan o de la Misión de Santiago Apóstol, en el centro histórico. Son unos 10 km de sendero y camino ancho. A la mitad se come un platillo tradicional en Puerto de Ánimas con Doña Raque, o un picnic al aire libre.",
    "datos_utiles": "Senderismo. Distancia: de 5 a 10 km. Duración: de 3 a 8 horas. Dificultad: de 2 a 4 estrellas de 5. Material: calzado y ropa adecuados, hidratación y snacks. Incluye comida tradicional o picnic.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.21667,
    "longitud": -99.4725,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Jalpan de Serra (Wikipedia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Presa%20Jalpan",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-049",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Mirador",
    "nombre": "Mirador de la Peña Blanca",
    "localidad": "San Juan de los Durán",
    "descripcion": "Jornada en San Juan de los Durán con senderismo por bosques de pino y encino y exploración de cuevas. Incluye desayuno y comida tradicional, observación de flora y fauna e identificación de hongos en temporada de lluvias. Nivel intermedio a avanzado.",
    "datos_utiles": "Senderismo. Distancia: 8 km según la ficha (el texto menciona 7 km). Duración: de 3 a 6 horas según la ficha (el texto describe una jornada de 14 horas); verificar. Dificultad: intermedia a avanzada. Material: calzado y ropa adecuados, hidratación y snacks.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.46778,
    "longitud": -99.17917,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Juan de los Durán (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=San%20Juan%20de%20los%20Dur%C3%A1n%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-050",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Mirador",
    "nombre": "Mirador Los Charcos",
    "localidad": "Los Charcos",
    "descripcion": "Sendero de al menos 6 km con varios miradores, entre madroños y encinos cubiertos de heno. Termina en el mirador de Los Charcos, ideal para ver el amanecer o el atardecer con el Río Extoraz al fondo, que marca la división entre Jalpan de Serra y San Joaquín. Al regresar se come un platillo tradicional preparado por la gente local.",
    "datos_utiles": "Senderismo. Distancia: de 6 a 20 km. Duración: de 2 a 20 horas. Material: calzado y ropa adecuados, hidratación y snacks. Incluye comida tradicional.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.12889,
    "longitud": -99.43167,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Los Charcos (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Los%20Charcos%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-051",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Experiencia comunitaria",
    "nombre": "Experiencia Granja El Higuerón",
    "localidad": "Jalpan de Serra (comunidad por confirmar)",
    "descripcion": "Proyecto de turismo sustentable para pausar el ritmo diario y conocer la vida de campo: hospedaje, cuidado de animales, alimentos frescos directo de la granja y producción local.",
    "datos_utiles": "Granja sustentable. Distancia: 5 km. Duración: de 3 a 5 horas. Dificultad: de 1 a 2 estrellas de 5. Material: calzado y ropa adecuados, hidratación y snacks. Ofrece hospedaje.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": "Catálogo Turismo Comunitario 2026",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Granja%20El%20Higuer%C3%B3n%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-052",
    "municipio": "JAL",
    "categoria": "Ruta turística",
    "subcategoria": "Experiencia comunitaria",
    "nombre": "Experiencia Apiario Flores del Fraile",
    "localidad": "El Fraile",
    "descripcion": "Visita a un apiario con plática de introducción sobre la organización de la colmena y la importancia de las abejas. Cada visitante recibe equipo de protección, se usa el ahumador tradicional con hojas secas y se participa en la cosecha de miel o cera.",
    "datos_utiles": "Apicultura. Duración: de 3 a 5 horas. Dificultad: de 1 a 2 estrellas de 5. Equipo de protección incluido. Material: calzado y ropa adecuados, hidratación y snacks.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.24694,
    "longitud": -99.50528,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad El Fraile (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=El%20Fraile%2C%20Jalpan%20de%20Serra",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "JAL-053",
    "municipio": "JAL",
    "categoria": "Otro",
    "subcategoria": "Recomendaciones",
    "nombre": "Turismo responsable en la Reserva de la Biosfera",
    "localidad": "Todo el municipio",
    "descripcion": "La Reserva de la Biosfera Sierra Gorda es un Área Natural Protegida federal decretada el 19 de mayo de 1997. El catálogo pide contratar guías acreditados por la CONANP, respetar el aforo y las indicaciones del personal y de los dueños del territorio, y adquirir el brazalete de la conservación, que contribuye al pago de derechos por el uso de los servicios ecosistémicos de la Reserva.",
    "datos_utiles": "Aplica a todas las rutas del catálogo de turismo comunitario 2026. Para contactar a los guías, el catálogo remite a códigos QR (los contactos no vienen en el texto).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": "Catálogo Turismo Comunitario 2026",
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "ancho": 1280,
        "alto": 720,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_(M%C3%A9xico).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "LAN-001",
    "municipio": "LAN",
    "categoria": "Misión",
    "subcategoria": "Misión franciscana",
    "nombre": "Misión de Santa María del Agua de Landa",
    "localidad": "Landa (cabecera)",
    "descripcion": "Misión franciscana dedicada a la Purísima Concepción, parte del conjunto Patrimonio de la Humanidad (UNESCO, 2003). Su portada de barroco mestizo es considerada la de acabados más finos de las cinco, con figuras como sirenas de rasgos indígenas.",
    "datos_utiles": "A ~21 km de Jalpan sobre la carretera federal 120. Horario de visita por verificar.",
    "direccion": "Carretera federal 120, Landa de Matamoros",
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.1847,
    "longitud": -99.3197,
    "precision_coord": "localidad",
    "fuente_coord": "Cabecera municipal (aprox.)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Misi%C3%B3n%20de%20Landa%2C%20Landa%20de%20Matamoros%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Elisa.saga",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_Landa_de_Matamoros,_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Misi%C3%B3n_Santa_Mar%C3%ADa-_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg/1280px-Misi%C3%B3n_Santa_Mar%C3%ADa-_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Misi%C3%B3n_Santa_Mar%C3%ADa-_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg/500px-Misi%C3%B3n_Santa_Mar%C3%ADa-_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg",
        "ancho": 1280,
        "alto": 720,
        "credito": "A01209888-jmtoral",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_Santa_Mar%C3%ADa-_Landa_de_Matamoros,_Quer%C3%A9taro.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "LAN-002",
    "municipio": "LAN",
    "categoria": "Misión",
    "subcategoria": "Misión franciscana",
    "nombre": "Misión de San Francisco del Valle de Tilaco",
    "localidad": "Tilaco",
    "descripcion": "Misión franciscana del siglo XVIII levantada bajo la dirección de fray Junípero Serra; parte del conjunto UNESCO (2003). Rodeada de vegetación serrana.",
    "datos_utiles": "En la comunidad de Tilaco. Horario por verificar. Junto a ella se encuentra el Museo Comunitario de Tilaco.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.16489,
    "longitud": -99.19358,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Tilaco (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Misi%C3%B3n%20de%20Tilaco%2C%20Landa%20de%20Matamoros%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Misi%C3%B3n_Tilaco%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824516058316%29.jpg/1280px-Misi%C3%B3n_Tilaco%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824516058316%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Misi%C3%B3n_Tilaco%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824516058316%29.jpg/500px-Misi%C3%B3n_Tilaco%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824516058316%29.jpg",
        "ancho": 1280,
        "alto": 853,
        "credito": "Comisión Mexicana de Filmaciones from México D. F., México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_Tilaco,_Sierra_Gorda,_Quer%C3%A9taro_(24516058316).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Misi%C3%B3n_de_San_Francisco_de_As%C3%ADs_del_Valle_de_Tilaco.jpg",
        "miniatura": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Misi%C3%B3n_de_San_Francisco_de_As%C3%ADs_del_Valle_de_Tilaco.jpg",
        "ancho": 1000,
        "alto": 633,
        "credito": "Asomarte",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_San_Francisco_de_As%C3%ADs_del_Valle_de_Tilaco.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Mision_de_Tilaco_desde_Acceso.jpg",
        "miniatura": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Mision_de_Tilaco_desde_Acceso.jpg",
        "ancho": 540,
        "alto": 960,
        "credito": "Nathanael7840",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Mision_de_Tilaco_desde_Acceso.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "LAN-003",
    "municipio": "LAN",
    "categoria": "Natural",
    "subcategoria": "Sitio paleontológico",
    "nombre": "Fósiles marinos de El Madroño",
    "localidad": "El Madroño",
    "descripcion": "Sitio paleontológico con fósiles marinos de unos 100 millones de años (Cretácico): rudistas, caracoles, almejas y restos de amonites. Su suelo rojizo recuerda la superficie de Marte; está rodeado de bosque de madroños.",
    "datos_utiles": "Llevar ropa que se pueda ensuciar (el suelo rojo mancha). Visitar con guía local. Costo y horario por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.28684,
    "longitud": -99.1405,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad El Madroño (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=El%20Madro%C3%B1o%2C%20Landa%20de%20Matamoros%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Qro%29.jpg/1280px-F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Qro%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Qro%29.jpg/500px-F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Qro%29.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:F%C3%B3siles_marinos_(El_Madro%C3%B1o,_Landa_de_Matamoros,_Qro).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Quer%C3%A9taro%29.jpg/1280px-F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Quer%C3%A9taro%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Quer%C3%A9taro%29.jpg/500px-F%C3%B3siles_marinos_%28El_Madro%C3%B1o%2C_Landa_de_Matamoros%2C_Quer%C3%A9taro%29.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:F%C3%B3siles_marinos_(El_Madro%C3%B1o,_Landa_de_Matamoros,_Quer%C3%A9taro).jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "LAN-004",
    "municipio": "LAN",
    "categoria": "Natural",
    "subcategoria": "Río / senderismo",
    "nombre": "Río Verdito",
    "localidad": "Landa (municipio)",
    "descripcion": "Paraje natural para senderismo, campismo y observación de la biodiversidad local.",
    "datos_utiles": "Por verificar acceso y servicios.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=R%C3%ADo%20Verdito%2C%20Landa%20de%20Matamoros%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "LAN-005",
    "municipio": "LAN",
    "categoria": "Natural",
    "subcategoria": "Bosque / senderismo",
    "nombre": "Agua Zarca",
    "localidad": "Agua Zarca",
    "descripcion": "Microrregión de bosque y montaña con paisajes para caminar, acampar y observar flora y fauna; zona productora de café.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.21806,
    "longitud": -99.09472,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Agua Zarca (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Agua%20Zarca%2C%20Landa%20de%20Matamoros%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "LAN-006",
    "municipio": "LAN",
    "categoria": "Natural",
    "subcategoria": "Área natural protegida",
    "nombre": "Reserva de la Biosfera Sierra Gorda (porción Landa)",
    "localidad": "Todo el municipio",
    "descripcion": "Landa de Matamoros forma parte de la Reserva de la Biosfera Sierra Gorda (decretada en 1997), con climas que van de semicálido a templado.",
    "datos_utiles": "Contratar guías acreditados y adquirir el brazalete de la conservación.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg",
        "ancho": 1280,
        "alto": 720,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_(M%C3%A9xico).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Reserva_de_la_Biosfera_Sierra_Gorda_-_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "LAN-007",
    "municipio": "LAN",
    "categoria": "Otro",
    "subcategoria": "Museo",
    "nombre": "Museo Comunitario de Tilaco",
    "localidad": "Tilaco",
    "descripcion": "Museo comunitario con fotografías y documentos históricos de la región, además de herramientas de trabajo agrícola de otras épocas.",
    "datos_utiles": "Junto a la Misión de Tilaco. Horario por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.16489,
    "longitud": -99.19358,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Tilaco (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Museo%20Comunitario%20Tilaco%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/EntranceCommMusTilaco.JPG/1280px-EntranceCommMusTilaco.JPG",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/EntranceCommMusTilaco.JPG/500px-EntranceCommMusTilaco.JPG",
        "ancho": 1280,
        "alto": 1912,
        "credito": "AlejandroLinaresGarcia",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:EntranceCommMusTilaco.JPG",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "LAN-008",
    "municipio": "LAN",
    "categoria": "Otro",
    "subcategoria": "Museo",
    "nombre": "Museo Comunitario de Agua Zarca",
    "localidad": "Agua Zarca",
    "descripcion": "Museo comunitario con fotografías, documentos e implementos agrícolas que cuentan la historia de la región.",
    "datos_utiles": "Horario por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.21806,
    "longitud": -99.09472,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Agua Zarca (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Museo%20Comunitario%20Agua%20Zarca%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "LAN-009",
    "municipio": "LAN",
    "categoria": "Otro",
    "subcategoria": "Zona arqueológica",
    "nombre": "Vestigios arqueológicos de El Lobo",
    "localidad": "El Lobo",
    "descripcion": "Zona con vestigios arqueológicos registrados en la microrregión de El Lobo.",
    "datos_utiles": "No abierta formalmente al público (por verificar con el municipio / INAH).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.29222,
    "longitud": -99.12028,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad El Lobo (OpenStreetMap)",
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "LAN-010",
    "municipio": "LAN",
    "categoria": "Otro",
    "subcategoria": "Gastronomía",
    "nombre": "Café de Agua Zarca y Neblinas",
    "localidad": "Agua Zarca y Neblinas",
    "descripcion": "Café de altura cultivado en la región. En Landa se acostumbra ofrecer café a todo visitante, a cualquier hora, como parte de una antigua costumbre.",
    "datos_utiles": "Puntos de venta por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "LAN-011",
    "municipio": "LAN",
    "categoria": "Otro",
    "subcategoria": "Ruta turística",
    "nombre": "Ruta de las Misiones (Landa y Tilaco)",
    "localidad": "Landa y Tilaco",
    "descripcion": "Landa alberga dos de las cinco misiones franciscanas de la Sierra Gorda, ambas Patrimonio de la Humanidad.",
    "datos_utiles": "Se combina con Jalpan, Tancoyol y Concá.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Misi%C3%B3n_de_Landa_de_Matamoros%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Elisa.saga",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_Landa_de_Matamoros,_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Misi%C3%B3n_de_San_Francisco_de_As%C3%ADs_del_Valle_de_Tilaco.jpg",
        "miniatura": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Misi%C3%B3n_de_San_Francisco_de_As%C3%ADs_del_Valle_de_Tilaco.jpg",
        "ancho": 1000,
        "alto": 633,
        "credito": "Asomarte",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_San_Francisco_de_As%C3%ADs_del_Valle_de_Tilaco.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "LAN-012",
    "municipio": "LAN",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Plaza Landa Hotel",
    "localidad": "Landa (Centro)",
    "descripcion": "Hotel 3★ pequeño, cercano a la Misión de Landa; WiFi y estacionamiento gratuitos y alberca.",
    "datos_utiles": "Calle Benito Juárez 2, Centro. Teléfono por verificar.",
    "direccion": "Calle Benito Juárez 2, Centro",
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.1847,
    "longitud": -99.3197,
    "precision_coord": "localidad",
    "fuente_coord": "Cabecera municipal (aprox.)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Plaza%20Landa%20Hotel%2C%20Landa%20de%20Matamoros",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "LAN-013",
    "municipio": "LAN",
    "categoria": "Prestador de servicios",
    "subcategoria": "Información turística",
    "nombre": "Dirección de Turismo de Landa de Matamoros",
    "localidad": "Landa (Centro)",
    "descripcion": "Oficina municipal de información turística.",
    "datos_utiles": "Calle Constitución s/n, Centro. Tel. 441 292 5208.",
    "direccion": "Calle Constitución s/n, Centro",
    "telefono": "441 292 5208",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.1847,
    "longitud": -99.3197,
    "precision_coord": "localidad",
    "fuente_coord": "Cabecera municipal (aprox.)",
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "LAN-014",
    "municipio": "LAN",
    "categoria": "Otro",
    "subcategoria": "Cómo llegar",
    "nombre": "Cómo llegar a Landa",
    "localidad": "Landa (cabecera)",
    "descripcion": "Por la carretera federal 120 (San Juan del Río–Xilitla), unos 21 km después de Jalpan de Serra.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Letras_de_Matamoros_en_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg/1280px-Letras_de_Matamoros_en_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Letras_de_Matamoros_en_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg/500px-Letras_de_Matamoros_en_Landa_de_Matamoros%2C_Quer%C3%A9taro.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "A01376766",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Letras_de_Matamoros_en_Landa_de_Matamoros,_Quer%C3%A9taro.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "SJO-001",
    "municipio": "SJO",
    "categoria": "Natural",
    "subcategoria": "Gruta",
    "nombre": "Grutas Los Herrera",
    "localidad": "Los Herrera (a 2.5 km del centro)",
    "descripcion": "Gruta con estalactitas y estalagmitas, descubierta en la Navidad de 1977. Tiene pasarelas, iluminación y escaleras: es la única de Querétaro acondicionada así para el turismo. Recorrido guiado, ideal para familias.",
    "datos_utiles": "Km 29 de la carretera Vizarrón–San Joaquín. Llevar zapatos cómodos y abrigo. Entrada reportada de $50 MXN con guía incluido (2026); confirmar antes de ir.",
    "direccion": "Km 29 carretera Vizarrón–San Joaquín, Los Herrera",
    "telefono": null,
    "horario": null,
    "costo": "$50 MXN con guía (reportado 2026)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.89666,
    "longitud": -99.57632,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Los Herrera (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Grutas%20Los%20Herrera%2C%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Formaciones_en_grutas_Los_Herrera.jpg/1280px-Formaciones_en_grutas_Los_Herrera.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Formaciones_en_grutas_Los_Herrera.jpg/500px-Formaciones_en_grutas_Los_Herrera.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "A01209925Christian",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Formaciones_en_grutas_Los_Herrera.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Grutas_%22Los_Herrera%22.jpg/1280px-Grutas_%22Los_Herrera%22.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Grutas_%22Los_Herrera%22.jpg/500px-Grutas_%22Los_Herrera%22.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Diego Zamorano Pulido",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Grutas_%22Los_Herrera%22.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Interior_Grutas_%22Los_Herrera%22%2C_San_Joaqu%C3%ADn.jpg/1280px-Interior_Grutas_%22Los_Herrera%22%2C_San_Joaqu%C3%ADn.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Interior_Grutas_%22Los_Herrera%22%2C_San_Joaqu%C3%ADn.jpg/500px-Interior_Grutas_%22Los_Herrera%22%2C_San_Joaqu%C3%ADn.jpg",
        "ancho": 1280,
        "alto": 1707,
        "credito": "A01704702 Sofia Roman",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Interior_Grutas_%22Los_Herrera%22,_San_Joaqu%C3%ADn.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "SJO-002",
    "municipio": "SJO",
    "categoria": "Natural",
    "subcategoria": "Bosque",
    "nombre": "Bosque de los Duendes",
    "localidad": "Los Herrera",
    "descripcion": "Recorrido entre árboles con casitas de madera y figuras de duendes, junto a las Grutas Los Herrera.",
    "datos_utiles": "Recorrido gratuito (reportado). Se combina con la visita a las grutas.",
    "direccion": "Junto a Grutas Los Herrera",
    "telefono": null,
    "horario": null,
    "costo": "Gratuito (reportado)",
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.89666,
    "longitud": -99.57632,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Los Herrera (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Bosque%20de%20los%20Duendes%2C%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-003",
    "municipio": "SJO",
    "categoria": "Natural",
    "subcategoria": "Parque nacional",
    "nombre": "Parque Nacional Campo Alegre",
    "localidad": "San Joaquín",
    "descripcion": "Zona boscosa con palapas, asadores, regaderas e iluminación; ideal para días de campo y campismo. Se practica senderismo, ciclismo, escalada y paseos a caballo.",
    "datos_utiles": "Dentro del parque están las Cabañas Campo Alegre. Costo y horario por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.91406,
    "longitud": -99.5675,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Joaquín (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Parque%20Nacional%20Campo%20Alegre%2C%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-004",
    "municipio": "SJO",
    "categoria": "Natural",
    "subcategoria": "Cascada",
    "nombre": "Cascada y pinturas rupestres El Durazno",
    "localidad": "El Durazno",
    "descripcion": "Cascada en la comunidad de El Durazno, cerca de un sitio con pinturas rupestres.",
    "datos_utiles": "Por verificar acceso; de preferencia con guía.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.94556,
    "longitud": -99.53361,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad El Durazno (Wikidata)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cascada%20El%20Durazno%2C%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-005",
    "municipio": "SJO",
    "categoria": "Natural",
    "subcategoria": "Cascada",
    "nombre": "Cascadas Maravillas",
    "localidad": "San Joaquín (municipio)",
    "descripcion": "Caídas de agua rodeadas de vegetación serrana.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cascadas%20Maravillas%2C%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-006",
    "municipio": "SJO",
    "categoria": "Natural",
    "subcategoria": "Mirador",
    "nombre": "Mirador La Crucita",
    "localidad": "San Joaquín",
    "descripcion": "Mirador con vista panorámica al pueblo y a la sierra.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.91406,
    "longitud": -99.5675,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Joaquín (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Mirador%20La%20Crucita%2C%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-007",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Zona arqueológica",
    "nombre": "Zona Arqueológica de Ranas",
    "localidad": "San Joaquín (a 3 km de la cabecera)",
    "descripcion": "Ciudad fortaleza y centro ceremonial serrano (400–1300 d.C.) en uno de los puntos más altos del municipio, con juegos de pelota y 14 bocaminas prehispánicas; controló la producción minera del sur de la Sierra Gorda. Hay quien la llama \"el Machu Picchu mexicano\".",
    "datos_utiles": "INAH: miércoles a domingo 9:00–17:00. Entrada $80 nacionales / $145 extranjeros. Se llega pasando San Agustín. Cerca está Toluquilla (municipio de Cadereyta).",
    "direccion": "A 3 km de San Joaquín",
    "telefono": null,
    "horario": "Mié–dom 9:00–17:00 (INAH)",
    "costo": "$80 nacionales / $145 extranjeros (INAH)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.91406,
    "longitud": -99.5675,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Joaquín (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Zona%20Arqueol%C3%B3gica%20de%20Ranas%2C%20San%20Joaqu%C3%ADn",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Zona_Arqueol%C3%B3gica_Ranas_San_Joaqu%C3%ADn.jpg/1280px-Zona_Arqueol%C3%B3gica_Ranas_San_Joaqu%C3%ADn.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Zona_Arqueol%C3%B3gica_Ranas_San_Joaqu%C3%ADn.jpg/500px-Zona_Arqueol%C3%B3gica_Ranas_San_Joaqu%C3%ADn.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Christian Cáceres",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Zona_Arqueol%C3%B3gica_Ranas_San_Joaqu%C3%ADn.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Vista_Zona_Arqueol%C3%B3gica_de_Ranas%2C_San_Joaqu%C3%ADn.jpg/1280px-Vista_Zona_Arqueol%C3%B3gica_de_Ranas%2C_San_Joaqu%C3%ADn.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Vista_Zona_Arqueol%C3%B3gica_de_Ranas%2C_San_Joaqu%C3%ADn.jpg/500px-Vista_Zona_Arqueol%C3%B3gica_de_Ranas%2C_San_Joaqu%C3%ADn.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Alfredo Cano Tellez",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Vista_Zona_Arqueol%C3%B3gica_de_Ranas,_San_Joaqu%C3%ADn.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/11/Zona_Arqueol%C3%B3gica_Ranas%2C_San_Joaqu%C3%ADn.jpg",
        "miniatura": "https://upload.wikimedia.org/wikipedia/commons/1/11/Zona_Arqueol%C3%B3gica_Ranas%2C_San_Joaqu%C3%ADn.jpg",
        "ancho": 960,
        "alto": 1280,
        "credito": "A01701086 Abigail",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Zona_Arqueol%C3%B3gica_Ranas,_San_Joaqu%C3%ADn.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "SJO-008",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Arte rupestre",
    "nombre": "Pinturas rupestres de Los Azogues y San Francisco Gatos",
    "localidad": "Los Azogues / San Francisco Gatos",
    "descripcion": "Sitios con pinturas rupestres en comunidades del municipio.",
    "datos_utiles": "Por verificar acceso; ir con guía.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.96944,
    "longitud": -99.61556,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Francisco Gatos (Wikidata)",
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-009",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Museo",
    "nombre": "Museo Arqueológico y Minero",
    "localidad": "San Joaquín (Centro)",
    "descripcion": "Salas con vestigios de los grupos indígenas que habitaron San Joaquín y de su historia minera.",
    "datos_utiles": "Horario y costo por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.9147,
    "longitud": -99.5661,
    "precision_coord": "localidad",
    "fuente_coord": "Cabecera municipal (aprox.)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Museo%20Arqueol%C3%B3gico%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-010",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Centro histórico",
    "nombre": "Plaza principal y Parroquia de San Joaquín",
    "localidad": "San Joaquín (Centro)",
    "descripcion": "Plaza del pueblo y parroquia de colores brillantes con torre de reloj, rodeadas de casas coloridas entre montañas.",
    "datos_utiles": "Acceso libre.",
    "direccion": null,
    "telefono": null,
    "horario": "Acceso libre",
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.9147,
    "longitud": -99.5661,
    "precision_coord": "localidad",
    "fuente_coord": "Cabecera municipal (aprox.)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Parroquia%20de%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Plaza_Principal_y_Templo_de_San_Jos%C3%A9.JPG",
        "miniatura": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Plaza_Principal_y_Templo_de_San_Jos%C3%A9.JPG",
        "ancho": 640,
        "alto": 480,
        "credito": "Hector Cristo",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Plaza_Principal_y_Templo_de_San_Jos%C3%A9.JPG",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Vista_de_San_Joaquin._Al_centro_Templo_Se%C3%B1or_San_Jose.jpg/1280px-Vista_de_San_Joaquin._Al_centro_Templo_Se%C3%B1or_San_Jose.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Vista_de_San_Joaquin._Al_centro_Templo_Se%C3%B1or_San_Jose.jpg/500px-Vista_de_San_Joaquin._Al_centro_Templo_Se%C3%B1or_San_Jose.jpg",
        "ancho": 1280,
        "alto": 376,
        "credito": "Abdeel Yañez Quintanar",
        "licencia": "CC BY-SA 3.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Vista_de_San_Joaquin._Al_centro_Templo_Se%C3%B1or_San_Jose.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "SJO-011",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Monumento",
    "nombre": "Glorieta Piedra Redonda",
    "localidad": "San Joaquín",
    "descripcion": "Glorieta emblemática del pueblo.",
    "datos_utiles": "Acceso libre.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.91406,
    "longitud": -99.5675,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Joaquín (OpenStreetMap)",
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-012",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Artesanía",
    "nombre": "Casa de las Artesanías",
    "localidad": "San Joaquín (Centro)",
    "descripcion": "Punto de venta de artesanías de la región.",
    "datos_utiles": "Horario por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.9147,
    "longitud": -99.5661,
    "precision_coord": "localidad",
    "fuente_coord": "Cabecera municipal (aprox.)",
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-013",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Fiesta / evento",
    "nombre": "Concurso Nacional de Baile de Huapango Huasteco",
    "localidad": "San Joaquín",
    "descripcion": "Se celebra desde 1970 y reúne a cientos de parejas de todo el país. Por él, desde 1982 San Joaquín es conocido como \"La Catedral del Huapango\". Incluye también un concurso de violín huasteco.",
    "datos_utiles": "Anual, a principios de abril (las fechas cambian cada año). Turismo San Joaquín: 441 101 4075.",
    "direccion": null,
    "telefono": "441 101 4075",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Concurso_Nacional_de_Huapango.jpg/1280px-Concurso_Nacional_de_Huapango.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Concurso_Nacional_de_Huapango.jpg/500px-Concurso_Nacional_de_Huapango.jpg",
        "ancho": 1280,
        "alto": 854,
        "credito": "Asomarte",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Concurso_Nacional_de_Huapango.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "SJO-014",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Información general",
    "nombre": "Declaratoria de Pueblo Mágico",
    "localidad": "San Joaquín (cabecera)",
    "descripcion": "San Joaquín pertenece al programa Pueblos Mágicos desde 2015.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Paisaje_de_San_Joaqu%C3%ADn%2C_Quer%C3%A9taro.jpg/1280px-Paisaje_de_San_Joaqu%C3%ADn%2C_Quer%C3%A9taro.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Paisaje_de_San_Joaqu%C3%ADn%2C_Quer%C3%A9taro.jpg/500px-Paisaje_de_San_Joaqu%C3%ADn%2C_Quer%C3%A9taro.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Diego Zamorano Pulido",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Paisaje_de_San_Joaqu%C3%ADn,_Quer%C3%A9taro.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "SJO-015",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Gastronomía",
    "nombre": "Gastronomía y dulces regionales",
    "localidad": "San Joaquín",
    "descripcion": "Ates, dulces de calabaza y chilacayote, y licores de fruta, sobre todo de durazno y manzana.",
    "datos_utiles": "En comercios del centro.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-016",
    "municipio": "SJO",
    "categoria": "Otro",
    "subcategoria": "Cómo llegar",
    "nombre": "Cómo llegar a San Joaquín",
    "localidad": "San Joaquín (cabecera)",
    "descripcion": "Por la carretera 120 hacia Vizarrón y luego la desviación pavimentada de unos 32 km a San Joaquín. Está a unos 135–154 km de la ciudad de Querétaro según la ruta.",
    "datos_utiles": null,
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": null,
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Letras_San_Joaquin.jpg/1280px-Letras_San_Joaquin.jpg",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Letras_San_Joaquin.jpg/500px-Letras_San_Joaquin.jpg",
        "ancho": 1280,
        "alto": 960,
        "credito": "Alfredo Wolstano Cano Tellez",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Letras_San_Joaquin.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "SJO-017",
    "municipio": "SJO",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel Mesón Doña Lupe",
    "localidad": "San Joaquín (Centro)",
    "descripcion": "Hotel en el centro del pueblo.",
    "datos_utiles": "16 de Septiembre s/n. Tel. 441 293 5240.",
    "direccion": "16 de Septiembre s/n",
    "telefono": "441 293 5240",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.9147,
    "longitud": -99.5661,
    "precision_coord": "localidad",
    "fuente_coord": "Cabecera municipal (aprox.)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20Mes%C3%B3n%20Do%C3%B1a%20Lupe%2C%20San%20Joaqu%C3%ADn",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-018",
    "municipio": "SJO",
    "categoria": "Hotelería",
    "subcategoria": "Cabañas",
    "nombre": "Cabañas Campo Alegre",
    "localidad": "Parque Nacional Campo Alegre",
    "descripcion": "Cabañas dentro del Parque Nacional Campo Alegre.",
    "datos_utiles": "Teléfono y tarifas por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Caba%C3%B1as%20Campo%20Alegre%2C%20San%20Joaqu%C3%ADn",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-019",
    "municipio": "SJO",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel Florida Inn",
    "localidad": "San Joaquín",
    "descripcion": "Hotel del pueblo.",
    "datos_utiles": "Sitio web: floridainnhotel.com.mx. Dirección y teléfono por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 20.91406,
    "longitud": -99.5675,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Joaquín (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20Florida%20Inn%2C%20San%20Joaqu%C3%ADn",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-020",
    "municipio": "SJO",
    "categoria": "Prestador de servicios",
    "subcategoria": "Centro ecoturístico",
    "nombre": "Centro Ecoturístico El Cedral",
    "localidad": "San Joaquín (municipio)",
    "descripcion": "Centro ecoturístico con cabañas, tirolesa, campo de gotcha, muros de escalada y gruta propia.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=El%20Cedral%2C%20San%20Joaqu%C3%ADn%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "SJO-021",
    "municipio": "SJO",
    "categoria": "Prestador de servicios",
    "subcategoria": "Campamento",
    "nombre": "Campamento Ecoturístico El Jabalí",
    "localidad": "San Joaquín (municipio)",
    "descripcion": "Campamento para disfrutar la naturaleza y acampar.",
    "datos_utiles": "Por verificar.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Campamento%20El%20Jabal%C3%AD%2C%20San%20Joaqu%C3%ADn",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-001",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Cascada",
    "nombre": "Cascada El Chuveje",
    "localidad": "El Chuveje (a ~18 km de la cabecera rumbo a Jalpan)",
    "descripcion": "Cascada de unos 30–35 m rodeada de álamos dentro de la Reserva de la Biosfera Sierra Gorda. Al pie forma una poza de agua cristalina donde se puede nadar. Se llega por un sendero plano y bien marcado.",
    "datos_utiles": "Sendero de unos 2 km (≈30 min) desde el parque ecoturístico. En temporada de lluvias no es posible acercarse por la fuerza del agua. Hay campamento y cabañas cerca (El Chuveje, La Gitana). Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": null,
    "horario": "Lunes a domingo, 8:00–16:00 (Turismo Municipal, 2025)",
    "costo": "$80 MXN por persona (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.16177,
    "longitud": -99.56128,
    "precision_coord": "exacta",
    "fuente_coord": "Cascada El Chuveje (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cascada%20El%20Chuveje%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Cascada_Chuveje%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Chuveje_Waterfall%2C_Quer%C3%A9taro_%2824516066016%29.jpg/1280px-Cascada_Chuveje%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Chuveje_Waterfall%2C_Quer%C3%A9taro_%2824516066016%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Cascada_Chuveje%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Chuveje_Waterfall%2C_Quer%C3%A9taro_%2824516066016%29.jpg/500px-Cascada_Chuveje%2C_Sierra_Gorda%2C_Quer%C3%A9taro-_Chuveje_Waterfall%2C_Quer%C3%A9taro_%2824516066016%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 1920,
        "credito": "Comisión Mexicana de Filmaciones from México D. F., México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Cascada_Chuveje,_Sierra_Gorda,_Quer%C3%A9taro-_Chuveje_Waterfall,_Quer%C3%A9taro_(24516066016).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Cascada_del_Chuveje_en_Oto%C3%B1o.jpg/1280px-Cascada_del_Chuveje_en_Oto%C3%B1o.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Cascada_del_Chuveje_en_Oto%C3%B1o.jpg/500px-Cascada_del_Chuveje_en_Oto%C3%B1o.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 960,
        "credito": "A01376748 Eric",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Cascada_del_Chuveje_en_Oto%C3%B1o.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Cascada_del_chuveje%2C_Queretaro.jpg/1280px-Cascada_del_chuveje%2C_Queretaro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Cascada_del_chuveje%2C_Queretaro.jpg/500px-Cascada_del_chuveje%2C_Queretaro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 1920,
        "credito": "Monica Andrea Ayala Remes",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Cascada_del_chuveje,_Queretaro.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "PIN-002",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Mirador",
    "nombre": "Mirador Cuatro Palos",
    "localidad": "Ejido Cuatro Palos (a 12 km de la cabecera)",
    "descripcion": "Mirador a unos 2,700 m de altura, famoso por el amanecer sobre el mar de nubes. Desde la cima se ven el Cerro de la Media Luna, la Misión de Bucareli, la Peña de Bernal y buena parte de la Sierra Gorda. Hay aves como el carpintero arlequín.",
    "datos_utiles": "Desviación en el km 132+500 de la carretera federal 120 y unos 5 km de terracería hasta la comunidad, donde se contrata guía para subir. Llegar entre 5:00 y 6:00 para el amanecer, o acampar la noche anterior (≈$150 MXN). Estacionamiento gratuito; no hay baños ni tiendas: llevar abrigo y bajar la basura. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": "WhatsApp 441 248 1657 (mirador)",
    "horario": "Lunes a viernes 5:30–17:30; sábado y domingo 5:00–17:30 (Turismo Municipal, 2025)",
    "costo": "$130 MXN por persona: $100 de acceso + $30 de paso ejidal (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.08033,
    "longitud": -99.66208,
    "precision_coord": "exacta",
    "fuente_coord": "Mirador de Cuatro Palos (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Mirador%20Cuatro%20Palos%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Mirador_Cuatro_Palos%2C_Pina_de_Amoles%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Mirador_Cuatro_Palos%2C_Pina_de_Amoles%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Mirador_Cuatro_Palos%2C_Pina_de_Amoles%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Mirador_Cuatro_Palos%2C_Pina_de_Amoles%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 960,
        "credito": "Elisa.saga",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Mirador_Cuatro_Palos,_Pina_de_Amoles,_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Cuatro_Palos%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2823915840303%29.jpg/1280px-Cuatro_Palos%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2823915840303%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Cuatro_Palos%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2823915840303%29.jpg/500px-Cuatro_Palos%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2823915840303%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 853,
        "credito": "Comisión Mexicana de Filmaciones from México D. F., México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Cuatro_Palos,_Sierra_Gorda,_Quer%C3%A9taro_(23915840303).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Vista_desde_el_Mirador_Cuatro_Palos%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/1280px-Vista_desde_el_Mirador_Cuatro_Palos%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Vista_desde_el_Mirador_Cuatro_Palos%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg/500px-Vista_desde_el_Mirador_Cuatro_Palos%2C_Quer%C3%A9taro%2C_M%C3%A9xico.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 960,
        "credito": "LRuschke",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Vista_desde_el_Mirador_Cuatro_Palos,_Quer%C3%A9taro,_M%C3%A9xico.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "PIN-003",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Río / senderismo",
    "nombre": "Río Escanela y Puente de Dios",
    "localidad": "Río Escanela",
    "descripcion": "Sendero de unos 2–3 km junto al río Escanela, de aguas verde-turquesa entre álamos, orquídeas y bromelias. Cruza el estrecho Cañón de la Angostura, con paredes de más de 50 m, y termina en el Puente de Dios: una gruta con pozas y estalactitas por donde gotea el agua.",
    "datos_utiles": "Carretera federal 120 hasta el km 155 y luego unos 5 km de terracería (conviene camioneta o tour con guía certificado). Caminata de ≈30–35 min; solo se nada en el espacio autorizado (agua fría). Sin señal de celular. Prohibido volar drones y llevar bocinas; usar bloqueador biodegradable. En lluvias, si el río crece, no se hace el recorrido. Hay camping con sanitarios, regaderas y asadores. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": "WhatsApp 441 265 8026 (Río Escanela – Puente de Dios)",
    "horario": "Lunes a domingo, 8:00–16:00 (Turismo Municipal, 2025)",
    "costo": "$120 MXN por persona, cuota de conservación (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.18597,
    "longitud": -99.6125,
    "precision_coord": "exacta",
    "fuente_coord": "Puente de Dios (OpenStreetMap); la entrada al parque está en 21.19679, -99.60546",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Puente%20de%20Dios%20R%C3%ADo%20Escanela%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Puente_de_Dios%2C_Pinal_de_amoles%2C_Qro_%286028141444%29.jpg/1280px-Puente_de_Dios%2C_Pinal_de_amoles%2C_Qro_%286028141444%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Puente_de_Dios%2C_Pinal_de_amoles%2C_Qro_%286028141444%29.jpg/500px-Puente_de_Dios%2C_Pinal_de_amoles%2C_Qro_%286028141444%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 752,
        "credito": "Carlos Adampol Galindo from DF, México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Puente_de_Dios,_Pinal_de_amoles,_Qro_(6028141444).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Puente_de_Dios%2C_Pinal_de_Amoles.jpg/1280px-Puente_de_Dios%2C_Pinal_de_Amoles.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Puente_de_Dios%2C_Pinal_de_Amoles.jpg/500px-Puente_de_Dios%2C_Pinal_de_Amoles.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 854,
        "credito": "Asomarte",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Puente_de_Dios,_Pinal_de_Amoles.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/R%C3%ADo_Escanela_-_Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/1280px-R%C3%ADo_Escanela_-_Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/R%C3%ADo_Escanela_-_Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg/500px-R%C3%ADo_Escanela_-_Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_%28M%C3%A9xico%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 1707,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:R%C3%ADo_Escanela_-_Reserva_de_la_Biosfera_Sierra_Gorda_de_Quer%C3%A9taro_(M%C3%A9xico).jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "PIN-004",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Cañón",
    "nombre": "Cañón del Infiernillo",
    "localidad": "Cerca de El Sáuz de Guadalupe",
    "descripcion": "Cañón de paredes rocosas de cientos de metros, para cañonismo extremo: al menos 13 descensos en rappel (el más alto de unos 35 m), pozas y saltos de hasta 15 m. El recorrido dura de 5 a 6 horas.",
    "datos_utiles": "Solo con operadoras de turismo de aventura y guías expertos. Se puede acampar en El Sáuz de Guadalupe. Costos y horarios dependen de la operadora. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.2311,
    "longitud": -99.62895,
    "precision_coord": "aproximada",
    "fuente_coord": "Cañón del Infiernillo (OpenStreetMap, punto de referencia)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Ca%C3%B1%C3%B3n%20del%20Infiernillo%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-005",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Cascada",
    "nombre": "Cascada El Salto y sus 359 escalones",
    "localidad": "San Pedro Escanela",
    "descripcion": "Cascada de unos 35 m que forma una poza al pie. Para llegar hay que bajar 359 escalones. Buen lugar para senderismo y fotografía.",
    "datos_utiles": "Horario y costo por confirmar con la comunidad o con Turismo Municipal. Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.12376,
    "longitud": -99.52835,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad San Pedro Escanela (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cascada%20El%20Salto%20y%20sus%20359%20escalones%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-006",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Cueva",
    "nombre": "Cueva de los Riscos",
    "localidad": "A 3 km de Huajales",
    "descripcion": "Cueva amplia a la que se baja por un descenso pedregoso hasta una explanada de arena. En el centro hay un montículo desde donde se ven riscos, una roca con forma de púlpito y otra conocida como «el campanario». El sendero cruza un bosque de órganos y biznagas.",
    "datos_utiles": "Reservar antes y avisar al subdelegado de Huajales para que un guía local acompañe (o ir con tour operador). Costo: confirmar directamente. Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": "Reservas: 441 122 7636 o 441 151 5331",
    "horario": "Lunes a domingo, 8:00–14:00 (Turismo Municipal, 2025)",
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.19623,
    "longitud": -99.5164,
    "precision_coord": "exacta",
    "fuente_coord": "Cueva de los Riscos (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cueva%20de%20los%20Riscos%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-007",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Cueva",
    "nombre": "Cueva del Judío",
    "localidad": "Antes de llegar a la cabecera de Pinal de Amoles",
    "descripcion": "Cueva con estalactitas y estalagmitas. Se llega por una caminata de unos 2.7 km ida y vuelta, con 170 m de desnivel.",
    "datos_utiles": "Llevar ropa cómoda, buen calzado y linterna. Mejor época: octubre a marzo. La fuente indica «lunes a domingo» pero también «miércoles cerrado»: confirmar. Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": "WhatsApp 441 152 2191 (Campestre Pinal)",
    "horario": "5:00–17:00, miércoles cerrado (Turismo Municipal, 2025)",
    "costo": "$90 MXN por persona (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Cueva%20del%20Jud%C3%ADo%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-008",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Mirador",
    "nombre": "Mirador de Cristal (Peña de las Guacamayas)",
    "localidad": "Detrás de Puerta del Cielo, sobre la carretera federal 120",
    "descripcion": "Plataforma con piso de cristal que sale sobre un abismo de más de 140 m de caída libre, a más de 2,600 m de altura.",
    "datos_utiles": "Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": "WhatsApp 441 152 2191 (Campestre Pinal)",
    "horario": "5:00–17:00, miércoles cerrado (Turismo Municipal, 2025)",
    "costo": "$90 MXN por persona (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.11301,
    "longitud": -99.62456,
    "precision_coord": "aproximada",
    "fuente_coord": "Mirador Peña de las Guacamayas (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Mirador%20de%20Cristal%20(Pe%C3%B1a%20de%20las%20Guacamayas)%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-009",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Mirador",
    "nombre": "Puerta del Cielo",
    "localidad": "Carretera federal 120 San Juan del Río–Xilitla",
    "descripcion": "El punto más alto de la carretera en Querétaro y la entrada a la Sierra Gorda. Con frecuencia la niebla cubre el camino y desde aquí se ven las nubes entre las montañas.",
    "datos_utiles": "Es un punto sobre la carretera: manejar con precaución, sobre todo con niebla. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.12683,
    "longitud": -99.63753,
    "precision_coord": "exacta",
    "fuente_coord": "Puerta del Cielo (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Puerta%20del%20Cielo%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Puerta_del_Cielo%2C_carretera_Jalpan_de_Serra_-_San_Juan_del_Rio.jpg/1280px-Puerta_del_Cielo%2C_carretera_Jalpan_de_Serra_-_San_Juan_del_Rio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Puerta_del_Cielo%2C_carretera_Jalpan_de_Serra_-_San_Juan_del_Rio.jpg/500px-Puerta_del_Cielo%2C_carretera_Jalpan_de_Serra_-_San_Juan_del_Rio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 813,
        "credito": "Rodrigo González Grasa",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Puerta_del_Cielo,_carretera_Jalpan_de_Serra_-_San_Juan_del_Rio.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Puerta_del_Cielo%2C_Pinal_de_Amoles%2C_Qro.jpg/1280px-Puerta_del_Cielo%2C_Pinal_de_Amoles%2C_Qro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Puerta_del_Cielo%2C_Pinal_de_Amoles%2C_Qro.jpg/500px-Puerta_del_Cielo%2C_Pinal_de_Amoles%2C_Qro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 960,
        "credito": "Renata Frias",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Puerta_del_Cielo,_Pinal_de_Amoles,_Qro.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "PIN-010",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Bosque / senderismo",
    "nombre": "El Cedral",
    "localidad": "El Cedral (a ~4 km de la parada El Llano de San Francisco)",
    "descripcion": "Bosque de niebla a unos 2,650 m de altura, con un sendero de ≈4 km. En la región se han registrado más de 200 especies de aves y aquí vive el ajolote de la Sierra Gorda (Ambystoma velasci).",
    "datos_utiles": "Tiene estacionamiento, taquilla, señalización y zona de acampar. Prohibido meterse al agua para no dañar el hábitat del ajolote. Mejor época para ver niebla: verano y principios de otoño. Precio por confirmar en taquilla. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=El%20Cedral%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-011",
    "municipio": "PIN",
    "categoria": "Natural",
    "subcategoria": "Área natural protegida",
    "nombre": "Santuario de la Guacamaya Verde",
    "localidad": "El Sáuz de Guadalupe (Cañón del Infiernillo)",
    "descripcion": "Refugio de la guacamaya verde (Ara militaris), especie en peligro de extinción. Se puede hacer senderismo y observación de aves entre paisajes de aguas turquesa.",
    "datos_utiles": "Mejor época: temporada seca, de octubre a marzo. Seguir las indicaciones de los guías locales. Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.23695,
    "longitud": -99.60905,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Sauz de Guadalupe (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Santuario%20de%20la%20Guacamaya%20Verde%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-012",
    "municipio": "PIN",
    "categoria": "Misión",
    "subcategoria": "Misión franciscana",
    "nombre": "Misión y Ex convento de Bucareli",
    "localidad": "Bucareli",
    "descripcion": "Misión franciscana de la Purísima Concepción de Bucareli, fundada a fines del siglo XVIII por fray Juan Guadalupe Soriano. Conserva patios con arquería, celdas, capilla, sacristía y un templo que quedó inconcluso. Alberga un museo comunitario con piezas prehispánicas, de minería y una biblioteca de teología.",
    "datos_utiles": "Desviación en el km 135 de la carretera federal 120 y unos 20 km de terracería (mejor vehículo alto). El sitio está en parte en ruinas y no tiene servicios. Solo efectivo: no hay cajeros. Las fuentes dan 1797 como año de fundación, aunque algunas guías dicen 1750. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Wikipedia.",
    "direccion": null,
    "telefono": null,
    "horario": "Lunes a domingo, 10:00–17:00 (Turismo Municipal, 2025)",
    "costo": "$20 MXN por persona, solo efectivo (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.03718,
    "longitud": -99.61473,
    "precision_coord": "exacta",
    "fuente_coord": "Museo Comunitario Ex convento de Bucareli (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Ex%20convento%20de%20Bucareli%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Misi%C3%B3n_de_Bucareli%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824460317111%29.jpg/1280px-Misi%C3%B3n_de_Bucareli%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824460317111%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Misi%C3%B3n_de_Bucareli%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824460317111%29.jpg/500px-Misi%C3%B3n_de_Bucareli%2C_Sierra_Gorda%2C_Quer%C3%A9taro_%2824460317111%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 853,
        "credito": "Comisión Mexicana de Filmaciones from México D. F., México",
        "licencia": "CC BY-SA 2.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Misi%C3%B3n_de_Bucareli,_Sierra_Gorda,_Quer%C3%A9taro_(24460317111).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Ex-convento_Franciscano_de_Bucareli_en_Pinal_de_Amoles.jpg/1280px-Ex-convento_Franciscano_de_Bucareli_en_Pinal_de_Amoles.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Ex-convento_Franciscano_de_Bucareli_en_Pinal_de_Amoles.jpg/500px-Ex-convento_Franciscano_de_Bucareli_en_Pinal_de_Amoles.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 960,
        "credito": "Mko xro",
        "licencia": "CC BY-SA 3.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Ex-convento_Franciscano_de_Bucareli_en_Pinal_de_Amoles.jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Las_campanas_de_Bucareli.jpg/1280px-Las_campanas_de_Bucareli.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Las_campanas_de_Bucareli.jpg/500px-Las_campanas_de_Bucareli.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 853,
        "credito": "El Cristo",
        "licencia": "CC BY-SA 3.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Las_campanas_de_Bucareli.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "PIN-013",
    "municipio": "PIN",
    "categoria": "Otro",
    "subcategoria": "Museo",
    "nombre": "Museo Comunitario «Gral. Tomás Mejía» y Ajolotario",
    "localidad": "Pinal de Amoles (centro)",
    "descripcion": "Museo con piezas desde la prehistoria hasta hoy: paleontología local, objetos prehispánicos, la época de las misiones y la minería. En el segundo piso está el ajolotario, donde se conserva y exhibe al ajolote endémico de la Sierra Gorda (Ambystoma velasci).",
    "datos_utiles": "Lleva el nombre del general Tomás Mejía, nacido en Bucareli. Correo: museocpinal@gmail.com. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": "Calle Mariano Escobedo S/N, esq. 20 de Noviembre, Barrio Ojo de Agua, Centro, 76300 Pinal de Amoles, Qro.",
    "telefono": "441 688 0200",
    "horario": "Martes a domingo, 11:00–19:00 (Turismo Municipal, 2025)",
    "costo": "Entrada libre (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.13436,
    "longitud": -99.62746,
    "precision_coord": "exacta",
    "fuente_coord": "Museo Comunitario General Tomás Mejía (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Museo%20Comunitario%20%C2%ABGral.%20Tom%C3%A1s%20Mej%C3%ADa%C2%BB%20y%20Ajolotario%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-014",
    "municipio": "PIN",
    "categoria": "Otro",
    "subcategoria": "Monumento",
    "nombre": "Parroquia de San José",
    "localidad": "Pinal de Amoles (centro)",
    "descripcion": "Templo construido entre 1768 y 1771; su primera misa fue el 3 de abril de 1771. Casi todo su interior (pisos, techos y paredes) está recubierto de madera.",
    "datos_utiles": "La sacristía y la parte trasera son de hacia 1773. Es un templo en uso: visitar con respeto, fuera de las celebraciones. Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.13463,
    "longitud": -99.62532,
    "precision_coord": "exacta",
    "fuente_coord": "Parroquia de San José Pinal de Amoles (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Parroquia%20de%20San%20Jos%C3%A9%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Parroquia_de_San_Jos%C3%A9_%28Pinal_de_Amoles%2C_Quer%C3%A9taro%29.jpg/1280px-Parroquia_de_San_Jos%C3%A9_%28Pinal_de_Amoles%2C_Quer%C3%A9taro%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Parroquia_de_San_Jos%C3%A9_%28Pinal_de_Amoles%2C_Quer%C3%A9taro%29.jpg/500px-Parroquia_de_San_Jos%C3%A9_%28Pinal_de_Amoles%2C_Quer%C3%A9taro%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 853,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Parroquia_de_San_Jos%C3%A9_(Pinal_de_Amoles,_Quer%C3%A9taro).jpg",
        "fuente": "Wikimedia Commons"
      },
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Torre_de_la_Parroquia_de_San_Jos%C3%A9_-_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg/1280px-Torre_de_la_Parroquia_de_San_Jos%C3%A9_-_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "miniatura": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Torre_de_la_Parroquia_de_San_Jos%C3%A9_-_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg/500px-Torre_de_la_Parroquia_de_San_Jos%C3%A9_-_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "ancho": 1280,
        "alto": 865,
        "credito": "Juan Carlos Fonseca Mata",
        "licencia": "CC BY-SA 4.0",
        "pagina": "https://commons.wikimedia.org/wiki/File:Torre_de_la_Parroquia_de_San_Jos%C3%A9_-_Pinal_de_Amoles,_Quer%C3%A9taro.jpg",
        "fuente": "Wikimedia Commons"
      }
    ]
  },
  {
    "codigo": "PIN-015",
    "municipio": "PIN",
    "categoria": "Otro",
    "subcategoria": "Museo",
    "nombre": "Museo Comunitario Real y Minas de las Escanelas",
    "localidad": "San Pedro Escanela",
    "descripcion": "Museo junto al templo parroquial de San Pedro Escanela, pueblo minero fundado en 1599. Exhibe piezas de paleontología y arqueología y documentos históricos de la región.",
    "datos_utiles": "Horario y costo por confirmar. Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.12405,
    "longitud": -99.52685,
    "precision_coord": "exacta",
    "fuente_coord": "Museo Comunitario Real y Minas de las Escanelas (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Museo%20Comunitario%20Real%20y%20Minas%20de%20las%20Escanelas%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-016",
    "municipio": "PIN",
    "categoria": "Otro",
    "subcategoria": "Monumento",
    "nombre": "Parroquia de San Pedro Escanela",
    "localidad": "San Pedro Escanela",
    "descripcion": "La primera iglesia se levantó a inicios del siglo XVII y fue destruida en el siglo XIX; el templo actual se reconstruyó a partir de 1892 y se terminó en 1925. Según la tradición local, tapa la entrada de una antigua mina de oro.",
    "datos_utiles": "Está junto al Museo Comunitario Real y Minas de las Escanelas. Fuente: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": NumberInt(1),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.12405,
    "longitud": -99.52685,
    "precision_coord": "aproximada",
    "fuente_coord": "Junto al Museo Real y Minas de las Escanelas (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Parroquia%20de%20San%20Pedro%20Escanela%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-017",
    "municipio": "PIN",
    "categoria": "Prestador de servicios",
    "subcategoria": "Centro ecoturístico",
    "nombre": "Campamento Rivera del Río – Bucareli Extremo",
    "localidad": "Bucareli",
    "descripcion": "Circuito de tirolesas de 10 km con 9 tirolesas sobre el río Extoraz; cruza un cañón de casi 50 m de profundidad con 2 puentes colgantes. La primera tirolesa pasa cerca del ex convento de Bucareli. También tiene cabañas.",
    "datos_utiles": "WhatsApp: 441 445 2134. Correo: campriveradelrio@gmail.com. Reservar por teléfono. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": "441 276 6746 / 441 276 6745",
    "horario": "Lunes a domingo, 9:00–19:00 (Turismo Municipal, 2025)",
    "costo": "$400 a $700 MXN por persona, según el circuito (Turismo Municipal, 2025)",
    "entrada_gratuita": NumberInt(0),
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.0406,
    "longitud": -99.61401,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Bucareli (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Campamento%20Rivera%20del%20R%C3%ADo%20%E2%80%93%20Bucareli%20Extremo%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-018",
    "municipio": "PIN",
    "categoria": "Prestador de servicios",
    "subcategoria": "Campamento",
    "nombre": "Campamento Derramadero de Bucareli",
    "localidad": "Derramadero de Bucareli (a ~15 min del centro)",
    "descripcion": "Campamento entre la niebla con tirolesa de 320 m a 80 m de altura, gotcha, tiro al blanco y rutas de caminata de hasta 17 km. Tiene zona para tiendas de campaña, cabañas y cocina de leña.",
    "datos_utiles": "La comunidad no tiene señal de celular ni internet. Precios por confirmar. Fuente: México Desconocido.",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.10884,
    "longitud": -99.64117,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Derramadero de Bucareli (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Campamento%20Derramadero%20de%20Bucareli%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-019",
    "municipio": "PIN",
    "categoria": "Prestador de servicios",
    "subcategoria": "Información turística",
    "nombre": "Turismo Municipal de Pinal de Amoles",
    "localidad": "Pinal de Amoles (centro)",
    "descripcion": "Oficina de información turística del municipio: orientación sobre atractivos, hospedajes certificados y guías acreditados.",
    "datos_utiles": "Sitio: pinaldeamoles.travel · Correo: hola@pinaldeamoles.travel · Facebook: turismopinaldeamoles. Fuente: Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": "Calle Miguel Hidalgo, Col. Centro, Edificio Casa de Cultura, Pinal de Amoles, Qro.",
    "telefono": "441 118 3747",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.13562,
    "longitud": -99.6262,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Pinal de Amoles (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Casa%20de%20Cultura%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-020",
    "municipio": "PIN",
    "categoria": "Prestador de servicios",
    "subcategoria": "Tour operadora",
    "nombre": "Guías y tour operadoras acreditadas",
    "localidad": "Pinal de Amoles",
    "descripcion": "Turismo Municipal publica una lista de 14 tour operadoras y 15 guías acreditados bajo la norma NOM-09-TUR-2002. Se recomienda contratarlos para Puente de Dios, Cuatro Palos, Cueva de los Riscos y el Cañón del Infiernillo.",
    "datos_utiles": "Lista completa con teléfonos: pinaldeamoles.travel/guias-certificados. Guías certificados (Secretaría de Turismo): 441 292 5230, carretera federal San Juan del Río–Xilitla km 139. Fuentes: Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel), consultado en diciembre de 2026; Secretaría de Turismo de Querétaro (queretaro.travel).",
    "direccion": null,
    "telefono": null,
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "no_aplica",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Gu%C3%ADas%20y%20tour%20operadoras%20acreditadas%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-021",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel San Judas Tadeo",
    "localidad": "Pinal de Amoles (centro)",
    "descripcion": "Hotel en el centro de la cabecera municipal.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Heroico Colegio Militar S/N, Centro, Pinal de Amoles",
    "telefono": "441 109 8850",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.13479,
    "longitud": -99.62383,
    "precision_coord": "exacta",
    "fuente_coord": "San Judas Tadeo (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20San%20Judas%20Tadeo%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-022",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel y cabañas Real de San José",
    "localidad": "Pinal de Amoles (centro)",
    "descripcion": "Hotel y cabañas con restaurante en el centro de la cabecera.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Cinco de Mayo No. 2, Centro, Pinal de Amoles",
    "telefono": "442 773 9765",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.13562,
    "longitud": -99.6262,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Pinal de Amoles (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20y%20caba%C3%B1as%20Real%20de%20San%20Jos%C3%A9%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-023",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel Cima Pinal",
    "localidad": "Pinal de Amoles (centro)",
    "descripcion": "Hotel (sin restaurante) en el centro de la cabecera.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Calle 20 de Noviembre, Centro, Pinal de Amoles",
    "telefono": "441 203 0490",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.13562,
    "longitud": -99.6262,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Pinal de Amoles (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20Cima%20Pinal%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-024",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel con restaurante El Molcajete",
    "localidad": "Carretera federal San Juan del Río–Xilitla",
    "descripcion": "Hotel con restaurante sobre la carretera federal 120.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Carretera federal San Juan del Río–Xilitla, Pinal de Amoles",
    "telefono": "441 292 5343",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": null,
    "longitud": null,
    "precision_coord": "pendiente",
    "fuente_coord": null,
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20con%20restaurante%20El%20Molcajete%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(1),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-025",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Cabañas",
    "nombre": "Cabañas Cardoso",
    "localidad": "Curva Colorada",
    "descripcion": "Renta de cabañas a la orilla de la cabecera, con vista a la sierra.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Curva Colorada S/N, Centro, Pinal de Amoles",
    "telefono": "441 113 7770",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.13602,
    "longitud": -99.63126,
    "precision_coord": "exacta",
    "fuente_coord": "Cabañas Cardoso (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Caba%C3%B1as%20Cardoso%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-026",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Cabañas",
    "nombre": "Cabañas Cima Azul Cuatro Palos",
    "localidad": "Cuatro Palos",
    "descripcion": "Cabañas (sin comedor) en la comunidad de Cuatro Palos, cerca del mirador: buena opción para ver el amanecer sin madrugar tanto.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Cuatro Palos, Pinal de Amoles",
    "telefono": "442 356 3678",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.08315,
    "longitud": -99.64929,
    "precision_coord": "exacta",
    "fuente_coord": "Cima Azul Cuatro Palos (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Caba%C3%B1as%20Cima%20Azul%20Cuatro%20Palos%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-027",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Hotel",
    "nombre": "Hotel Puente de Dios",
    "localidad": "Río Escanela",
    "descripcion": "Hotel en la comunidad de Río Escanela, a la entrada del recorrido al Puente de Dios.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Río Escanela, Pinal de Amoles",
    "telefono": "441 107 4313",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.19898,
    "longitud": -99.60403,
    "precision_coord": "localidad",
    "fuente_coord": "Centro de la localidad Río Escanela (OpenStreetMap)",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Hotel%20Puente%20de%20Dios%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  },
  {
    "codigo": "PIN-028",
    "municipio": "PIN",
    "categoria": "Hotelería",
    "subcategoria": "Cabañas",
    "nombre": "Cabañas con comedor Puerto del Pino",
    "localidad": "Puerta del Cielo",
    "descripcion": "Cabañas con comedor junto a la carretera federal, en la zona de Puerta del Cielo.",
    "datos_utiles": "Hospedaje certificado por Turismo Municipal de Pinal de Amoles (pinaldeamoles.travel/hospedajes-certificados). Tarifas por confirmar.",
    "direccion": "Carretera federal San Juan del Río–Xilitla, Puerta del Cielo",
    "telefono": "442 237 1862",
    "horario": null,
    "costo": null,
    "entrada_gratuita": null,
    "calificacion_google": null,
    "num_resenas": null,
    "latitud": 21.12683,
    "longitud": -99.63753,
    "precision_coord": "aproximada",
    "fuente_coord": "Puerta del Cielo (OpenStreetMap), referencia de la zona",
    "mapa_url": "https://www.google.com/maps/search/?api=1&query=Caba%C3%B1as%20con%20comedor%20Puerto%20del%20Pino%2C%20Pinal%20de%20Amoles%2C%20Quer%C3%A9taro",
    "fotos_url": null,
    "por_verificar": NumberInt(0),
    "activo": NumberInt(1),
    "fotos": []
  }
]);

base.rutas.insertMany([
  {
    "id": "cinco-misiones",
    "nombre": "Las cinco misiones franciscanas",
    "resumen": "El recorrido clásico de la Sierra Gorda: las cinco misiones del siglo XVIII, Patrimonio de la Humanidad, en un solo viaje por carretera.",
    "modo": "auto",
    "color": "#b5651d",
    "icono": "⛪",
    "paradas": [
      {
        "codigos": [
          "ARS-007"
        ]
      },
      {
        "codigos": [
          "JAL-010",
          "JAL-030",
          "JAL-031"
        ]
      },
      {
        "codigos": [
          "LAN-001"
        ]
      },
      {
        "codigos": [
          "LAN-002",
          "LAN-007"
        ]
      },
      {
        "codigos": [
          "JAL-011"
        ]
      }
    ],
    "distancia_km": 126.1,
    "duracion_min": 173,
    "tramos": [
      {
        "km": 35.9,
        "min": 43
      },
      {
        "km": 22.1,
        "min": 30
      },
      {
        "km": 26.4,
        "min": 34
      },
      {
        "km": 41.7,
        "min": 66
      }
    ],
    "linea": [
      [
        21.44372,
        -99.63602
      ],
      [
        21.44336,
        -99.63583
      ],
      [
        21.44344,
        -99.63512
      ],
      [
        21.44281,
        -99.63481
      ],
      [
        21.44244,
        -99.63458
      ],
      [
        21.44205,
        -99.63418
      ],
      [
        21.44186,
        -99.63385
      ],
      [
        21.44166,
        -99.63357
      ],
      [
        21.44143,
        -99.63314
      ],
      [
        21.44142,
        -99.63261
      ],
      [
        21.44159,
        -99.63065
      ],
      [
        21.44166,
        -99.62966
      ],
      [
        21.44245,
        -99.62743
      ],
      [
        21.44286,
        -99.6268
      ],
      [
        21.44306,
        -99.62647
      ],
      [
        21.44342,
        -99.62588
      ],
      [
        21.44269,
        -99.62513
      ],
      [
        21.44229,
        -99.62479
      ],
      [
        21.44198,
        -99.62453
      ],
      [
        21.44044,
        -99.6232
      ],
      [
        21.44012,
        -99.62293
      ],
      [
        21.43978,
        -99.62264
      ],
      [
        21.4383,
        -99.62132
      ],
      [
        21.43785,
        -99.62094
      ],
      [
        21.43761,
        -99.62074
      ],
      [
        21.43718,
        -99.62036
      ],
      [
        21.43664,
        -99.6199
      ],
      [
        21.43563,
        -99.61902
      ],
      [
        21.43513,
        -99.6186
      ],
      [
        21.43463,
        -99.61817
      ],
      [
        21.43433,
        -99.61791
      ],
      [
        21.43263,
        -99.61647
      ],
      [
        21.43194,
        -99.61587
      ],
      [
        21.4307,
        -99.6148
      ],
      [
        21.42942,
        -99.6137
      ],
      [
        21.42879,
        -99.61317
      ],
      [
        21.42781,
        -99.61234
      ],
      [
        21.42742,
        -99.61202
      ],
      [
        21.42718,
        -99.61185
      ],
      [
        21.42626,
        -99.61124
      ],
      [
        21.42541,
        -99.61069
      ],
      [
        21.42504,
        -99.61045
      ],
      [
        21.42414,
        -99.60989
      ],
      [
        21.42313,
        -99.60923
      ],
      [
        21.42211,
        -99.60859
      ],
      [
        21.42154,
        -99.60822
      ],
      [
        21.42129,
        -99.60801
      ],
      [
        21.42107,
        -99.6078
      ],
      [
        21.42078,
        -99.60753
      ],
      [
        21.4197,
        -99.60652
      ],
      [
        21.41857,
        -99.60547
      ],
      [
        21.41818,
        -99.60514
      ],
      [
        21.41776,
        -99.60475
      ],
      [
        21.41732,
        -99.60434
      ],
      [
        21.41662,
        -99.60369
      ],
      [
        21.41639,
        -99.60345
      ],
      [
        21.41618,
        -99.60323
      ],
      [
        21.41597,
        -99.60297
      ],
      [
        21.4158,
        -99.6027
      ],
      [
        21.41548,
        -99.60216
      ],
      [
        21.41528,
        -99.60189
      ],
      [
        21.41504,
        -99.60167
      ],
      [
        21.41432,
        -99.60122
      ],
      [
        21.41366,
        -99.60081
      ],
      [
        21.41334,
        -99.60059
      ],
      [
        21.41311,
        -99.6004
      ],
      [
        21.41179,
        -99.59911
      ],
      [
        21.41156,
        -99.59888
      ],
      [
        21.41119,
        -99.59845
      ],
      [
        21.41033,
        -99.59739
      ],
      [
        21.4096,
        -99.59651
      ],
      [
        21.40916,
        -99.59598
      ],
      [
        21.40875,
        -99.59548
      ],
      [
        21.40851,
        -99.59522
      ],
      [
        21.40824,
        -99.59503
      ],
      [
        21.40786,
        -99.59486
      ],
      [
        21.40713,
        -99.59473
      ],
      [
        21.40669,
        -99.59463
      ],
      [
        21.40622,
        -99.59454
      ],
      [
        21.40569,
        -99.59444
      ],
      [
        21.40522,
        -99.59426
      ],
      [
        21.40488,
        -99.59403
      ],
      [
        21.40467,
        -99.59381
      ],
      [
        21.40399,
        -99.59293
      ],
      [
        21.40346,
        -99.59223
      ],
      [
        21.40273,
        -99.59129
      ],
      [
        21.40203,
        -99.59031
      ],
      [
        21.40151,
        -99.58951
      ],
      [
        21.40106,
        -99.58878
      ],
      [
        21.40053,
        -99.58786
      ],
      [
        21.40031,
        -99.58755
      ],
      [
        21.39946,
        -99.58653
      ],
      [
        21.39895,
        -99.58589
      ],
      [
        21.39843,
        -99.58513
      ],
      [
        21.3981,
        -99.58455
      ],
      [
        21.39793,
        -99.58415
      ],
      [
        21.39769,
        -99.58354
      ],
      [
        21.39741,
        -99.58284
      ],
      [
        21.39721,
        -99.58239
      ],
      [
        21.39702,
        -99.58212
      ],
      [
        21.39681,
        -99.58192
      ],
      [
        21.39639,
        -99.58167
      ],
      [
        21.3959,
        -99.58147
      ],
      [
        21.39541,
        -99.58142
      ],
      [
        21.39489,
        -99.58152
      ],
      [
        21.39434,
        -99.58169
      ],
      [
        21.39388,
        -99.58184
      ],
      [
        21.3935,
        -99.58187
      ],
      [
        21.39299,
        -99.58181
      ],
      [
        21.39261,
        -99.58176
      ],
      [
        21.39205,
        -99.58167
      ],
      [
        21.39164,
        -99.5816
      ],
      [
        21.39126,
        -99.58167
      ],
      [
        21.39109,
        -99.58201
      ],
      [
        21.39099,
        -99.58235
      ],
      [
        21.39084,
        -99.58264
      ],
      [
        21.39052,
        -99.58276
      ],
      [
        21.39,
        -99.58265
      ],
      [
        21.38955,
        -99.58248
      ],
      [
        21.38905,
        -99.58231
      ],
      [
        21.3887,
        -99.58221
      ],
      [
        21.38829,
        -99.58214
      ],
      [
        21.3878,
        -99.58221
      ],
      [
        21.3873,
        -99.5823
      ],
      [
        21.38678,
        -99.58238
      ],
      [
        21.38643,
        -99.58246
      ],
      [
        21.38589,
        -99.58253
      ],
      [
        21.38551,
        -99.58256
      ],
      [
        21.38491,
        -99.58246
      ],
      [
        21.38454,
        -99.58242
      ],
      [
        21.38405,
        -99.58228
      ],
      [
        21.38361,
        -99.58213
      ],
      [
        21.38327,
        -99.58202
      ],
      [
        21.38291,
        -99.58172
      ],
      [
        21.38271,
        -99.5815
      ],
      [
        21.3825,
        -99.58126
      ],
      [
        21.38224,
        -99.58106
      ],
      [
        21.38182,
        -99.58088
      ],
      [
        21.38147,
        -99.58071
      ],
      [
        21.38118,
        -99.58056
      ],
      [
        21.38083,
        -99.58032
      ],
      [
        21.3806,
        -99.58014
      ],
      [
        21.37982,
        -99.57951
      ],
      [
        21.37933,
        -99.57911
      ],
      [
        21.37857,
        -99.5785
      ],
      [
        21.37835,
        -99.5783
      ],
      [
        21.37811,
        -99.57805
      ],
      [
        21.37792,
        -99.57778
      ],
      [
        21.37775,
        -99.57753
      ],
      [
        21.37757,
        -99.57726
      ],
      [
        21.37733,
        -99.57704
      ],
      [
        21.37694,
        -99.57685
      ],
      [
        21.37666,
        -99.57672
      ],
      [
        21.37576,
        -99.57632
      ],
      [
        21.37531,
        -99.57611
      ],
      [
        21.37495,
        -99.57596
      ],
      [
        21.37463,
        -99.57574
      ],
      [
        21.37446,
        -99.57539
      ],
      [
        21.37436,
        -99.5748
      ],
      [
        21.37422,
        -99.57439
      ],
      [
        21.37396,
        -99.57413
      ],
      [
        21.37345,
        -99.5738
      ],
      [
        21.37288,
        -99.57343
      ],
      [
        21.37243,
        -99.57316
      ],
      [
        21.37154,
        -99.57259
      ],
      [
        21.37102,
        -99.57226
      ],
      [
        21.36997,
        -99.57159
      ],
      [
        21.36945,
        -99.5712
      ],
      [
        21.36812,
        -99.57022
      ],
      [
        21.36763,
        -99.56985
      ],
      [
        21.36734,
        -99.5696
      ],
      [
        21.36705,
        -99.56922
      ],
      [
        21.36643,
        -99.56824
      ],
      [
        21.36602,
        -99.56762
      ],
      [
        21.36566,
        -99.56706
      ],
      [
        21.36534,
        -99.56664
      ],
      [
        21.36462,
        -99.56592
      ],
      [
        21.36441,
        -99.56571
      ],
      [
        21.36417,
        -99.56542
      ],
      [
        21.36379,
        -99.5651
      ],
      [
        21.36349,
        -99.56489
      ],
      [
        21.36324,
        -99.56471
      ],
      [
        21.36299,
        -99.56445
      ],
      [
        21.36283,
        -99.56418
      ],
      [
        21.36232,
        -99.56315
      ],
      [
        21.36211,
        -99.56271
      ],
      [
        21.36194,
        -99.56245
      ],
      [
        21.36174,
        -99.5622
      ],
      [
        21.36156,
        -99.56193
      ],
      [
        21.3614,
        -99.56132
      ],
      [
        21.3612,
        -99.561
      ],
      [
        21.36095,
        -99.56079
      ],
      [
        21.3607,
        -99.56056
      ],
      [
        21.36052,
        -99.56022
      ],
      [
        21.36058,
        -99.55973
      ],
      [
        21.36051,
        -99.55927
      ],
      [
        21.36034,
        -99.55897
      ],
      [
        21.36017,
        -99.55856
      ],
      [
        21.36001,
        -99.55793
      ],
      [
        21.35999,
        -99.55754
      ],
      [
        21.3601,
        -99.55725
      ],
      [
        21.36058,
        -99.5566
      ],
      [
        21.36072,
        -99.55632
      ],
      [
        21.36061,
        -99.5559
      ],
      [
        21.36022,
        -99.55567
      ],
      [
        21.35956,
        -99.55541
      ],
      [
        21.35907,
        -99.55525
      ],
      [
        21.35868,
        -99.55516
      ],
      [
        21.35783,
        -99.55519
      ],
      [
        21.35728,
        -99.55526
      ],
      [
        21.35676,
        -99.55545
      ],
      [
        21.35633,
        -99.55569
      ],
      [
        21.35589,
        -99.55584
      ],
      [
        21.35539,
        -99.55565
      ],
      [
        21.35506,
        -99.55539
      ],
      [
        21.35486,
        -99.55511
      ],
      [
        21.35476,
        -99.55469
      ],
      [
        21.35474,
        -99.5543
      ],
      [
        21.35475,
        -99.5539
      ],
      [
        21.35486,
        -99.55305
      ],
      [
        21.35498,
        -99.55192
      ],
      [
        21.35499,
        -99.55145
      ],
      [
        21.35492,
        -99.55104
      ],
      [
        21.35471,
        -99.55068
      ],
      [
        21.35407,
        -99.55003
      ],
      [
        21.35375,
        -99.54977
      ],
      [
        21.35343,
        -99.54963
      ],
      [
        21.3528,
        -99.54942
      ],
      [
        21.35238,
        -99.54935
      ],
      [
        21.35186,
        -99.54945
      ],
      [
        21.35133,
        -99.54969
      ],
      [
        21.35064,
        -99.54988
      ],
      [
        21.35004,
        -99.55007
      ],
      [
        21.34965,
        -99.55017
      ],
      [
        21.34894,
        -99.55024
      ],
      [
        21.34832,
        -99.55021
      ],
      [
        21.34788,
        -99.55002
      ],
      [
        21.34761,
        -99.54979
      ],
      [
        21.34743,
        -99.54956
      ],
      [
        21.34722,
        -99.54901
      ],
      [
        21.34723,
        -99.54855
      ],
      [
        21.34754,
        -99.54707
      ],
      [
        21.34776,
        -99.54595
      ],
      [
        21.34781,
        -99.54555
      ],
      [
        21.34767,
        -99.54491
      ],
      [
        21.34741,
        -99.54452
      ],
      [
        21.34706,
        -99.54426
      ],
      [
        21.34675,
        -99.54409
      ],
      [
        21.34635,
        -99.54389
      ],
      [
        21.34595,
        -99.54366
      ],
      [
        21.34566,
        -99.54347
      ],
      [
        21.34536,
        -99.5432
      ],
      [
        21.34505,
        -99.54284
      ],
      [
        21.34486,
        -99.54257
      ],
      [
        21.34467,
        -99.54225
      ],
      [
        21.34443,
        -99.54169
      ],
      [
        21.34389,
        -99.54041
      ],
      [
        21.34362,
        -99.53992
      ],
      [
        21.34337,
        -99.53966
      ],
      [
        21.34305,
        -99.53938
      ],
      [
        21.34263,
        -99.53909
      ],
      [
        21.3423,
        -99.53885
      ],
      [
        21.34189,
        -99.53841
      ],
      [
        21.34163,
        -99.53807
      ],
      [
        21.34129,
        -99.53766
      ],
      [
        21.34102,
        -99.53734
      ],
      [
        21.34051,
        -99.53687
      ],
      [
        21.34029,
        -99.53664
      ],
      [
        21.33999,
        -99.53624
      ],
      [
        21.33943,
        -99.53531
      ],
      [
        21.33919,
        -99.53499
      ],
      [
        21.33877,
        -99.53463
      ],
      [
        21.33833,
        -99.53442
      ],
      [
        21.33765,
        -99.5341
      ],
      [
        21.33721,
        -99.53385
      ],
      [
        21.33698,
        -99.53365
      ],
      [
        21.33674,
        -99.53342
      ],
      [
        21.33613,
        -99.53279
      ],
      [
        21.3358,
        -99.53258
      ],
      [
        21.3355,
        -99.53247
      ],
      [
        21.3346,
        -99.53219
      ],
      [
        21.33428,
        -99.53207
      ],
      [
        21.3339,
        -99.53176
      ],
      [
        21.33371,
        -99.5315
      ],
      [
        21.33356,
        -99.5311
      ],
      [
        21.33348,
        -99.53077
      ],
      [
        21.33349,
        -99.52996
      ],
      [
        21.33354,
        -99.52941
      ],
      [
        21.33354,
        -99.52895
      ],
      [
        21.33342,
        -99.52861
      ],
      [
        21.33327,
        -99.52835
      ],
      [
        21.33227,
        -99.52708
      ],
      [
        21.33196,
        -99.52668
      ],
      [
        21.33153,
        -99.52613
      ],
      [
        21.33123,
        -99.52576
      ],
      [
        21.33103,
        -99.52539
      ],
      [
        21.33092,
        -99.52488
      ],
      [
        21.33091,
        -99.52429
      ],
      [
        21.33076,
        -99.52362
      ],
      [
        21.33017,
        -99.52267
      ],
      [
        21.32983,
        -99.52217
      ],
      [
        21.32966,
        -99.52194
      ],
      [
        21.32945,
        -99.52173
      ],
      [
        21.32892,
        -99.52143
      ],
      [
        21.32857,
        -99.52129
      ],
      [
        21.32748,
        -99.52078
      ],
      [
        21.327,
        -99.52066
      ],
      [
        21.32661,
        -99.52068
      ],
      [
        21.3261,
        -99.52075
      ],
      [
        21.32575,
        -99.5207
      ],
      [
        21.32537,
        -99.52053
      ],
      [
        21.32508,
        -99.52034
      ],
      [
        21.32461,
        -99.52002
      ],
      [
        21.32433,
        -99.51976
      ],
      [
        21.32384,
        -99.51907
      ],
      [
        21.3233,
        -99.51818
      ],
      [
        21.3224,
        -99.51675
      ],
      [
        21.32222,
        -99.51649
      ],
      [
        21.32194,
        -99.51615
      ],
      [
        21.32118,
        -99.51542
      ],
      [
        21.32076,
        -99.51515
      ],
      [
        21.32038,
        -99.51501
      ],
      [
        21.31977,
        -99.51493
      ],
      [
        21.31943,
        -99.51486
      ],
      [
        21.31868,
        -99.51456
      ],
      [
        21.31831,
        -99.51438
      ],
      [
        21.31766,
        -99.51408
      ],
      [
        21.31691,
        -99.51373
      ],
      [
        21.31644,
        -99.5135
      ],
      [
        21.316,
        -99.5133
      ],
      [
        21.31567,
        -99.51315
      ],
      [
        21.31524,
        -99.51308
      ],
      [
        21.31462,
        -99.51311
      ],
      [
        21.31418,
        -99.51316
      ],
      [
        21.31368,
        -99.5132
      ],
      [
        21.3132,
        -99.51323
      ],
      [
        21.31229,
        -99.51332
      ],
      [
        21.31177,
        -99.51336
      ],
      [
        21.3108,
        -99.51323
      ],
      [
        21.31031,
        -99.51318
      ],
      [
        21.30984,
        -99.51309
      ],
      [
        21.30943,
        -99.51296
      ],
      [
        21.3083,
        -99.51243
      ],
      [
        21.30788,
        -99.51223
      ],
      [
        21.30646,
        -99.51158
      ],
      [
        21.30604,
        -99.51139
      ],
      [
        21.30556,
        -99.51119
      ],
      [
        21.3052,
        -99.51101
      ],
      [
        21.30373,
        -99.51035
      ],
      [
        21.30288,
        -99.50996
      ],
      [
        21.30247,
        -99.50993
      ],
      [
        21.30157,
        -99.51066
      ],
      [
        21.30124,
        -99.51094
      ],
      [
        21.30089,
        -99.51105
      ],
      [
        21.30059,
        -99.51083
      ],
      [
        21.3004,
        -99.50996
      ],
      [
        21.3003,
        -99.50949
      ],
      [
        21.30017,
        -99.50919
      ],
      [
        21.29994,
        -99.50897
      ],
      [
        21.29963,
        -99.50885
      ],
      [
        21.29917,
        -99.50892
      ],
      [
        21.29801,
        -99.50956
      ],
      [
        21.29691,
        -99.51018
      ],
      [
        21.29572,
        -99.51085
      ],
      [
        21.29486,
        -99.51134
      ],
      [
        21.29456,
        -99.51147
      ],
      [
        21.29413,
        -99.51137
      ],
      [
        21.294,
        -99.51079
      ],
      [
        21.2939,
        -99.51041
      ],
      [
        21.2936,
        -99.51016
      ],
      [
        21.29289,
        -99.50995
      ],
      [
        21.2924,
        -99.50982
      ],
      [
        21.2921,
        -99.50969
      ],
      [
        21.29192,
        -99.50939
      ],
      [
        21.29193,
        -99.50883
      ],
      [
        21.29187,
        -99.50848
      ],
      [
        21.29161,
        -99.50798
      ],
      [
        21.2914,
        -99.50772
      ],
      [
        21.2909,
        -99.50771
      ],
      [
        21.28927,
        -99.50825
      ],
      [
        21.28885,
        -99.50829
      ],
      [
        21.2878,
        -99.50775
      ],
      [
        21.28754,
        -99.5076
      ],
      [
        21.28725,
        -99.50748
      ],
      [
        21.28685,
        -99.50749
      ],
      [
        21.28642,
        -99.5076
      ],
      [
        21.28594,
        -99.50768
      ],
      [
        21.28559,
        -99.50778
      ],
      [
        21.28534,
        -99.50805
      ],
      [
        21.28484,
        -99.50949
      ],
      [
        21.28467,
        -99.50979
      ],
      [
        21.28433,
        -99.50993
      ],
      [
        21.28402,
        -99.50974
      ],
      [
        21.28372,
        -99.50862
      ],
      [
        21.28357,
        -99.50836
      ],
      [
        21.28306,
        -99.50791
      ],
      [
        21.28287,
        -99.50761
      ],
      [
        21.28292,
        -99.50677
      ],
      [
        21.28292,
        -99.50622
      ],
      [
        21.28284,
        -99.50587
      ],
      [
        21.28265,
        -99.50511
      ],
      [
        21.28254,
        -99.50465
      ],
      [
        21.28237,
        -99.50437
      ],
      [
        21.28154,
        -99.5038
      ],
      [
        21.28133,
        -99.5035
      ],
      [
        21.28145,
        -99.50307
      ],
      [
        21.2819,
        -99.50279
      ],
      [
        21.28211,
        -99.5026
      ],
      [
        21.28212,
        -99.50215
      ],
      [
        21.28192,
        -99.50192
      ],
      [
        21.28152,
        -99.50156
      ],
      [
        21.28124,
        -99.50131
      ],
      [
        21.28103,
        -99.50112
      ],
      [
        21.28069,
        -99.50092
      ],
      [
        21.28034,
        -99.50086
      ],
      [
        21.27997,
        -99.50082
      ],
      [
        21.27963,
        -99.50076
      ],
      [
        21.2793,
        -99.50064
      ],
      [
        21.27899,
        -99.50031
      ],
      [
        21.27888,
        -99.49997
      ],
      [
        21.2789,
        -99.49957
      ],
      [
        21.2791,
        -99.49919
      ],
      [
        21.27926,
        -99.49894
      ],
      [
        21.27944,
        -99.49863
      ],
      [
        21.2795,
        -99.49825
      ],
      [
        21.27927,
        -99.49789
      ],
      [
        21.27885,
        -99.49769
      ],
      [
        21.27836,
        -99.49748
      ],
      [
        21.27806,
        -99.49735
      ],
      [
        21.27774,
        -99.49722
      ],
      [
        21.27742,
        -99.49704
      ],
      [
        21.27719,
        -99.49677
      ],
      [
        21.27705,
        -99.49635
      ],
      [
        21.27702,
        -99.49582
      ],
      [
        21.27703,
        -99.49533
      ],
      [
        21.27703,
        -99.49477
      ],
      [
        21.27687,
        -99.49439
      ],
      [
        21.2765,
        -99.49426
      ],
      [
        21.27602,
        -99.49429
      ],
      [
        21.27562,
        -99.49427
      ],
      [
        21.2753,
        -99.49413
      ],
      [
        21.27502,
        -99.494
      ],
      [
        21.27457,
        -99.49396
      ],
      [
        21.27407,
        -99.49391
      ],
      [
        21.27372,
        -99.49383
      ],
      [
        21.27338,
        -99.49371
      ],
      [
        21.27286,
        -99.49354
      ],
      [
        21.27245,
        -99.49341
      ],
      [
        21.27195,
        -99.49325
      ],
      [
        21.27161,
        -99.49313
      ],
      [
        21.27101,
        -99.49294
      ],
      [
        21.2706,
        -99.49282
      ],
      [
        21.27,
        -99.49263
      ],
      [
        21.26954,
        -99.49247
      ],
      [
        21.26918,
        -99.49236
      ],
      [
        21.26797,
        -99.49196
      ],
      [
        21.26675,
        -99.49156
      ],
      [
        21.26616,
        -99.49137
      ],
      [
        21.2658,
        -99.49128
      ],
      [
        21.26534,
        -99.49133
      ],
      [
        21.26496,
        -99.49144
      ],
      [
        21.26461,
        -99.49155
      ],
      [
        21.26417,
        -99.49169
      ],
      [
        21.26376,
        -99.49182
      ],
      [
        21.2632,
        -99.49183
      ],
      [
        21.26278,
        -99.49171
      ],
      [
        21.26217,
        -99.49137
      ],
      [
        21.26191,
        -99.49121
      ],
      [
        21.26154,
        -99.491
      ],
      [
        21.26112,
        -99.49077
      ],
      [
        21.26087,
        -99.49055
      ],
      [
        21.26074,
        -99.49015
      ],
      [
        21.26065,
        -99.48978
      ],
      [
        21.26025,
        -99.48923
      ],
      [
        21.25976,
        -99.48873
      ],
      [
        21.25943,
        -99.48845
      ],
      [
        21.25914,
        -99.48833
      ],
      [
        21.25849,
        -99.48824
      ],
      [
        21.25802,
        -99.48819
      ],
      [
        21.25755,
        -99.48814
      ],
      [
        21.2571,
        -99.48802
      ],
      [
        21.25641,
        -99.48769
      ],
      [
        21.2561,
        -99.48755
      ],
      [
        21.25559,
        -99.48733
      ],
      [
        21.2552,
        -99.48715
      ],
      [
        21.25475,
        -99.48694
      ],
      [
        21.25423,
        -99.48672
      ],
      [
        21.25393,
        -99.48659
      ],
      [
        21.25357,
        -99.48641
      ],
      [
        21.25325,
        -99.48623
      ],
      [
        21.25305,
        -99.48597
      ],
      [
        21.25296,
        -99.48552
      ],
      [
        21.25285,
        -99.48509
      ],
      [
        21.25266,
        -99.48486
      ],
      [
        21.25219,
        -99.48468
      ],
      [
        21.25132,
        -99.4846
      ],
      [
        21.25073,
        -99.48454
      ],
      [
        21.25,
        -99.48446
      ],
      [
        21.24963,
        -99.4844
      ],
      [
        21.24913,
        -99.48419
      ],
      [
        21.24873,
        -99.48405
      ],
      [
        21.24762,
        -99.48394
      ],
      [
        21.24723,
        -99.48393
      ],
      [
        21.24682,
        -99.48393
      ],
      [
        21.24575,
        -99.48391
      ],
      [
        21.2451,
        -99.48391
      ],
      [
        21.24469,
        -99.4839
      ],
      [
        21.24432,
        -99.48386
      ],
      [
        21.24396,
        -99.48378
      ],
      [
        21.24334,
        -99.48361
      ],
      [
        21.24302,
        -99.48352
      ],
      [
        21.24262,
        -99.48338
      ],
      [
        21.2421,
        -99.48323
      ],
      [
        21.2415,
        -99.48304
      ],
      [
        21.2403,
        -99.48267
      ],
      [
        21.23997,
        -99.48258
      ],
      [
        21.23936,
        -99.48241
      ],
      [
        21.23879,
        -99.48225
      ],
      [
        21.23847,
        -99.48207
      ],
      [
        21.23798,
        -99.48158
      ],
      [
        21.23776,
        -99.48129
      ],
      [
        21.23759,
        -99.48106
      ],
      [
        21.2374,
        -99.4808
      ],
      [
        21.23712,
        -99.48054
      ],
      [
        21.23681,
        -99.48041
      ],
      [
        21.23628,
        -99.48035
      ],
      [
        21.23578,
        -99.48028
      ],
      [
        21.23535,
        -99.48014
      ],
      [
        21.235,
        -99.47978
      ],
      [
        21.23468,
        -99.47946
      ],
      [
        21.2343,
        -99.47932
      ],
      [
        21.23377,
        -99.47935
      ],
      [
        21.23255,
        -99.47947
      ],
      [
        21.23196,
        -99.47953
      ],
      [
        21.23151,
        -99.47932
      ],
      [
        21.23118,
        -99.47891
      ],
      [
        21.23083,
        -99.47853
      ],
      [
        21.23047,
        -99.47839
      ],
      [
        21.23013,
        -99.47847
      ],
      [
        21.22978,
        -99.47871
      ],
      [
        21.22938,
        -99.47887
      ],
      [
        21.22893,
        -99.47878
      ],
      [
        21.22828,
        -99.47854
      ],
      [
        21.22792,
        -99.47843
      ],
      [
        21.22757,
        -99.4783
      ],
      [
        21.22574,
        -99.47763
      ],
      [
        21.22503,
        -99.47742
      ],
      [
        21.2245,
        -99.47723
      ],
      [
        21.22372,
        -99.47696
      ],
      [
        21.22286,
        -99.47667
      ],
      [
        21.2225,
        -99.47655
      ],
      [
        21.22203,
        -99.47659
      ],
      [
        21.22175,
        -99.47673
      ],
      [
        21.22139,
        -99.47698
      ],
      [
        21.22109,
        -99.47709
      ],
      [
        21.22058,
        -99.47695
      ],
      [
        21.22029,
        -99.47682
      ],
      [
        21.21962,
        -99.47646
      ],
      [
        21.2193,
        -99.47628
      ],
      [
        21.21875,
        -99.47595
      ],
      [
        21.21841,
        -99.47584
      ],
      [
        21.21821,
        -99.47551
      ],
      [
        21.2181,
        -99.47517
      ],
      [
        21.2179,
        -99.47452
      ],
      [
        21.21729,
        -99.47414
      ],
      [
        21.21717,
        -99.47456
      ],
      [
        21.21662,
        -99.47453
      ],
      [
        21.21625,
        -99.47434
      ],
      [
        21.2167,
        -99.47345
      ],
      [
        21.21683,
        -99.47317
      ],
      [
        21.21713,
        -99.47259
      ],
      [
        21.21777,
        -99.473
      ],
      [
        21.21752,
        -99.4735
      ],
      [
        21.21741,
        -99.47383
      ],
      [
        21.21729,
        -99.47414
      ],
      [
        21.21717,
        -99.47456
      ],
      [
        21.21662,
        -99.47453
      ],
      [
        21.21625,
        -99.47434
      ],
      [
        21.2167,
        -99.47345
      ],
      [
        21.21619,
        -99.47324
      ],
      [
        21.21589,
        -99.47312
      ],
      [
        21.21584,
        -99.47231
      ],
      [
        21.21587,
        -99.47191
      ],
      [
        21.21526,
        -99.47187
      ],
      [
        21.21469,
        -99.47166
      ],
      [
        21.2144,
        -99.47143
      ],
      [
        21.21435,
        -99.47073
      ],
      [
        21.21439,
        -99.47025
      ],
      [
        21.21444,
        -99.46983
      ],
      [
        21.21448,
        -99.46931
      ],
      [
        21.21464,
        -99.46883
      ],
      [
        21.21499,
        -99.4685
      ],
      [
        21.21546,
        -99.46819
      ],
      [
        21.21575,
        -99.4679
      ],
      [
        21.21589,
        -99.46754
      ],
      [
        21.2159,
        -99.46706
      ],
      [
        21.21588,
        -99.46628
      ],
      [
        21.21585,
        -99.46579
      ],
      [
        21.21583,
        -99.46519
      ],
      [
        21.21581,
        -99.46469
      ],
      [
        21.21574,
        -99.46432
      ],
      [
        21.21542,
        -99.46356
      ],
      [
        21.21524,
        -99.46318
      ],
      [
        21.21486,
        -99.46234
      ],
      [
        21.21471,
        -99.46204
      ],
      [
        21.21443,
        -99.46147
      ],
      [
        21.21401,
        -99.46062
      ],
      [
        21.21364,
        -99.45987
      ],
      [
        21.2134,
        -99.45931
      ],
      [
        21.21312,
        -99.45871
      ],
      [
        21.21296,
        -99.45839
      ],
      [
        21.21261,
        -99.45763
      ],
      [
        21.21235,
        -99.45714
      ],
      [
        21.21184,
        -99.4565
      ],
      [
        21.21053,
        -99.45505
      ],
      [
        21.2103,
        -99.45484
      ],
      [
        21.20838,
        -99.45349
      ],
      [
        21.208,
        -99.45322
      ],
      [
        21.20672,
        -99.45232
      ],
      [
        21.20616,
        -99.4518
      ],
      [
        21.20366,
        -99.44947
      ],
      [
        21.20294,
        -99.44889
      ],
      [
        21.20143,
        -99.4481
      ],
      [
        21.20104,
        -99.44782
      ],
      [
        21.20068,
        -99.44755
      ],
      [
        21.20045,
        -99.44736
      ],
      [
        21.20018,
        -99.44701
      ],
      [
        21.19955,
        -99.44585
      ],
      [
        21.19934,
        -99.44544
      ],
      [
        21.1991,
        -99.44514
      ],
      [
        21.19881,
        -99.44499
      ],
      [
        21.19838,
        -99.44502
      ],
      [
        21.19803,
        -99.44519
      ],
      [
        21.19768,
        -99.44534
      ],
      [
        21.19725,
        -99.44541
      ],
      [
        21.19686,
        -99.44528
      ],
      [
        21.1966,
        -99.44501
      ],
      [
        21.19648,
        -99.44472
      ],
      [
        21.19641,
        -99.44429
      ],
      [
        21.19633,
        -99.44371
      ],
      [
        21.19618,
        -99.44335
      ],
      [
        21.196,
        -99.44307
      ],
      [
        21.19571,
        -99.44268
      ],
      [
        21.19532,
        -99.44214
      ],
      [
        21.19512,
        -99.44188
      ],
      [
        21.19483,
        -99.44161
      ],
      [
        21.19445,
        -99.44141
      ],
      [
        21.19402,
        -99.44139
      ],
      [
        21.19363,
        -99.44155
      ],
      [
        21.19334,
        -99.44184
      ],
      [
        21.19254,
        -99.44274
      ],
      [
        21.19226,
        -99.44302
      ],
      [
        21.1919,
        -99.44323
      ],
      [
        21.19145,
        -99.44333
      ],
      [
        21.1909,
        -99.44334
      ],
      [
        21.19031,
        -99.44335
      ],
      [
        21.18964,
        -99.44335
      ],
      [
        21.18922,
        -99.44331
      ],
      [
        21.18784,
        -99.44295
      ],
      [
        21.18723,
        -99.44277
      ],
      [
        21.18635,
        -99.44251
      ],
      [
        21.1855,
        -99.44228
      ],
      [
        21.18372,
        -99.44179
      ],
      [
        21.18211,
        -99.44134
      ],
      [
        21.18144,
        -99.44115
      ],
      [
        21.18042,
        -99.44087
      ],
      [
        21.17951,
        -99.44061
      ],
      [
        21.17916,
        -99.4405
      ],
      [
        21.17883,
        -99.44039
      ],
      [
        21.17848,
        -99.44015
      ],
      [
        21.17824,
        -99.43989
      ],
      [
        21.1781,
        -99.43963
      ],
      [
        21.17798,
        -99.43923
      ],
      [
        21.17797,
        -99.43882
      ],
      [
        21.17803,
        -99.43845
      ],
      [
        21.17813,
        -99.43803
      ],
      [
        21.17821,
        -99.43766
      ],
      [
        21.17825,
        -99.43717
      ],
      [
        21.17823,
        -99.43668
      ],
      [
        21.17817,
        -99.43603
      ],
      [
        21.1781,
        -99.43544
      ],
      [
        21.17804,
        -99.43505
      ],
      [
        21.17787,
        -99.43443
      ],
      [
        21.17694,
        -99.43156
      ],
      [
        21.17642,
        -99.42998
      ],
      [
        21.17523,
        -99.42632
      ],
      [
        21.17498,
        -99.42554
      ],
      [
        21.17487,
        -99.42519
      ],
      [
        21.17481,
        -99.4248
      ],
      [
        21.17482,
        -99.42435
      ],
      [
        21.17486,
        -99.42391
      ],
      [
        21.17495,
        -99.42333
      ],
      [
        21.17514,
        -99.42215
      ],
      [
        21.17522,
        -99.42148
      ],
      [
        21.17535,
        -99.42044
      ],
      [
        21.17542,
        -99.41998
      ],
      [
        21.17559,
        -99.41929
      ],
      [
        21.17567,
        -99.41888
      ],
      [
        21.17568,
        -99.41845
      ],
      [
        21.17563,
        -99.41805
      ],
      [
        21.17551,
        -99.41764
      ],
      [
        21.17539,
        -99.4173
      ],
      [
        21.17499,
        -99.41633
      ],
      [
        21.17442,
        -99.41494
      ],
      [
        21.17413,
        -99.41424
      ],
      [
        21.1739,
        -99.41362
      ],
      [
        21.17373,
        -99.41321
      ],
      [
        21.17321,
        -99.41192
      ],
      [
        21.17303,
        -99.41146
      ],
      [
        21.17285,
        -99.41105
      ],
      [
        21.17268,
        -99.41067
      ],
      [
        21.17242,
        -99.41019
      ],
      [
        21.17223,
        -99.40987
      ],
      [
        21.17184,
        -99.40925
      ],
      [
        21.17123,
        -99.40826
      ],
      [
        21.17077,
        -99.40753
      ],
      [
        21.17041,
        -99.40695
      ],
      [
        21.17005,
        -99.40632
      ],
      [
        21.16982,
        -99.40585
      ],
      [
        21.16966,
        -99.40547
      ],
      [
        21.16947,
        -99.40492
      ],
      [
        21.1693,
        -99.40447
      ],
      [
        21.16915,
        -99.40404
      ],
      [
        21.16896,
        -99.40351
      ],
      [
        21.16871,
        -99.40279
      ],
      [
        21.16849,
        -99.40218
      ],
      [
        21.16784,
        -99.40033
      ],
      [
        21.16766,
        -99.39983
      ],
      [
        21.16737,
        -99.39902
      ],
      [
        21.16689,
        -99.39766
      ],
      [
        21.16619,
        -99.39569
      ],
      [
        21.16584,
        -99.39472
      ],
      [
        21.16571,
        -99.39433
      ],
      [
        21.16559,
        -99.39391
      ],
      [
        21.16556,
        -99.39341
      ],
      [
        21.16555,
        -99.39292
      ],
      [
        21.16554,
        -99.39219
      ],
      [
        21.16552,
        -99.39081
      ],
      [
        21.16564,
        -99.39041
      ],
      [
        21.1658,
        -99.39013
      ],
      [
        21.16616,
        -99.38972
      ],
      [
        21.16672,
        -99.3891
      ],
      [
        21.16694,
        -99.38885
      ],
      [
        21.16716,
        -99.38855
      ],
      [
        21.16733,
        -99.3882
      ],
      [
        21.16756,
        -99.38721
      ],
      [
        21.16855,
        -99.38229
      ],
      [
        21.16856,
        -99.38174
      ],
      [
        21.16845,
        -99.38126
      ],
      [
        21.16693,
        -99.37761
      ],
      [
        21.16678,
        -99.37734
      ],
      [
        21.16611,
        -99.37657
      ],
      [
        21.16593,
        -99.37629
      ],
      [
        21.1658,
        -99.37589
      ],
      [
        21.16572,
        -99.37491
      ],
      [
        21.1656,
        -99.37315
      ],
      [
        21.16567,
        -99.37275
      ],
      [
        21.16593,
        -99.37218
      ],
      [
        21.16586,
        -99.37174
      ],
      [
        21.16563,
        -99.37144
      ],
      [
        21.16546,
        -99.37118
      ],
      [
        21.16512,
        -99.37049
      ],
      [
        21.16502,
        -99.37011
      ],
      [
        21.16492,
        -99.36892
      ],
      [
        21.16478,
        -99.36857
      ],
      [
        21.16438,
        -99.36831
      ],
      [
        21.16413,
        -99.36809
      ],
      [
        21.16398,
        -99.36766
      ],
      [
        21.16392,
        -99.36731
      ],
      [
        21.16403,
        -99.36698
      ],
      [
        21.16465,
        -99.36652
      ],
      [
        21.16482,
        -99.36624
      ],
      [
        21.1647,
        -99.36586
      ],
      [
        21.1644,
        -99.36547
      ],
      [
        21.16434,
        -99.36503
      ],
      [
        21.16449,
        -99.36465
      ],
      [
        21.16452,
        -99.3642
      ],
      [
        21.16427,
        -99.36384
      ],
      [
        21.16335,
        -99.36301
      ],
      [
        21.16317,
        -99.3627
      ],
      [
        21.16307,
        -99.36225
      ],
      [
        21.16319,
        -99.36142
      ],
      [
        21.16333,
        -99.36095
      ],
      [
        21.16354,
        -99.3606
      ],
      [
        21.16405,
        -99.36026
      ],
      [
        21.16436,
        -99.36001
      ],
      [
        21.16455,
        -99.35969
      ],
      [
        21.16475,
        -99.35921
      ],
      [
        21.1649,
        -99.35885
      ],
      [
        21.16506,
        -99.35838
      ],
      [
        21.16513,
        -99.35793
      ],
      [
        21.16523,
        -99.35691
      ],
      [
        21.16529,
        -99.35638
      ],
      [
        21.16544,
        -99.35599
      ],
      [
        21.16574,
        -99.35573
      ],
      [
        21.16639,
        -99.35558
      ],
      [
        21.16677,
        -99.35552
      ],
      [
        21.16705,
        -99.35534
      ],
      [
        21.16714,
        -99.355
      ],
      [
        21.16706,
        -99.35453
      ],
      [
        21.16711,
        -99.35411
      ],
      [
        21.16744,
        -99.35389
      ],
      [
        21.16794,
        -99.35381
      ],
      [
        21.16829,
        -99.35375
      ],
      [
        21.16861,
        -99.35362
      ],
      [
        21.1688,
        -99.35341
      ],
      [
        21.16894,
        -99.35312
      ],
      [
        21.16892,
        -99.35269
      ],
      [
        21.16879,
        -99.35225
      ],
      [
        21.16829,
        -99.35066
      ],
      [
        21.16811,
        -99.35008
      ],
      [
        21.16803,
        -99.34968
      ],
      [
        21.16808,
        -99.34932
      ],
      [
        21.16824,
        -99.34898
      ],
      [
        21.16869,
        -99.34838
      ],
      [
        21.16887,
        -99.34814
      ],
      [
        21.16902,
        -99.34785
      ],
      [
        21.16911,
        -99.34747
      ],
      [
        21.16949,
        -99.34426
      ],
      [
        21.16965,
        -99.34285
      ],
      [
        21.16966,
        -99.34245
      ],
      [
        21.16956,
        -99.3416
      ],
      [
        21.1696,
        -99.3411
      ],
      [
        21.16995,
        -99.33973
      ],
      [
        21.17004,
        -99.33925
      ],
      [
        21.17037,
        -99.33633
      ],
      [
        21.17083,
        -99.33258
      ],
      [
        21.17089,
        -99.33219
      ],
      [
        21.17097,
        -99.33187
      ],
      [
        21.17124,
        -99.33087
      ],
      [
        21.17141,
        -99.33034
      ],
      [
        21.1716,
        -99.32994
      ],
      [
        21.17221,
        -99.32904
      ],
      [
        21.17237,
        -99.32871
      ],
      [
        21.17255,
        -99.32809
      ],
      [
        21.17272,
        -99.32777
      ],
      [
        21.17316,
        -99.32762
      ],
      [
        21.17491,
        -99.3279
      ],
      [
        21.17529,
        -99.32792
      ],
      [
        21.17555,
        -99.32776
      ],
      [
        21.17579,
        -99.32726
      ],
      [
        21.176,
        -99.32703
      ],
      [
        21.17638,
        -99.32691
      ],
      [
        21.17674,
        -99.32682
      ],
      [
        21.17691,
        -99.32652
      ],
      [
        21.17684,
        -99.32617
      ],
      [
        21.17666,
        -99.32586
      ],
      [
        21.17658,
        -99.32549
      ],
      [
        21.17673,
        -99.32497
      ],
      [
        21.17688,
        -99.3247
      ],
      [
        21.17718,
        -99.32454
      ],
      [
        21.17821,
        -99.32476
      ],
      [
        21.17852,
        -99.32493
      ],
      [
        21.17887,
        -99.32546
      ],
      [
        21.1792,
        -99.32566
      ],
      [
        21.17951,
        -99.32549
      ],
      [
        21.17973,
        -99.32477
      ],
      [
        21.17972,
        -99.32435
      ],
      [
        21.17929,
        -99.32378
      ],
      [
        21.17876,
        -99.32336
      ],
      [
        21.17853,
        -99.32307
      ],
      [
        21.17856,
        -99.32269
      ],
      [
        21.17892,
        -99.32243
      ],
      [
        21.17931,
        -99.32233
      ],
      [
        21.17968,
        -99.32224
      ],
      [
        21.18005,
        -99.32215
      ],
      [
        21.18043,
        -99.32193
      ],
      [
        21.18068,
        -99.32174
      ],
      [
        21.18105,
        -99.32147
      ],
      [
        21.18169,
        -99.32104
      ],
      [
        21.18207,
        -99.32073
      ],
      [
        21.18279,
        -99.32019
      ],
      [
        21.18386,
        -99.32032
      ],
      [
        21.18459,
        -99.32038
      ],
      [
        21.18502,
        -99.32044
      ],
      [
        21.18507,
        -99.31973
      ],
      [
        21.18511,
        -99.31911
      ],
      [
        21.18527,
        -99.31724
      ],
      [
        21.18608,
        -99.31453
      ],
      [
        21.18685,
        -99.31204
      ],
      [
        21.18719,
        -99.31088
      ],
      [
        21.18822,
        -99.30749
      ],
      [
        21.18924,
        -99.30414
      ],
      [
        21.19006,
        -99.30142
      ],
      [
        21.19048,
        -99.30007
      ],
      [
        21.19085,
        -99.29888
      ],
      [
        21.19103,
        -99.2985
      ],
      [
        21.19258,
        -99.29613
      ],
      [
        21.19403,
        -99.29394
      ],
      [
        21.19551,
        -99.29169
      ],
      [
        21.19581,
        -99.29125
      ],
      [
        21.19609,
        -99.29087
      ],
      [
        21.19645,
        -99.29056
      ],
      [
        21.19687,
        -99.29029
      ],
      [
        21.1975,
        -99.29002
      ],
      [
        21.19832,
        -99.28967
      ],
      [
        21.19976,
        -99.28903
      ],
      [
        21.20129,
        -99.28837
      ],
      [
        21.20281,
        -99.28771
      ],
      [
        21.20334,
        -99.28747
      ],
      [
        21.20562,
        -99.28648
      ],
      [
        21.20658,
        -99.28607
      ],
      [
        21.20748,
        -99.28567
      ],
      [
        21.20833,
        -99.2853
      ],
      [
        21.20929,
        -99.28488
      ],
      [
        21.21129,
        -99.28401
      ],
      [
        21.2121,
        -99.28366
      ],
      [
        21.2125,
        -99.28347
      ],
      [
        21.21304,
        -99.28325
      ],
      [
        21.21354,
        -99.28303
      ],
      [
        21.21423,
        -99.28273
      ],
      [
        21.21477,
        -99.28249
      ],
      [
        21.21527,
        -99.28227
      ],
      [
        21.21586,
        -99.28201
      ],
      [
        21.21653,
        -99.28172
      ],
      [
        21.21689,
        -99.28156
      ],
      [
        21.21752,
        -99.28129
      ],
      [
        21.21804,
        -99.28106
      ],
      [
        21.21858,
        -99.28082
      ],
      [
        21.21941,
        -99.28047
      ],
      [
        21.21977,
        -99.2803
      ],
      [
        21.22063,
        -99.27993
      ],
      [
        21.22121,
        -99.27969
      ],
      [
        21.22159,
        -99.27952
      ],
      [
        21.22199,
        -99.27937
      ],
      [
        21.22239,
        -99.27926
      ],
      [
        21.2228,
        -99.27918
      ],
      [
        21.22353,
        -99.27913
      ],
      [
        21.22439,
        -99.27921
      ],
      [
        21.22518,
        -99.27934
      ],
      [
        21.22614,
        -99.27954
      ],
      [
        21.22656,
        -99.27962
      ],
      [
        21.22698,
        -99.27966
      ],
      [
        21.2274,
        -99.27957
      ],
      [
        21.22774,
        -99.27941
      ],
      [
        21.22859,
        -99.27896
      ],
      [
        21.22887,
        -99.27881
      ],
      [
        21.2296,
        -99.27843
      ],
      [
        21.22998,
        -99.27817
      ],
      [
        21.23025,
        -99.27788
      ],
      [
        21.23045,
        -99.27753
      ],
      [
        21.23059,
        -99.27705
      ],
      [
        21.23068,
        -99.2762
      ],
      [
        21.23072,
        -99.27578
      ],
      [
        21.2308,
        -99.27537
      ],
      [
        21.23092,
        -99.27495
      ],
      [
        21.23106,
        -99.27465
      ],
      [
        21.23131,
        -99.27427
      ],
      [
        21.23152,
        -99.27403
      ],
      [
        21.23189,
        -99.27372
      ],
      [
        21.23487,
        -99.2714
      ],
      [
        21.23688,
        -99.26985
      ],
      [
        21.23958,
        -99.26775
      ],
      [
        21.24009,
        -99.26736
      ],
      [
        21.24038,
        -99.26714
      ],
      [
        21.24075,
        -99.2668
      ],
      [
        21.24094,
        -99.26658
      ],
      [
        21.24116,
        -99.26627
      ],
      [
        21.24203,
        -99.26489
      ],
      [
        21.24252,
        -99.26416
      ],
      [
        21.24286,
        -99.2636
      ],
      [
        21.24316,
        -99.26314
      ],
      [
        21.24355,
        -99.26254
      ],
      [
        21.24378,
        -99.26223
      ],
      [
        21.244,
        -99.262
      ],
      [
        21.24457,
        -99.26157
      ],
      [
        21.24495,
        -99.26132
      ],
      [
        21.24523,
        -99.26108
      ],
      [
        21.24602,
        -99.26051
      ],
      [
        21.24634,
        -99.26027
      ],
      [
        21.24682,
        -99.25995
      ],
      [
        21.24625,
        -99.25946
      ],
      [
        21.24543,
        -99.25872
      ],
      [
        21.2446,
        -99.25797
      ],
      [
        21.24426,
        -99.25766
      ],
      [
        21.244,
        -99.25746
      ],
      [
        21.24364,
        -99.25725
      ],
      [
        21.24243,
        -99.25674
      ],
      [
        21.24139,
        -99.25633
      ],
      [
        21.23991,
        -99.25572
      ],
      [
        21.23875,
        -99.25523
      ],
      [
        21.23656,
        -99.25432
      ],
      [
        21.23607,
        -99.25409
      ],
      [
        21.2358,
        -99.25392
      ],
      [
        21.23544,
        -99.25369
      ],
      [
        21.23432,
        -99.25303
      ],
      [
        21.23403,
        -99.25285
      ],
      [
        21.23368,
        -99.25255
      ],
      [
        21.23267,
        -99.25122
      ],
      [
        21.23222,
        -99.25059
      ],
      [
        21.23199,
        -99.25027
      ],
      [
        21.23146,
        -99.24953
      ],
      [
        21.23102,
        -99.24895
      ],
      [
        21.22978,
        -99.24722
      ],
      [
        21.22863,
        -99.24562
      ],
      [
        21.22842,
        -99.24533
      ],
      [
        21.22819,
        -99.245
      ],
      [
        21.22789,
        -99.24464
      ],
      [
        21.22756,
        -99.24431
      ],
      [
        21.22725,
        -99.2441
      ],
      [
        21.2248,
        -99.24268
      ],
      [
        21.22228,
        -99.24121
      ],
      [
        21.2218,
        -99.24089
      ],
      [
        21.22152,
        -99.24066
      ],
      [
        21.22126,
        -99.24042
      ],
      [
        21.21875,
        -99.23794
      ],
      [
        21.21807,
        -99.23728
      ],
      [
        21.21782,
        -99.23706
      ],
      [
        21.21737,
        -99.23682
      ],
      [
        21.21695,
        -99.23672
      ],
      [
        21.21637,
        -99.23666
      ],
      [
        21.21508,
        -99.23648
      ],
      [
        21.2144,
        -99.23637
      ],
      [
        21.21386,
        -99.23631
      ],
      [
        21.21348,
        -99.23624
      ],
      [
        21.21309,
        -99.23607
      ],
      [
        21.21273,
        -99.2358
      ],
      [
        21.21249,
        -99.23559
      ],
      [
        21.21227,
        -99.23529
      ],
      [
        21.2121,
        -99.23492
      ],
      [
        21.212,
        -99.23453
      ],
      [
        21.21191,
        -99.23371
      ],
      [
        21.21186,
        -99.2332
      ],
      [
        21.2118,
        -99.23284
      ],
      [
        21.21165,
        -99.23238
      ],
      [
        21.2115,
        -99.2321
      ],
      [
        21.21101,
        -99.23134
      ],
      [
        21.21031,
        -99.23023
      ],
      [
        21.21009,
        -99.22991
      ],
      [
        21.20988,
        -99.22961
      ],
      [
        21.20936,
        -99.22904
      ],
      [
        21.20823,
        -99.2278
      ],
      [
        21.20774,
        -99.22725
      ],
      [
        21.20738,
        -99.22686
      ],
      [
        21.20712,
        -99.22649
      ],
      [
        21.20692,
        -99.22609
      ],
      [
        21.20677,
        -99.22569
      ],
      [
        21.20669,
        -99.2252
      ],
      [
        21.20686,
        -99.22438
      ],
      [
        21.20715,
        -99.22326
      ],
      [
        21.20704,
        -99.22293
      ],
      [
        21.20674,
        -99.22319
      ],
      [
        21.20646,
        -99.22341
      ],
      [
        21.20612,
        -99.22362
      ],
      [
        21.20562,
        -99.22398
      ],
      [
        21.20522,
        -99.22409
      ],
      [
        21.20477,
        -99.2241
      ],
      [
        21.20433,
        -99.22413
      ],
      [
        21.20395,
        -99.22399
      ],
      [
        21.20346,
        -99.2237
      ],
      [
        21.2031,
        -99.22349
      ],
      [
        21.20265,
        -99.22319
      ],
      [
        21.20225,
        -99.22287
      ],
      [
        21.20199,
        -99.22261
      ],
      [
        21.20172,
        -99.22231
      ],
      [
        21.2015,
        -99.22207
      ],
      [
        21.2013,
        -99.22172
      ],
      [
        21.20118,
        -99.22144
      ],
      [
        21.20096,
        -99.22111
      ],
      [
        21.20078,
        -99.22077
      ],
      [
        21.20067,
        -99.22042
      ],
      [
        21.20048,
        -99.2202
      ],
      [
        21.20015,
        -99.21978
      ],
      [
        21.19987,
        -99.21946
      ],
      [
        21.19964,
        -99.21921
      ],
      [
        21.19947,
        -99.21895
      ],
      [
        21.19927,
        -99.21873
      ],
      [
        21.19901,
        -99.21852
      ],
      [
        21.19942,
        -99.21862
      ],
      [
        21.19975,
        -99.21886
      ],
      [
        21.20015,
        -99.21918
      ],
      [
        21.20039,
        -99.21938
      ],
      [
        21.20072,
        -99.2196
      ],
      [
        21.20096,
        -99.21986
      ],
      [
        21.20122,
        -99.22015
      ],
      [
        21.20147,
        -99.22032
      ],
      [
        21.20165,
        -99.22069
      ],
      [
        21.20182,
        -99.22097
      ],
      [
        21.20206,
        -99.22116
      ],
      [
        21.20234,
        -99.22147
      ],
      [
        21.20254,
        -99.22168
      ],
      [
        21.20281,
        -99.2219
      ],
      [
        21.20334,
        -99.22216
      ],
      [
        21.20377,
        -99.22229
      ],
      [
        21.20415,
        -99.22225
      ],
      [
        21.20439,
        -99.22202
      ],
      [
        21.20469,
        -99.22166
      ],
      [
        21.20496,
        -99.22138
      ],
      [
        21.20524,
        -99.22116
      ],
      [
        21.20572,
        -99.22073
      ],
      [
        21.20585,
        -99.22044
      ],
      [
        21.2055,
        -99.21922
      ],
      [
        21.20542,
        -99.21878
      ],
      [
        21.20535,
        -99.2183
      ],
      [
        21.20526,
        -99.21793
      ],
      [
        21.20512,
        -99.2175
      ],
      [
        21.20492,
        -99.21703
      ],
      [
        21.20458,
        -99.21631
      ],
      [
        21.20431,
        -99.2158
      ],
      [
        21.204,
        -99.21524
      ],
      [
        21.20383,
        -99.21492
      ],
      [
        21.20355,
        -99.2145
      ],
      [
        21.20335,
        -99.21421
      ],
      [
        21.20312,
        -99.21392
      ],
      [
        21.20283,
        -99.21363
      ],
      [
        21.2022,
        -99.21323
      ],
      [
        21.20134,
        -99.21271
      ],
      [
        21.20072,
        -99.21226
      ],
      [
        21.20009,
        -99.21172
      ],
      [
        21.19863,
        -99.21021
      ],
      [
        21.19841,
        -99.21
      ],
      [
        21.19808,
        -99.20972
      ],
      [
        21.19784,
        -99.20956
      ],
      [
        21.19758,
        -99.20942
      ],
      [
        21.19728,
        -99.2093
      ],
      [
        21.19689,
        -99.20914
      ],
      [
        21.19645,
        -99.20903
      ],
      [
        21.19587,
        -99.20905
      ],
      [
        21.19498,
        -99.20908
      ],
      [
        21.19436,
        -99.20908
      ],
      [
        21.19391,
        -99.2091
      ],
      [
        21.19363,
        -99.20923
      ],
      [
        21.19355,
        -99.20963
      ],
      [
        21.19361,
        -99.21006
      ],
      [
        21.19376,
        -99.21095
      ],
      [
        21.19391,
        -99.21173
      ],
      [
        21.19401,
        -99.21211
      ],
      [
        21.19305,
        -99.21197
      ],
      [
        21.19273,
        -99.21186
      ],
      [
        21.19228,
        -99.21181
      ],
      [
        21.1919,
        -99.21161
      ],
      [
        21.19146,
        -99.21145
      ],
      [
        21.19039,
        -99.21128
      ],
      [
        21.19003,
        -99.21122
      ],
      [
        21.18959,
        -99.21123
      ],
      [
        21.18914,
        -99.21141
      ],
      [
        21.18878,
        -99.21156
      ],
      [
        21.18838,
        -99.21163
      ],
      [
        21.188,
        -99.21161
      ],
      [
        21.18757,
        -99.21162
      ],
      [
        21.1872,
        -99.21172
      ],
      [
        21.18681,
        -99.21174
      ],
      [
        21.18647,
        -99.21167
      ],
      [
        21.18617,
        -99.21156
      ],
      [
        21.18587,
        -99.21142
      ],
      [
        21.18552,
        -99.21118
      ],
      [
        21.18508,
        -99.2108
      ],
      [
        21.1848,
        -99.21063
      ],
      [
        21.18445,
        -99.21052
      ],
      [
        21.18373,
        -99.2105
      ],
      [
        21.18322,
        -99.21041
      ],
      [
        21.18294,
        -99.21053
      ],
      [
        21.18296,
        -99.21102
      ],
      [
        21.18294,
        -99.21149
      ],
      [
        21.18272,
        -99.21183
      ],
      [
        21.18231,
        -99.21208
      ],
      [
        21.18199,
        -99.2122
      ],
      [
        21.18027,
        -99.21235
      ],
      [
        21.17986,
        -99.21243
      ],
      [
        21.17957,
        -99.21269
      ],
      [
        21.17939,
        -99.21301
      ],
      [
        21.17929,
        -99.21343
      ],
      [
        21.17937,
        -99.21387
      ],
      [
        21.1797,
        -99.21498
      ],
      [
        21.18009,
        -99.21636
      ],
      [
        21.18007,
        -99.21684
      ],
      [
        21.17985,
        -99.2171
      ],
      [
        21.17916,
        -99.21727
      ],
      [
        21.17841,
        -99.21739
      ],
      [
        21.17789,
        -99.21745
      ],
      [
        21.17739,
        -99.21742
      ],
      [
        21.17712,
        -99.21725
      ],
      [
        21.17673,
        -99.21689
      ],
      [
        21.17653,
        -99.21667
      ],
      [
        21.17632,
        -99.21638
      ],
      [
        21.17617,
        -99.21591
      ],
      [
        21.17579,
        -99.21457
      ],
      [
        21.17553,
        -99.21428
      ],
      [
        21.1744,
        -99.21369
      ],
      [
        21.17415,
        -99.21348
      ],
      [
        21.17392,
        -99.21321
      ],
      [
        21.17288,
        -99.21161
      ],
      [
        21.17219,
        -99.21052
      ],
      [
        21.17082,
        -99.20837
      ],
      [
        21.17064,
        -99.20802
      ],
      [
        21.17053,
        -99.2077
      ],
      [
        21.17,
        -99.20597
      ],
      [
        21.16915,
        -99.20324
      ],
      [
        21.16904,
        -99.20289
      ],
      [
        21.16886,
        -99.20232
      ],
      [
        21.16862,
        -99.20151
      ],
      [
        21.16808,
        -99.19986
      ],
      [
        21.1676,
        -99.19827
      ],
      [
        21.16745,
        -99.1978
      ],
      [
        21.16727,
        -99.19744
      ],
      [
        21.16597,
        -99.19569
      ],
      [
        21.16556,
        -99.19511
      ],
      [
        21.1653,
        -99.19463
      ],
      [
        21.16581,
        -99.19424
      ],
      [
        21.16532,
        -99.19339
      ],
      [
        21.16493,
        -99.19365
      ],
      [
        21.1653,
        -99.19463
      ],
      [
        21.16556,
        -99.19511
      ],
      [
        21.16597,
        -99.19569
      ],
      [
        21.1672,
        -99.19732
      ],
      [
        21.1674,
        -99.19767
      ],
      [
        21.1676,
        -99.19827
      ],
      [
        21.16808,
        -99.19986
      ],
      [
        21.16862,
        -99.20151
      ],
      [
        21.16886,
        -99.20232
      ],
      [
        21.16904,
        -99.20289
      ],
      [
        21.16915,
        -99.20324
      ],
      [
        21.17,
        -99.20597
      ],
      [
        21.17053,
        -99.2077
      ],
      [
        21.17064,
        -99.20802
      ],
      [
        21.17082,
        -99.20837
      ],
      [
        21.17219,
        -99.21052
      ],
      [
        21.17288,
        -99.21161
      ],
      [
        21.17386,
        -99.21312
      ],
      [
        21.17415,
        -99.21348
      ],
      [
        21.1744,
        -99.21369
      ],
      [
        21.17553,
        -99.21428
      ],
      [
        21.17579,
        -99.21457
      ],
      [
        21.17617,
        -99.21591
      ],
      [
        21.17632,
        -99.21638
      ],
      [
        21.17653,
        -99.21667
      ],
      [
        21.17673,
        -99.21689
      ],
      [
        21.17712,
        -99.21725
      ],
      [
        21.17739,
        -99.21742
      ],
      [
        21.17789,
        -99.21745
      ],
      [
        21.17841,
        -99.21739
      ],
      [
        21.17916,
        -99.21727
      ],
      [
        21.17964,
        -99.21718
      ],
      [
        21.17994,
        -99.21703
      ],
      [
        21.18011,
        -99.2167
      ],
      [
        21.1797,
        -99.21498
      ],
      [
        21.17937,
        -99.21387
      ],
      [
        21.17929,
        -99.21343
      ],
      [
        21.17939,
        -99.21301
      ],
      [
        21.17957,
        -99.21269
      ],
      [
        21.17978,
        -99.21246
      ],
      [
        21.18027,
        -99.21235
      ],
      [
        21.18187,
        -99.21223
      ],
      [
        21.18231,
        -99.21208
      ],
      [
        21.18263,
        -99.21191
      ],
      [
        21.18289,
        -99.21161
      ],
      [
        21.18298,
        -99.21123
      ],
      [
        21.18292,
        -99.21079
      ],
      [
        21.18305,
        -99.21042
      ],
      [
        21.18364,
        -99.21049
      ],
      [
        21.18432,
        -99.21051
      ],
      [
        21.18469,
        -99.21058
      ],
      [
        21.18499,
        -99.21074
      ],
      [
        21.18539,
        -99.21108
      ],
      [
        21.18565,
        -99.21128
      ],
      [
        21.18601,
        -99.21149
      ],
      [
        21.18636,
        -99.21163
      ],
      [
        21.18681,
        -99.21174
      ],
      [
        21.1872,
        -99.21172
      ],
      [
        21.18757,
        -99.21162
      ],
      [
        21.188,
        -99.21161
      ],
      [
        21.18838,
        -99.21163
      ],
      [
        21.18878,
        -99.21156
      ],
      [
        21.18914,
        -99.21141
      ],
      [
        21.18947,
        -99.21126
      ],
      [
        21.18992,
        -99.21121
      ],
      [
        21.19039,
        -99.21128
      ],
      [
        21.19126,
        -99.21142
      ],
      [
        21.19167,
        -99.21151
      ],
      [
        21.19202,
        -99.21168
      ],
      [
        21.19237,
        -99.21182
      ],
      [
        21.19283,
        -99.21189
      ],
      [
        21.19379,
        -99.21227
      ],
      [
        21.194,
        -99.21204
      ],
      [
        21.19378,
        -99.21107
      ],
      [
        21.19361,
        -99.21006
      ],
      [
        21.19355,
        -99.20963
      ],
      [
        21.19363,
        -99.20923
      ],
      [
        21.19391,
        -99.2091
      ],
      [
        21.19436,
        -99.20908
      ],
      [
        21.19498,
        -99.20908
      ],
      [
        21.19549,
        -99.20907
      ],
      [
        21.19633,
        -99.20903
      ],
      [
        21.1967,
        -99.20908
      ],
      [
        21.19701,
        -99.20919
      ],
      [
        21.19758,
        -99.20942
      ],
      [
        21.19784,
        -99.20956
      ],
      [
        21.19808,
        -99.20972
      ],
      [
        21.19832,
        -99.20991
      ],
      [
        21.19863,
        -99.21021
      ],
      [
        21.20009,
        -99.21172
      ],
      [
        21.20053,
        -99.21211
      ],
      [
        21.20117,
        -99.2126
      ],
      [
        21.2022,
        -99.21323
      ],
      [
        21.20267,
        -99.21351
      ],
      [
        21.20295,
        -99.21374
      ],
      [
        21.20335,
        -99.21421
      ],
      [
        21.20355,
        -99.2145
      ],
      [
        21.20371,
        -99.21474
      ],
      [
        21.204,
        -99.21524
      ],
      [
        21.20431,
        -99.2158
      ],
      [
        21.20458,
        -99.21631
      ],
      [
        21.20492,
        -99.21703
      ],
      [
        21.20512,
        -99.2175
      ],
      [
        21.20526,
        -99.21793
      ],
      [
        21.20535,
        -99.2183
      ],
      [
        21.20542,
        -99.21878
      ],
      [
        21.2055,
        -99.21922
      ],
      [
        21.2058,
        -99.22013
      ],
      [
        21.20585,
        -99.22051
      ],
      [
        21.20524,
        -99.22116
      ],
      [
        21.20496,
        -99.22138
      ],
      [
        21.20469,
        -99.22166
      ],
      [
        21.20439,
        -99.22202
      ],
      [
        21.20415,
        -99.22225
      ],
      [
        21.20377,
        -99.22229
      ],
      [
        21.20334,
        -99.22216
      ],
      [
        21.20301,
        -99.22203
      ],
      [
        21.20267,
        -99.2218
      ],
      [
        21.20234,
        -99.22147
      ],
      [
        21.20206,
        -99.22116
      ],
      [
        21.20182,
        -99.22097
      ],
      [
        21.20165,
        -99.22069
      ],
      [
        21.20154,
        -99.2204
      ],
      [
        21.20122,
        -99.22015
      ],
      [
        21.20096,
        -99.21986
      ],
      [
        21.20072,
        -99.2196
      ],
      [
        21.20039,
        -99.21938
      ],
      [
        21.20015,
        -99.21918
      ],
      [
        21.19989,
        -99.21894
      ],
      [
        21.19959,
        -99.21875
      ],
      [
        21.19926,
        -99.21845
      ],
      [
        21.19905,
        -99.21826
      ],
      [
        21.19927,
        -99.21873
      ],
      [
        21.19947,
        -99.21895
      ],
      [
        21.19964,
        -99.21921
      ],
      [
        21.19987,
        -99.21946
      ],
      [
        21.20015,
        -99.21978
      ],
      [
        21.20048,
        -99.2202
      ],
      [
        21.20067,
        -99.22042
      ],
      [
        21.20078,
        -99.22077
      ],
      [
        21.20096,
        -99.22111
      ],
      [
        21.20118,
        -99.22144
      ],
      [
        21.2013,
        -99.22172
      ],
      [
        21.2015,
        -99.22207
      ],
      [
        21.20172,
        -99.22231
      ],
      [
        21.20199,
        -99.22261
      ],
      [
        21.20225,
        -99.22287
      ],
      [
        21.20265,
        -99.22319
      ],
      [
        21.2031,
        -99.22349
      ],
      [
        21.20346,
        -99.2237
      ],
      [
        21.20376,
        -99.22388
      ],
      [
        21.20406,
        -99.22405
      ],
      [
        21.20444,
        -99.22414
      ],
      [
        21.20522,
        -99.22409
      ],
      [
        21.20557,
        -99.22401
      ],
      [
        21.20594,
        -99.22374
      ],
      [
        21.20633,
        -99.2235
      ],
      [
        21.20657,
        -99.22333
      ],
      [
        21.20693,
        -99.22299
      ],
      [
        21.20715,
        -99.22326
      ],
      [
        21.20686,
        -99.22438
      ],
      [
        21.20674,
        -99.22486
      ],
      [
        21.2067,
        -99.22538
      ],
      [
        21.20685,
        -99.2259
      ],
      [
        21.20703,
        -99.2263
      ],
      [
        21.20722,
        -99.22665
      ],
      [
        21.20774,
        -99.22725
      ],
      [
        21.20823,
        -99.2278
      ],
      [
        21.20936,
        -99.22904
      ],
      [
        21.20974,
        -99.22945
      ],
      [
        21.20999,
        -99.22975
      ],
      [
        21.21031,
        -99.23023
      ],
      [
        21.21101,
        -99.23134
      ],
      [
        21.2115,
        -99.2321
      ],
      [
        21.21165,
        -99.23238
      ],
      [
        21.21176,
        -99.23268
      ],
      [
        21.21186,
        -99.2332
      ],
      [
        21.21191,
        -99.23371
      ],
      [
        21.21196,
        -99.23427
      ],
      [
        21.21204,
        -99.23473
      ],
      [
        21.21217,
        -99.23509
      ],
      [
        21.21237,
        -99.23545
      ],
      [
        21.21273,
        -99.2358
      ],
      [
        21.21309,
        -99.23607
      ],
      [
        21.21348,
        -99.23624
      ],
      [
        21.21386,
        -99.23631
      ],
      [
        21.21426,
        -99.23635
      ],
      [
        21.21508,
        -99.23648
      ],
      [
        21.21637,
        -99.23666
      ],
      [
        21.21695,
        -99.23672
      ],
      [
        21.21737,
        -99.23682
      ],
      [
        21.21782,
        -99.23706
      ],
      [
        21.21807,
        -99.23728
      ],
      [
        21.21875,
        -99.23794
      ],
      [
        21.22126,
        -99.24042
      ],
      [
        21.22152,
        -99.24066
      ],
      [
        21.2218,
        -99.24089
      ],
      [
        21.22203,
        -99.24106
      ],
      [
        21.2248,
        -99.24268
      ],
      [
        21.22725,
        -99.2441
      ],
      [
        21.22756,
        -99.24431
      ],
      [
        21.22789,
        -99.24464
      ],
      [
        21.22819,
        -99.245
      ],
      [
        21.22842,
        -99.24533
      ],
      [
        21.22863,
        -99.24562
      ],
      [
        21.22978,
        -99.24722
      ],
      [
        21.23102,
        -99.24895
      ],
      [
        21.23146,
        -99.24953
      ],
      [
        21.23199,
        -99.25027
      ],
      [
        21.23222,
        -99.25059
      ],
      [
        21.23267,
        -99.25122
      ],
      [
        21.23352,
        -99.25236
      ],
      [
        21.23386,
        -99.25273
      ],
      [
        21.23432,
        -99.25303
      ],
      [
        21.23544,
        -99.25369
      ],
      [
        21.2358,
        -99.25392
      ],
      [
        21.23607,
        -99.25409
      ],
      [
        21.23656,
        -99.25432
      ],
      [
        21.23875,
        -99.25523
      ],
      [
        21.23991,
        -99.25572
      ],
      [
        21.24139,
        -99.25633
      ],
      [
        21.24243,
        -99.25674
      ],
      [
        21.24337,
        -99.25713
      ],
      [
        21.24382,
        -99.25734
      ],
      [
        21.24411,
        -99.25754
      ],
      [
        21.2446,
        -99.25797
      ],
      [
        21.24543,
        -99.25872
      ],
      [
        21.24625,
        -99.25946
      ],
      [
        21.24682,
        -99.25995
      ],
      [
        21.24716,
        -99.25969
      ],
      [
        21.2478,
        -99.25921
      ],
      [
        21.24813,
        -99.25899
      ],
      [
        21.24895,
        -99.2584
      ],
      [
        21.24936,
        -99.25815
      ],
      [
        21.24997,
        -99.2578
      ],
      [
        21.25294,
        -99.25571
      ],
      [
        21.25468,
        -99.25449
      ],
      [
        21.25582,
        -99.25369
      ],
      [
        21.25687,
        -99.25297
      ],
      [
        21.25839,
        -99.2519
      ],
      [
        21.25889,
        -99.25165
      ],
      [
        21.25924,
        -99.2515
      ],
      [
        21.25992,
        -99.25131
      ],
      [
        21.26069,
        -99.25119
      ],
      [
        21.26115,
        -99.2512
      ],
      [
        21.26317,
        -99.25147
      ],
      [
        21.26361,
        -99.25153
      ],
      [
        21.264,
        -99.25158
      ],
      [
        21.26455,
        -99.25161
      ],
      [
        21.26495,
        -99.25152
      ],
      [
        21.26541,
        -99.25139
      ],
      [
        21.26571,
        -99.25127
      ],
      [
        21.26623,
        -99.251
      ],
      [
        21.26693,
        -99.25054
      ],
      [
        21.26793,
        -99.2499
      ],
      [
        21.26847,
        -99.24962
      ],
      [
        21.26879,
        -99.24953
      ],
      [
        21.2692,
        -99.24946
      ],
      [
        21.27073,
        -99.24941
      ],
      [
        21.27146,
        -99.24936
      ],
      [
        21.27199,
        -99.24937
      ],
      [
        21.27241,
        -99.24936
      ],
      [
        21.27295,
        -99.24933
      ],
      [
        21.27338,
        -99.2493
      ],
      [
        21.27625,
        -99.2492
      ],
      [
        21.27861,
        -99.24909
      ],
      [
        21.27893,
        -99.24942
      ],
      [
        21.27893,
        -99.25018
      ],
      [
        21.27897,
        -99.25086
      ],
      [
        21.27902,
        -99.25138
      ],
      [
        21.27923,
        -99.25182
      ],
      [
        21.27967,
        -99.25259
      ],
      [
        21.28002,
        -99.25316
      ],
      [
        21.28033,
        -99.25367
      ],
      [
        21.28049,
        -99.25394
      ],
      [
        21.28071,
        -99.25419
      ],
      [
        21.28102,
        -99.25428
      ],
      [
        21.28212,
        -99.25419
      ],
      [
        21.28256,
        -99.25393
      ],
      [
        21.28295,
        -99.25355
      ],
      [
        21.28332,
        -99.25319
      ],
      [
        21.28355,
        -99.253
      ],
      [
        21.2841,
        -99.25275
      ],
      [
        21.28452,
        -99.25268
      ],
      [
        21.28494,
        -99.25276
      ],
      [
        21.28539,
        -99.25307
      ],
      [
        21.28627,
        -99.25374
      ],
      [
        21.28667,
        -99.25401
      ],
      [
        21.28737,
        -99.25435
      ],
      [
        21.28825,
        -99.25484
      ],
      [
        21.28853,
        -99.255
      ],
      [
        21.28889,
        -99.25533
      ],
      [
        21.28914,
        -99.25551
      ],
      [
        21.29034,
        -99.25612
      ],
      [
        21.29105,
        -99.25673
      ],
      [
        21.29132,
        -99.25688
      ],
      [
        21.29193,
        -99.25704
      ],
      [
        21.2923,
        -99.25728
      ],
      [
        21.29293,
        -99.25829
      ],
      [
        21.29337,
        -99.2587
      ],
      [
        21.29361,
        -99.25891
      ],
      [
        21.29398,
        -99.25938
      ],
      [
        21.29422,
        -99.25961
      ],
      [
        21.29538,
        -99.25998
      ],
      [
        21.29592,
        -99.26008
      ],
      [
        21.29619,
        -99.26031
      ],
      [
        21.29656,
        -99.26129
      ],
      [
        21.29682,
        -99.26171
      ],
      [
        21.29736,
        -99.26235
      ],
      [
        21.29809,
        -99.26298
      ],
      [
        21.29897,
        -99.26324
      ],
      [
        21.29933,
        -99.26336
      ],
      [
        21.29991,
        -99.26358
      ],
      [
        21.30031,
        -99.2636
      ],
      [
        21.30044,
        -99.26327
      ],
      [
        21.30033,
        -99.26284
      ],
      [
        21.30017,
        -99.26246
      ],
      [
        21.30023,
        -99.26212
      ],
      [
        21.30045,
        -99.26192
      ],
      [
        21.30073,
        -99.26177
      ],
      [
        21.30149,
        -99.26178
      ],
      [
        21.30227,
        -99.2616
      ],
      [
        21.30284,
        -99.26144
      ],
      [
        21.30324,
        -99.26139
      ],
      [
        21.30414,
        -99.26158
      ],
      [
        21.3045,
        -99.26165
      ],
      [
        21.30498,
        -99.26173
      ],
      [
        21.30553,
        -99.26177
      ],
      [
        21.30624,
        -99.26174
      ],
      [
        21.30694,
        -99.26153
      ],
      [
        21.30732,
        -99.26149
      ],
      [
        21.30785,
        -99.26158
      ],
      [
        21.30826,
        -99.26161
      ],
      [
        21.30874,
        -99.26159
      ],
      [
        21.30928,
        -99.26181
      ],
      [
        21.30983,
        -99.26204
      ],
      [
        21.3104,
        -99.26182
      ],
      [
        21.31077,
        -99.26177
      ],
      [
        21.31115,
        -99.26168
      ],
      [
        21.31142,
        -99.2615
      ],
      [
        21.31161,
        -99.2612
      ],
      [
        21.31193,
        -99.26085
      ],
      [
        21.31204,
        -99.2605
      ],
      [
        21.31183,
        -99.25986
      ],
      [
        21.31179,
        -99.25949
      ],
      [
        21.31188,
        -99.25876
      ],
      [
        21.31217,
        -99.25966
      ],
      [
        21.31235,
        -99.26024
      ],
      [
        21.31239,
        -99.26064
      ],
      [
        21.3123,
        -99.26097
      ],
      [
        21.31211,
        -99.26132
      ],
      [
        21.31204,
        -99.26166
      ],
      [
        21.31196,
        -99.2621
      ],
      [
        21.31186,
        -99.26243
      ],
      [
        21.31149,
        -99.26272
      ],
      [
        21.31111,
        -99.26293
      ],
      [
        21.31095,
        -99.26319
      ],
      [
        21.31081,
        -99.2635
      ],
      [
        21.31081,
        -99.26395
      ],
      [
        21.31098,
        -99.26436
      ],
      [
        21.31114,
        -99.26466
      ],
      [
        21.311,
        -99.26496
      ],
      [
        21.31042,
        -99.26483
      ],
      [
        21.3101,
        -99.26461
      ],
      [
        21.30979,
        -99.26442
      ],
      [
        21.30941,
        -99.26422
      ],
      [
        21.30868,
        -99.26414
      ],
      [
        21.30826,
        -99.26418
      ],
      [
        21.30782,
        -99.26442
      ],
      [
        21.30742,
        -99.26456
      ],
      [
        21.30697,
        -99.26466
      ],
      [
        21.3064,
        -99.26469
      ],
      [
        21.30627,
        -99.26498
      ],
      [
        21.30649,
        -99.26539
      ],
      [
        21.30659,
        -99.26575
      ],
      [
        21.30646,
        -99.26603
      ],
      [
        21.30665,
        -99.26626
      ],
      [
        21.30692,
        -99.26642
      ],
      [
        21.30718,
        -99.26672
      ],
      [
        21.30746,
        -99.26699
      ],
      [
        21.30773,
        -99.26764
      ],
      [
        21.30784,
        -99.26807
      ],
      [
        21.30874,
        -99.26824
      ],
      [
        21.30918,
        -99.2683
      ],
      [
        21.30988,
        -99.26844
      ],
      [
        21.31062,
        -99.26861
      ],
      [
        21.31103,
        -99.2688
      ],
      [
        21.31143,
        -99.26911
      ],
      [
        21.31168,
        -99.26946
      ],
      [
        21.31177,
        -99.26978
      ],
      [
        21.31191,
        -99.27022
      ],
      [
        21.31244,
        -99.27091
      ],
      [
        21.31298,
        -99.27156
      ],
      [
        21.31313,
        -99.27203
      ],
      [
        21.3132,
        -99.27251
      ],
      [
        21.31339,
        -99.27285
      ],
      [
        21.31359,
        -99.27322
      ],
      [
        21.31378,
        -99.27349
      ],
      [
        21.31402,
        -99.27372
      ],
      [
        21.31426,
        -99.2739
      ],
      [
        21.31456,
        -99.27401
      ],
      [
        21.31503,
        -99.27408
      ],
      [
        21.31591,
        -99.27393
      ],
      [
        21.31631,
        -99.2739
      ],
      [
        21.31762,
        -99.27408
      ],
      [
        21.31804,
        -99.2742
      ],
      [
        21.31829,
        -99.27439
      ],
      [
        21.31897,
        -99.27535
      ],
      [
        21.31924,
        -99.27563
      ],
      [
        21.31966,
        -99.27588
      ],
      [
        21.32043,
        -99.27613
      ],
      [
        21.32069,
        -99.27628
      ],
      [
        21.32105,
        -99.2765
      ],
      [
        21.32132,
        -99.27669
      ],
      [
        21.32245,
        -99.27765
      ],
      [
        21.32265,
        -99.27785
      ],
      [
        21.32293,
        -99.27827
      ],
      [
        21.32484,
        -99.28225
      ],
      [
        21.32515,
        -99.283
      ],
      [
        21.32546,
        -99.28383
      ],
      [
        21.32669,
        -99.28747
      ],
      [
        21.32809,
        -99.29184
      ],
      [
        21.32844,
        -99.2929
      ],
      [
        21.32953,
        -99.29555
      ],
      [
        21.32957,
        -99.29613
      ],
      [
        21.32927,
        -99.29766
      ],
      [
        21.3294,
        -99.29898
      ],
      [
        21.32949,
        -99.2993
      ],
      [
        21.32981,
        -99.29962
      ],
      [
        21.33007,
        -99.29998
      ],
      [
        21.33084,
        -99.30196
      ],
      [
        21.331,
        -99.30232
      ],
      [
        21.33142,
        -99.30285
      ],
      [
        21.33193,
        -99.30339
      ],
      [
        21.33229,
        -99.30368
      ],
      [
        21.33269,
        -99.30378
      ],
      [
        21.33318,
        -99.3038
      ],
      [
        21.33461,
        -99.30381
      ],
      [
        21.33498,
        -99.30388
      ],
      [
        21.33521,
        -99.30407
      ],
      [
        21.33587,
        -99.30492
      ],
      [
        21.33606,
        -99.30513
      ],
      [
        21.3364,
        -99.30542
      ],
      [
        21.33707,
        -99.30574
      ],
      [
        21.33736,
        -99.30586
      ],
      [
        21.33779,
        -99.30588
      ],
      [
        21.33807,
        -99.30571
      ],
      [
        21.33965,
        -99.30437
      ],
      [
        21.33994,
        -99.30419
      ],
      [
        21.34035,
        -99.30425
      ],
      [
        21.34156,
        -99.30593
      ],
      [
        21.34183,
        -99.30614
      ],
      [
        21.3422,
        -99.30628
      ],
      [
        21.3426,
        -99.30636
      ],
      [
        21.34323,
        -99.3063
      ],
      [
        21.34359,
        -99.30639
      ],
      [
        21.34384,
        -99.30661
      ],
      [
        21.34427,
        -99.30712
      ],
      [
        21.34494,
        -99.30778
      ],
      [
        21.34526,
        -99.30805
      ],
      [
        21.34567,
        -99.30833
      ],
      [
        21.34605,
        -99.30842
      ],
      [
        21.34647,
        -99.30836
      ],
      [
        21.34697,
        -99.30814
      ],
      [
        21.34755,
        -99.30771
      ],
      [
        21.34789,
        -99.30754
      ],
      [
        21.34825,
        -99.30766
      ],
      [
        21.34832,
        -99.30806
      ],
      [
        21.34847,
        -99.30847
      ],
      [
        21.34875,
        -99.30874
      ],
      [
        21.34921,
        -99.30906
      ],
      [
        21.34946,
        -99.30926
      ],
      [
        21.34973,
        -99.30956
      ],
      [
        21.3499,
        -99.30997
      ],
      [
        21.34968,
        -99.31075
      ],
      [
        21.34977,
        -99.31114
      ],
      [
        21.3503,
        -99.31141
      ],
      [
        21.35079,
        -99.31157
      ],
      [
        21.3511,
        -99.31168
      ],
      [
        21.35188,
        -99.31196
      ],
      [
        21.35247,
        -99.31211
      ],
      [
        21.35286,
        -99.31217
      ],
      [
        21.35329,
        -99.31213
      ],
      [
        21.35376,
        -99.31183
      ],
      [
        21.35412,
        -99.31188
      ],
      [
        21.35444,
        -99.31226
      ],
      [
        21.35467,
        -99.31252
      ],
      [
        21.35488,
        -99.31274
      ],
      [
        21.3551,
        -99.31299
      ],
      [
        21.35539,
        -99.31349
      ],
      [
        21.35552,
        -99.31381
      ],
      [
        21.35569,
        -99.31414
      ],
      [
        21.35587,
        -99.31445
      ],
      [
        21.35606,
        -99.31482
      ],
      [
        21.35618,
        -99.31524
      ],
      [
        21.35633,
        -99.31576
      ],
      [
        21.35647,
        -99.31628
      ],
      [
        21.35656,
        -99.31662
      ],
      [
        21.35679,
        -99.31723
      ],
      [
        21.35692,
        -99.31754
      ],
      [
        21.35685,
        -99.31795
      ],
      [
        21.35658,
        -99.31814
      ],
      [
        21.35623,
        -99.31832
      ],
      [
        21.35593,
        -99.31853
      ],
      [
        21.35569,
        -99.31887
      ],
      [
        21.35558,
        -99.31925
      ],
      [
        21.35556,
        -99.31963
      ],
      [
        21.35564,
        -99.31995
      ],
      [
        21.3559,
        -99.32022
      ],
      [
        21.35638,
        -99.32027
      ],
      [
        21.35682,
        -99.32024
      ],
      [
        21.35728,
        -99.32018
      ],
      [
        21.35772,
        -99.32017
      ],
      [
        21.35812,
        -99.32021
      ],
      [
        21.35875,
        -99.3203
      ],
      [
        21.3591,
        -99.32037
      ],
      [
        21.35946,
        -99.32057
      ],
      [
        21.35968,
        -99.32082
      ],
      [
        21.35984,
        -99.32108
      ],
      [
        21.35994,
        -99.3215
      ],
      [
        21.35987,
        -99.32205
      ],
      [
        21.35976,
        -99.32248
      ],
      [
        21.35973,
        -99.32292
      ],
      [
        21.35979,
        -99.32334
      ],
      [
        21.35995,
        -99.32373
      ],
      [
        21.36027,
        -99.32391
      ],
      [
        21.36062,
        -99.32415
      ],
      [
        21.36066,
        -99.32466
      ],
      [
        21.36061,
        -99.32505
      ],
      [
        21.36064,
        -99.32551
      ],
      [
        21.36069,
        -99.3259
      ],
      [
        21.36085,
        -99.32661
      ],
      [
        21.36099,
        -99.32703
      ],
      [
        21.36126,
        -99.32773
      ],
      [
        21.36138,
        -99.32801
      ],
      [
        21.36161,
        -99.3284
      ],
      [
        21.3619,
        -99.32868
      ],
      [
        21.36235,
        -99.32909
      ],
      [
        21.36268,
        -99.32935
      ],
      [
        21.36293,
        -99.32951
      ],
      [
        21.36329,
        -99.32966
      ],
      [
        21.36372,
        -99.3296
      ],
      [
        21.36427,
        -99.32901
      ],
      [
        21.36468,
        -99.32863
      ],
      [
        21.36513,
        -99.32857
      ],
      [
        21.36543,
        -99.32873
      ],
      [
        21.36596,
        -99.32914
      ],
      [
        21.36625,
        -99.32943
      ],
      [
        21.36668,
        -99.32968
      ],
      [
        21.36711,
        -99.32988
      ],
      [
        21.36748,
        -99.33001
      ],
      [
        21.36803,
        -99.33012
      ],
      [
        21.36865,
        -99.33026
      ],
      [
        21.36904,
        -99.33036
      ],
      [
        21.37064,
        -99.33073
      ],
      [
        21.37132,
        -99.33089
      ],
      [
        21.37196,
        -99.33105
      ],
      [
        21.37237,
        -99.33111
      ],
      [
        21.37283,
        -99.33111
      ],
      [
        21.37345,
        -99.33111
      ],
      [
        21.37425,
        -99.33111
      ],
      [
        21.37482,
        -99.33111
      ],
      [
        21.37521,
        -99.33107
      ],
      [
        21.37564,
        -99.33096
      ],
      [
        21.37605,
        -99.33084
      ],
      [
        21.37649,
        -99.33072
      ],
      [
        21.37688,
        -99.33067
      ],
      [
        21.37729,
        -99.33065
      ],
      [
        21.37774,
        -99.33064
      ],
      [
        21.3781,
        -99.33072
      ],
      [
        21.37843,
        -99.33081
      ],
      [
        21.37888,
        -99.33094
      ],
      [
        21.37927,
        -99.33105
      ],
      [
        21.37968,
        -99.33117
      ],
      [
        21.38169,
        -99.33172
      ],
      [
        21.38212,
        -99.33185
      ],
      [
        21.38248,
        -99.33195
      ],
      [
        21.38296,
        -99.33199
      ],
      [
        21.38356,
        -99.33192
      ],
      [
        21.38403,
        -99.33187
      ],
      [
        21.38475,
        -99.3318
      ],
      [
        21.3854,
        -99.33175
      ],
      [
        21.38628,
        -99.33164
      ],
      [
        21.38696,
        -99.33158
      ],
      [
        21.38795,
        -99.3315
      ],
      [
        21.3884,
        -99.33148
      ],
      [
        21.38896,
        -99.33144
      ],
      [
        21.38942,
        -99.3314
      ],
      [
        21.38991,
        -99.33137
      ],
      [
        21.39065,
        -99.33134
      ],
      [
        21.39208,
        -99.33125
      ],
      [
        21.395,
        -99.33107
      ],
      [
        21.398,
        -99.33091
      ],
      [
        21.39828,
        -99.33052
      ],
      [
        21.39881,
        -99.32978
      ]
    ],
    "fuente_trazo": "OSRM / OpenStreetMap",
    "orden": NumberInt(0)
  },
  {
    "id": "rios-arroyo-seco",
    "nombre": "Ríos y paisajes de Arroyo Seco",
    "resumen": "De Las Adjuntas al Sótano del Barro: ríos de agua cristalina, el árbol milenario, manantiales y la misión de Concá.",
    "modo": "auto",
    "color": "#1f8a83",
    "icono": "🌊",
    "paradas": [
      {
        "codigos": [
          "ARS-020",
          "ARS-002"
        ]
      },
      {
        "codigos": [
          "ARS-007",
          "ARS-003",
          "ARS-004"
        ]
      },
      {
        "codigos": [
          "ARS-005"
        ]
      },
      {
        "codigos": [
          "ARS-001"
        ]
      }
    ],
    "distancia_km": 52.2,
    "duracion_min": 137,
    "tramos": [
      {
        "km": 15,
        "min": 16
      },
      {
        "km": 9.9,
        "min": 12
      },
      {
        "km": 27.3,
        "min": 109
      }
    ],
    "linea": [
      [
        21.54723,
        -99.68821
      ],
      [
        21.54652,
        -99.68791
      ],
      [
        21.54578,
        -99.68759
      ],
      [
        21.54499,
        -99.68726
      ],
      [
        21.54406,
        -99.68917
      ],
      [
        21.54306,
        -99.68928
      ],
      [
        21.54231,
        -99.68854
      ],
      [
        21.5413,
        -99.68753
      ],
      [
        21.54012,
        -99.68635
      ],
      [
        21.53823,
        -99.68446
      ],
      [
        21.53731,
        -99.68355
      ],
      [
        21.5366,
        -99.68283
      ],
      [
        21.53607,
        -99.68237
      ],
      [
        21.53564,
        -99.68211
      ],
      [
        21.53102,
        -99.681
      ],
      [
        21.53057,
        -99.68075
      ],
      [
        21.53003,
        -99.68017
      ],
      [
        21.5298,
        -99.67994
      ],
      [
        21.52922,
        -99.67952
      ],
      [
        21.52868,
        -99.67916
      ],
      [
        21.52786,
        -99.67864
      ],
      [
        21.52756,
        -99.6785
      ],
      [
        21.52703,
        -99.67838
      ],
      [
        21.52664,
        -99.6783
      ],
      [
        21.52593,
        -99.67817
      ],
      [
        21.52546,
        -99.67808
      ],
      [
        21.52506,
        -99.67802
      ],
      [
        21.52466,
        -99.67796
      ],
      [
        21.52422,
        -99.67793
      ],
      [
        21.52348,
        -99.67811
      ],
      [
        21.52309,
        -99.67817
      ],
      [
        21.52267,
        -99.67812
      ],
      [
        21.52223,
        -99.67791
      ],
      [
        21.52201,
        -99.67768
      ],
      [
        21.52171,
        -99.67729
      ],
      [
        21.52147,
        -99.67708
      ],
      [
        21.52117,
        -99.67694
      ],
      [
        21.52084,
        -99.67686
      ],
      [
        21.52048,
        -99.67678
      ],
      [
        21.52014,
        -99.67659
      ],
      [
        21.51962,
        -99.67606
      ],
      [
        21.51939,
        -99.67579
      ],
      [
        21.51909,
        -99.6755
      ],
      [
        21.51875,
        -99.67527
      ],
      [
        21.51801,
        -99.67525
      ],
      [
        21.51759,
        -99.6752
      ],
      [
        21.51725,
        -99.67488
      ],
      [
        21.51694,
        -99.67448
      ],
      [
        21.5165,
        -99.67413
      ],
      [
        21.51622,
        -99.67393
      ],
      [
        21.51587,
        -99.67366
      ],
      [
        21.51558,
        -99.67341
      ],
      [
        21.51542,
        -99.67317
      ],
      [
        21.51533,
        -99.67274
      ],
      [
        21.51531,
        -99.67219
      ],
      [
        21.51543,
        -99.67175
      ],
      [
        21.5157,
        -99.6713
      ],
      [
        21.51593,
        -99.67099
      ],
      [
        21.51618,
        -99.67078
      ],
      [
        21.51655,
        -99.67053
      ],
      [
        21.51678,
        -99.6703
      ],
      [
        21.51711,
        -99.66985
      ],
      [
        21.51732,
        -99.66956
      ],
      [
        21.51735,
        -99.66916
      ],
      [
        21.51715,
        -99.6689
      ],
      [
        21.51687,
        -99.66875
      ],
      [
        21.51651,
        -99.66885
      ],
      [
        21.51629,
        -99.6691
      ],
      [
        21.51596,
        -99.66934
      ],
      [
        21.51549,
        -99.66946
      ],
      [
        21.51496,
        -99.6695
      ],
      [
        21.51424,
        -99.66964
      ],
      [
        21.51357,
        -99.66959
      ],
      [
        21.51305,
        -99.66942
      ],
      [
        21.5127,
        -99.66923
      ],
      [
        21.51226,
        -99.66931
      ],
      [
        21.51206,
        -99.66976
      ],
      [
        21.51187,
        -99.67013
      ],
      [
        21.51157,
        -99.67023
      ],
      [
        21.51119,
        -99.67006
      ],
      [
        21.51092,
        -99.66986
      ],
      [
        21.51052,
        -99.66972
      ],
      [
        21.51002,
        -99.66974
      ],
      [
        21.50965,
        -99.6698
      ],
      [
        21.50909,
        -99.66983
      ],
      [
        21.50864,
        -99.66975
      ],
      [
        21.50828,
        -99.6696
      ],
      [
        21.50766,
        -99.66915
      ],
      [
        21.507,
        -99.66867
      ],
      [
        21.50676,
        -99.66848
      ],
      [
        21.50617,
        -99.66803
      ],
      [
        21.50524,
        -99.66732
      ],
      [
        21.50486,
        -99.66703
      ],
      [
        21.5041,
        -99.66645
      ],
      [
        21.50376,
        -99.66619
      ],
      [
        21.50334,
        -99.66587
      ],
      [
        21.50285,
        -99.6655
      ],
      [
        21.50181,
        -99.66472
      ],
      [
        21.50095,
        -99.66407
      ],
      [
        21.50053,
        -99.66375
      ],
      [
        21.50008,
        -99.66341
      ],
      [
        21.49934,
        -99.66285
      ],
      [
        21.49876,
        -99.66241
      ],
      [
        21.49824,
        -99.66201
      ],
      [
        21.49771,
        -99.66161
      ],
      [
        21.4973,
        -99.66131
      ],
      [
        21.49656,
        -99.66075
      ],
      [
        21.49458,
        -99.65926
      ],
      [
        21.49355,
        -99.65845
      ],
      [
        21.49272,
        -99.65785
      ],
      [
        21.49185,
        -99.65717
      ],
      [
        21.4913,
        -99.65676
      ],
      [
        21.49091,
        -99.65647
      ],
      [
        21.49023,
        -99.65595
      ],
      [
        21.48978,
        -99.65562
      ],
      [
        21.48916,
        -99.65514
      ],
      [
        21.48811,
        -99.65436
      ],
      [
        21.48765,
        -99.654
      ],
      [
        21.48706,
        -99.65356
      ],
      [
        21.48655,
        -99.65317
      ],
      [
        21.48626,
        -99.65296
      ],
      [
        21.48577,
        -99.65258
      ],
      [
        21.48527,
        -99.6522
      ],
      [
        21.4846,
        -99.6517
      ],
      [
        21.48399,
        -99.65124
      ],
      [
        21.48333,
        -99.65074
      ],
      [
        21.48296,
        -99.65046
      ],
      [
        21.48204,
        -99.64976
      ],
      [
        21.48175,
        -99.64956
      ],
      [
        21.48108,
        -99.64905
      ],
      [
        21.48055,
        -99.64864
      ],
      [
        21.47967,
        -99.64798
      ],
      [
        21.47897,
        -99.64745
      ],
      [
        21.47842,
        -99.64703
      ],
      [
        21.47769,
        -99.64649
      ],
      [
        21.47711,
        -99.64605
      ],
      [
        21.47677,
        -99.64578
      ],
      [
        21.47647,
        -99.64557
      ],
      [
        21.47609,
        -99.64539
      ],
      [
        21.47561,
        -99.64526
      ],
      [
        21.47521,
        -99.64521
      ],
      [
        21.47436,
        -99.64498
      ],
      [
        21.47392,
        -99.64491
      ],
      [
        21.47326,
        -99.6447
      ],
      [
        21.47284,
        -99.64457
      ],
      [
        21.4726,
        -99.64434
      ],
      [
        21.47245,
        -99.64395
      ],
      [
        21.47267,
        -99.64268
      ],
      [
        21.47277,
        -99.64144
      ],
      [
        21.47272,
        -99.641
      ],
      [
        21.47246,
        -99.64075
      ],
      [
        21.47198,
        -99.64075
      ],
      [
        21.47066,
        -99.64134
      ],
      [
        21.47028,
        -99.64144
      ],
      [
        21.46988,
        -99.64142
      ],
      [
        21.46944,
        -99.64136
      ],
      [
        21.46907,
        -99.6412
      ],
      [
        21.46551,
        -99.63921
      ],
      [
        21.4639,
        -99.63833
      ],
      [
        21.46342,
        -99.63808
      ],
      [
        21.46321,
        -99.63787
      ],
      [
        21.46304,
        -99.63733
      ],
      [
        21.4631,
        -99.6366
      ],
      [
        21.46288,
        -99.63611
      ],
      [
        21.46247,
        -99.63587
      ],
      [
        21.46158,
        -99.63594
      ],
      [
        21.46038,
        -99.636
      ],
      [
        21.45998,
        -99.63603
      ],
      [
        21.45951,
        -99.63596
      ],
      [
        21.45885,
        -99.63569
      ],
      [
        21.45397,
        -99.63369
      ],
      [
        21.45275,
        -99.6332
      ],
      [
        21.45237,
        -99.63304
      ],
      [
        21.45181,
        -99.6328
      ],
      [
        21.45138,
        -99.63255
      ],
      [
        21.45098,
        -99.63222
      ],
      [
        21.4501,
        -99.63389
      ],
      [
        21.4499,
        -99.63426
      ],
      [
        21.44875,
        -99.63644
      ],
      [
        21.44823,
        -99.63738
      ],
      [
        21.44787,
        -99.63804
      ],
      [
        21.44736,
        -99.63782
      ],
      [
        21.44688,
        -99.63757
      ],
      [
        21.44613,
        -99.63719
      ],
      [
        21.44573,
        -99.637
      ],
      [
        21.44507,
        -99.63669
      ],
      [
        21.44463,
        -99.63647
      ],
      [
        21.44423,
        -99.63628
      ],
      [
        21.44387,
        -99.63609
      ],
      [
        21.44353,
        -99.63592
      ],
      [
        21.44344,
        -99.63512
      ],
      [
        21.44281,
        -99.63481
      ],
      [
        21.44244,
        -99.63458
      ],
      [
        21.44205,
        -99.63418
      ],
      [
        21.44186,
        -99.63385
      ],
      [
        21.44166,
        -99.63357
      ],
      [
        21.44143,
        -99.63314
      ],
      [
        21.44142,
        -99.63261
      ],
      [
        21.44159,
        -99.63065
      ],
      [
        21.44166,
        -99.62966
      ],
      [
        21.44245,
        -99.62743
      ],
      [
        21.44286,
        -99.6268
      ],
      [
        21.44306,
        -99.62647
      ],
      [
        21.44342,
        -99.62588
      ],
      [
        21.44269,
        -99.62513
      ],
      [
        21.44229,
        -99.62479
      ],
      [
        21.44198,
        -99.62453
      ],
      [
        21.44044,
        -99.6232
      ],
      [
        21.44012,
        -99.62293
      ],
      [
        21.43978,
        -99.62264
      ],
      [
        21.4383,
        -99.62132
      ],
      [
        21.43785,
        -99.62094
      ],
      [
        21.43761,
        -99.62074
      ],
      [
        21.43718,
        -99.62036
      ],
      [
        21.43664,
        -99.6199
      ],
      [
        21.43563,
        -99.61902
      ],
      [
        21.43513,
        -99.6186
      ],
      [
        21.43463,
        -99.61817
      ],
      [
        21.43433,
        -99.61791
      ],
      [
        21.43263,
        -99.61647
      ],
      [
        21.43194,
        -99.61587
      ],
      [
        21.4307,
        -99.6148
      ],
      [
        21.42942,
        -99.6137
      ],
      [
        21.42879,
        -99.61317
      ],
      [
        21.42781,
        -99.61234
      ],
      [
        21.42742,
        -99.61202
      ],
      [
        21.42718,
        -99.61185
      ],
      [
        21.42626,
        -99.61124
      ],
      [
        21.42541,
        -99.61069
      ],
      [
        21.42504,
        -99.61045
      ],
      [
        21.42414,
        -99.60989
      ],
      [
        21.42313,
        -99.60923
      ],
      [
        21.42211,
        -99.60859
      ],
      [
        21.42154,
        -99.60822
      ],
      [
        21.42129,
        -99.60801
      ],
      [
        21.42107,
        -99.6078
      ],
      [
        21.42078,
        -99.60753
      ],
      [
        21.4197,
        -99.60652
      ],
      [
        21.41857,
        -99.60547
      ],
      [
        21.41818,
        -99.60514
      ],
      [
        21.41776,
        -99.60475
      ],
      [
        21.41732,
        -99.60434
      ],
      [
        21.41662,
        -99.60369
      ],
      [
        21.41639,
        -99.60345
      ],
      [
        21.41618,
        -99.60323
      ],
      [
        21.41597,
        -99.60297
      ],
      [
        21.4158,
        -99.6027
      ],
      [
        21.41548,
        -99.60216
      ],
      [
        21.41528,
        -99.60189
      ],
      [
        21.41504,
        -99.60167
      ],
      [
        21.41432,
        -99.60122
      ],
      [
        21.41366,
        -99.60081
      ],
      [
        21.41334,
        -99.60059
      ],
      [
        21.41311,
        -99.6004
      ],
      [
        21.41179,
        -99.59911
      ],
      [
        21.41156,
        -99.59888
      ],
      [
        21.41119,
        -99.59845
      ],
      [
        21.41033,
        -99.59739
      ],
      [
        21.4096,
        -99.59651
      ],
      [
        21.40916,
        -99.59598
      ],
      [
        21.40875,
        -99.59548
      ],
      [
        21.40851,
        -99.59522
      ],
      [
        21.40824,
        -99.59503
      ],
      [
        21.40786,
        -99.59486
      ],
      [
        21.40713,
        -99.59473
      ],
      [
        21.40669,
        -99.59463
      ],
      [
        21.40622,
        -99.59454
      ],
      [
        21.40569,
        -99.59444
      ],
      [
        21.40522,
        -99.59426
      ],
      [
        21.40488,
        -99.59403
      ],
      [
        21.40467,
        -99.59381
      ],
      [
        21.40399,
        -99.59293
      ],
      [
        21.40346,
        -99.59223
      ],
      [
        21.40273,
        -99.59129
      ],
      [
        21.40203,
        -99.59031
      ],
      [
        21.40151,
        -99.58951
      ],
      [
        21.40106,
        -99.58878
      ],
      [
        21.40053,
        -99.58786
      ],
      [
        21.40031,
        -99.58755
      ],
      [
        21.39946,
        -99.58653
      ],
      [
        21.39895,
        -99.58589
      ],
      [
        21.39843,
        -99.58513
      ],
      [
        21.3981,
        -99.58455
      ],
      [
        21.39793,
        -99.58415
      ],
      [
        21.39769,
        -99.58354
      ],
      [
        21.39741,
        -99.58284
      ],
      [
        21.39721,
        -99.58239
      ],
      [
        21.39702,
        -99.58212
      ],
      [
        21.39681,
        -99.58192
      ],
      [
        21.39639,
        -99.58167
      ],
      [
        21.3959,
        -99.58147
      ],
      [
        21.39541,
        -99.58142
      ],
      [
        21.39489,
        -99.58152
      ],
      [
        21.39434,
        -99.58169
      ],
      [
        21.39388,
        -99.58184
      ],
      [
        21.3935,
        -99.58187
      ],
      [
        21.39299,
        -99.58181
      ],
      [
        21.39261,
        -99.58176
      ],
      [
        21.39229,
        -99.58191
      ],
      [
        21.392,
        -99.58204
      ],
      [
        21.39216,
        -99.58234
      ],
      [
        21.39233,
        -99.58257
      ],
      [
        21.39278,
        -99.58245
      ],
      [
        21.39316,
        -99.58239
      ],
      [
        21.39344,
        -99.58254
      ],
      [
        21.39321,
        -99.58279
      ],
      [
        21.39284,
        -99.58299
      ],
      [
        21.39251,
        -99.58311
      ],
      [
        21.3923,
        -99.58333
      ],
      [
        21.39229,
        -99.58374
      ],
      [
        21.3922,
        -99.58451
      ],
      [
        21.39208,
        -99.58534
      ],
      [
        21.39197,
        -99.58595
      ],
      [
        21.39181,
        -99.58659
      ],
      [
        21.39169,
        -99.58694
      ],
      [
        21.39148,
        -99.58713
      ],
      [
        21.39112,
        -99.58708
      ],
      [
        21.39075,
        -99.58695
      ],
      [
        21.39012,
        -99.58662
      ],
      [
        21.39002,
        -99.58629
      ],
      [
        21.3897,
        -99.58557
      ],
      [
        21.38958,
        -99.58526
      ],
      [
        21.38957,
        -99.58487
      ],
      [
        21.38957,
        -99.58419
      ],
      [
        21.38946,
        -99.58385
      ],
      [
        21.38905,
        -99.58339
      ],
      [
        21.3888,
        -99.58322
      ],
      [
        21.38859,
        -99.58303
      ],
      [
        21.38838,
        -99.58334
      ],
      [
        21.38808,
        -99.5836
      ],
      [
        21.38767,
        -99.58366
      ],
      [
        21.38682,
        -99.58322
      ],
      [
        21.3864,
        -99.58311
      ],
      [
        21.38602,
        -99.58273
      ],
      [
        21.38567,
        -99.58256
      ],
      [
        21.38518,
        -99.58251
      ],
      [
        21.38454,
        -99.58242
      ],
      [
        21.38405,
        -99.58228
      ],
      [
        21.38361,
        -99.58213
      ],
      [
        21.38327,
        -99.58202
      ],
      [
        21.38291,
        -99.58172
      ],
      [
        21.38271,
        -99.5815
      ],
      [
        21.3825,
        -99.58126
      ],
      [
        21.38224,
        -99.58106
      ],
      [
        21.38182,
        -99.58088
      ],
      [
        21.38147,
        -99.58071
      ],
      [
        21.38118,
        -99.58056
      ],
      [
        21.38083,
        -99.58032
      ],
      [
        21.3806,
        -99.58014
      ],
      [
        21.37982,
        -99.57951
      ],
      [
        21.37933,
        -99.57911
      ],
      [
        21.37857,
        -99.5785
      ],
      [
        21.37835,
        -99.5783
      ],
      [
        21.37811,
        -99.57805
      ],
      [
        21.37792,
        -99.57778
      ],
      [
        21.37775,
        -99.57753
      ],
      [
        21.37757,
        -99.57726
      ],
      [
        21.37733,
        -99.57704
      ],
      [
        21.37694,
        -99.57685
      ],
      [
        21.37666,
        -99.57672
      ],
      [
        21.37576,
        -99.57632
      ],
      [
        21.37531,
        -99.57611
      ],
      [
        21.37495,
        -99.57596
      ],
      [
        21.37463,
        -99.57574
      ],
      [
        21.37446,
        -99.57539
      ],
      [
        21.37436,
        -99.5748
      ],
      [
        21.37422,
        -99.57439
      ],
      [
        21.37396,
        -99.57413
      ],
      [
        21.37345,
        -99.5738
      ],
      [
        21.37288,
        -99.57343
      ],
      [
        21.37243,
        -99.57316
      ],
      [
        21.37154,
        -99.57259
      ],
      [
        21.37102,
        -99.57226
      ],
      [
        21.36997,
        -99.57159
      ],
      [
        21.36945,
        -99.5712
      ],
      [
        21.36918,
        -99.57145
      ],
      [
        21.36872,
        -99.57215
      ],
      [
        21.36825,
        -99.57294
      ],
      [
        21.36779,
        -99.57363
      ],
      [
        21.36811,
        -99.5742
      ],
      [
        21.3688,
        -99.57458
      ],
      [
        21.36904,
        -99.57482
      ],
      [
        21.36866,
        -99.57489
      ],
      [
        21.36827,
        -99.57495
      ],
      [
        21.36779,
        -99.57493
      ],
      [
        21.3674,
        -99.57511
      ],
      [
        21.3671,
        -99.57548
      ],
      [
        21.36683,
        -99.57566
      ],
      [
        21.36653,
        -99.57589
      ],
      [
        21.36587,
        -99.57671
      ],
      [
        21.36564,
        -99.57694
      ],
      [
        21.36543,
        -99.57722
      ],
      [
        21.36525,
        -99.5776
      ],
      [
        21.36515,
        -99.578
      ],
      [
        21.3649,
        -99.57884
      ],
      [
        21.3646,
        -99.57941
      ],
      [
        21.36431,
        -99.57974
      ],
      [
        21.36392,
        -99.57973
      ],
      [
        21.36374,
        -99.57947
      ],
      [
        21.36305,
        -99.57974
      ],
      [
        21.36279,
        -99.58
      ],
      [
        21.36265,
        -99.58035
      ],
      [
        21.36228,
        -99.581
      ],
      [
        21.3621,
        -99.58147
      ],
      [
        21.36194,
        -99.58179
      ],
      [
        21.36169,
        -99.58214
      ],
      [
        21.36142,
        -99.58229
      ],
      [
        21.36116,
        -99.58273
      ],
      [
        21.36107,
        -99.58308
      ],
      [
        21.36111,
        -99.58345
      ],
      [
        21.36084,
        -99.5838
      ],
      [
        21.36073,
        -99.58462
      ],
      [
        21.36076,
        -99.58506
      ],
      [
        21.36088,
        -99.5857
      ],
      [
        21.36096,
        -99.58623
      ],
      [
        21.36067,
        -99.58666
      ],
      [
        21.36042,
        -99.58697
      ],
      [
        21.36024,
        -99.58725
      ],
      [
        21.35984,
        -99.58759
      ],
      [
        21.35948,
        -99.58783
      ],
      [
        21.35999,
        -99.58798
      ],
      [
        21.3597,
        -99.58869
      ],
      [
        21.35928,
        -99.58876
      ],
      [
        21.35889,
        -99.58867
      ],
      [
        21.35845,
        -99.58882
      ],
      [
        21.35809,
        -99.58891
      ],
      [
        21.3575,
        -99.58934
      ],
      [
        21.35666,
        -99.58865
      ],
      [
        21.35643,
        -99.58847
      ],
      [
        21.35575,
        -99.58823
      ],
      [
        21.35529,
        -99.58842
      ],
      [
        21.35505,
        -99.58825
      ],
      [
        21.35507,
        -99.58753
      ],
      [
        21.35502,
        -99.58693
      ],
      [
        21.35466,
        -99.58725
      ],
      [
        21.35434,
        -99.58811
      ],
      [
        21.35384,
        -99.5889
      ],
      [
        21.35364,
        -99.5893
      ],
      [
        21.35341,
        -99.58956
      ],
      [
        21.3532,
        -99.58904
      ],
      [
        21.35346,
        -99.5886
      ],
      [
        21.35354,
        -99.58827
      ],
      [
        21.35354,
        -99.58761
      ],
      [
        21.35353,
        -99.58717
      ],
      [
        21.35329,
        -99.58658
      ],
      [
        21.35306,
        -99.58618
      ],
      [
        21.35243,
        -99.58559
      ],
      [
        21.35219,
        -99.58535
      ],
      [
        21.35203,
        -99.58481
      ],
      [
        21.35183,
        -99.58502
      ],
      [
        21.35176,
        -99.58554
      ],
      [
        21.35166,
        -99.58588
      ],
      [
        21.35126,
        -99.58566
      ],
      [
        21.35105,
        -99.58534
      ],
      [
        21.35081,
        -99.58497
      ],
      [
        21.35,
        -99.58446
      ],
      [
        21.34966,
        -99.58431
      ],
      [
        21.34921,
        -99.58419
      ],
      [
        21.34866,
        -99.58393
      ],
      [
        21.34803,
        -99.58356
      ],
      [
        21.34763,
        -99.58324
      ],
      [
        21.3473,
        -99.58332
      ],
      [
        21.34736,
        -99.58401
      ],
      [
        21.34726,
        -99.58471
      ],
      [
        21.34702,
        -99.58505
      ],
      [
        21.34691,
        -99.58452
      ],
      [
        21.34673,
        -99.58429
      ],
      [
        21.34631,
        -99.58441
      ],
      [
        21.3455,
        -99.58491
      ],
      [
        21.34503,
        -99.58498
      ],
      [
        21.34422,
        -99.58519
      ],
      [
        21.34394,
        -99.58539
      ],
      [
        21.34362,
        -99.58577
      ],
      [
        21.34355,
        -99.5861
      ],
      [
        21.34415,
        -99.58597
      ],
      [
        21.34404,
        -99.5863
      ],
      [
        21.34367,
        -99.58686
      ],
      [
        21.3434,
        -99.58735
      ],
      [
        21.34326,
        -99.58783
      ],
      [
        21.34317,
        -99.58846
      ],
      [
        21.3431,
        -99.58973
      ],
      [
        21.34301,
        -99.59083
      ],
      [
        21.34291,
        -99.59119
      ],
      [
        21.34268,
        -99.59178
      ],
      [
        21.34301,
        -99.5917
      ],
      [
        21.34267,
        -99.59279
      ],
      [
        21.34234,
        -99.59379
      ],
      [
        21.34247,
        -99.59439
      ],
      [
        21.34247,
        -99.59509
      ],
      [
        21.34259,
        -99.59553
      ],
      [
        21.34267,
        -99.596
      ],
      [
        21.34276,
        -99.59641
      ],
      [
        21.34292,
        -99.59684
      ],
      [
        21.34314,
        -99.5976
      ],
      [
        21.34322,
        -99.59803
      ],
      [
        21.34327,
        -99.59857
      ],
      [
        21.34337,
        -99.5989
      ],
      [
        21.34301,
        -99.59902
      ],
      [
        21.34335,
        -99.59929
      ],
      [
        21.34374,
        -99.5991
      ],
      [
        21.34378,
        -99.59954
      ],
      [
        21.34288,
        -99.59971
      ],
      [
        21.34239,
        -99.60001
      ],
      [
        21.34218,
        -99.60025
      ],
      [
        21.34206,
        -99.60064
      ],
      [
        21.34216,
        -99.60135
      ],
      [
        21.34228,
        -99.6019
      ],
      [
        21.34216,
        -99.60243
      ],
      [
        21.34195,
        -99.60282
      ],
      [
        21.3419,
        -99.60321
      ],
      [
        21.34187,
        -99.60385
      ],
      [
        21.34179,
        -99.60444
      ],
      [
        21.34171,
        -99.60492
      ],
      [
        21.34159,
        -99.60531
      ],
      [
        21.34147,
        -99.60565
      ],
      [
        21.34121,
        -99.60619
      ],
      [
        21.34081,
        -99.6069
      ],
      [
        21.3406,
        -99.60718
      ],
      [
        21.34031,
        -99.60737
      ],
      [
        21.34004,
        -99.60756
      ],
      [
        21.34002,
        -99.60804
      ],
      [
        21.33985,
        -99.60835
      ],
      [
        21.33952,
        -99.60847
      ],
      [
        21.3392,
        -99.60892
      ],
      [
        21.33889,
        -99.6095
      ],
      [
        21.33869,
        -99.61004
      ],
      [
        21.33849,
        -99.61121
      ],
      [
        21.3385,
        -99.61176
      ],
      [
        21.33847,
        -99.6126
      ],
      [
        21.33864,
        -99.61303
      ],
      [
        21.33887,
        -99.61406
      ],
      [
        21.33899,
        -99.61435
      ],
      [
        21.33925,
        -99.61582
      ],
      [
        21.33929,
        -99.61631
      ],
      [
        21.33917,
        -99.61714
      ],
      [
        21.33911,
        -99.6175
      ],
      [
        21.33898,
        -99.61847
      ],
      [
        21.33896,
        -99.61904
      ],
      [
        21.33872,
        -99.61977
      ],
      [
        21.33855,
        -99.62043
      ],
      [
        21.33832,
        -99.62109
      ],
      [
        21.33806,
        -99.62176
      ],
      [
        21.3379,
        -99.6224
      ],
      [
        21.3379,
        -99.62379
      ],
      [
        21.33799,
        -99.62452
      ],
      [
        21.33777,
        -99.62476
      ],
      [
        21.33731,
        -99.62471
      ],
      [
        21.33621,
        -99.62394
      ],
      [
        21.33459,
        -99.62298
      ],
      [
        21.33377,
        -99.62255
      ],
      [
        21.33275,
        -99.62216
      ],
      [
        21.33217,
        -99.62201
      ],
      [
        21.33164,
        -99.62173
      ],
      [
        21.33108,
        -99.62167
      ],
      [
        21.33066,
        -99.62164
      ],
      [
        21.33,
        -99.62134
      ],
      [
        21.32933,
        -99.62116
      ],
      [
        21.32878,
        -99.62091
      ],
      [
        21.32848,
        -99.62066
      ],
      [
        21.32745,
        -99.62039
      ],
      [
        21.32696,
        -99.62014
      ],
      [
        21.32646,
        -99.61996
      ],
      [
        21.3257,
        -99.62021
      ],
      [
        21.32525,
        -99.6202
      ],
      [
        21.32509,
        -99.61987
      ],
      [
        21.32514,
        -99.61935
      ],
      [
        21.32524,
        -99.61898
      ],
      [
        21.3248,
        -99.61847
      ],
      [
        21.32437,
        -99.6176
      ],
      [
        21.32416,
        -99.61733
      ],
      [
        21.32368,
        -99.61703
      ],
      [
        21.32329,
        -99.61669
      ],
      [
        21.32306,
        -99.6165
      ],
      [
        21.3229,
        -99.61547
      ],
      [
        21.32282,
        -99.61494
      ],
      [
        21.32272,
        -99.61444
      ],
      [
        21.32265,
        -99.61409
      ],
      [
        21.32238,
        -99.61377
      ],
      [
        21.32199,
        -99.6136
      ],
      [
        21.32167,
        -99.61346
      ],
      [
        21.32139,
        -99.61334
      ],
      [
        21.32108,
        -99.61298
      ],
      [
        21.32094,
        -99.61245
      ],
      [
        21.3208,
        -99.61211
      ],
      [
        21.32034,
        -99.6116
      ],
      [
        21.32006,
        -99.61134
      ],
      [
        21.31981,
        -99.61113
      ],
      [
        21.31939,
        -99.61108
      ],
      [
        21.31893,
        -99.61091
      ],
      [
        21.31852,
        -99.61084
      ],
      [
        21.31806,
        -99.61095
      ],
      [
        21.3177,
        -99.61103
      ],
      [
        21.31733,
        -99.61092
      ],
      [
        21.31686,
        -99.61057
      ],
      [
        21.31646,
        -99.61045
      ],
      [
        21.31596,
        -99.61044
      ],
      [
        21.31537,
        -99.61059
      ],
      [
        21.31501,
        -99.61071
      ],
      [
        21.31447,
        -99.61088
      ],
      [
        21.31357,
        -99.61148
      ],
      [
        21.31328,
        -99.61173
      ],
      [
        21.31286,
        -99.61216
      ],
      [
        21.31251,
        -99.61264
      ],
      [
        21.31275,
        -99.61352
      ],
      [
        21.31291,
        -99.61378
      ],
      [
        21.31375,
        -99.61407
      ],
      [
        21.31533,
        -99.61457
      ],
      [
        21.31568,
        -99.61469
      ],
      [
        21.3159,
        -99.61491
      ],
      [
        21.31621,
        -99.61534
      ],
      [
        21.3164,
        -99.61559
      ],
      [
        21.31688,
        -99.61607
      ],
      [
        21.31715,
        -99.6164
      ],
      [
        21.31733,
        -99.6168
      ],
      [
        21.31744,
        -99.61714
      ],
      [
        21.31771,
        -99.61813
      ],
      [
        21.31777,
        -99.61853
      ],
      [
        21.31775,
        -99.61925
      ],
      [
        21.31774,
        -99.62039
      ],
      [
        21.31795,
        -99.62145
      ],
      [
        21.31804,
        -99.62316
      ],
      [
        21.31808,
        -99.624
      ],
      [
        21.31811,
        -99.62448
      ],
      [
        21.31796,
        -99.62502
      ],
      [
        21.31772,
        -99.6259
      ],
      [
        21.31751,
        -99.62663
      ],
      [
        21.31734,
        -99.62721
      ],
      [
        21.31715,
        -99.62745
      ],
      [
        21.31696,
        -99.62766
      ],
      [
        21.31667,
        -99.62784
      ],
      [
        21.31644,
        -99.62911
      ],
      [
        21.31671,
        -99.62931
      ],
      [
        21.31729,
        -99.62922
      ],
      [
        21.31762,
        -99.62938
      ],
      [
        21.3179,
        -99.62959
      ],
      [
        21.31829,
        -99.63002
      ],
      [
        21.31858,
        -99.63038
      ],
      [
        21.31904,
        -99.62986
      ],
      [
        21.31939,
        -99.62979
      ],
      [
        21.32046,
        -99.62988
      ],
      [
        21.32096,
        -99.62995
      ],
      [
        21.32131,
        -99.63006
      ],
      [
        21.32218,
        -99.63062
      ],
      [
        21.32217,
        -99.63124
      ],
      [
        21.32186,
        -99.63142
      ],
      [
        21.32118,
        -99.63125
      ],
      [
        21.3207,
        -99.63184
      ],
      [
        21.3203,
        -99.63183
      ],
      [
        21.32019,
        -99.63219
      ],
      [
        21.31998,
        -99.6324
      ],
      [
        21.31949,
        -99.6324
      ],
      [
        21.3196,
        -99.63278
      ],
      [
        21.31943,
        -99.63309
      ],
      [
        21.319,
        -99.63343
      ],
      [
        21.31874,
        -99.63357
      ],
      [
        21.3186,
        -99.63393
      ],
      [
        21.31833,
        -99.63415
      ],
      [
        21.31774,
        -99.63479
      ],
      [
        21.31761,
        -99.63519
      ],
      [
        21.31739,
        -99.63547
      ],
      [
        21.31726,
        -99.63591
      ],
      [
        21.31723,
        -99.63647
      ],
      [
        21.31696,
        -99.6367
      ],
      [
        21.31673,
        -99.63689
      ],
      [
        21.31638,
        -99.63645
      ],
      [
        21.31591,
        -99.63649
      ],
      [
        21.31532,
        -99.63624
      ],
      [
        21.31518,
        -99.63597
      ],
      [
        21.31507,
        -99.63566
      ],
      [
        21.3146,
        -99.63562
      ],
      [
        21.3139,
        -99.63536
      ],
      [
        21.31392,
        -99.63578
      ],
      [
        21.31403,
        -99.63616
      ],
      [
        21.31439,
        -99.63632
      ],
      [
        21.31432,
        -99.63665
      ],
      [
        21.31421,
        -99.63718
      ],
      [
        21.31425,
        -99.63788
      ],
      [
        21.31446,
        -99.63851
      ],
      [
        21.31398,
        -99.63919
      ],
      [
        21.31393,
        -99.63955
      ],
      [
        21.31417,
        -99.63994
      ],
      [
        21.31372,
        -99.63998
      ],
      [
        21.31314,
        -99.63947
      ],
      [
        21.31296,
        -99.63921
      ],
      [
        21.31268,
        -99.63906
      ],
      [
        21.31219,
        -99.63842
      ],
      [
        21.31199,
        -99.63821
      ],
      [
        21.31119,
        -99.63779
      ],
      [
        21.31096,
        -99.63759
      ],
      [
        21.31049,
        -99.63755
      ],
      [
        21.31026,
        -99.63737
      ],
      [
        21.31029,
        -99.63686
      ],
      [
        21.30995,
        -99.63647
      ],
      [
        21.30967,
        -99.63606
      ],
      [
        21.30921,
        -99.63619
      ],
      [
        21.30938,
        -99.63645
      ],
      [
        21.30966,
        -99.63672
      ],
      [
        21.30987,
        -99.63716
      ],
      [
        21.30988,
        -99.63762
      ],
      [
        21.30968,
        -99.63793
      ],
      [
        21.3096,
        -99.63827
      ],
      [
        21.30986,
        -99.63896
      ],
      [
        21.30993,
        -99.6393
      ],
      [
        21.30959,
        -99.63939
      ],
      [
        21.30905,
        -99.63935
      ],
      [
        21.30842,
        -99.63944
      ],
      [
        21.30798,
        -99.63964
      ],
      [
        21.30761,
        -99.63988
      ],
      [
        21.30731,
        -99.6401
      ],
      [
        21.30754,
        -99.64054
      ],
      [
        21.30812,
        -99.64051
      ],
      [
        21.30858,
        -99.64046
      ],
      [
        21.30865,
        -99.6408
      ],
      [
        21.30899,
        -99.64112
      ],
      [
        21.30934,
        -99.6414
      ],
      [
        21.30956,
        -99.64165
      ],
      [
        21.30948,
        -99.64199
      ],
      [
        21.30988,
        -99.64243
      ],
      [
        21.31028,
        -99.64268
      ],
      [
        21.31061,
        -99.64298
      ],
      [
        21.31087,
        -99.64343
      ],
      [
        21.31106,
        -99.64298
      ],
      [
        21.31104,
        -99.64245
      ],
      [
        21.31131,
        -99.64219
      ],
      [
        21.31149,
        -99.64287
      ],
      [
        21.31177,
        -99.64322
      ],
      [
        21.31198,
        -99.64349
      ],
      [
        21.31208,
        -99.64403
      ],
      [
        21.31213,
        -99.64439
      ],
      [
        21.31227,
        -99.64506
      ],
      [
        21.31251,
        -99.64556
      ],
      [
        21.31317,
        -99.64608
      ],
      [
        21.31341,
        -99.64629
      ],
      [
        21.31402,
        -99.64661
      ],
      [
        21.31413,
        -99.64696
      ],
      [
        21.31433,
        -99.64718
      ],
      [
        21.31435,
        -99.64757
      ],
      [
        21.31431,
        -99.64807
      ],
      [
        21.31442,
        -99.64845
      ],
      [
        21.31449,
        -99.64916
      ],
      [
        21.31452,
        -99.64956
      ],
      [
        21.31523,
        -99.64973
      ],
      [
        21.31559,
        -99.64953
      ],
      [
        21.31578,
        -99.64931
      ],
      [
        21.31659,
        -99.64922
      ],
      [
        21.31697,
        -99.64901
      ],
      [
        21.31779,
        -99.64897
      ],
      [
        21.31835,
        -99.64912
      ],
      [
        21.31869,
        -99.64933
      ],
      [
        21.31919,
        -99.64969
      ],
      [
        21.3193,
        -99.64999
      ],
      [
        21.31953,
        -99.64981
      ],
      [
        21.31992,
        -99.64958
      ],
      [
        21.32043,
        -99.6497
      ],
      [
        21.32079,
        -99.6498
      ],
      [
        21.3213,
        -99.65
      ],
      [
        21.32151,
        -99.65039
      ],
      [
        21.32157,
        -99.65077
      ],
      [
        21.32176,
        -99.65112
      ],
      [
        21.32216,
        -99.65155
      ],
      [
        21.32234,
        -99.65195
      ],
      [
        21.32286,
        -99.65242
      ],
      [
        21.32299,
        -99.65288
      ],
      [
        21.32298,
        -99.65327
      ],
      [
        21.32333,
        -99.65317
      ],
      [
        21.32358,
        -99.65272
      ],
      [
        21.32385,
        -99.65244
      ],
      [
        21.32437,
        -99.65294
      ],
      [
        21.32493,
        -99.6528
      ],
      [
        21.32531,
        -99.65254
      ],
      [
        21.32602,
        -99.65254
      ],
      [
        21.32657,
        -99.65282
      ],
      [
        21.32711,
        -99.65275
      ],
      [
        21.32751,
        -99.65279
      ],
      [
        21.32793,
        -99.65243
      ],
      [
        21.32856,
        -99.65274
      ]
    ],
    "fuente_trazo": "OSRM / OpenStreetMap",
    "orden": NumberInt(1)
  },
  {
    "id": "jalpan-a-pie",
    "nombre": "Jalpan a pie",
    "resumen": "Un paseo caminando por el Pueblo Mágico: la plaza, la misión de Santiago, el museo y la presa.",
    "modo": "pie",
    "color": "#3f7d4e",
    "icono": "🚶",
    "paradas": [
      {
        "codigos": [
          "JAL-031"
        ]
      },
      {
        "codigos": [
          "JAL-010"
        ]
      },
      {
        "codigos": [
          "JAL-030"
        ]
      },
      {
        "codigos": [
          "JAL-001"
        ]
      }
    ],
    "distancia_km": 1.6,
    "duracion_min": 23,
    "tramos": [
      {
        "km": 0,
        "min": 1
      },
      {
        "km": 0.1,
        "min": 1
      },
      {
        "km": 1.5,
        "min": 21
      }
    ],
    "linea": [
      [
        21.2175,
        -99.47349
      ],
      [
        21.21741,
        -99.47383
      ],
      [
        21.21796,
        -99.47403
      ],
      [
        21.21811,
        -99.47373
      ],
      [
        21.21796,
        -99.47403
      ],
      [
        21.21743,
        -99.47375
      ],
      [
        21.21729,
        -99.47414
      ],
      [
        21.21717,
        -99.47456
      ],
      [
        21.21662,
        -99.47453
      ],
      [
        21.21625,
        -99.47434
      ],
      [
        21.21573,
        -99.47421
      ],
      [
        21.21531,
        -99.47405
      ],
      [
        21.21495,
        -99.47389
      ],
      [
        21.21451,
        -99.4736
      ],
      [
        21.21382,
        -99.4733
      ],
      [
        21.21317,
        -99.47307
      ],
      [
        21.21246,
        -99.47394
      ],
      [
        21.2122,
        -99.47426
      ],
      [
        21.21145,
        -99.47405
      ],
      [
        21.21098,
        -99.47396
      ],
      [
        21.2105,
        -99.47373
      ],
      [
        21.20984,
        -99.47325
      ],
      [
        21.2093,
        -99.473
      ],
      [
        21.20895,
        -99.47294
      ],
      [
        21.20841,
        -99.47268
      ],
      [
        21.20806,
        -99.4729
      ],
      [
        21.20767,
        -99.47334
      ],
      [
        21.20743,
        -99.47351
      ],
      [
        21.20719,
        -99.47372
      ]
    ],
    "fuente_trazo": "OSRM / OpenStreetMap",
    "orden": NumberInt(2)
  },
  {
    "id": "landa-misiones-fosiles",
    "nombre": "Landa: misiones, museos y fósiles",
    "resumen": "Las misiones de Landa y Tilaco, los museos comunitarios, el café de Agua Zarca y los fósiles marinos de El Madroño.",
    "modo": "auto",
    "color": "#6c5b9e",
    "icono": "🐚",
    "paradas": [
      {
        "codigos": [
          "LAN-001"
        ]
      },
      {
        "codigos": [
          "LAN-002",
          "LAN-007"
        ]
      },
      {
        "codigos": [
          "LAN-005",
          "LAN-008"
        ]
      },
      {
        "codigos": [
          "LAN-009"
        ]
      },
      {
        "codigos": [
          "LAN-003"
        ]
      }
    ],
    "distancia_km": 72.5,
    "duracion_min": 114,
    "tramos": [
      {
        "km": 26.4,
        "min": 34
      },
      {
        "km": 25,
        "min": 41
      },
      {
        "km": 18.7,
        "min": 36
      },
      {
        "km": 2.4,
        "min": 3
      }
    ],
    "linea": [
      [
        21.18507,
        -99.31973
      ],
      [
        21.18511,
        -99.31911
      ],
      [
        21.18527,
        -99.31724
      ],
      [
        21.18608,
        -99.31453
      ],
      [
        21.18685,
        -99.31204
      ],
      [
        21.18719,
        -99.31088
      ],
      [
        21.18822,
        -99.30749
      ],
      [
        21.18924,
        -99.30414
      ],
      [
        21.19006,
        -99.30142
      ],
      [
        21.19048,
        -99.30007
      ],
      [
        21.19085,
        -99.29888
      ],
      [
        21.19103,
        -99.2985
      ],
      [
        21.19258,
        -99.29613
      ],
      [
        21.19403,
        -99.29394
      ],
      [
        21.19551,
        -99.29169
      ],
      [
        21.19581,
        -99.29125
      ],
      [
        21.19609,
        -99.29087
      ],
      [
        21.19645,
        -99.29056
      ],
      [
        21.19687,
        -99.29029
      ],
      [
        21.1975,
        -99.29002
      ],
      [
        21.19832,
        -99.28967
      ],
      [
        21.19976,
        -99.28903
      ],
      [
        21.20129,
        -99.28837
      ],
      [
        21.20281,
        -99.28771
      ],
      [
        21.20334,
        -99.28747
      ],
      [
        21.20562,
        -99.28648
      ],
      [
        21.20658,
        -99.28607
      ],
      [
        21.20748,
        -99.28567
      ],
      [
        21.20833,
        -99.2853
      ],
      [
        21.20929,
        -99.28488
      ],
      [
        21.21129,
        -99.28401
      ],
      [
        21.2121,
        -99.28366
      ],
      [
        21.2125,
        -99.28347
      ],
      [
        21.21304,
        -99.28325
      ],
      [
        21.21354,
        -99.28303
      ],
      [
        21.21423,
        -99.28273
      ],
      [
        21.21477,
        -99.28249
      ],
      [
        21.21527,
        -99.28227
      ],
      [
        21.21586,
        -99.28201
      ],
      [
        21.21653,
        -99.28172
      ],
      [
        21.21689,
        -99.28156
      ],
      [
        21.21752,
        -99.28129
      ],
      [
        21.21804,
        -99.28106
      ],
      [
        21.21858,
        -99.28082
      ],
      [
        21.21941,
        -99.28047
      ],
      [
        21.21977,
        -99.2803
      ],
      [
        21.22063,
        -99.27993
      ],
      [
        21.22121,
        -99.27969
      ],
      [
        21.22159,
        -99.27952
      ],
      [
        21.22199,
        -99.27937
      ],
      [
        21.22239,
        -99.27926
      ],
      [
        21.2228,
        -99.27918
      ],
      [
        21.22353,
        -99.27913
      ],
      [
        21.22439,
        -99.27921
      ],
      [
        21.22518,
        -99.27934
      ],
      [
        21.22614,
        -99.27954
      ],
      [
        21.22656,
        -99.27962
      ],
      [
        21.22698,
        -99.27966
      ],
      [
        21.2274,
        -99.27957
      ],
      [
        21.22774,
        -99.27941
      ],
      [
        21.22859,
        -99.27896
      ],
      [
        21.22887,
        -99.27881
      ],
      [
        21.2296,
        -99.27843
      ],
      [
        21.22998,
        -99.27817
      ],
      [
        21.23025,
        -99.27788
      ],
      [
        21.23045,
        -99.27753
      ],
      [
        21.23059,
        -99.27705
      ],
      [
        21.23068,
        -99.2762
      ],
      [
        21.23072,
        -99.27578
      ],
      [
        21.2308,
        -99.27537
      ],
      [
        21.23092,
        -99.27495
      ],
      [
        21.23106,
        -99.27465
      ],
      [
        21.23131,
        -99.27427
      ],
      [
        21.23152,
        -99.27403
      ],
      [
        21.23189,
        -99.27372
      ],
      [
        21.23487,
        -99.2714
      ],
      [
        21.23688,
        -99.26985
      ],
      [
        21.23958,
        -99.26775
      ],
      [
        21.24009,
        -99.26736
      ],
      [
        21.24038,
        -99.26714
      ],
      [
        21.24075,
        -99.2668
      ],
      [
        21.24094,
        -99.26658
      ],
      [
        21.24116,
        -99.26627
      ],
      [
        21.24203,
        -99.26489
      ],
      [
        21.24252,
        -99.26416
      ],
      [
        21.24286,
        -99.2636
      ],
      [
        21.24316,
        -99.26314
      ],
      [
        21.24355,
        -99.26254
      ],
      [
        21.24378,
        -99.26223
      ],
      [
        21.244,
        -99.262
      ],
      [
        21.24457,
        -99.26157
      ],
      [
        21.24495,
        -99.26132
      ],
      [
        21.24523,
        -99.26108
      ],
      [
        21.24602,
        -99.26051
      ],
      [
        21.24634,
        -99.26027
      ],
      [
        21.24682,
        -99.25995
      ],
      [
        21.24625,
        -99.25946
      ],
      [
        21.24543,
        -99.25872
      ],
      [
        21.2446,
        -99.25797
      ],
      [
        21.24426,
        -99.25766
      ],
      [
        21.244,
        -99.25746
      ],
      [
        21.24364,
        -99.25725
      ],
      [
        21.24243,
        -99.25674
      ],
      [
        21.24139,
        -99.25633
      ],
      [
        21.23991,
        -99.25572
      ],
      [
        21.23875,
        -99.25523
      ],
      [
        21.23656,
        -99.25432
      ],
      [
        21.23607,
        -99.25409
      ],
      [
        21.2358,
        -99.25392
      ],
      [
        21.23544,
        -99.25369
      ],
      [
        21.23432,
        -99.25303
      ],
      [
        21.23403,
        -99.25285
      ],
      [
        21.23368,
        -99.25255
      ],
      [
        21.23267,
        -99.25122
      ],
      [
        21.23222,
        -99.25059
      ],
      [
        21.23199,
        -99.25027
      ],
      [
        21.23146,
        -99.24953
      ],
      [
        21.23102,
        -99.24895
      ],
      [
        21.22978,
        -99.24722
      ],
      [
        21.22863,
        -99.24562
      ],
      [
        21.22842,
        -99.24533
      ],
      [
        21.22819,
        -99.245
      ],
      [
        21.22789,
        -99.24464
      ],
      [
        21.22756,
        -99.24431
      ],
      [
        21.22725,
        -99.2441
      ],
      [
        21.2248,
        -99.24268
      ],
      [
        21.22228,
        -99.24121
      ],
      [
        21.2218,
        -99.24089
      ],
      [
        21.22152,
        -99.24066
      ],
      [
        21.22126,
        -99.24042
      ],
      [
        21.21875,
        -99.23794
      ],
      [
        21.21807,
        -99.23728
      ],
      [
        21.21782,
        -99.23706
      ],
      [
        21.21737,
        -99.23682
      ],
      [
        21.21695,
        -99.23672
      ],
      [
        21.21637,
        -99.23666
      ],
      [
        21.21508,
        -99.23648
      ],
      [
        21.2144,
        -99.23637
      ],
      [
        21.21386,
        -99.23631
      ],
      [
        21.21348,
        -99.23624
      ],
      [
        21.21309,
        -99.23607
      ],
      [
        21.21273,
        -99.2358
      ],
      [
        21.21249,
        -99.23559
      ],
      [
        21.21227,
        -99.23529
      ],
      [
        21.2121,
        -99.23492
      ],
      [
        21.212,
        -99.23453
      ],
      [
        21.21191,
        -99.23371
      ],
      [
        21.21186,
        -99.2332
      ],
      [
        21.2118,
        -99.23284
      ],
      [
        21.21165,
        -99.23238
      ],
      [
        21.2115,
        -99.2321
      ],
      [
        21.21101,
        -99.23134
      ],
      [
        21.21031,
        -99.23023
      ],
      [
        21.21009,
        -99.22991
      ],
      [
        21.20988,
        -99.22961
      ],
      [
        21.20936,
        -99.22904
      ],
      [
        21.20823,
        -99.2278
      ],
      [
        21.20774,
        -99.22725
      ],
      [
        21.20738,
        -99.22686
      ],
      [
        21.20712,
        -99.22649
      ],
      [
        21.20692,
        -99.22609
      ],
      [
        21.20677,
        -99.22569
      ],
      [
        21.20669,
        -99.2252
      ],
      [
        21.20686,
        -99.22438
      ],
      [
        21.20715,
        -99.22326
      ],
      [
        21.20704,
        -99.22293
      ],
      [
        21.20674,
        -99.22319
      ],
      [
        21.20646,
        -99.22341
      ],
      [
        21.20612,
        -99.22362
      ],
      [
        21.20562,
        -99.22398
      ],
      [
        21.20522,
        -99.22409
      ],
      [
        21.20477,
        -99.2241
      ],
      [
        21.20433,
        -99.22413
      ],
      [
        21.20395,
        -99.22399
      ],
      [
        21.20346,
        -99.2237
      ],
      [
        21.2031,
        -99.22349
      ],
      [
        21.20265,
        -99.22319
      ],
      [
        21.20225,
        -99.22287
      ],
      [
        21.20199,
        -99.22261
      ],
      [
        21.20172,
        -99.22231
      ],
      [
        21.2015,
        -99.22207
      ],
      [
        21.2013,
        -99.22172
      ],
      [
        21.20118,
        -99.22144
      ],
      [
        21.20096,
        -99.22111
      ],
      [
        21.20078,
        -99.22077
      ],
      [
        21.20067,
        -99.22042
      ],
      [
        21.20048,
        -99.2202
      ],
      [
        21.20015,
        -99.21978
      ],
      [
        21.19987,
        -99.21946
      ],
      [
        21.19964,
        -99.21921
      ],
      [
        21.19947,
        -99.21895
      ],
      [
        21.19927,
        -99.21873
      ],
      [
        21.19901,
        -99.21852
      ],
      [
        21.19942,
        -99.21862
      ],
      [
        21.19975,
        -99.21886
      ],
      [
        21.20015,
        -99.21918
      ],
      [
        21.20039,
        -99.21938
      ],
      [
        21.20072,
        -99.2196
      ],
      [
        21.20096,
        -99.21986
      ],
      [
        21.20122,
        -99.22015
      ],
      [
        21.20147,
        -99.22032
      ],
      [
        21.20165,
        -99.22069
      ],
      [
        21.20182,
        -99.22097
      ],
      [
        21.20206,
        -99.22116
      ],
      [
        21.20234,
        -99.22147
      ],
      [
        21.20254,
        -99.22168
      ],
      [
        21.20281,
        -99.2219
      ],
      [
        21.20334,
        -99.22216
      ],
      [
        21.20377,
        -99.22229
      ],
      [
        21.20415,
        -99.22225
      ],
      [
        21.20439,
        -99.22202
      ],
      [
        21.20469,
        -99.22166
      ],
      [
        21.20496,
        -99.22138
      ],
      [
        21.20524,
        -99.22116
      ],
      [
        21.20572,
        -99.22073
      ],
      [
        21.20585,
        -99.22044
      ],
      [
        21.2055,
        -99.21922
      ],
      [
        21.20542,
        -99.21878
      ],
      [
        21.20535,
        -99.2183
      ],
      [
        21.20526,
        -99.21793
      ],
      [
        21.20512,
        -99.2175
      ],
      [
        21.20492,
        -99.21703
      ],
      [
        21.20458,
        -99.21631
      ],
      [
        21.20431,
        -99.2158
      ],
      [
        21.204,
        -99.21524
      ],
      [
        21.20383,
        -99.21492
      ],
      [
        21.20355,
        -99.2145
      ],
      [
        21.20335,
        -99.21421
      ],
      [
        21.20312,
        -99.21392
      ],
      [
        21.20283,
        -99.21363
      ],
      [
        21.2022,
        -99.21323
      ],
      [
        21.20134,
        -99.21271
      ],
      [
        21.20072,
        -99.21226
      ],
      [
        21.20009,
        -99.21172
      ],
      [
        21.19863,
        -99.21021
      ],
      [
        21.19841,
        -99.21
      ],
      [
        21.19808,
        -99.20972
      ],
      [
        21.19784,
        -99.20956
      ],
      [
        21.19758,
        -99.20942
      ],
      [
        21.19728,
        -99.2093
      ],
      [
        21.19689,
        -99.20914
      ],
      [
        21.19645,
        -99.20903
      ],
      [
        21.19587,
        -99.20905
      ],
      [
        21.19498,
        -99.20908
      ],
      [
        21.19436,
        -99.20908
      ],
      [
        21.19391,
        -99.2091
      ],
      [
        21.19363,
        -99.20923
      ],
      [
        21.19355,
        -99.20963
      ],
      [
        21.19361,
        -99.21006
      ],
      [
        21.19376,
        -99.21095
      ],
      [
        21.19391,
        -99.21173
      ],
      [
        21.19401,
        -99.21211
      ],
      [
        21.19305,
        -99.21197
      ],
      [
        21.19273,
        -99.21186
      ],
      [
        21.19228,
        -99.21181
      ],
      [
        21.1919,
        -99.21161
      ],
      [
        21.19146,
        -99.21145
      ],
      [
        21.19039,
        -99.21128
      ],
      [
        21.19003,
        -99.21122
      ],
      [
        21.18959,
        -99.21123
      ],
      [
        21.18914,
        -99.21141
      ],
      [
        21.18878,
        -99.21156
      ],
      [
        21.18838,
        -99.21163
      ],
      [
        21.188,
        -99.21161
      ],
      [
        21.18757,
        -99.21162
      ],
      [
        21.1872,
        -99.21172
      ],
      [
        21.18681,
        -99.21174
      ],
      [
        21.18647,
        -99.21167
      ],
      [
        21.18617,
        -99.21156
      ],
      [
        21.18587,
        -99.21142
      ],
      [
        21.18552,
        -99.21118
      ],
      [
        21.18508,
        -99.2108
      ],
      [
        21.1848,
        -99.21063
      ],
      [
        21.18445,
        -99.21052
      ],
      [
        21.18373,
        -99.2105
      ],
      [
        21.18322,
        -99.21041
      ],
      [
        21.18294,
        -99.21053
      ],
      [
        21.18296,
        -99.21102
      ],
      [
        21.18294,
        -99.21149
      ],
      [
        21.18272,
        -99.21183
      ],
      [
        21.18231,
        -99.21208
      ],
      [
        21.18199,
        -99.2122
      ],
      [
        21.18027,
        -99.21235
      ],
      [
        21.17986,
        -99.21243
      ],
      [
        21.17957,
        -99.21269
      ],
      [
        21.17939,
        -99.21301
      ],
      [
        21.17929,
        -99.21343
      ],
      [
        21.17937,
        -99.21387
      ],
      [
        21.1797,
        -99.21498
      ],
      [
        21.18009,
        -99.21636
      ],
      [
        21.18007,
        -99.21684
      ],
      [
        21.17985,
        -99.2171
      ],
      [
        21.17916,
        -99.21727
      ],
      [
        21.17841,
        -99.21739
      ],
      [
        21.17789,
        -99.21745
      ],
      [
        21.17739,
        -99.21742
      ],
      [
        21.17712,
        -99.21725
      ],
      [
        21.17673,
        -99.21689
      ],
      [
        21.17653,
        -99.21667
      ],
      [
        21.17632,
        -99.21638
      ],
      [
        21.17617,
        -99.21591
      ],
      [
        21.17579,
        -99.21457
      ],
      [
        21.17553,
        -99.21428
      ],
      [
        21.1744,
        -99.21369
      ],
      [
        21.17415,
        -99.21348
      ],
      [
        21.17392,
        -99.21321
      ],
      [
        21.17288,
        -99.21161
      ],
      [
        21.17219,
        -99.21052
      ],
      [
        21.17082,
        -99.20837
      ],
      [
        21.17064,
        -99.20802
      ],
      [
        21.17053,
        -99.2077
      ],
      [
        21.17,
        -99.20597
      ],
      [
        21.16915,
        -99.20324
      ],
      [
        21.16904,
        -99.20289
      ],
      [
        21.16886,
        -99.20232
      ],
      [
        21.16862,
        -99.20151
      ],
      [
        21.16808,
        -99.19986
      ],
      [
        21.1676,
        -99.19827
      ],
      [
        21.16745,
        -99.1978
      ],
      [
        21.16727,
        -99.19744
      ],
      [
        21.16597,
        -99.19569
      ],
      [
        21.16556,
        -99.19511
      ],
      [
        21.1653,
        -99.19463
      ],
      [
        21.16581,
        -99.19424
      ],
      [
        21.16532,
        -99.19339
      ],
      [
        21.16493,
        -99.19365
      ],
      [
        21.16434,
        -99.1929
      ],
      [
        21.16385,
        -99.19204
      ],
      [
        21.16342,
        -99.19131
      ],
      [
        21.16294,
        -99.1905
      ],
      [
        21.16272,
        -99.19012
      ],
      [
        21.1628,
        -99.18934
      ],
      [
        21.16297,
        -99.18795
      ],
      [
        21.16302,
        -99.18759
      ],
      [
        21.16303,
        -99.18711
      ],
      [
        21.16301,
        -99.1865
      ],
      [
        21.16303,
        -99.18557
      ],
      [
        21.16307,
        -99.18521
      ],
      [
        21.16324,
        -99.18442
      ],
      [
        21.16326,
        -99.18383
      ],
      [
        21.1636,
        -99.18347
      ],
      [
        21.1634,
        -99.18259
      ],
      [
        21.16322,
        -99.18212
      ],
      [
        21.16294,
        -99.18136
      ],
      [
        21.16288,
        -99.18098
      ],
      [
        21.16295,
        -99.18049
      ],
      [
        21.16305,
        -99.18011
      ],
      [
        21.16322,
        -99.17975
      ],
      [
        21.16348,
        -99.17948
      ],
      [
        21.16393,
        -99.17913
      ],
      [
        21.16419,
        -99.17886
      ],
      [
        21.16436,
        -99.17862
      ],
      [
        21.16453,
        -99.1783
      ],
      [
        21.16508,
        -99.17664
      ],
      [
        21.16526,
        -99.17632
      ],
      [
        21.16553,
        -99.17609
      ],
      [
        21.16584,
        -99.17588
      ],
      [
        21.16698,
        -99.17516
      ],
      [
        21.1678,
        -99.17462
      ],
      [
        21.16815,
        -99.17439
      ],
      [
        21.16847,
        -99.17424
      ],
      [
        21.16904,
        -99.17407
      ],
      [
        21.16946,
        -99.17399
      ],
      [
        21.17002,
        -99.17389
      ],
      [
        21.17043,
        -99.17378
      ],
      [
        21.17074,
        -99.17363
      ],
      [
        21.17111,
        -99.17352
      ],
      [
        21.17156,
        -99.17345
      ],
      [
        21.17193,
        -99.17331
      ],
      [
        21.17221,
        -99.17308
      ],
      [
        21.17256,
        -99.1729
      ],
      [
        21.1729,
        -99.17282
      ],
      [
        21.17361,
        -99.17275
      ],
      [
        21.17427,
        -99.17268
      ],
      [
        21.17478,
        -99.17259
      ],
      [
        21.17519,
        -99.17248
      ],
      [
        21.17549,
        -99.17236
      ],
      [
        21.17583,
        -99.17204
      ],
      [
        21.17609,
        -99.17186
      ],
      [
        21.17652,
        -99.17163
      ],
      [
        21.17679,
        -99.17139
      ],
      [
        21.17701,
        -99.17113
      ],
      [
        21.17725,
        -99.17085
      ],
      [
        21.17754,
        -99.17062
      ],
      [
        21.17775,
        -99.1704
      ],
      [
        21.17741,
        -99.17023
      ],
      [
        21.17698,
        -99.17017
      ],
      [
        21.17571,
        -99.17047
      ],
      [
        21.1754,
        -99.17058
      ],
      [
        21.17491,
        -99.17065
      ],
      [
        21.17442,
        -99.17063
      ],
      [
        21.17401,
        -99.17053
      ],
      [
        21.17367,
        -99.17036
      ],
      [
        21.17319,
        -99.17003
      ],
      [
        21.17289,
        -99.16991
      ],
      [
        21.17253,
        -99.16982
      ],
      [
        21.17218,
        -99.16964
      ],
      [
        21.17195,
        -99.16944
      ],
      [
        21.17174,
        -99.16921
      ],
      [
        21.1714,
        -99.16876
      ],
      [
        21.1711,
        -99.16829
      ],
      [
        21.17083,
        -99.16802
      ],
      [
        21.17042,
        -99.16779
      ],
      [
        21.17029,
        -99.16751
      ],
      [
        21.17021,
        -99.16691
      ],
      [
        21.1702,
        -99.16633
      ],
      [
        21.17027,
        -99.1659
      ],
      [
        21.17027,
        -99.16545
      ],
      [
        21.17043,
        -99.16519
      ],
      [
        21.17063,
        -99.16497
      ],
      [
        21.17089,
        -99.16478
      ],
      [
        21.17132,
        -99.1645
      ],
      [
        21.17186,
        -99.16384
      ],
      [
        21.17207,
        -99.16357
      ],
      [
        21.17224,
        -99.16327
      ],
      [
        21.17243,
        -99.16267
      ],
      [
        21.17243,
        -99.16224
      ],
      [
        21.17293,
        -99.16212
      ],
      [
        21.1733,
        -99.16205
      ],
      [
        21.17372,
        -99.16192
      ],
      [
        21.17418,
        -99.16169
      ],
      [
        21.17445,
        -99.16146
      ],
      [
        21.17472,
        -99.16095
      ],
      [
        21.17489,
        -99.16049
      ],
      [
        21.17503,
        -99.16003
      ],
      [
        21.17509,
        -99.15968
      ],
      [
        21.17513,
        -99.15927
      ],
      [
        21.17526,
        -99.15886
      ],
      [
        21.17544,
        -99.15855
      ],
      [
        21.17562,
        -99.15832
      ],
      [
        21.17602,
        -99.15805
      ],
      [
        21.17634,
        -99.15787
      ],
      [
        21.17668,
        -99.15773
      ],
      [
        21.17709,
        -99.1576
      ],
      [
        21.17825,
        -99.15729
      ],
      [
        21.17865,
        -99.15716
      ],
      [
        21.17895,
        -99.157
      ],
      [
        21.17914,
        -99.15673
      ],
      [
        21.17933,
        -99.15643
      ],
      [
        21.17953,
        -99.1562
      ],
      [
        21.17976,
        -99.15601
      ],
      [
        21.18008,
        -99.15581
      ],
      [
        21.18034,
        -99.15554
      ],
      [
        21.18052,
        -99.15523
      ],
      [
        21.18067,
        -99.15495
      ],
      [
        21.18079,
        -99.15466
      ],
      [
        21.18097,
        -99.15415
      ],
      [
        21.18121,
        -99.15366
      ],
      [
        21.18133,
        -99.1533
      ],
      [
        21.18146,
        -99.1529
      ],
      [
        21.18128,
        -99.15226
      ],
      [
        21.18115,
        -99.15192
      ],
      [
        21.18087,
        -99.15132
      ],
      [
        21.18071,
        -99.15098
      ],
      [
        21.18065,
        -99.15048
      ],
      [
        21.18048,
        -99.14999
      ],
      [
        21.18026,
        -99.14964
      ],
      [
        21.18008,
        -99.14921
      ],
      [
        21.18003,
        -99.14857
      ],
      [
        21.18006,
        -99.14819
      ],
      [
        21.18018,
        -99.14781
      ],
      [
        21.18053,
        -99.14738
      ],
      [
        21.18094,
        -99.147
      ],
      [
        21.18123,
        -99.14678
      ],
      [
        21.1815,
        -99.1466
      ],
      [
        21.18189,
        -99.14635
      ],
      [
        21.18231,
        -99.14596
      ],
      [
        21.18263,
        -99.14564
      ],
      [
        21.1829,
        -99.14544
      ],
      [
        21.18328,
        -99.14531
      ],
      [
        21.18386,
        -99.14495
      ],
      [
        21.18418,
        -99.14471
      ],
      [
        21.18458,
        -99.14437
      ],
      [
        21.1848,
        -99.14416
      ],
      [
        21.185,
        -99.14391
      ],
      [
        21.18526,
        -99.14348
      ],
      [
        21.18541,
        -99.14318
      ],
      [
        21.18556,
        -99.14288
      ],
      [
        21.18569,
        -99.14257
      ],
      [
        21.18582,
        -99.14228
      ],
      [
        21.18598,
        -99.14194
      ],
      [
        21.18611,
        -99.14166
      ],
      [
        21.18555,
        -99.14144
      ],
      [
        21.18523,
        -99.14131
      ],
      [
        21.18492,
        -99.14096
      ],
      [
        21.18475,
        -99.1407
      ],
      [
        21.18439,
        -99.14056
      ],
      [
        21.18411,
        -99.14041
      ],
      [
        21.18382,
        -99.13997
      ],
      [
        21.18356,
        -99.13969
      ],
      [
        21.18324,
        -99.13948
      ],
      [
        21.18238,
        -99.13902
      ],
      [
        21.18204,
        -99.13887
      ],
      [
        21.18154,
        -99.13874
      ],
      [
        21.18108,
        -99.13857
      ],
      [
        21.18075,
        -99.13846
      ],
      [
        21.1801,
        -99.13845
      ],
      [
        21.17963,
        -99.13847
      ],
      [
        21.17892,
        -99.13844
      ],
      [
        21.17853,
        -99.13836
      ],
      [
        21.17831,
        -99.13807
      ],
      [
        21.17828,
        -99.13744
      ],
      [
        21.17835,
        -99.13676
      ],
      [
        21.17829,
        -99.13635
      ],
      [
        21.17829,
        -99.1353
      ],
      [
        21.17835,
        -99.13489
      ],
      [
        21.17846,
        -99.13427
      ],
      [
        21.1786,
        -99.13363
      ],
      [
        21.17868,
        -99.13324
      ],
      [
        21.17881,
        -99.13199
      ],
      [
        21.17886,
        -99.13146
      ],
      [
        21.17894,
        -99.131
      ],
      [
        21.17908,
        -99.13062
      ],
      [
        21.17933,
        -99.13034
      ],
      [
        21.17969,
        -99.13005
      ],
      [
        21.18011,
        -99.12973
      ],
      [
        21.18047,
        -99.12944
      ],
      [
        21.1808,
        -99.12907
      ],
      [
        21.18051,
        -99.12844
      ],
      [
        21.18027,
        -99.12803
      ],
      [
        21.18006,
        -99.12772
      ],
      [
        21.17983,
        -99.12729
      ],
      [
        21.17962,
        -99.12704
      ],
      [
        21.17933,
        -99.12687
      ],
      [
        21.17891,
        -99.12668
      ],
      [
        21.17847,
        -99.12651
      ],
      [
        21.1782,
        -99.12687
      ],
      [
        21.17793,
        -99.12702
      ],
      [
        21.17765,
        -99.12721
      ],
      [
        21.17697,
        -99.12751
      ],
      [
        21.17626,
        -99.12772
      ],
      [
        21.17576,
        -99.12785
      ],
      [
        21.17541,
        -99.12796
      ],
      [
        21.17489,
        -99.12819
      ],
      [
        21.17431,
        -99.12838
      ],
      [
        21.17392,
        -99.12844
      ],
      [
        21.17339,
        -99.12831
      ],
      [
        21.17304,
        -99.12811
      ],
      [
        21.17266,
        -99.12787
      ],
      [
        21.17222,
        -99.12767
      ],
      [
        21.17196,
        -99.12751
      ],
      [
        21.17141,
        -99.12705
      ],
      [
        21.17112,
        -99.12674
      ],
      [
        21.17092,
        -99.12643
      ],
      [
        21.17078,
        -99.12568
      ],
      [
        21.17069,
        -99.12451
      ],
      [
        21.17079,
        -99.12388
      ],
      [
        21.1709,
        -99.12355
      ],
      [
        21.17107,
        -99.12327
      ],
      [
        21.17126,
        -99.12305
      ],
      [
        21.17159,
        -99.12274
      ],
      [
        21.17186,
        -99.12245
      ],
      [
        21.17236,
        -99.12207
      ],
      [
        21.17275,
        -99.12178
      ],
      [
        21.17299,
        -99.1216
      ],
      [
        21.17315,
        -99.12128
      ],
      [
        21.17344,
        -99.12111
      ],
      [
        21.17383,
        -99.12109
      ],
      [
        21.17526,
        -99.12125
      ],
      [
        21.1758,
        -99.12139
      ],
      [
        21.17443,
        -99.12063
      ],
      [
        21.17387,
        -99.12038
      ],
      [
        21.17333,
        -99.1202
      ],
      [
        21.17367,
        -99.11998
      ],
      [
        21.17561,
        -99.12035
      ],
      [
        21.17609,
        -99.12051
      ],
      [
        21.1764,
        -99.12062
      ],
      [
        21.17674,
        -99.1207
      ],
      [
        21.17747,
        -99.12082
      ],
      [
        21.17817,
        -99.12109
      ],
      [
        21.1787,
        -99.12121
      ],
      [
        21.17917,
        -99.12121
      ],
      [
        21.17959,
        -99.12119
      ],
      [
        21.17993,
        -99.12109
      ],
      [
        21.18018,
        -99.12082
      ],
      [
        21.18036,
        -99.1205
      ],
      [
        21.18055,
        -99.12008
      ],
      [
        21.18131,
        -99.12004
      ],
      [
        21.18184,
        -99.11998
      ],
      [
        21.18218,
        -99.11992
      ],
      [
        21.18261,
        -99.1198
      ],
      [
        21.18337,
        -99.11956
      ],
      [
        21.18451,
        -99.11938
      ],
      [
        21.18482,
        -99.11927
      ],
      [
        21.18513,
        -99.11913
      ],
      [
        21.18568,
        -99.11871
      ],
      [
        21.18594,
        -99.11855
      ],
      [
        21.18628,
        -99.11841
      ],
      [
        21.1867,
        -99.11852
      ],
      [
        21.18715,
        -99.1189
      ],
      [
        21.18748,
        -99.11912
      ],
      [
        21.18792,
        -99.11931
      ],
      [
        21.18837,
        -99.1196
      ],
      [
        21.1887,
        -99.11993
      ],
      [
        21.189,
        -99.12016
      ],
      [
        21.18932,
        -99.12034
      ],
      [
        21.1897,
        -99.12048
      ],
      [
        21.19008,
        -99.1208
      ],
      [
        21.19045,
        -99.12113
      ],
      [
        21.19066,
        -99.12083
      ],
      [
        21.19089,
        -99.12033
      ],
      [
        21.1913,
        -99.11972
      ],
      [
        21.19171,
        -99.11925
      ],
      [
        21.19181,
        -99.11894
      ],
      [
        21.19214,
        -99.11872
      ],
      [
        21.19239,
        -99.1185
      ],
      [
        21.19258,
        -99.11823
      ],
      [
        21.19269,
        -99.11793
      ],
      [
        21.19284,
        -99.11759
      ],
      [
        21.1929,
        -99.11691
      ],
      [
        21.19329,
        -99.11697
      ],
      [
        21.19363,
        -99.11715
      ],
      [
        21.19394,
        -99.11728
      ],
      [
        21.19433,
        -99.11735
      ],
      [
        21.19487,
        -99.11753
      ],
      [
        21.19525,
        -99.11767
      ],
      [
        21.19579,
        -99.11817
      ],
      [
        21.19598,
        -99.11794
      ],
      [
        21.19605,
        -99.1176
      ],
      [
        21.19627,
        -99.11719
      ],
      [
        21.19633,
        -99.11676
      ],
      [
        21.19646,
        -99.11639
      ],
      [
        21.19715,
        -99.1167
      ],
      [
        21.1977,
        -99.11658
      ],
      [
        21.19816,
        -99.11673
      ],
      [
        21.19843,
        -99.11652
      ],
      [
        21.19883,
        -99.11652
      ],
      [
        21.19915,
        -99.11637
      ],
      [
        21.19964,
        -99.11646
      ],
      [
        21.20011,
        -99.1165
      ],
      [
        21.20047,
        -99.11658
      ],
      [
        21.201,
        -99.11615
      ],
      [
        21.20096,
        -99.11572
      ],
      [
        21.20133,
        -99.11511
      ],
      [
        21.2014,
        -99.11471
      ],
      [
        21.20176,
        -99.11423
      ],
      [
        21.2023,
        -99.11437
      ],
      [
        21.2025,
        -99.11414
      ],
      [
        21.20284,
        -99.11405
      ],
      [
        21.20303,
        -99.11382
      ],
      [
        21.20347,
        -99.11385
      ],
      [
        21.20395,
        -99.11369
      ],
      [
        21.20433,
        -99.11364
      ],
      [
        21.20432,
        -99.11318
      ],
      [
        21.20454,
        -99.11276
      ],
      [
        21.20465,
        -99.11245
      ],
      [
        21.20487,
        -99.11222
      ],
      [
        21.20546,
        -99.11214
      ],
      [
        21.20598,
        -99.11213
      ],
      [
        21.20647,
        -99.11216
      ],
      [
        21.20677,
        -99.11193
      ],
      [
        21.2073,
        -99.11163
      ],
      [
        21.20753,
        -99.11144
      ],
      [
        21.20777,
        -99.11114
      ],
      [
        21.20846,
        -99.11091
      ],
      [
        21.20879,
        -99.11081
      ],
      [
        21.20943,
        -99.11075
      ],
      [
        21.20976,
        -99.11063
      ],
      [
        21.21061,
        -99.1103
      ],
      [
        21.2104,
        -99.10997
      ],
      [
        21.21001,
        -99.10987
      ],
      [
        21.20953,
        -99.10986
      ],
      [
        21.20917,
        -99.1097
      ],
      [
        21.20817,
        -99.10893
      ],
      [
        21.20774,
        -99.10864
      ],
      [
        21.20691,
        -99.10814
      ],
      [
        21.20649,
        -99.10813
      ],
      [
        21.20622,
        -99.10794
      ],
      [
        21.20562,
        -99.1076
      ],
      [
        21.2054,
        -99.1071
      ],
      [
        21.20495,
        -99.10672
      ],
      [
        21.20469,
        -99.10649
      ],
      [
        21.20426,
        -99.10624
      ],
      [
        21.20391,
        -99.10611
      ],
      [
        21.20347,
        -99.10564
      ],
      [
        21.20328,
        -99.10537
      ],
      [
        21.20244,
        -99.105
      ],
      [
        21.20188,
        -99.10478
      ],
      [
        21.20148,
        -99.10459
      ],
      [
        21.20103,
        -99.10437
      ],
      [
        21.2001,
        -99.10386
      ],
      [
        21.19945,
        -99.10361
      ],
      [
        21.19911,
        -99.10341
      ],
      [
        21.19876,
        -99.10314
      ],
      [
        21.19851,
        -99.10293
      ],
      [
        21.1979,
        -99.10296
      ],
      [
        21.19753,
        -99.1029
      ],
      [
        21.19725,
        -99.1021
      ],
      [
        21.19694,
        -99.10198
      ],
      [
        21.19651,
        -99.10217
      ],
      [
        21.19627,
        -99.10155
      ],
      [
        21.19587,
        -99.10137
      ],
      [
        21.19556,
        -99.10108
      ],
      [
        21.1953,
        -99.10088
      ],
      [
        21.19493,
        -99.10072
      ],
      [
        21.19449,
        -99.10056
      ],
      [
        21.19414,
        -99.10035
      ],
      [
        21.19381,
        -99.10045
      ],
      [
        21.19365,
        -99.10014
      ],
      [
        21.19355,
        -99.09975
      ],
      [
        21.19318,
        -99.09983
      ],
      [
        21.19278,
        -99.0998
      ],
      [
        21.19244,
        -99.09954
      ],
      [
        21.19215,
        -99.09916
      ],
      [
        21.19193,
        -99.09871
      ],
      [
        21.19196,
        -99.09827
      ],
      [
        21.19211,
        -99.09794
      ],
      [
        21.19218,
        -99.09759
      ],
      [
        21.19171,
        -99.09714
      ],
      [
        21.19134,
        -99.09684
      ],
      [
        21.19172,
        -99.09678
      ],
      [
        21.1924,
        -99.09714
      ],
      [
        21.19281,
        -99.09745
      ],
      [
        21.19346,
        -99.09754
      ],
      [
        21.19395,
        -99.09753
      ],
      [
        21.19439,
        -99.0977
      ],
      [
        21.19515,
        -99.09816
      ],
      [
        21.19562,
        -99.0982
      ],
      [
        21.19604,
        -99.09815
      ],
      [
        21.19648,
        -99.09782
      ],
      [
        21.19699,
        -99.09799
      ],
      [
        21.19742,
        -99.09802
      ],
      [
        21.19802,
        -99.09781
      ],
      [
        21.19835,
        -99.09773
      ],
      [
        21.19875,
        -99.09768
      ],
      [
        21.19922,
        -99.09778
      ],
      [
        21.19963,
        -99.09782
      ],
      [
        21.20021,
        -99.09749
      ],
      [
        21.20056,
        -99.09732
      ],
      [
        21.20082,
        -99.09763
      ],
      [
        21.20102,
        -99.09793
      ],
      [
        21.20141,
        -99.09797
      ],
      [
        21.20181,
        -99.09817
      ],
      [
        21.202,
        -99.09844
      ],
      [
        21.20239,
        -99.09864
      ],
      [
        21.20386,
        -99.09867
      ],
      [
        21.20422,
        -99.09858
      ],
      [
        21.20446,
        -99.09823
      ],
      [
        21.20471,
        -99.0979
      ],
      [
        21.20499,
        -99.09762
      ],
      [
        21.20547,
        -99.09778
      ],
      [
        21.20569,
        -99.09796
      ],
      [
        21.20605,
        -99.09812
      ],
      [
        21.20634,
        -99.09834
      ],
      [
        21.20647,
        -99.09875
      ],
      [
        21.20664,
        -99.09919
      ],
      [
        21.20684,
        -99.09947
      ],
      [
        21.20755,
        -99.09988
      ],
      [
        21.20802,
        -99.09993
      ],
      [
        21.20836,
        -99.10037
      ],
      [
        21.20861,
        -99.10074
      ],
      [
        21.20901,
        -99.10102
      ],
      [
        21.2093,
        -99.10118
      ],
      [
        21.20972,
        -99.10114
      ],
      [
        21.21011,
        -99.10085
      ],
      [
        21.21027,
        -99.10059
      ],
      [
        21.21037,
        -99.10024
      ],
      [
        21.21061,
        -99.09999
      ],
      [
        21.21117,
        -99.0999
      ],
      [
        21.2116,
        -99.09972
      ],
      [
        21.21186,
        -99.09934
      ],
      [
        21.21228,
        -99.09906
      ],
      [
        21.21255,
        -99.09876
      ],
      [
        21.21289,
        -99.09866
      ],
      [
        21.21332,
        -99.09897
      ],
      [
        21.21364,
        -99.09887
      ],
      [
        21.21393,
        -99.09856
      ],
      [
        21.21443,
        -99.09873
      ],
      [
        21.21489,
        -99.09869
      ],
      [
        21.21559,
        -99.09889
      ],
      [
        21.21593,
        -99.0988
      ],
      [
        21.21627,
        -99.09887
      ],
      [
        21.21676,
        -99.09932
      ],
      [
        21.21706,
        -99.09914
      ],
      [
        21.2171,
        -99.09872
      ],
      [
        21.21759,
        -99.09838
      ],
      [
        21.21781,
        -99.09809
      ],
      [
        21.21812,
        -99.09797
      ],
      [
        21.21811,
        -99.09746
      ],
      [
        21.2181,
        -99.09695
      ],
      [
        21.21811,
        -99.09655
      ],
      [
        21.21784,
        -99.09634
      ],
      [
        21.21777,
        -99.09594
      ],
      [
        21.21791,
        -99.09519
      ],
      [
        21.21828,
        -99.09492
      ],
      [
        21.21853,
        -99.09454
      ],
      [
        21.21896,
        -99.09452
      ],
      [
        21.21864,
        -99.09429
      ],
      [
        21.21841,
        -99.09476
      ],
      [
        21.21816,
        -99.09508
      ],
      [
        21.2178,
        -99.09577
      ],
      [
        21.21781,
        -99.09623
      ],
      [
        21.21802,
        -99.09648
      ],
      [
        21.2181,
        -99.09695
      ],
      [
        21.21811,
        -99.09746
      ],
      [
        21.21811,
        -99.09787
      ],
      [
        21.21829,
        -99.09818
      ],
      [
        21.21848,
        -99.09854
      ],
      [
        21.21856,
        -99.09897
      ],
      [
        21.21868,
        -99.09948
      ],
      [
        21.21901,
        -99.0997
      ],
      [
        21.21951,
        -99.09954
      ],
      [
        21.22011,
        -99.09905
      ],
      [
        21.22053,
        -99.09862
      ],
      [
        21.22068,
        -99.09825
      ],
      [
        21.22085,
        -99.09793
      ],
      [
        21.2211,
        -99.09763
      ],
      [
        21.22136,
        -99.0974
      ],
      [
        21.22168,
        -99.09778
      ],
      [
        21.22189,
        -99.09815
      ],
      [
        21.22176,
        -99.09872
      ],
      [
        21.22168,
        -99.09906
      ],
      [
        21.2217,
        -99.09945
      ],
      [
        21.22184,
        -99.09977
      ],
      [
        21.22192,
        -99.10016
      ],
      [
        21.222,
        -99.10051
      ],
      [
        21.2222,
        -99.10072
      ],
      [
        21.22252,
        -99.10097
      ],
      [
        21.22256,
        -99.10149
      ],
      [
        21.2227,
        -99.10184
      ],
      [
        21.223,
        -99.10201
      ],
      [
        21.22331,
        -99.10225
      ],
      [
        21.22342,
        -99.10257
      ],
      [
        21.22352,
        -99.1029
      ],
      [
        21.22373,
        -99.10327
      ],
      [
        21.22397,
        -99.10365
      ],
      [
        21.22436,
        -99.10404
      ],
      [
        21.2248,
        -99.10431
      ],
      [
        21.22524,
        -99.10445
      ],
      [
        21.22591,
        -99.10448
      ],
      [
        21.22649,
        -99.10458
      ],
      [
        21.22712,
        -99.10495
      ],
      [
        21.22747,
        -99.10507
      ],
      [
        21.22806,
        -99.10517
      ],
      [
        21.22916,
        -99.10602
      ],
      [
        21.22937,
        -99.10624
      ],
      [
        21.22924,
        -99.10672
      ],
      [
        21.22857,
        -99.10717
      ],
      [
        21.22832,
        -99.10733
      ],
      [
        21.22786,
        -99.10753
      ],
      [
        21.22766,
        -99.1078
      ],
      [
        21.22788,
        -99.10802
      ],
      [
        21.22853,
        -99.10812
      ],
      [
        21.22893,
        -99.10822
      ],
      [
        21.22929,
        -99.10838
      ],
      [
        21.23026,
        -99.10895
      ],
      [
        21.23044,
        -99.1093
      ],
      [
        21.23042,
        -99.10971
      ],
      [
        21.23024,
        -99.11012
      ],
      [
        21.23004,
        -99.11032
      ],
      [
        21.22963,
        -99.11025
      ],
      [
        21.22916,
        -99.11043
      ],
      [
        21.22865,
        -99.11053
      ],
      [
        21.22834,
        -99.11066
      ],
      [
        21.22823,
        -99.11098
      ],
      [
        21.2277,
        -99.11078
      ],
      [
        21.2273,
        -99.11081
      ],
      [
        21.22717,
        -99.11113
      ],
      [
        21.22735,
        -99.11153
      ],
      [
        21.22769,
        -99.11179
      ],
      [
        21.22816,
        -99.11191
      ],
      [
        21.22847,
        -99.112
      ],
      [
        21.22892,
        -99.112
      ],
      [
        21.22944,
        -99.11212
      ],
      [
        21.22966,
        -99.1124
      ],
      [
        21.22959,
        -99.1128
      ],
      [
        21.22972,
        -99.11314
      ],
      [
        21.2301,
        -99.11312
      ],
      [
        21.23041,
        -99.11289
      ],
      [
        21.23081,
        -99.1127
      ],
      [
        21.23133,
        -99.11265
      ],
      [
        21.23173,
        -99.11281
      ],
      [
        21.23185,
        -99.11314
      ],
      [
        21.23203,
        -99.1134
      ],
      [
        21.2323,
        -99.11356
      ],
      [
        21.23264,
        -99.11378
      ],
      [
        21.23276,
        -99.11407
      ],
      [
        21.23292,
        -99.11451
      ],
      [
        21.23312,
        -99.11471
      ],
      [
        21.23348,
        -99.11476
      ],
      [
        21.23375,
        -99.11437
      ],
      [
        21.23409,
        -99.11428
      ],
      [
        21.2343,
        -99.11447
      ],
      [
        21.2346,
        -99.11433
      ],
      [
        21.23498,
        -99.11404
      ],
      [
        21.23539,
        -99.11454
      ],
      [
        21.23547,
        -99.115
      ],
      [
        21.23553,
        -99.11538
      ],
      [
        21.23607,
        -99.11549
      ],
      [
        21.23655,
        -99.11547
      ],
      [
        21.23697,
        -99.11543
      ],
      [
        21.23748,
        -99.1156
      ],
      [
        21.23783,
        -99.11551
      ],
      [
        21.23801,
        -99.1152
      ],
      [
        21.23812,
        -99.11469
      ],
      [
        21.23833,
        -99.11433
      ],
      [
        21.23848,
        -99.11403
      ],
      [
        21.23862,
        -99.11362
      ],
      [
        21.23889,
        -99.11348
      ],
      [
        21.23933,
        -99.114
      ],
      [
        21.23957,
        -99.11425
      ],
      [
        21.24036,
        -99.1141
      ],
      [
        21.24064,
        -99.11377
      ],
      [
        21.24086,
        -99.11338
      ],
      [
        21.24106,
        -99.11274
      ],
      [
        21.24146,
        -99.11233
      ],
      [
        21.24166,
        -99.11211
      ],
      [
        21.24191,
        -99.11179
      ],
      [
        21.24214,
        -99.1115
      ],
      [
        21.24233,
        -99.11118
      ],
      [
        21.24257,
        -99.11085
      ],
      [
        21.24294,
        -99.11064
      ],
      [
        21.24344,
        -99.11035
      ],
      [
        21.24399,
        -99.11005
      ],
      [
        21.2448,
        -99.11031
      ],
      [
        21.2452,
        -99.11066
      ],
      [
        21.24541,
        -99.11087
      ],
      [
        21.24563,
        -99.11117
      ],
      [
        21.24552,
        -99.11162
      ],
      [
        21.24527,
        -99.11197
      ],
      [
        21.24491,
        -99.11242
      ],
      [
        21.24445,
        -99.11278
      ],
      [
        21.24433,
        -99.11319
      ],
      [
        21.24448,
        -99.1137
      ],
      [
        21.24435,
        -99.11416
      ],
      [
        21.24392,
        -99.11463
      ],
      [
        21.24374,
        -99.11486
      ],
      [
        21.24331,
        -99.11547
      ],
      [
        21.24295,
        -99.11576
      ],
      [
        21.24241,
        -99.11603
      ],
      [
        21.24163,
        -99.11653
      ],
      [
        21.24135,
        -99.11674
      ],
      [
        21.24112,
        -99.11698
      ],
      [
        21.24095,
        -99.11734
      ],
      [
        21.24163,
        -99.11788
      ],
      [
        21.24186,
        -99.11815
      ],
      [
        21.24226,
        -99.11826
      ],
      [
        21.24265,
        -99.11838
      ],
      [
        21.24287,
        -99.11858
      ],
      [
        21.24329,
        -99.11852
      ],
      [
        21.24379,
        -99.11858
      ],
      [
        21.24421,
        -99.11874
      ],
      [
        21.24467,
        -99.11875
      ],
      [
        21.24505,
        -99.11887
      ],
      [
        21.24542,
        -99.11895
      ],
      [
        21.24567,
        -99.11917
      ],
      [
        21.24555,
        -99.11962
      ],
      [
        21.24537,
        -99.11985
      ],
      [
        21.24514,
        -99.12003
      ],
      [
        21.24478,
        -99.11988
      ],
      [
        21.24458,
        -99.1201
      ],
      [
        21.2447,
        -99.12057
      ],
      [
        21.24486,
        -99.12083
      ],
      [
        21.24514,
        -99.12116
      ],
      [
        21.24505,
        -99.12155
      ],
      [
        21.24472,
        -99.12163
      ],
      [
        21.24484,
        -99.12197
      ],
      [
        21.24474,
        -99.12239
      ],
      [
        21.24435,
        -99.12247
      ],
      [
        21.2443,
        -99.12302
      ],
      [
        21.2445,
        -99.1233
      ],
      [
        21.2452,
        -99.12339
      ],
      [
        21.24559,
        -99.12324
      ],
      [
        21.24562,
        -99.12277
      ],
      [
        21.24572,
        -99.12246
      ],
      [
        21.24609,
        -99.12208
      ],
      [
        21.24648,
        -99.12203
      ],
      [
        21.24679,
        -99.12303
      ],
      [
        21.24711,
        -99.12292
      ],
      [
        21.24715,
        -99.12224
      ],
      [
        21.24756,
        -99.12276
      ],
      [
        21.24769,
        -99.12304
      ],
      [
        21.24786,
        -99.12242
      ],
      [
        21.24786,
        -99.12192
      ],
      [
        21.2482,
        -99.12209
      ],
      [
        21.24832,
        -99.12241
      ],
      [
        21.24852,
        -99.12305
      ],
      [
        21.24865,
        -99.12341
      ],
      [
        21.24896,
        -99.12328
      ],
      [
        21.24911,
        -99.12292
      ],
      [
        21.24948,
        -99.12277
      ],
      [
        21.24968,
        -99.12299
      ],
      [
        21.2498,
        -99.12351
      ],
      [
        21.25011,
        -99.12373
      ],
      [
        21.25037,
        -99.12394
      ],
      [
        21.25059,
        -99.12444
      ],
      [
        21.25081,
        -99.12474
      ],
      [
        21.25142,
        -99.12503
      ],
      [
        21.25193,
        -99.12511
      ],
      [
        21.25255,
        -99.1243
      ],
      [
        21.25285,
        -99.12393
      ],
      [
        21.25411,
        -99.1226
      ],
      [
        21.25372,
        -99.12206
      ],
      [
        21.25428,
        -99.1217
      ],
      [
        21.25509,
        -99.12163
      ],
      [
        21.25531,
        -99.12139
      ],
      [
        21.25505,
        -99.12106
      ],
      [
        21.25486,
        -99.12083
      ],
      [
        21.25494,
        -99.12051
      ],
      [
        21.25522,
        -99.12018
      ],
      [
        21.25529,
        -99.1197
      ],
      [
        21.25517,
        -99.11933
      ],
      [
        21.25501,
        -99.11897
      ],
      [
        21.25502,
        -99.11857
      ],
      [
        21.25518,
        -99.1183
      ],
      [
        21.25547,
        -99.11807
      ],
      [
        21.25545,
        -99.11759
      ],
      [
        21.25542,
        -99.11718
      ],
      [
        21.25532,
        -99.11686
      ],
      [
        21.25514,
        -99.11661
      ],
      [
        21.25488,
        -99.11622
      ],
      [
        21.25504,
        -99.1159
      ],
      [
        21.25548,
        -99.11586
      ],
      [
        21.25617,
        -99.11597
      ],
      [
        21.25666,
        -99.1162
      ],
      [
        21.25704,
        -99.11654
      ],
      [
        21.25769,
        -99.11718
      ],
      [
        21.25858,
        -99.11827
      ],
      [
        21.25943,
        -99.11909
      ],
      [
        21.26016,
        -99.11987
      ],
      [
        21.26047,
        -99.12004
      ],
      [
        21.26072,
        -99.11946
      ],
      [
        21.26074,
        -99.11906
      ],
      [
        21.26064,
        -99.11872
      ],
      [
        21.26051,
        -99.11784
      ],
      [
        21.26041,
        -99.11743
      ],
      [
        21.26046,
        -99.11707
      ],
      [
        21.26077,
        -99.11689
      ],
      [
        21.26107,
        -99.11673
      ],
      [
        21.26156,
        -99.11624
      ],
      [
        21.26205,
        -99.11569
      ],
      [
        21.26238,
        -99.11541
      ],
      [
        21.26253,
        -99.1144
      ],
      [
        21.26277,
        -99.11314
      ],
      [
        21.26321,
        -99.11291
      ],
      [
        21.26364,
        -99.11286
      ],
      [
        21.26418,
        -99.11295
      ],
      [
        21.2646,
        -99.11306
      ],
      [
        21.26492,
        -99.1128
      ],
      [
        21.26524,
        -99.11224
      ],
      [
        21.26541,
        -99.112
      ],
      [
        21.26594,
        -99.11176
      ],
      [
        21.26626,
        -99.11166
      ],
      [
        21.26654,
        -99.11145
      ],
      [
        21.26623,
        -99.11063
      ],
      [
        21.26606,
        -99.11036
      ],
      [
        21.26596,
        -99.10975
      ],
      [
        21.26584,
        -99.10944
      ],
      [
        21.26576,
        -99.10903
      ],
      [
        21.26589,
        -99.10865
      ],
      [
        21.26618,
        -99.10846
      ],
      [
        21.26663,
        -99.10815
      ],
      [
        21.26687,
        -99.10789
      ],
      [
        21.26726,
        -99.10698
      ],
      [
        21.26751,
        -99.10666
      ],
      [
        21.26789,
        -99.10676
      ],
      [
        21.26828,
        -99.10708
      ],
      [
        21.26896,
        -99.10733
      ],
      [
        21.27005,
        -99.10755
      ],
      [
        21.27063,
        -99.10762
      ],
      [
        21.27187,
        -99.10802
      ],
      [
        21.27252,
        -99.10815
      ],
      [
        21.27318,
        -99.1081
      ],
      [
        21.27416,
        -99.10786
      ],
      [
        21.2759,
        -99.10755
      ],
      [
        21.27681,
        -99.10738
      ],
      [
        21.27787,
        -99.10717
      ],
      [
        21.27857,
        -99.10702
      ],
      [
        21.27927,
        -99.1069
      ],
      [
        21.27982,
        -99.10694
      ],
      [
        21.28027,
        -99.10691
      ],
      [
        21.28063,
        -99.10671
      ],
      [
        21.281,
        -99.10626
      ],
      [
        21.28157,
        -99.10555
      ],
      [
        21.28184,
        -99.10514
      ],
      [
        21.28268,
        -99.10467
      ],
      [
        21.28293,
        -99.10452
      ],
      [
        21.28347,
        -99.1042
      ],
      [
        21.28381,
        -99.10413
      ],
      [
        21.28417,
        -99.10431
      ],
      [
        21.28426,
        -99.10495
      ],
      [
        21.2843,
        -99.10538
      ],
      [
        21.28545,
        -99.10661
      ],
      [
        21.28671,
        -99.10757
      ],
      [
        21.28694,
        -99.10786
      ],
      [
        21.28724,
        -99.1086
      ],
      [
        21.28754,
        -99.10934
      ],
      [
        21.28747,
        -99.11028
      ],
      [
        21.28736,
        -99.11072
      ],
      [
        21.28688,
        -99.11167
      ],
      [
        21.28674,
        -99.11211
      ],
      [
        21.28671,
        -99.11253
      ],
      [
        21.28677,
        -99.11288
      ],
      [
        21.28702,
        -99.11328
      ],
      [
        21.28775,
        -99.11367
      ],
      [
        21.28851,
        -99.114
      ],
      [
        21.29135,
        -99.11529
      ],
      [
        21.292,
        -99.11556
      ],
      [
        21.29253,
        -99.11683
      ],
      [
        21.29284,
        -99.11751
      ],
      [
        21.29293,
        -99.11801
      ],
      [
        21.29292,
        -99.11848
      ],
      [
        21.29285,
        -99.11904
      ],
      [
        21.29238,
        -99.11924
      ],
      [
        21.29253,
        -99.12002
      ],
      [
        21.29276,
        -99.12064
      ],
      [
        21.2927,
        -99.12133
      ],
      [
        21.29256,
        -99.12202
      ],
      [
        21.29237,
        -99.12301
      ],
      [
        21.29224,
        -99.12357
      ],
      [
        21.29239,
        -99.12458
      ],
      [
        21.29244,
        -99.12501
      ],
      [
        21.29238,
        -99.12722
      ],
      [
        21.29216,
        -99.12873
      ],
      [
        21.29237,
        -99.12982
      ],
      [
        21.29241,
        -99.1309
      ],
      [
        21.29238,
        -99.13175
      ],
      [
        21.29226,
        -99.13205
      ],
      [
        21.29174,
        -99.13252
      ],
      [
        21.29088,
        -99.13321
      ],
      [
        21.29059,
        -99.13354
      ],
      [
        21.2896,
        -99.13547
      ],
      [
        21.28909,
        -99.13646
      ],
      [
        21.28853,
        -99.13753
      ],
      [
        21.28833,
        -99.13791
      ],
      [
        21.28815,
        -99.13861
      ],
      [
        21.28776,
        -99.13867
      ],
      [
        21.28692,
        -99.14002
      ],
      [
        21.28667,
        -99.14036
      ]
    ],
    "fuente_trazo": "OSRM / OpenStreetMap",
    "orden": NumberInt(3)
  },
  {
    "id": "san-joaquin-bosque",
    "nombre": "San Joaquín: grutas, bosque y Ranas",
    "resumen": "La parte alta y fresca de la sierra: las grutas Los Herrera, el Bosque de los Duendes, el pueblo, la zona arqueológica de Ranas y El Durazno.",
    "modo": "auto",
    "color": "#2f6f8f",
    "icono": "🌲",
    "paradas": [
      {
        "codigos": [
          "SJO-001",
          "SJO-002"
        ]
      },
      {
        "codigos": [
          "SJO-010",
          "SJO-009",
          "SJO-007",
          "SJO-006"
        ]
      },
      {
        "codigos": [
          "SJO-004"
        ]
      }
    ],
    "distancia_km": 14.1,
    "duracion_min": 26,
    "tramos": [
      {
        "km": 2.5,
        "min": 4
      },
      {
        "km": 11.6,
        "min": 23
      }
    ],
    "linea": [
      [
        20.89669,
        -99.57665
      ],
      [
        20.8971,
        -99.57662
      ],
      [
        20.89748,
        -99.5766
      ],
      [
        20.89796,
        -99.57659
      ],
      [
        20.89867,
        -99.57657
      ],
      [
        20.89911,
        -99.57657
      ],
      [
        20.89953,
        -99.57655
      ],
      [
        20.89992,
        -99.57645
      ],
      [
        20.90042,
        -99.57621
      ],
      [
        20.90086,
        -99.57596
      ],
      [
        20.90122,
        -99.57577
      ],
      [
        20.90161,
        -99.57558
      ],
      [
        20.902,
        -99.57536
      ],
      [
        20.90234,
        -99.57518
      ],
      [
        20.90295,
        -99.57495
      ],
      [
        20.90326,
        -99.57483
      ],
      [
        20.90359,
        -99.57461
      ],
      [
        20.90399,
        -99.57423
      ],
      [
        20.90466,
        -99.57373
      ],
      [
        20.90505,
        -99.57339
      ],
      [
        20.90534,
        -99.5731
      ],
      [
        20.90678,
        -99.57139
      ],
      [
        20.90779,
        -99.57014
      ],
      [
        20.90811,
        -99.56963
      ],
      [
        20.90847,
        -99.56919
      ],
      [
        20.90865,
        -99.56892
      ],
      [
        20.90895,
        -99.56848
      ],
      [
        20.90915,
        -99.5682
      ],
      [
        20.90935,
        -99.568
      ],
      [
        20.90981,
        -99.56769
      ],
      [
        20.91023,
        -99.56743
      ],
      [
        20.91101,
        -99.56688
      ],
      [
        20.91207,
        -99.56613
      ],
      [
        20.91248,
        -99.56582
      ],
      [
        20.91279,
        -99.56565
      ],
      [
        20.91314,
        -99.56559
      ],
      [
        20.91385,
        -99.56544
      ],
      [
        20.9141,
        -99.56561
      ],
      [
        20.91449,
        -99.56564
      ],
      [
        20.91488,
        -99.56589
      ],
      [
        20.91527,
        -99.566
      ],
      [
        20.91512,
        -99.56528
      ],
      [
        20.91514,
        -99.5645
      ],
      [
        20.91473,
        -99.56439
      ],
      [
        20.91439,
        -99.56447
      ],
      [
        20.91402,
        -99.56435
      ],
      [
        20.91382,
        -99.56411
      ],
      [
        20.91385,
        -99.56366
      ],
      [
        20.91371,
        -99.56334
      ],
      [
        20.9139,
        -99.56281
      ],
      [
        20.9142,
        -99.5625
      ],
      [
        20.91463,
        -99.56197
      ],
      [
        20.91471,
        -99.56135
      ],
      [
        20.91482,
        -99.56105
      ],
      [
        20.91531,
        -99.56075
      ],
      [
        20.91564,
        -99.56044
      ],
      [
        20.91614,
        -99.56053
      ],
      [
        20.91654,
        -99.56053
      ],
      [
        20.91673,
        -99.5603
      ],
      [
        20.91676,
        -99.55959
      ],
      [
        20.91692,
        -99.55923
      ],
      [
        20.91711,
        -99.55898
      ],
      [
        20.91728,
        -99.55866
      ],
      [
        20.91735,
        -99.55825
      ],
      [
        20.91756,
        -99.55804
      ],
      [
        20.91803,
        -99.55806
      ],
      [
        20.91884,
        -99.55809
      ],
      [
        20.9192,
        -99.55805
      ],
      [
        20.91993,
        -99.55721
      ],
      [
        20.92034,
        -99.55691
      ],
      [
        20.92063,
        -99.55674
      ],
      [
        20.92115,
        -99.55588
      ],
      [
        20.92133,
        -99.55612
      ],
      [
        20.92121,
        -99.55654
      ],
      [
        20.92162,
        -99.55591
      ],
      [
        20.92184,
        -99.55561
      ],
      [
        20.9221,
        -99.55547
      ],
      [
        20.92255,
        -99.55572
      ],
      [
        20.92308,
        -99.55586
      ],
      [
        20.92344,
        -99.55592
      ],
      [
        20.92395,
        -99.55611
      ],
      [
        20.92437,
        -99.55609
      ],
      [
        20.92462,
        -99.55585
      ],
      [
        20.92501,
        -99.55577
      ],
      [
        20.92569,
        -99.55609
      ],
      [
        20.92604,
        -99.5562
      ],
      [
        20.92659,
        -99.55633
      ],
      [
        20.92689,
        -99.55611
      ],
      [
        20.92706,
        -99.55579
      ],
      [
        20.92728,
        -99.55552
      ],
      [
        20.92753,
        -99.55536
      ],
      [
        20.92781,
        -99.55523
      ],
      [
        20.92802,
        -99.55561
      ],
      [
        20.92819,
        -99.55586
      ],
      [
        20.92883,
        -99.55538
      ],
      [
        20.92928,
        -99.55476
      ],
      [
        20.92986,
        -99.55447
      ],
      [
        20.93023,
        -99.55442
      ],
      [
        20.93086,
        -99.55454
      ],
      [
        20.93137,
        -99.5546
      ],
      [
        20.93168,
        -99.55493
      ],
      [
        20.93211,
        -99.5553
      ],
      [
        20.93199,
        -99.55588
      ],
      [
        20.93214,
        -99.55624
      ],
      [
        20.9324,
        -99.55605
      ],
      [
        20.93248,
        -99.55564
      ],
      [
        20.93285,
        -99.55552
      ],
      [
        20.93309,
        -99.55573
      ],
      [
        20.93296,
        -99.55617
      ],
      [
        20.9329,
        -99.55651
      ],
      [
        20.93284,
        -99.55722
      ],
      [
        20.93282,
        -99.55762
      ],
      [
        20.93292,
        -99.55804
      ],
      [
        20.93343,
        -99.55796
      ],
      [
        20.9337,
        -99.55779
      ],
      [
        20.93411,
        -99.55771
      ],
      [
        20.93424,
        -99.558
      ],
      [
        20.93415,
        -99.55845
      ],
      [
        20.93417,
        -99.55895
      ],
      [
        20.93434,
        -99.55961
      ],
      [
        20.93458,
        -99.55979
      ],
      [
        20.93493,
        -99.55954
      ],
      [
        20.93539,
        -99.5594
      ],
      [
        20.93579,
        -99.55779
      ],
      [
        20.93611,
        -99.55757
      ],
      [
        20.9365,
        -99.55773
      ],
      [
        20.93686,
        -99.5579
      ],
      [
        20.9372,
        -99.55825
      ],
      [
        20.93747,
        -99.55849
      ],
      [
        20.93785,
        -99.55866
      ],
      [
        20.93818,
        -99.55881
      ],
      [
        20.93859,
        -99.55874
      ],
      [
        20.93899,
        -99.55889
      ],
      [
        20.93941,
        -99.55894
      ],
      [
        20.93975,
        -99.55903
      ],
      [
        20.94023,
        -99.55893
      ],
      [
        20.94045,
        -99.55916
      ],
      [
        20.94114,
        -99.55959
      ],
      [
        20.94142,
        -99.55973
      ],
      [
        20.94167,
        -99.55942
      ],
      [
        20.94187,
        -99.55914
      ],
      [
        20.94199,
        -99.55859
      ],
      [
        20.9423,
        -99.55836
      ],
      [
        20.9428,
        -99.55845
      ],
      [
        20.94329,
        -99.55841
      ],
      [
        20.94358,
        -99.55816
      ],
      [
        20.9439,
        -99.55807
      ],
      [
        20.94429,
        -99.55811
      ],
      [
        20.94475,
        -99.5581
      ],
      [
        20.94516,
        -99.55792
      ],
      [
        20.94561,
        -99.55751
      ],
      [
        20.9458,
        -99.55729
      ],
      [
        20.94594,
        -99.55692
      ],
      [
        20.9461,
        -99.55651
      ],
      [
        20.94644,
        -99.55592
      ],
      [
        20.94657,
        -99.5556
      ],
      [
        20.94628,
        -99.55572
      ],
      [
        20.94591,
        -99.55598
      ],
      [
        20.94572,
        -99.55626
      ],
      [
        20.94536,
        -99.55655
      ],
      [
        20.94513,
        -99.55677
      ],
      [
        20.9452,
        -99.55642
      ],
      [
        20.9453,
        -99.55608
      ],
      [
        20.94552,
        -99.5558
      ],
      [
        20.94564,
        -99.5555
      ],
      [
        20.94558,
        -99.5551
      ],
      [
        20.94562,
        -99.55432
      ],
      [
        20.94545,
        -99.55301
      ],
      [
        20.94532,
        -99.55239
      ],
      [
        20.9457,
        -99.55178
      ],
      [
        20.94591,
        -99.55157
      ],
      [
        20.9464,
        -99.55098
      ],
      [
        20.94665,
        -99.55046
      ],
      [
        20.94664,
        -99.54971
      ],
      [
        20.9468,
        -99.54944
      ],
      [
        20.94725,
        -99.54957
      ],
      [
        20.94763,
        -99.5497
      ],
      [
        20.94794,
        -99.5495
      ],
      [
        20.94816,
        -99.54918
      ],
      [
        20.94848,
        -99.5489
      ],
      [
        20.94864,
        -99.54829
      ],
      [
        20.94878,
        -99.54794
      ],
      [
        20.94931,
        -99.54755
      ],
      [
        20.94954,
        -99.54728
      ],
      [
        20.94959,
        -99.54669
      ],
      [
        20.9497,
        -99.54633
      ],
      [
        20.94971,
        -99.54589
      ],
      [
        20.9495,
        -99.54526
      ],
      [
        20.94934,
        -99.54491
      ],
      [
        20.9492,
        -99.54451
      ],
      [
        20.94904,
        -99.5442
      ],
      [
        20.94903,
        -99.54381
      ],
      [
        20.9487,
        -99.54371
      ],
      [
        20.94837,
        -99.54364
      ],
      [
        20.94817,
        -99.54338
      ],
      [
        20.94794,
        -99.54287
      ],
      [
        20.94788,
        -99.54246
      ],
      [
        20.9477,
        -99.54171
      ],
      [
        20.94737,
        -99.54179
      ],
      [
        20.9477,
        -99.54139
      ],
      [
        20.9478,
        -99.54094
      ],
      [
        20.94751,
        -99.54081
      ],
      [
        20.94729,
        -99.54063
      ],
      [
        20.94708,
        -99.54082
      ],
      [
        20.94688,
        -99.54102
      ],
      [
        20.94644,
        -99.54081
      ],
      [
        20.94641,
        -99.54036
      ],
      [
        20.94627,
        -99.53922
      ],
      [
        20.94596,
        -99.53898
      ],
      [
        20.94561,
        -99.53908
      ],
      [
        20.94558,
        -99.53947
      ],
      [
        20.94537,
        -99.54023
      ],
      [
        20.94539,
        -99.54071
      ],
      [
        20.94582,
        -99.54132
      ],
      [
        20.94595,
        -99.54172
      ],
      [
        20.94556,
        -99.54253
      ],
      [
        20.94555,
        -99.54211
      ],
      [
        20.94524,
        -99.54194
      ],
      [
        20.94496,
        -99.54166
      ],
      [
        20.94489,
        -99.54118
      ],
      [
        20.9446,
        -99.54134
      ],
      [
        20.94456,
        -99.54178
      ],
      [
        20.94437,
        -99.54157
      ],
      [
        20.94427,
        -99.54122
      ],
      [
        20.94413,
        -99.54074
      ],
      [
        20.944,
        -99.54043
      ],
      [
        20.94397,
        -99.53978
      ],
      [
        20.94393,
        -99.53911
      ],
      [
        20.94377,
        -99.53883
      ],
      [
        20.94346,
        -99.53855
      ],
      [
        20.94319,
        -99.5384
      ],
      [
        20.94346,
        -99.53807
      ],
      [
        20.9437,
        -99.53788
      ],
      [
        20.94396,
        -99.53745
      ],
      [
        20.94417,
        -99.53723
      ],
      [
        20.94433,
        -99.5369
      ],
      [
        20.94425,
        -99.53639
      ],
      [
        20.94426,
        -99.53592
      ],
      [
        20.944,
        -99.53631
      ],
      [
        20.94384,
        -99.53657
      ],
      [
        20.94352,
        -99.53667
      ],
      [
        20.94325,
        -99.53697
      ],
      [
        20.943,
        -99.53719
      ],
      [
        20.94267,
        -99.53743
      ],
      [
        20.94249,
        -99.53773
      ],
      [
        20.9424,
        -99.53806
      ],
      [
        20.94226,
        -99.53777
      ],
      [
        20.94213,
        -99.53749
      ],
      [
        20.94227,
        -99.53709
      ],
      [
        20.94245,
        -99.53687
      ],
      [
        20.94266,
        -99.53659
      ],
      [
        20.94272,
        -99.53625
      ],
      [
        20.94295,
        -99.5359
      ],
      [
        20.94318,
        -99.53571
      ],
      [
        20.94327,
        -99.53538
      ],
      [
        20.94377,
        -99.53492
      ],
      [
        20.94412,
        -99.5347
      ],
      [
        20.94451,
        -99.53456
      ],
      [
        20.94457,
        -99.53421
      ],
      [
        20.94503,
        -99.53422
      ],
      [
        20.94539,
        -99.53407
      ],
      [
        20.94561,
        -99.53385
      ]
    ],
    "fuente_trazo": "OSRM / OpenStreetMap",
    "orden": NumberInt(4)
  },
  {
    "id": "pinal-nubes-rios",
    "nombre": "Pinal de Amoles: entre nubes, cascadas y ríos",
    "resumen": "La entrada a la Sierra Gorda: el Mirador de Cristal, Puerta del Cielo, el centro de Pinal con su parroquia y museo del ajolote, el Puente de Dios sobre el río Escanela y la cascada El Chuveje.",
    "modo": "auto",
    "color": "#6c5b9e",
    "icono": "☁️",
    "paradas": [
      {
        "codigos": [
          "PIN-008"
        ]
      },
      {
        "codigos": [
          "PIN-009"
        ]
      },
      {
        "codigos": [
          "PIN-014",
          "PIN-013"
        ]
      },
      {
        "codigos": [
          "PIN-003"
        ]
      },
      {
        "codigos": [
          "PIN-001"
        ]
      }
    ],
    "distancia_km": 34,
    "duracion_min": 50,
    "tramos": [
      {
        "km": 2.5,
        "min": 6
      },
      {
        "km": 2.6,
        "min": 5
      },
      {
        "km": 20.4,
        "min": 26
      },
      {
        "km": 8.5,
        "min": 14
      }
    ],
    "linea": [
      [
        21.11341,
        -99.62401
      ],
      [
        21.11383,
        -99.62439
      ],
      [
        21.11413,
        -99.62467
      ],
      [
        21.11514,
        -99.62534
      ],
      [
        21.11576,
        -99.62585
      ],
      [
        21.11615,
        -99.62613
      ],
      [
        21.11675,
        -99.62675
      ],
      [
        21.11692,
        -99.62714
      ],
      [
        21.11706,
        -99.62743
      ],
      [
        21.11751,
        -99.62784
      ],
      [
        21.1178,
        -99.62803
      ],
      [
        21.11812,
        -99.62812
      ],
      [
        21.11851,
        -99.62801
      ],
      [
        21.11889,
        -99.62805
      ],
      [
        21.11946,
        -99.62835
      ],
      [
        21.11989,
        -99.62858
      ],
      [
        21.12019,
        -99.62893
      ],
      [
        21.12006,
        -99.62992
      ],
      [
        21.12007,
        -99.63119
      ],
      [
        21.1203,
        -99.6316
      ],
      [
        21.12073,
        -99.63191
      ],
      [
        21.12117,
        -99.63193
      ],
      [
        21.12185,
        -99.63173
      ],
      [
        21.12253,
        -99.6315
      ],
      [
        21.12295,
        -99.63144
      ],
      [
        21.12341,
        -99.63174
      ],
      [
        21.12406,
        -99.63267
      ],
      [
        21.12439,
        -99.63341
      ],
      [
        21.12422,
        -99.63394
      ],
      [
        21.12419,
        -99.63467
      ],
      [
        21.1242,
        -99.63565
      ],
      [
        21.12447,
        -99.63613
      ],
      [
        21.12517,
        -99.63729
      ],
      [
        21.12538,
        -99.63785
      ],
      [
        21.12577,
        -99.63803
      ],
      [
        21.1261,
        -99.63821
      ],
      [
        21.12655,
        -99.63789
      ],
      [
        21.12669,
        -99.63762
      ],
      [
        21.12703,
        -99.63706
      ],
      [
        21.12728,
        -99.63674
      ],
      [
        21.12761,
        -99.63644
      ],
      [
        21.12796,
        -99.63634
      ],
      [
        21.12866,
        -99.63665
      ],
      [
        21.12914,
        -99.63677
      ],
      [
        21.12949,
        -99.63667
      ],
      [
        21.12961,
        -99.63628
      ],
      [
        21.12969,
        -99.63582
      ],
      [
        21.12999,
        -99.6357
      ],
      [
        21.13066,
        -99.63552
      ],
      [
        21.13156,
        -99.6354
      ],
      [
        21.13214,
        -99.63538
      ],
      [
        21.13275,
        -99.63541
      ],
      [
        21.13314,
        -99.63546
      ],
      [
        21.1334,
        -99.63523
      ],
      [
        21.13322,
        -99.63492
      ],
      [
        21.13235,
        -99.63495
      ],
      [
        21.13168,
        -99.63483
      ],
      [
        21.13228,
        -99.63478
      ],
      [
        21.13273,
        -99.63447
      ],
      [
        21.13342,
        -99.63421
      ],
      [
        21.13381,
        -99.63415
      ],
      [
        21.1343,
        -99.63392
      ],
      [
        21.13466,
        -99.63381
      ],
      [
        21.13487,
        -99.63337
      ],
      [
        21.13502,
        -99.63301
      ],
      [
        21.13528,
        -99.63259
      ],
      [
        21.13557,
        -99.63227
      ],
      [
        21.13593,
        -99.63183
      ],
      [
        21.13615,
        -99.63145
      ],
      [
        21.13633,
        -99.63083
      ],
      [
        21.13627,
        -99.63047
      ],
      [
        21.13607,
        -99.63005
      ],
      [
        21.13586,
        -99.62964
      ],
      [
        21.13569,
        -99.62938
      ],
      [
        21.13548,
        -99.62916
      ],
      [
        21.13553,
        -99.62855
      ],
      [
        21.13568,
        -99.62828
      ],
      [
        21.13552,
        -99.62782
      ],
      [
        21.1354,
        -99.62753
      ],
      [
        21.1352,
        -99.62727
      ],
      [
        21.13491,
        -99.62697
      ],
      [
        21.13465,
        -99.62671
      ],
      [
        21.13435,
        -99.62647
      ],
      [
        21.13411,
        -99.62614
      ],
      [
        21.1344,
        -99.6256
      ],
      [
        21.13485,
        -99.62556
      ],
      [
        21.1344,
        -99.6256
      ],
      [
        21.13415,
        -99.62515
      ],
      [
        21.13375,
        -99.62493
      ],
      [
        21.13339,
        -99.6248
      ],
      [
        21.13321,
        -99.62442
      ],
      [
        21.13301,
        -99.6242
      ],
      [
        21.13275,
        -99.62402
      ],
      [
        21.13259,
        -99.62376
      ],
      [
        21.13275,
        -99.6235
      ],
      [
        21.13307,
        -99.62329
      ],
      [
        21.13356,
        -99.62305
      ],
      [
        21.13376,
        -99.62262
      ],
      [
        21.13405,
        -99.6224
      ],
      [
        21.13474,
        -99.62195
      ],
      [
        21.13504,
        -99.62178
      ],
      [
        21.13532,
        -99.62159
      ],
      [
        21.13595,
        -99.62116
      ],
      [
        21.1366,
        -99.62087
      ],
      [
        21.13713,
        -99.62073
      ],
      [
        21.13772,
        -99.62061
      ],
      [
        21.13798,
        -99.62035
      ],
      [
        21.13825,
        -99.62019
      ],
      [
        21.13878,
        -99.62023
      ],
      [
        21.13945,
        -99.62018
      ],
      [
        21.13991,
        -99.62022
      ],
      [
        21.14029,
        -99.6201
      ],
      [
        21.1407,
        -99.62009
      ],
      [
        21.14101,
        -99.62046
      ],
      [
        21.14133,
        -99.62076
      ],
      [
        21.14163,
        -99.62094
      ],
      [
        21.14213,
        -99.62101
      ],
      [
        21.14246,
        -99.62113
      ],
      [
        21.14271,
        -99.62128
      ],
      [
        21.14307,
        -99.62138
      ],
      [
        21.14345,
        -99.62128
      ],
      [
        21.14373,
        -99.62113
      ],
      [
        21.14435,
        -99.62113
      ],
      [
        21.14478,
        -99.62112
      ],
      [
        21.14512,
        -99.62091
      ],
      [
        21.14522,
        -99.62038
      ],
      [
        21.14529,
        -99.62001
      ],
      [
        21.14556,
        -99.61971
      ],
      [
        21.14564,
        -99.61938
      ],
      [
        21.1454,
        -99.61901
      ],
      [
        21.14524,
        -99.61875
      ],
      [
        21.14532,
        -99.61842
      ],
      [
        21.14569,
        -99.61837
      ],
      [
        21.14612,
        -99.61843
      ],
      [
        21.14643,
        -99.61856
      ],
      [
        21.1468,
        -99.61868
      ],
      [
        21.14725,
        -99.61863
      ],
      [
        21.14758,
        -99.61845
      ],
      [
        21.14785,
        -99.61819
      ],
      [
        21.14797,
        -99.61788
      ],
      [
        21.1482,
        -99.61765
      ],
      [
        21.14859,
        -99.61756
      ],
      [
        21.14912,
        -99.61749
      ],
      [
        21.14955,
        -99.61731
      ],
      [
        21.14971,
        -99.61696
      ],
      [
        21.14993,
        -99.61673
      ],
      [
        21.15039,
        -99.61653
      ],
      [
        21.15061,
        -99.61629
      ],
      [
        21.15048,
        -99.61591
      ],
      [
        21.15021,
        -99.61574
      ],
      [
        21.14989,
        -99.61554
      ],
      [
        21.14977,
        -99.61524
      ],
      [
        21.14992,
        -99.61498
      ],
      [
        21.15103,
        -99.61443
      ],
      [
        21.15152,
        -99.61408
      ],
      [
        21.15184,
        -99.61384
      ],
      [
        21.15208,
        -99.61358
      ],
      [
        21.15233,
        -99.61334
      ],
      [
        21.1525,
        -99.61306
      ],
      [
        21.15235,
        -99.61265
      ],
      [
        21.15212,
        -99.61235
      ],
      [
        21.15226,
        -99.61177
      ],
      [
        21.15249,
        -99.61135
      ],
      [
        21.15288,
        -99.61101
      ],
      [
        21.15312,
        -99.61071
      ],
      [
        21.15294,
        -99.61042
      ],
      [
        21.1525,
        -99.61041
      ],
      [
        21.15226,
        -99.61058
      ],
      [
        21.15188,
        -99.61093
      ],
      [
        21.15155,
        -99.61123
      ],
      [
        21.15114,
        -99.61156
      ],
      [
        21.15061,
        -99.61171
      ],
      [
        21.15015,
        -99.61167
      ],
      [
        21.14995,
        -99.61131
      ],
      [
        21.15009,
        -99.61019
      ],
      [
        21.15012,
        -99.60982
      ],
      [
        21.14986,
        -99.60932
      ],
      [
        21.14978,
        -99.60899
      ],
      [
        21.15022,
        -99.60828
      ],
      [
        21.1505,
        -99.60796
      ],
      [
        21.15077,
        -99.60761
      ],
      [
        21.15096,
        -99.60721
      ],
      [
        21.15112,
        -99.60682
      ],
      [
        21.15138,
        -99.60653
      ],
      [
        21.15171,
        -99.606
      ],
      [
        21.15191,
        -99.60577
      ],
      [
        21.15233,
        -99.60575
      ],
      [
        21.15269,
        -99.60609
      ],
      [
        21.15298,
        -99.6064
      ],
      [
        21.15324,
        -99.60658
      ],
      [
        21.15361,
        -99.60666
      ],
      [
        21.15396,
        -99.6066
      ],
      [
        21.15437,
        -99.60651
      ],
      [
        21.15466,
        -99.60632
      ],
      [
        21.15511,
        -99.60548
      ],
      [
        21.15527,
        -99.60519
      ],
      [
        21.15552,
        -99.60491
      ],
      [
        21.15572,
        -99.6047
      ],
      [
        21.15582,
        -99.60435
      ],
      [
        21.15607,
        -99.60411
      ],
      [
        21.15665,
        -99.60405
      ],
      [
        21.15719,
        -99.60394
      ],
      [
        21.15745,
        -99.60374
      ],
      [
        21.15765,
        -99.60352
      ],
      [
        21.15811,
        -99.60342
      ],
      [
        21.1585,
        -99.60332
      ],
      [
        21.15874,
        -99.60364
      ],
      [
        21.15879,
        -99.604
      ],
      [
        21.15901,
        -99.60423
      ],
      [
        21.15943,
        -99.60428
      ],
      [
        21.1598,
        -99.60465
      ],
      [
        21.16017,
        -99.60475
      ],
      [
        21.16059,
        -99.60469
      ],
      [
        21.16095,
        -99.60479
      ],
      [
        21.1612,
        -99.60494
      ],
      [
        21.16154,
        -99.60501
      ],
      [
        21.16175,
        -99.60477
      ],
      [
        21.16169,
        -99.60424
      ],
      [
        21.16167,
        -99.60383
      ],
      [
        21.1615,
        -99.60355
      ],
      [
        21.16119,
        -99.60345
      ],
      [
        21.16099,
        -99.60317
      ],
      [
        21.1611,
        -99.60282
      ],
      [
        21.16147,
        -99.60265
      ],
      [
        21.16188,
        -99.6025
      ],
      [
        21.16234,
        -99.60253
      ],
      [
        21.16274,
        -99.60248
      ],
      [
        21.16329,
        -99.60223
      ],
      [
        21.16363,
        -99.60207
      ],
      [
        21.16404,
        -99.60204
      ],
      [
        21.16443,
        -99.60231
      ],
      [
        21.16489,
        -99.60228
      ],
      [
        21.16509,
        -99.60204
      ],
      [
        21.16529,
        -99.6017
      ],
      [
        21.16546,
        -99.6014
      ],
      [
        21.16564,
        -99.60105
      ],
      [
        21.16586,
        -99.60074
      ],
      [
        21.16624,
        -99.60063
      ],
      [
        21.16668,
        -99.60058
      ],
      [
        21.167,
        -99.60041
      ],
      [
        21.16708,
        -99.60002
      ],
      [
        21.16692,
        -99.5997
      ],
      [
        21.16677,
        -99.59934
      ],
      [
        21.16673,
        -99.59879
      ],
      [
        21.16672,
        -99.59817
      ],
      [
        21.16677,
        -99.59771
      ],
      [
        21.16684,
        -99.5973
      ],
      [
        21.16675,
        -99.5969
      ],
      [
        21.1666,
        -99.59656
      ],
      [
        21.16641,
        -99.59631
      ],
      [
        21.16615,
        -99.59609
      ],
      [
        21.16571,
        -99.59608
      ],
      [
        21.16536,
        -99.596
      ],
      [
        21.16517,
        -99.59579
      ],
      [
        21.16497,
        -99.59537
      ],
      [
        21.16495,
        -99.5948
      ],
      [
        21.16491,
        -99.59443
      ],
      [
        21.16467,
        -99.59383
      ],
      [
        21.16465,
        -99.59343
      ],
      [
        21.16487,
        -99.59316
      ],
      [
        21.16504,
        -99.59285
      ],
      [
        21.16528,
        -99.59254
      ],
      [
        21.16581,
        -99.59254
      ],
      [
        21.16618,
        -99.59245
      ],
      [
        21.1664,
        -99.59221
      ],
      [
        21.1668,
        -99.59173
      ],
      [
        21.16695,
        -99.59146
      ],
      [
        21.16672,
        -99.59085
      ],
      [
        21.16646,
        -99.59041
      ],
      [
        21.16623,
        -99.58995
      ],
      [
        21.16603,
        -99.58958
      ],
      [
        21.16594,
        -99.58915
      ],
      [
        21.1659,
        -99.58865
      ],
      [
        21.16585,
        -99.58829
      ],
      [
        21.16577,
        -99.58781
      ],
      [
        21.16573,
        -99.58735
      ],
      [
        21.16588,
        -99.58686
      ],
      [
        21.16606,
        -99.58662
      ],
      [
        21.16625,
        -99.5864
      ],
      [
        21.16625,
        -99.58598
      ],
      [
        21.16601,
        -99.58579
      ],
      [
        21.16554,
        -99.58561
      ],
      [
        21.16531,
        -99.58536
      ],
      [
        21.16541,
        -99.58484
      ],
      [
        21.16549,
        -99.58447
      ],
      [
        21.16531,
        -99.58416
      ],
      [
        21.165,
        -99.58401
      ],
      [
        21.1647,
        -99.58379
      ],
      [
        21.16446,
        -99.5835
      ],
      [
        21.16414,
        -99.5833
      ],
      [
        21.16379,
        -99.5832
      ],
      [
        21.16346,
        -99.58285
      ],
      [
        21.16296,
        -99.58249
      ],
      [
        21.16254,
        -99.58218
      ],
      [
        21.16228,
        -99.58197
      ],
      [
        21.16207,
        -99.58163
      ],
      [
        21.16194,
        -99.58109
      ],
      [
        21.16194,
        -99.5806
      ],
      [
        21.16214,
        -99.57993
      ],
      [
        21.16222,
        -99.57958
      ],
      [
        21.16207,
        -99.57908
      ],
      [
        21.16156,
        -99.57845
      ],
      [
        21.16147,
        -99.57808
      ],
      [
        21.16192,
        -99.57767
      ],
      [
        21.16203,
        -99.57689
      ],
      [
        21.16228,
        -99.57657
      ],
      [
        21.16291,
        -99.57652
      ],
      [
        21.16351,
        -99.57649
      ],
      [
        21.16381,
        -99.57637
      ],
      [
        21.16393,
        -99.57604
      ],
      [
        21.16381,
        -99.57575
      ],
      [
        21.16308,
        -99.57531
      ],
      [
        21.16278,
        -99.57514
      ],
      [
        21.16246,
        -99.57474
      ],
      [
        21.16236,
        -99.5743
      ],
      [
        21.16242,
        -99.57343
      ],
      [
        21.16244,
        -99.57303
      ],
      [
        21.16232,
        -99.57226
      ],
      [
        21.16229,
        -99.57184
      ],
      [
        21.16281,
        -99.57091
      ],
      [
        21.16294,
        -99.57057
      ],
      [
        21.16305,
        -99.57011
      ],
      [
        21.16323,
        -99.56983
      ],
      [
        21.16367,
        -99.56946
      ],
      [
        21.16397,
        -99.56923
      ],
      [
        21.16439,
        -99.56904
      ],
      [
        21.16474,
        -99.56887
      ],
      [
        21.1654,
        -99.56885
      ],
      [
        21.16572,
        -99.56863
      ],
      [
        21.16598,
        -99.56812
      ],
      [
        21.16623,
        -99.56779
      ],
      [
        21.16656,
        -99.56758
      ],
      [
        21.16713,
        -99.5674
      ],
      [
        21.16758,
        -99.56741
      ],
      [
        21.16794,
        -99.56764
      ],
      [
        21.16843,
        -99.5682
      ],
      [
        21.16866,
        -99.5684
      ],
      [
        21.16891,
        -99.56858
      ],
      [
        21.16913,
        -99.56834
      ],
      [
        21.16904,
        -99.56791
      ],
      [
        21.16907,
        -99.56741
      ],
      [
        21.16925,
        -99.56713
      ],
      [
        21.16966,
        -99.56729
      ],
      [
        21.16996,
        -99.56743
      ],
      [
        21.17039,
        -99.5675
      ],
      [
        21.17079,
        -99.56736
      ],
      [
        21.17106,
        -99.56711
      ],
      [
        21.17129,
        -99.56693
      ],
      [
        21.17165,
        -99.56681
      ],
      [
        21.17238,
        -99.56702
      ],
      [
        21.17269,
        -99.56732
      ],
      [
        21.1728,
        -99.56761
      ],
      [
        21.17286,
        -99.56803
      ],
      [
        21.17289,
        -99.56847
      ],
      [
        21.17317,
        -99.56872
      ],
      [
        21.17368,
        -99.56883
      ],
      [
        21.17398,
        -99.56906
      ],
      [
        21.17419,
        -99.56957
      ],
      [
        21.17447,
        -99.56987
      ],
      [
        21.17475,
        -99.57006
      ],
      [
        21.17507,
        -99.57026
      ],
      [
        21.17508,
        -99.57085
      ],
      [
        21.17512,
        -99.57123
      ],
      [
        21.17537,
        -99.57139
      ],
      [
        21.17573,
        -99.57149
      ],
      [
        21.17608,
        -99.57185
      ],
      [
        21.1762,
        -99.57224
      ],
      [
        21.17605,
        -99.57259
      ],
      [
        21.1756,
        -99.57317
      ],
      [
        21.17534,
        -99.57346
      ],
      [
        21.17571,
        -99.57369
      ],
      [
        21.17637,
        -99.57366
      ],
      [
        21.17683,
        -99.57363
      ],
      [
        21.17731,
        -99.57404
      ],
      [
        21.17775,
        -99.57418
      ],
      [
        21.17804,
        -99.57458
      ],
      [
        21.17825,
        -99.57491
      ],
      [
        21.17891,
        -99.5755
      ],
      [
        21.17908,
        -99.5758
      ],
      [
        21.17911,
        -99.57623
      ],
      [
        21.17938,
        -99.57648
      ],
      [
        21.17982,
        -99.57665
      ],
      [
        21.18012,
        -99.57702
      ],
      [
        21.18038,
        -99.57745
      ],
      [
        21.1807,
        -99.57771
      ],
      [
        21.18114,
        -99.57779
      ],
      [
        21.182,
        -99.57808
      ],
      [
        21.18319,
        -99.57824
      ],
      [
        21.18417,
        -99.57839
      ],
      [
        21.18465,
        -99.57845
      ],
      [
        21.18482,
        -99.57869
      ],
      [
        21.18467,
        -99.57928
      ],
      [
        21.18455,
        -99.57979
      ],
      [
        21.18463,
        -99.58022
      ],
      [
        21.18485,
        -99.58047
      ],
      [
        21.18521,
        -99.58062
      ],
      [
        21.18542,
        -99.58093
      ],
      [
        21.18562,
        -99.58122
      ],
      [
        21.18585,
        -99.58145
      ],
      [
        21.1861,
        -99.58167
      ],
      [
        21.18639,
        -99.58154
      ],
      [
        21.18665,
        -99.58168
      ],
      [
        21.18694,
        -99.58207
      ],
      [
        21.18699,
        -99.5817
      ],
      [
        21.18686,
        -99.58129
      ],
      [
        21.18708,
        -99.5811
      ],
      [
        21.1873,
        -99.5813
      ],
      [
        21.18757,
        -99.58171
      ],
      [
        21.18778,
        -99.58212
      ],
      [
        21.1882,
        -99.58247
      ],
      [
        21.18845,
        -99.58279
      ],
      [
        21.18925,
        -99.58268
      ],
      [
        21.18953,
        -99.58247
      ],
      [
        21.18987,
        -99.58233
      ],
      [
        21.19019,
        -99.58259
      ],
      [
        21.19039,
        -99.58292
      ],
      [
        21.19078,
        -99.58302
      ],
      [
        21.1906,
        -99.58339
      ],
      [
        21.19054,
        -99.58432
      ],
      [
        21.19053,
        -99.58492
      ],
      [
        21.19081,
        -99.58542
      ],
      [
        21.19095,
        -99.58575
      ],
      [
        21.19115,
        -99.58627
      ],
      [
        21.19128,
        -99.58665
      ],
      [
        21.19253,
        -99.58678
      ],
      [
        21.19256,
        -99.58757
      ],
      [
        21.19293,
        -99.58803
      ],
      [
        21.1933,
        -99.58817
      ],
      [
        21.19329,
        -99.58858
      ],
      [
        21.19335,
        -99.58894
      ],
      [
        21.19383,
        -99.58923
      ],
      [
        21.19371,
        -99.58968
      ],
      [
        21.19356,
        -99.58998
      ],
      [
        21.19361,
        -99.59036
      ],
      [
        21.1939,
        -99.59086
      ],
      [
        21.19404,
        -99.59116
      ],
      [
        21.19396,
        -99.59151
      ],
      [
        21.19419,
        -99.59215
      ],
      [
        21.19407,
        -99.59263
      ],
      [
        21.19372,
        -99.59272
      ],
      [
        21.19334,
        -99.5923
      ],
      [
        21.1928,
        -99.5924
      ],
      [
        21.19254,
        -99.59278
      ],
      [
        21.19204,
        -99.59325
      ],
      [
        21.19174,
        -99.59344
      ],
      [
        21.19144,
        -99.59361
      ],
      [
        21.19202,
        -99.59358
      ],
      [
        21.19255,
        -99.59339
      ],
      [
        21.19304,
        -99.59329
      ],
      [
        21.19334,
        -99.59356
      ],
      [
        21.19281,
        -99.59396
      ],
      [
        21.19227,
        -99.59415
      ],
      [
        21.19251,
        -99.59445
      ],
      [
        21.19293,
        -99.59474
      ],
      [
        21.19323,
        -99.59509
      ],
      [
        21.19345,
        -99.59532
      ],
      [
        21.19396,
        -99.59568
      ],
      [
        21.19444,
        -99.59611
      ],
      [
        21.19473,
        -99.59628
      ],
      [
        21.19483,
        -99.59667
      ],
      [
        21.19494,
        -99.59697
      ],
      [
        21.19511,
        -99.59767
      ],
      [
        21.19519,
        -99.59812
      ],
      [
        21.19523,
        -99.59863
      ],
      [
        21.19517,
        -99.59903
      ],
      [
        21.19499,
        -99.59938
      ],
      [
        21.19503,
        -99.59979
      ],
      [
        21.19487,
        -99.60005
      ],
      [
        21.19507,
        -99.60028
      ],
      [
        21.19541,
        -99.60081
      ],
      [
        21.19515,
        -99.60124
      ],
      [
        21.19527,
        -99.60154
      ],
      [
        21.19535,
        -99.60186
      ],
      [
        21.1955,
        -99.60232
      ],
      [
        21.19574,
        -99.6027
      ],
      [
        21.19605,
        -99.60313
      ],
      [
        21.19631,
        -99.6034
      ],
      [
        21.19602,
        -99.60328
      ],
      [
        21.19575,
        -99.60306
      ],
      [
        21.19552,
        -99.60332
      ],
      [
        21.1954,
        -99.60365
      ],
      [
        21.1953,
        -99.60396
      ],
      [
        21.19496,
        -99.60455
      ],
      [
        21.19477,
        -99.60486
      ],
      [
        21.19438,
        -99.60501
      ],
      [
        21.19423,
        -99.60535
      ],
      [
        21.19407,
        -99.60562
      ],
      [
        21.19355,
        -99.6058
      ],
      [
        21.19323,
        -99.60593
      ],
      [
        21.1929,
        -99.60617
      ],
      [
        21.19267,
        -99.60638
      ],
      [
        21.19235,
        -99.6066
      ],
      [
        21.19219,
        -99.60685
      ],
      [
        21.19184,
        -99.60717
      ],
      [
        21.19161,
        -99.60737
      ],
      [
        21.19184,
        -99.60717
      ],
      [
        21.19213,
        -99.60694
      ],
      [
        21.1923,
        -99.60665
      ],
      [
        21.19258,
        -99.60649
      ],
      [
        21.19284,
        -99.6062
      ],
      [
        21.1931,
        -99.60601
      ],
      [
        21.19355,
        -99.6058
      ],
      [
        21.19392,
        -99.6057
      ],
      [
        21.19416,
        -99.60551
      ],
      [
        21.19433,
        -99.6051
      ],
      [
        21.19473,
        -99.60489
      ],
      [
        21.19496,
        -99.60455
      ],
      [
        21.19523,
        -99.60412
      ],
      [
        21.19536,
        -99.60383
      ],
      [
        21.19543,
        -99.60348
      ],
      [
        21.19564,
        -99.60324
      ],
      [
        21.19602,
        -99.60328
      ],
      [
        21.19631,
        -99.6034
      ],
      [
        21.19605,
        -99.60313
      ],
      [
        21.19574,
        -99.6027
      ],
      [
        21.19557,
        -99.60243
      ],
      [
        21.19535,
        -99.60186
      ],
      [
        21.19527,
        -99.60154
      ],
      [
        21.19515,
        -99.60124
      ],
      [
        21.1954,
        -99.60103
      ],
      [
        21.19511,
        -99.60032
      ],
      [
        21.19487,
        -99.60014
      ],
      [
        21.19502,
        -99.59985
      ],
      [
        21.19497,
        -99.59946
      ],
      [
        21.19517,
        -99.59903
      ],
      [
        21.19523,
        -99.59863
      ],
      [
        21.19519,
        -99.59821
      ],
      [
        21.19515,
        -99.59783
      ],
      [
        21.19495,
        -99.59732
      ],
      [
        21.19484,
        -99.59676
      ],
      [
        21.19481,
        -99.59639
      ],
      [
        21.19444,
        -99.59611
      ],
      [
        21.19402,
        -99.59574
      ],
      [
        21.19352,
        -99.59538
      ],
      [
        21.19323,
        -99.59509
      ],
      [
        21.193,
        -99.59481
      ],
      [
        21.19258,
        -99.59449
      ],
      [
        21.1923,
        -99.59434
      ],
      [
        21.19269,
        -99.59403
      ],
      [
        21.19304,
        -99.59365
      ],
      [
        21.1934,
        -99.59378
      ],
      [
        21.19317,
        -99.59333
      ],
      [
        21.19267,
        -99.59336
      ],
      [
        21.19211,
        -99.59356
      ],
      [
        21.19175,
        -99.59363
      ],
      [
        21.19143,
        -99.59376
      ],
      [
        21.19174,
        -99.59344
      ],
      [
        21.19204,
        -99.59325
      ],
      [
        21.19247,
        -99.59286
      ],
      [
        21.19275,
        -99.59245
      ],
      [
        21.19311,
        -99.59222
      ],
      [
        21.19364,
        -99.5927
      ],
      [
        21.19407,
        -99.59263
      ],
      [
        21.1942,
        -99.59229
      ],
      [
        21.19398,
        -99.59165
      ],
      [
        21.19404,
        -99.59116
      ],
      [
        21.1939,
        -99.59086
      ],
      [
        21.19367,
        -99.59067
      ],
      [
        21.1936,
        -99.59031
      ],
      [
        21.19371,
        -99.58968
      ],
      [
        21.19388,
        -99.5894
      ],
      [
        21.19345,
        -99.58902
      ],
      [
        21.1933,
        -99.58865
      ],
      [
        21.19335,
        -99.58828
      ],
      [
        21.19297,
        -99.58805
      ],
      [
        21.1926,
        -99.58776
      ],
      [
        21.19258,
        -99.58687
      ],
      [
        21.19137,
        -99.58669
      ],
      [
        21.19118,
        -99.58635
      ],
      [
        21.19098,
        -99.58584
      ],
      [
        21.19088,
        -99.58551
      ],
      [
        21.19058,
        -99.5851
      ],
      [
        21.19054,
        -99.58432
      ],
      [
        21.19055,
        -99.58356
      ],
      [
        21.19082,
        -99.58315
      ],
      [
        21.19051,
        -99.583
      ],
      [
        21.19019,
        -99.58259
      ],
      [
        21.19002,
        -99.58236
      ],
      [
        21.18958,
        -99.58242
      ],
      [
        21.18934,
        -99.58265
      ],
      [
        21.18856,
        -99.58281
      ],
      [
        21.1883,
        -99.58257
      ],
      [
        21.18788,
        -99.58222
      ],
      [
        21.1877,
        -99.58197
      ],
      [
        21.1873,
        -99.5813
      ],
      [
        21.18708,
        -99.5811
      ],
      [
        21.18686,
        -99.58129
      ],
      [
        21.18699,
        -99.5817
      ],
      [
        21.18702,
        -99.58208
      ],
      [
        21.18677,
        -99.58183
      ],
      [
        21.18654,
        -99.58157
      ],
      [
        21.18624,
        -99.5817
      ],
      [
        21.18585,
        -99.58145
      ],
      [
        21.18562,
        -99.58122
      ],
      [
        21.18542,
        -99.58093
      ],
      [
        21.18521,
        -99.58062
      ],
      [
        21.18485,
        -99.58047
      ],
      [
        21.18463,
        -99.58022
      ],
      [
        21.18455,
        -99.57979
      ],
      [
        21.18462,
        -99.57941
      ],
      [
        21.1848,
        -99.57898
      ],
      [
        21.18474,
        -99.57851
      ],
      [
        21.18417,
        -99.57839
      ],
      [
        21.18319,
        -99.57824
      ],
      [
        21.18213,
        -99.57811
      ],
      [
        21.18127,
        -99.57781
      ],
      [
        21.18088,
        -99.57775
      ],
      [
        21.18059,
        -99.57762
      ],
      [
        21.18012,
        -99.57702
      ],
      [
        21.17982,
        -99.57665
      ],
      [
        21.17938,
        -99.57648
      ],
      [
        21.17911,
        -99.57623
      ],
      [
        21.17908,
        -99.5758
      ],
      [
        21.17891,
        -99.5755
      ],
      [
        21.17825,
        -99.57491
      ],
      [
        21.17804,
        -99.57458
      ],
      [
        21.17784,
        -99.57423
      ],
      [
        21.17752,
        -99.5741
      ],
      [
        21.17705,
        -99.57377
      ],
      [
        21.17671,
        -99.57364
      ],
      [
        21.17589,
        -99.57368
      ],
      [
        21.17541,
        -99.57365
      ],
      [
        21.1756,
        -99.57317
      ],
      [
        21.17605,
        -99.57259
      ],
      [
        21.1762,
        -99.57224
      ],
      [
        21.17608,
        -99.57185
      ],
      [
        21.17591,
        -99.5716
      ],
      [
        21.17537,
        -99.57139
      ],
      [
        21.17512,
        -99.57123
      ],
      [
        21.17508,
        -99.57085
      ],
      [
        21.17515,
        -99.57042
      ],
      [
        21.17489,
        -99.57013
      ],
      [
        21.17455,
        -99.56993
      ],
      [
        21.17419,
        -99.56957
      ],
      [
        21.17398,
        -99.56906
      ],
      [
        21.17368,
        -99.56883
      ],
      [
        21.17317,
        -99.56872
      ],
      [
        21.1729,
        -99.56858
      ],
      [
        21.17286,
        -99.56803
      ],
      [
        21.1728,
        -99.56761
      ],
      [
        21.17269,
        -99.56732
      ],
      [
        21.17238,
        -99.56702
      ],
      [
        21.17198,
        -99.56687
      ],
      [
        21.1715,
        -99.56682
      ],
      [
        21.17119,
        -99.56699
      ],
      [
        21.17079,
        -99.56736
      ],
      [
        21.17039,
        -99.5675
      ],
      [
        21.16996,
        -99.56743
      ],
      [
        21.16966,
        -99.56729
      ],
      [
        21.16937,
        -99.56714
      ],
      [
        21.16907,
        -99.56741
      ],
      [
        21.16904,
        -99.56791
      ],
      [
        21.16913,
        -99.56826
      ],
      [
        21.16897,
        -99.56858
      ],
      [
        21.16866,
        -99.5684
      ],
      [
        21.16843,
        -99.5682
      ],
      [
        21.1681,
        -99.56782
      ],
      [
        21.16773,
        -99.56747
      ],
      [
        21.16739,
        -99.5674
      ],
      [
        21.16674,
        -99.56751
      ],
      [
        21.16636,
        -99.56768
      ]
    ],
    "fuente_trazo": "OSRM / OpenStreetMap",
    "orden": NumberInt(5)
  }
]);

// ---------- 3) Índices ----------
const INDICES = {
  "municipios": [
    {
      "llave": {
        "prefijo": 1
      },
      "opciones": {
        "unique": true
      }
    }
  ],
  "lugares": [
    {
      "llave": {
        "codigo": 1
      },
      "opciones": {
        "unique": true
      }
    },
    {
      "llave": {
        "municipio": 1,
        "categoria": 1
      }
    },
    {
      "llave": {
        "nombre": "text",
        "descripcion": "text",
        "localidad": "text"
      },
      "opciones": {
        "default_language": "spanish",
        "name": "busqueda_texto"
      }
    }
  ],
  "rutas": [
    {
      "llave": {
        "id": 1
      },
      "opciones": {
        "unique": true
      }
    }
  ],
  "sugerencias": [
    {
      "llave": {
        "codigo": 1,
        "fecha": -1
      }
    }
  ]
};

for (const [nombre, lista] of Object.entries(INDICES)) {
  for (const { llave, opciones } of lista) base.getCollection(nombre).createIndex(llave, opciones || {});
}

// ---------- 4) Resumen ----------
print("Base sierra_gorda creada:");
print("  municipios: " + base.municipios.countDocuments());
print("  lugares:    " + base.lugares.countDocuments());
print("  rutas:      " + base.rutas.countDocuments());

// ---------- Consultas de ejemplo (descoméntalas para probarlas) ----------
// Lugares naturales de Jalpan:
//   base.lugares.find({ municipio: "JAL", categoria: "Natural" }, { _id: 0, codigo: 1, nombre: 1 })
// Búsqueda de texto:
//   base.lugares.find({ $text: { $search: "cascada" } }, { _id: 0, nombre: 1 })
// Lugares por municipio y categoría:
//   base.lugares.aggregate([{ $group: { _id: { m: "$municipio", c: "$categoria" }, total: { $sum: 1 } } }, { $sort: { "_id.m": 1 } }])
// Mejor calificados:
//   base.lugares.find({ calificacion_google: { $ne: null } }).sort({ calificacion_google: -1 }).limit(5)
