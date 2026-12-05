import { ImageResponse } from "next/og";
import { getGreeting } from "@/lib/greetings";
import { getOccasion, headingFor } from "@/lib/occasions";
import { getTemplate } from "@/lib/templates";

export const alt = "A New Year surprise from WISHORAA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function Image({ params }: { params: { slug: string } }) {
  let line1 = "You have a New Year surprise";
  let line2 = "Tap to open your gift";
  let gradient = "#101222";
  let accent = "#f2ca50";
  try {
    const r = await getGreeting(params.slug);
    if (r.status === "ok") {
      const o = getOccasion(r.greeting.occasion);
      const t = getTemplate(r.greeting.template);
      accent = t.accent;
      gradient = t.gradient;
      line1 = `${r.greeting.sender} sent ${r.greeting.receiver}`;
      line2 = `a ${o.label} surprise`;
    }
  } catch { /* generic card */ }
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: `radial-gradient(circle at 50% 30%, #3d1b71 0%, ${gradient} 70%)`, color: "#e0e0f7", padding: 60, textAlign: "center" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, color: accent }}>WISHORAA</div>
        <div style={{ display: "flex", fontSize: 120, marginTop: 20 }}>🎁</div>
        <div style={{ display: "flex", fontSize: 60, marginTop: 20, color: "#ffffff", maxWidth: 1000 }}>{line1}</div>
        <div style={{ display: "flex", fontSize: 48, marginTop: 10, color: accent }}>{line2}</div>
      </div>
    ),
    { ...size },
  );
}
