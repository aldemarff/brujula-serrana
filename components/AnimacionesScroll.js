"use client";
// Hace aparecer suavemente los elementos marcados con data-aparecer cuando entran en pantalla,
// y le pone sombra a la barra de arriba cuando la página baja.
// Si el navegador no tiene JavaScript, todo se ve normal (sin animación).

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AnimacionesScroll() {
  const ruta = usePathname();

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.classList.add("con-animaciones");

    const elementos = document.querySelectorAll("[data-aparecer]:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      elementos.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observador.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [ruta]);

  useEffect(() => {
    const barra = document.querySelector(".barra");
    const alBajar = () => barra?.classList.toggle("con-sombra", window.scrollY > 8);
    alBajar();
    window.addEventListener("scroll", alBajar, { passive: true });
    return () => window.removeEventListener("scroll", alBajar);
  }, []);

  return null;
}
