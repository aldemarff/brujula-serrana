"use client";
// Número que "cuenta" desde 0 hasta su valor cuando aparece en pantalla.
// El HTML del servidor ya trae el número final, así que se lee bien aunque no haya JavaScript.

import { useEffect, useRef, useState } from "react";
import { prefiereMenosMovimiento } from "@/lib/mapa-utils";

export default function Contador({ valor, duracion = 1400 }) {
  const ref = useRef(null);
  const [mostrado, setMostrado] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefiereMenosMovimiento() || !("IntersectionObserver" in window)) return;
    let frame;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const inicio = performance.now();
      const paso = (t) => {
        const avance = Math.min(1, (t - inicio) / duracion);
        const suave = 1 - Math.pow(1 - avance, 3);
        setMostrado(Math.round(valor * suave));
        if (avance < 1) frame = requestAnimationFrame(paso);
      };
      setMostrado(0);
      frame = requestAnimationFrame(paso);
    });
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [valor, duracion]);

  return (
    <strong ref={ref} aria-label={String(valor)}>
      {mostrado}
    </strong>
  );
}
