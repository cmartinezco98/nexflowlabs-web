import { ImageResponse } from "next/og";

// Imagen que se ve al compartir el enlace en WhatsApp y redes.
export const alt = "NexFlow Labs: sitios web, aplicaciones, IA y soporte técnico";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 80% 0%, #1e2a3b 0%, #0e141c 60%)",
          color: "#eceef1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#8fb3ff", letterSpacing: 4 }}>NEXFLOW LABS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 300, lineHeight: 1.05 }}>Construimos su software</div>
          <div style={{ display: "flex", fontSize: 34, color: "#b9c6d6" }}>
            Sitios web, aplicaciones, IA y soporte técnico
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#7d8ca2" }}>
          <span>nexflowlabs.co</span>
          <span>Mosquera, Cundinamarca</span>
        </div>
      </div>
    ),
    size,
  );
}
