import { ImageResponse } from "next/og";
import { igreja } from "@arca/shared";
import { EMBLEMA_PNG } from "@/lib/arca-svg";

export const alt = "Igreja Evangélica Movimento Pentecostal Arca Sagrada — site em construção";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de prévia exibida ao compartilhar o link (WhatsApp, Facebook etc.). */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 60,
          background: "radial-gradient(ellipse at 30% 50%, #5e1c17 0%, #2e0d0b 45%, #170605 100%)",
          color: "white",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EMBLEMA_PNG} width={440} height={440} alt="" />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}>
          <div style={{ fontSize: 22, letterSpacing: 5, color: "rgba(234,220,192,0.75)" }}>
            {igreja.denominacao.toUpperCase()}
          </div>
          <div style={{ marginTop: 10, fontSize: 84, fontWeight: 700, color: "#E3B23C" }}>Arca Sagrada</div>
          <div style={{ marginTop: 8, fontSize: 30, color: "#EADCC0" }}>{igreja.slogan}</div>
          <div
            style={{
              marginTop: 30,
              alignSelf: "flex-start",
              padding: "8px 24px",
              borderRadius: 9999,
              border: "2px solid rgba(227,178,60,0.6)",
              fontSize: 20,
              letterSpacing: 5,
              color: "#F3D27E",
            }}
          >
            SITE EM CONSTRUÇÃO
          </div>
        </div>
      </div>
    ),
    size,
  );
}
