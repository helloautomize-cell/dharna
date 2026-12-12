import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

type OgInput = {
  eyebrow: string;
  title: string;
  description?: string;
  photoPath?: string;
  footer?: string;
};

async function imageDataUrl(photoPath: string): Promise<string | undefined> {
  const clean = normalize(photoPath.replace(/^\/+/, ""));
  if (clean.startsWith("..")) return undefined;
  try {
    const data = await readFile(join(process.cwd(), "public", clean));
    const ext = extname(clean).toLowerCase();
    const mime = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
    return `data:${mime};base64,${data.toString("base64")}`;
  } catch {
    return undefined;
  }
}

function BrandMark() {
  return (
    <div style={{ display: "flex", alignItems: "center", marginRight: 18 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 18, height: 18, borderRadius: 999, background: "#414143", marginBottom: 7 }} />
        <div style={{ width: 44, height: 44, borderRadius: 999, background: "#00AAAA", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 17, height: 17, borderRadius: 999, background: "#FBF9F7" }} />
        </div>
      </div>
    </div>
  );
}

/** Branded social card using approved clinic/doctor photography and NMC-safe text. */
export async function ogImage({ eyebrow, title, description, photoPath, footer }: OgInput) {
  const photo = photoPath ? await imageDataUrl(photoPath) : undefined;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FBF9F7",
          color: "#414143",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ width: 22, height: "100%", background: "#086F6F", display: "flex" }} />
        <div style={{ flex: 1, display: "flex", padding: "54px 58px", position: "relative" }}>
          <div style={{ position: "absolute", right: -120, top: -150, width: 390, height: 390, borderRadius: 999, background: "#D5F4F3" }} />
          <div style={{ position: "absolute", right: 260, bottom: -210, width: 320, height: 320, borderRadius: 999, background: "#FFF4F4" }} />

          <div style={{ width: photo ? 730 : 1010, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <BrandMark />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 4, color: "#414143" }}>DR. DHARNA GUPTA</div>
                <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: 5, color: "#086F6F", marginTop: 4 }}>WOMEN CARE CLINIC</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: 18 }}>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#086F6F", marginBottom: 16 }}>{eyebrow}</div>
              <div style={{ fontSize: title.length > 42 ? 50 : 58, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.6, maxWidth: 720, color: "#353537" }}>{title}</div>
              {description ? (
                <div style={{ fontSize: 25, lineHeight: 1.42, color: "#6E6E70", marginTop: 22, maxWidth: 700 }}>{description}</div>
              ) : null}
            </div>

            <div style={{ display: "flex", alignItems: "center", marginTop: 24 }}>
              <div style={{ width: 54, height: 3, background: "#00AAAA", marginRight: 18 }} />
              <div style={{ fontSize: 20, fontWeight: 600, color: "#5A5A5D" }}>{footer ?? "Women Care Clinic · Sector 22, Dwarka, New Delhi"}</div>
            </div>
          </div>

          {photo ? (
            <div style={{ width: 300, display: "flex", alignItems: "center", justifyContent: "flex-end", position: "relative" }}>
              <div style={{ width: 276, height: 430, borderRadius: 34, padding: 8, background: "#FFFFFF", border: "1px solid #DFDFE2", display: "flex" }}>
                <img src={photo} width={260} height={414} style={{ objectFit: "cover", borderRadius: 28 }} alt="" />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
