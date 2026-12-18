import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Cash 4 Shirts - Sell Vintage 70s-90s Harley-Davidson & Concert T-Shirts for Cash";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1E3A5F",
          color: "#FFFEF7",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Cash 4 Shirts</span>
          </div>
          <div
            style={{
              backgroundColor: "#2D8F4E",
              color: "#FFFFFF",
              padding: "10px 24px",
              borderRadius: 999,
              fontSize: 22,
              fontFamily: "sans-serif",
              fontWeight: 700,
            }}
          >
            Direct Cash Buyouts
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 980,
            }}
          >
            Turn Vintage Harley &amp; Band Tees Into Cash.
          </div>
          <div
            style={{
              fontSize: 30,
              color: "rgba(255,254,247,0.85)",
              fontFamily: "sans-serif",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            1970s–1990s Single-Stitch &bull; Free Prepaid Shipping Nationwide &bull; Local Pickup in IN &amp; FL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(255,254,247,0.2)",
            paddingTop: 28,
            fontFamily: "sans-serif",
            fontSize: 24,
            color: "#D4AF37",
            fontWeight: 600,
          }}
        >
          <span>www.cash4shirts.com</span>
          <span>Call or Text: (317) 218-7880</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
