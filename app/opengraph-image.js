// Imagen que aparece al compartir el link en WhatsApp, Facebook, X, etc.
import { ImageResponse } from "next/og";

export const alt = "Brújula Serrana · Inventario turístico de la Sierra Gorda de Querétaro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 80px",
          background: "linear-gradient(160deg, #2b2118 0%, #3f5a3a 100%)",
          color: "#fff",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        <svg
          viewBox="0 0 1200 260"
          width="1200"
          height="260"
          style={{ position: "absolute", left: 0, bottom: 0 }}
          preserveAspectRatio="none"
        >
          <path d="M0 160 L150 80 L280 140 L430 40 L560 120 L720 60 L860 140 L1010 50 L1200 130 L1200 260 L0 260Z" fill="#1f3a35" />
          <path d="M0 210 L180 150 L330 200 L500 140 L660 210 L820 160 L980 220 L1200 170 L1200 260 L0 260Z" fill="#211910" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 30 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 18,
              background: "#b5651d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="#fff" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9.5" />
              <path d="M12 4.5 14.2 12 12 19.5 9.8 12Z" fill="#fff" stroke="none" />
              <path d="M12 4.5 14.2 12H9.8Z" fill="#f2c48d" stroke="none" />
            </svg>
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>Brújula Serrana</div>
        </div>
        <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.05, display: "flex", flexWrap: "wrap" }}>
          Descubre la&nbsp;<span style={{ color: "#f2c48d" }}>Sierra Gorda</span>
        </div>
        <div style={{ fontSize: 30, marginTop: 24, opacity: 0.9, fontFamily: "sans-serif" }}>
          Misiones, grutas, ríos turquesa y pueblos mágicos de Querétaro
        </div>
      </div>
    ),
    size
  );
}
