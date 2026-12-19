import { ImageResponse } from "next/og";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";
export const alt = "Puberty Ceremony of Vandita Gokul — 22 December 2026";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  let portraitDataUrl: string | null = null;
  try {
    const imgPath = path.join(process.cwd(), "public", "images", "vandita-girl.jpg");
    const buffer = await fs.readFile(imgPath);
    portraitDataUrl = `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch {
    portraitDataUrl = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #F6EFF9 0%, #FFFDF8 50%, #E4F4F7 100%)",
          padding: "36px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#FFFDF8",
            border: "3px solid #C7A76A",
            borderRadius: "28px",
            padding: "42px 54px",
            boxShadow: "0 20px 60px rgba(73, 48, 95, 0.14)",
          }}
        >
          {/* Left: Portrait */}
          {portraitDataUrl && (
            <div
              style={{
                display: "flex",
                width: "330px",
                height: "440px",
                borderRadius: "165px 165px 20px 20px",
                border: "3px solid #C7A76A",
                padding: "8px",
                background: "#FAF5EC",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portraitDataUrl}
                alt="Vandita Gokul"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "155px 155px 14px 14px",
                }}
              />
            </div>
          )}

          {/* Right: Invitation Details */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              flex: 1,
              paddingLeft: portraitDataUrl ? "44px" : "0px",
            }}
          >
            <div
              style={{
                fontSize: "16px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#8060B0",
                fontWeight: 600,
              }}
            >
              WITH THE BLESSINGS OF THE ALMIGHTY
            </div>

            <div
              style={{
                marginTop: "18px",
                fontSize: "40px",
                fontStyle: "italic",
                color: "#6B4A99",
              }}
            >
              Vandita Gokul&apos;s
            </div>

            <div
              style={{
                marginTop: "4px",
                fontSize: "56px",
                fontWeight: 700,
                color: "#49305F",
                lineHeight: 1.1,
              }}
            >
              Puberty Ceremony
            </div>

            <div
              style={{
                marginTop: "22px",
                width: "180px",
                height: "2px",
                background: "#C7A76A",
              }}
            />

            <div
              style={{
                marginTop: "22px",
                fontSize: "24px",
                fontStyle: "italic",
                color: "#49305F",
              }}
            >
              Warmly invited by N. Sudharma Devi
            </div>

            <div
              style={{
                marginTop: "24px",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "12px 28px",
                borderRadius: "999px",
                background: "#49305F",
                color: "#FFFDF8",
                fontSize: "18px",
                letterSpacing: "1.5px",
              }}
            >
              <span>22 DECEMBER 2026</span>
              <span style={{ color: "#C7A76A" }}>•</span>
              <span>10:30 AM – 12:30 PM</span>
            </div>

            <div
              style={{
                marginTop: "16px",
                fontSize: "20px",
                color: "#557A5E",
                fontWeight: 600,
              }}
            >
              The Story&apos;s, Pollachi • Followed by Lunch
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
