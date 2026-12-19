import { ImageResponse } from "next/og";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";
export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default async function Icon() {
  const imgPath = path.join(process.cwd(), "public", "images", "vandita-girl.jpg");
  const buffer = await fs.readFile(imgPath);
  const dataUrl = `data:image/jpeg;base64,${buffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "9999px",
          border: "3px solid #C7A76A",
          overflow: "hidden",
          background: "#FAF5EC",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={dataUrl}
          alt="Vandita Gokul"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 15%",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
