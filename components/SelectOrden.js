"use client";
// Lista "Ordenar por": al cambiarla, envía el formulario en el que está.

export default function SelectOrden({ valor, opciones }) {
  return (
    <select id="orden" name="orden" defaultValue={valor} onChange={(e) => e.target.form.requestSubmit()}>
      {Object.entries(opciones).map(([k, texto]) => (
        <option key={k} value={k}>
          {texto}
        </option>
      ))}
    </select>
  );
}
