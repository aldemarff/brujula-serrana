// Ilustración de la portada: tres capas de montañas que se mueven despacio (efecto de profundidad),
// un sol que respira y algunas aves. Todo es SVG + CSS: no descarga imágenes.

export default function Montanas() {
  return (
    <div className="montanas" aria-hidden="true">
      <span className="sol" />
      <svg className="aves" viewBox="0 0 120 40">
        <path d="M5 20 q6 -7 12 0 q6 -7 12 0" />
        <path d="M45 10 q4 -5 8 0 q4 -5 8 0" />
        <path d="M80 26 q5 -6 10 0 q5 -6 10 0" />
      </svg>
      <svg className="capa capa-3" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0 230 L120 150 L230 200 L360 90 L470 170 L600 110 L720 180 L860 70 L990 160 L1120 100 L1250 170 L1360 120 L1440 160 L1440 320 L0 320Z" />
      </svg>
      <svg className="capa capa-2" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0 260 L90 210 L200 240 L330 160 L450 230 L560 190 L690 250 L820 170 L950 230 L1080 180 L1200 240 L1330 190 L1440 220 L1440 320 L0 320Z" />
      </svg>
      <svg className="capa capa-1" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0 300 L140 250 L260 280 L400 230 L520 275 L660 240 L800 290 L930 245 L1060 280 L1200 250 L1320 285 L1440 260 L1440 320 L0 320Z" />
      </svg>
    </div>
  );
}
