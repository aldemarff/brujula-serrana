"use client";
// Clima en vivo de un punto (Open-Meteo: gratis, sin clave). Se pide desde el navegador
// al abrir la página, así que siempre está al día aunque la página sea estática.

import { useEffect, useState } from "react";

// Códigos del clima de la Organización Meteorológica Mundial (WMO) → ícono y texto.
function describir(codigo) {
  if (codigo === 0) return ["☀️", "Despejado"];
  if (codigo <= 2) return ["🌤️", "Parcialmente nublado"];
  if (codigo === 3) return ["☁️", "Nublado"];
  if (codigo <= 48) return ["🌫️", "Niebla"];
  if (codigo <= 57) return ["🌦️", "Llovizna"];
  if (codigo <= 67) return ["🌧️", "Lluvia"];
  if (codigo <= 77) return ["🌨️", "Nieve"];
  if (codigo <= 82) return ["🌧️", "Chubascos"];
  if (codigo <= 86) return ["🌨️", "Chubascos de nieve"];
  return ["⛈️", "Tormenta"];
}

const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export default function Clima({ lat, lng, lugar }) {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const control = new AbortController();
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    Object.entries({
      latitude: lat.toFixed(3),
      longitude: lng.toFixed(3),
      current: "temperature_2m,apparent_temperature,weather_code,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      timezone: "America/Mexico_City",
      forecast_days: "4",
    }).forEach(([k, v]) => url.searchParams.set(k, v));

    fetch(url, { signal: control.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText))))
      .then(setDatos)
      .catch((e) => e.name !== "AbortError" && setError(true));
    return () => control.abort();
  }, [lat, lng]);

  if (error) return <p className="clima-error">No se pudo cargar el clima en este momento.</p>;

  if (!datos) {
    return (
      <div className="clima cargando-clima" aria-busy="true">
        <strong className="caja-titulo">Clima ahora</strong>
        <div className="clima-esqueleto" />
      </div>
    );
  }

  const ahora = datos.current;
  const [icono, texto] = describir(ahora.weather_code);
  const d = datos.daily;

  return (
    <div className="clima">
      <strong className="caja-titulo">Clima ahora{lugar ? ` · ${lugar}` : ""}</strong>
      <div className="clima-ahora">
        <span className="clima-icono" aria-hidden="true">
          {icono}
        </span>
        <div>
          <span className="clima-temp">{Math.round(ahora.temperature_2m)}°C</span>
          <span className="clima-texto">
            {texto} · se siente {Math.round(ahora.apparent_temperature)}° · viento {Math.round(ahora.wind_speed_10m)} km/h
          </span>
        </div>
      </div>
      <ul className="clima-dias">
        {d.time.map((fecha, i) => {
          const [ico, txt] = describir(d.weather_code[i]);
          const dia = i === 0 ? "Hoy" : DIAS[new Date(`${fecha}T12:00:00`).getDay()];
          return (
            <li key={fecha} title={txt}>
              <span>{dia}</span>
              <span aria-hidden="true">{ico}</span>
              <span>
                <b>{Math.round(d.temperature_2m_max[i])}°</b> {Math.round(d.temperature_2m_min[i])}°
              </span>
              {d.precipitation_probability_max[i] != null && (
                <small>💧{d.precipitation_probability_max[i]}%</small>
              )}
            </li>
          );
        })}
      </ul>
      <small className="clima-fuente">
        Pronóstico: <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">Open-Meteo</a>
      </small>
    </div>
  );
}
