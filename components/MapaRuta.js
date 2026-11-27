"use client";
// Mapa de rutas (Leaflet): dibuja el trazo de cada ruta con su color y las paradas numeradas.
// Se usa en /rutas (todas las rutas juntas) y en /rutas/[id] (una sola).

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

/**
 * @param rutas  [{ id, color, linea: [[lat,lng],...], paradas: [{ lat, lng, titulo, href }] }]
 * @param numerar  true = paradas con número (1, 2, 3...); false = puntos pequeños
 */
export default function MapaRuta({ rutas = [], numerar = true, className = "mapa mapa-ruta" }) {
  const ref = useRef(null);

  useEffect(() => {
    let mapa;
    let cancelado = false;

    import("leaflet").then(({ default: L }) => {
      if (cancelado || !ref.current) return;
      mapa = L.map(ref.current, { scrollWheelZoom: false });
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "© OpenStreetMap · Rutas: OSRM",
      }).addTo(mapa);

      const limites = L.latLngBounds([]);
      for (const ruta of rutas) {
        if (ruta.linea?.length) {
          // Borde blanco debajo para que el trazo resalte sobre el mapa.
          L.polyline(ruta.linea, { color: "#fff", weight: 8, opacity: 0.9 }).addTo(mapa);
          const trazo = L.polyline(ruta.linea, { color: ruta.color, weight: 4.5, opacity: 0.95 }).addTo(mapa);
          if (ruta.href) {
            trazo.on("click", () => (window.location.href = ruta.href));
            trazo.bindTooltip(ruta.nombre, { sticky: true });
          }
          limites.extend(trazo.getBounds());
        }
        ruta.paradas.forEach((p, i) => {
          const icono = L.divIcon({
            className: "",
            html: numerar
              ? `<span class="parada-num" style="--c:${ruta.color}">${i + 1}</span>`
              : `<span class="parada-punto" style="--c:${ruta.color}"></span>`,
            iconSize: numerar ? [28, 28] : [12, 12],
            iconAnchor: numerar ? [14, 14] : [6, 6],
          });
          const marca = L.marker([p.lat, p.lng], { icon: icono, title: p.titulo }).addTo(mapa);
          const enlace = document.createElement("a");
          enlace.href = p.href;
          enlace.textContent = numerar ? `${i + 1}. ${p.titulo}` : p.titulo;
          marca.bindPopup(enlace);
          limites.extend([p.lat, p.lng]);
        });
      }
      if (limites.isValid()) mapa.fitBounds(limites, { padding: [30, 30], maxZoom: 15 });
      else mapa.setView([21.2, -99.47], 9);
    });

    return () => {
      cancelado = true;
      mapa?.remove();
    };
  }, [rutas, numerar]);

  return <div ref={ref} className={className} role="region" aria-label="Mapa de la ruta" />;
}
