"use client";
// Mapa con Leaflet + OpenStreetMap. Es un componente "de cliente": Leaflet necesita
// el navegador (window), así que solo se carga ahí, nunca en el servidor.

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { estiloCategoria } from "@/lib/categorias";

const CENTRO_SIERRA = [21.2, -99.47];

// Si varios puntos tienen exactamente las mismas coordenadas (p. ej. el centro del pueblo),
// los acomodamos en un pequeño círculo para que no queden encimados.
function separarRepetidos(puntos) {
  const grupos = {};
  for (const p of puntos) {
    const k = `${p.lat.toFixed(5)},${p.lng.toFixed(5)}`;
    (grupos[k] ??= []).push(p);
  }
  return Object.values(grupos).flatMap((g) => {
    if (g.length < 2) return g;
    const r = 0.0012 + 0.00015 * g.length;
    return g.map((p, i) => {
      const a = (2 * Math.PI * i) / g.length;
      return { ...p, lat: p.lat + r * Math.sin(a), lng: p.lng + r * Math.cos(a) };
    });
  });
}

export default function Mapa({ puntos = [], zoom = 13, className = "mapa" }) {
  const ref = useRef(null);

  useEffect(() => {
    let mapa;
    let cancelado = false;

    import("leaflet").then(({ default: L }) => {
      if (cancelado || !ref.current) return;
      mapa = L.map(ref.current, { scrollWheelZoom: false }).setView(CENTRO_SIERRA, 9);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "© OpenStreetMap",
      }).addTo(mapa);

      const lista = separarRepetidos(puntos);
      for (const p of lista) {
        const marca = L.circleMarker([p.lat, p.lng], {
          radius: 8,
          color: "#fff",
          weight: 2,
          fillColor: estiloCategoria(p.categoria).color,
          fillOpacity: 0.95,
        }).addTo(mapa);

        // Creamos el contenido con DOM (no con HTML en texto) para evitar inyecciones.
        const enlace = document.createElement("a");
        enlace.href = `/lugar/${encodeURIComponent(p.codigo)}`;
        enlace.textContent = p.nombre;
        if (p.lugar) {
          const sub = document.createElement("small");
          sub.textContent = p.lugar;
          enlace.appendChild(sub);
        }
        marca.bindPopup(enlace);
      }

      const coords = lista.map((p) => [p.lat, p.lng]);
      if (coords.length === 1) mapa.setView(coords[0], zoom);
      else if (coords.length > 1) mapa.fitBounds(coords, { padding: [30, 30], maxZoom: 13 });
    });

    return () => {
      cancelado = true;
      mapa?.remove();
    };
  }, [puntos, zoom]);

  return <div ref={ref} className={className} role="region" aria-label="Mapa de ubicaciones" />;
}
