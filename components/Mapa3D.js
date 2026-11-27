"use client";
// Mapa 3D con relieve real de la Sierra Gorda (MapLibre GL).
//
// - Relieve: "Terrain Tiles" públicos de AWS (formato terrarium), sin clave.
// - Fondo: imagen satelital de Esri o calles de OpenStreetMap.
// - Cada lugar es un marcador con el ícono y el color de su categoría.
//
// Se carga solo en el navegador (WebGL), nunca en el servidor.

import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { estiloCategoria } from "@/lib/categorias";
import { CENTRO_SIERRA, prefiereMenosMovimiento, separarRepetidos } from "@/lib/mapa-utils";

const RELIEVE = {
  type: "raster-dem",
  tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
  tileSize: 256,
  encoding: "terrarium",
  maxzoom: 14,
  attribution: "Relieve: Terrain Tiles (AWS / Mapzen)",
};

const ESTILO = {
  version: 8,
  sources: {
    satelite: {
      type: "raster",
      tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
      tileSize: 256,
      maxzoom: 18,
      attribution: "Imágenes © Esri, Maxar, Earthstar Geographics",
    },
    calles: {
      type: "raster",
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      maxzoom: 19,
      attribution: "© OpenStreetMap",
    },
    relieve: RELIEVE,
    sombras: RELIEVE,
  },
  layers: [
    { id: "fondo", type: "background", paint: { "background-color": "#2b2118" } },
    { id: "satelite", type: "raster", source: "satelite" },
    { id: "calles", type: "raster", source: "calles", layout: { visibility: "none" } },
    {
      id: "sombras",
      type: "hillshade",
      source: "sombras",
      paint: { "hillshade-exaggeration": 0.35, "hillshade-shadow-color": "#2b2118" },
    },
  ],
  terrain: { source: "relieve", exaggeration: 1.6 },
  sky: {
    "sky-color": "#7fb6c9",
    "horizon-color": "#f2dfc0",
    "fog-color": "#e9dcc6",
    "sky-horizon-blend": 0.6,
    "horizon-fog-blend": 0.5,
    "fog-ground-blend": 0.6,
  },
};

const VISTA_INICIAL = { center: [CENTRO_SIERRA.lng, CENTRO_SIERRA.lat], zoom: 9.3, pitch: 58, bearing: -18 };

function crearMarcador(p) {
  const { color, icono } = estiloCategoria(p.categoria);
  // MapLibre mueve el elemento exterior con "transform"; los estilos y animaciones van en el interior.
  const el = document.createElement("div");
  el.className = "pin3d-envoltura";
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "pin3d";
  boton.style.setProperty("--cat", color);
  boton.setAttribute("aria-label", `${p.nombre} (${p.categoria})`);
  const ico = document.createElement("span");
  ico.textContent = icono;
  boton.appendChild(ico);
  el.appendChild(boton);
  return el;
}

function crearPopup(p) {
  const { color, icono } = estiloCategoria(p.categoria);
  const caja = document.createElement("div");
  caja.className = "popup3d";
  caja.style.setProperty("--cat", color);
  const cat = document.createElement("span");
  cat.className = "popup3d-cat";
  cat.textContent = `${icono} ${p.categoria}`;
  const titulo = document.createElement("strong");
  titulo.textContent = p.nombre;
  const lugar = document.createElement("small");
  lugar.textContent = p.lugar || "";
  const enlace = document.createElement("a");
  enlace.href = `/lugar/${encodeURIComponent(p.codigo)}`;
  enlace.textContent = "Ver ficha →";
  if (p.foto) {
    const img = document.createElement("img");
    img.src = p.foto;
    img.alt = "";
    img.loading = "lazy";
    img.className = "popup3d-foto";
    caja.append(img);
  }
  caja.append(cat, titulo, lugar, enlace);
  return caja;
}

/**
 * @param puntos        [{ lat, lng, nombre, codigo, categoria, lugar }]
 * @param seleccionado  código del lugar al que hay que volar (opcional)
 * @param capa          "satelite" | "calles"
 * @param relieve3D     true = montañas en 3D
 * @param onSeleccion   se llama con el código cuando el usuario toca un marcador
 */
