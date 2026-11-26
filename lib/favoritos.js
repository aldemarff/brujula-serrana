"use client";
// "Mis lugares": los lugares que el visitante guarda. Se guardan en SU navegador
// (localStorage), así que no hace falta cuenta ni base de datos.

import { useSyncExternalStore } from "react";

const CLAVE = "brujula-serrana:favoritos";
const EVENTO = "favoritos-cambiaron";
const VACIO = [];
let cache = null;

function leer() {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(CLAVE) || "[]");
    cache = Array.isArray(v) ? v : VACIO;
  } catch {
    cache = VACIO;
  }
  return cache;
}

function escribir(lista) {
  cache = lista;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  } catch {
    /* modo privado o almacenamiento bloqueado: solo dura mientras la pestaña esté abierta */
  }
  window.dispatchEvent(new Event(EVENTO));
}

function suscribir(aviso) {
  const alCambiar = (e) => {
    if (e.type === "storage" && e.key !== CLAVE) return;
    cache = null;
    aviso();
  };
  window.addEventListener(EVENTO, aviso);
  window.addEventListener("storage", alCambiar);
  return () => {
    window.removeEventListener(EVENTO, aviso);
    window.removeEventListener("storage", alCambiar);
  };
}

/** Lista de códigos guardados. En el servidor siempre es una lista vacía. */
export function useFavoritos() {
  return useSyncExternalStore(suscribir, leer, () => VACIO);
}

export function alternarFavorito(codigo) {
  const lista = leer();
  escribir(lista.includes(codigo) ? lista.filter((c) => c !== codigo) : [...lista, codigo]);
}

export function quitarTodos() {
  escribir([]);
}
