import { ImageResponse } from "next/og";

// The card shown when a link to the site is shared: the mark, the name and the
// line that sets eLegal apart, in the site's deep green, cream and gold.
export const dynamic = "force-static";
export const alt = "eLegal UK: the practice platform for UK law firms";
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
          padding: 80,
          background: "#052E28",
          color: "#FFF9E3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="200 200 800 800">
            <rect x="200" y="200" width="800" height="800" rx="96" fill="#065F46" />
            <path fillRule="evenodd" d="M200 739.286L703.333 200H783.333L200 825V739.286Z" fill="#FFF9E3" />
            <path fillRule="evenodd" d="M416.667 1000L1000 375V460.714L496.667 1000H416.667Z" fill="#FFF9E3" />
          </svg>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, fontSize: 56, fontWeight: 600 }}>
            eLegal
            <span style={{ fontSize: 30, color: "#BAD0C6" }}>UK</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
            Manage your entire law firm from one workspace.
          </div>
          <div style={{ fontSize: 32, color: "#E9CF93" }}>AI legal research that reads the law first, cited to the section.</div>
        </div>
      </div>
    ),
    size,
  );
}