export default function Mapa3D({
  puntos = [],
  seleccionado = null,
  capa = "satelite",
  relieve3D = true,
  onSeleccion,
  className = "mapa3d",
  rotarAlInicio = false,
  seleccionDesdeUrl = false, // /mapa?lugar=JAL-010 → al terminar de cargar, avisa onSeleccion("JAL-010")
}) {
  const contenedor = useRef(null);
  const mapaRef = useRef(null);
  const libRef = useRef(null);
  const marcadoresRef = useRef(new Map());
  const onSeleccionRef = useRef(onSeleccion);
  const [listo, setListo] = useState(false);
  const [error, setError] = useState(null);

  const relieveRef = useRef(relieve3D);

  useEffect(() => {
    onSeleccionRef.current = onSeleccion;
    relieveRef.current = relieve3D;
  }, [onSeleccion, relieve3D]);

  // 1) Crear el mapa una sola vez.
  useEffect(() => {
    let cancelado = false;
    let mapa;
    import("maplibre-gl")
      .then((lib) => {
        if (cancelado || !contenedor.current) return;
        lib.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
        libRef.current = lib;
        const quieto = prefiereMenosMovimiento();
        mapa = new lib.Map({
          container: contenedor.current,
          style: ESTILO,
          ...(quieto ? VISTA_INICIAL : { ...VISTA_INICIAL, zoom: 8.2, pitch: 0, bearing: 0 }),
          maxPitch: 80,
          attributionControl: { compact: true },
          cooperativeGestures: false,
        });
        mapa.addControl(new lib.NavigationControl({ visualizePitch: true }), "top-right");
        mapa.addControl(new lib.FullscreenControl(), "top-right");
        mapa.addControl(new lib.ScaleControl({ unit: "metric" }), "bottom-left");
        mapa.scrollZoom.disable(); // que la página siga haciendo scroll; se hace zoom con los botones o pellizcando
        mapa.on("click", () => mapa.scrollZoom.enable());
        mapa.on("load", () => {
          if (cancelado) return;
          // La animación de entrada (el mapa se "levanta" hasta verse en 3D) la hace
          // el paso 2, al encuadrar los puntos.
          setListo(true);
          // Los créditos del mapa empiezan cerrados (se abren con la "i") para no tapar el mapa en celular.
          contenedor.current
            ?.querySelector(".maplibregl-ctrl-attrib")
            ?.classList.remove("maplibregl-compact-show");
          if (seleccionDesdeUrl) {
            const codigo = new URLSearchParams(window.location.search).get("lugar");
            if (codigo) setTimeout(() => !cancelado && onSeleccionRef.current?.(codigo), 600);
          }
          if (rotarAlInicio && !quieto) {
            setTimeout(() => !cancelado && mapa.easeTo({ bearing: 20, duration: 16000, easing: (t) => t }), 3400);
          }
        });
        mapa.on("error", (e) => console.warn("Mapa 3D:", e?.error?.message ?? e));
        mapaRef.current = mapa;
        if (process.env.NODE_ENV !== "production") window.__mapa3d = mapa; // para depurar en desarrollo
      })
      .catch((e) => !cancelado && setError(e?.message ?? "No se pudo cargar el mapa 3D"));

    const marcadores = marcadoresRef.current;
    return () => {
      cancelado = true;
      marcadores.forEach(({ marcador }) => marcador.remove());
      marcadores.clear();
      mapa?.remove();
      mapaRef.current = null;
    };
  }, [rotarAlInicio, seleccionDesdeUrl]);

  // 2) Dibujar (o redibujar) los marcadores cuando cambian los puntos.
  useEffect(() => {
    const mapa = mapaRef.current;
    const lib = libRef.current;
    if (!listo || !mapa || !lib) return;

    marcadoresRef.current.forEach(({ marcador }) => marcador.remove());
    marcadoresRef.current.clear();

    const lista = separarRepetidos(puntos);
    lista.forEach((p, i) => {
      const el = crearMarcador(p);
      el.firstChild.style.animationDelay = `${Math.min(i * 40, 1200)}ms`;
      const popup = new lib.Popup({ offset: 22, closeButton: false, maxWidth: "260px" }).setDOMContent(crearPopup(p));
      const marcador = new lib.Marker({ element: el, anchor: "bottom" }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(mapa);
      el.addEventListener("click", () => onSeleccionRef.current?.(p.codigo));
      marcadoresRef.current.set(p.codigo, { marcador, p });
    });

    if (lista.length > 1) {
      const lngs = lista.map((p) => p.lng);
      const lats = lista.map((p) => p.lat);
      mapa.fitBounds(
        [
          [Math.min(...lngs), Math.min(...lats)],
          [Math.max(...lngs), Math.max(...lats)],
        ],
        {
          padding: 70,
          maxZoom: 12.5,
          pitch: relieveRef.current ? 58 : 0,
          bearing: relieveRef.current ? -18 : 0,
          duration: prefiereMenosMovimiento() ? 0 : 2800,
        }
      );
    } else if (lista.length === 1) {
      mapa.flyTo({ center: [lista[0].lng, lista[0].lat], zoom: 14, pitch: relieveRef.current ? 62 : 0 });
    } else {
      mapa.easeTo({ ...VISTA_INICIAL, duration: prefiereMenosMovimiento() ? 0 : 2800 });
    }
  }, [puntos, listo]);

  // 3) Volar al lugar seleccionado y abrir su ventanita.
  useEffect(() => {
    const mapa = mapaRef.current;
    if (!listo || !mapa || !seleccionado) return;
    const item = marcadoresRef.current.get(seleccionado);
    if (!item) return;
    marcadoresRef.current.forEach(({ marcador }) => marcador.getPopup()?.isOpen() && marcador.togglePopup());
    mapa.flyTo({
      center: [item.p.lng, item.p.lat],
      zoom: 14.5,
      pitch: relieve3D ? 65 : 0,
      bearing: mapa.getBearing() + 30,
      duration: prefiereMenosMovimiento() ? 0 : 3000,
      essential: true,
    });
    mapa.once("moveend", () => {
      if (!item.marcador.getPopup()?.isOpen()) item.marcador.togglePopup();
    });
  }, [seleccionado, listo, relieve3D]);

  // 4) Cambiar entre satélite y calles.
  useEffect(() => {
    const mapa = mapaRef.current;
    if (!listo || !mapa) return;
    mapa.setLayoutProperty("satelite", "visibility", capa === "satelite" ? "visible" : "none");
    mapa.setLayoutProperty("calles", "visibility", capa === "calles" ? "visible" : "none");
  }, [capa, listo]);

  // 5) Encender o apagar el relieve 3D (solo cuando el usuario lo cambia).
  const relieveAnterior = useRef(relieve3D);
  useEffect(() => {
    const mapa = mapaRef.current;
    if (!listo || !mapa || relieveAnterior.current === relieve3D) return;
    relieveAnterior.current = relieve3D;
    if (relieve3D) {
      mapa.setTerrain({ source: "relieve", exaggeration: 1.6 });
      mapa.easeTo({ pitch: 58, duration: 1200 });
    } else {
      mapa.setTerrain(null);
      mapa.easeTo({ pitch: 0, bearing: 0, duration: 1200 });
    }
  }, [relieve3D, listo]);

  return (
    <div className={`${className} ${listo ? "listo" : ""}`}>
      <div ref={contenedor} className="mapa3d-lienzo" role="region" aria-label="Mapa 3D de la Sierra Gorda" />
      {!listo && !error && (
        <div className="mapa3d-cargando" aria-hidden="true">
          <span className="brujula-gira">🧭</span>
          <p>Levantando las montañas…</p>
        </div>
      )}
      {error && <div className="mapa3d-cargando">No se pudo cargar el mapa 3D en este navegador.</div>}
    </div>
  );
}
