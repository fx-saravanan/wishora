import { notFound } from "next/navigation";
import type { Metadata } from "next";
import RevealExperience from "@/components/RevealExperience";
import StatusScreen from "@/components/StatusScreen";
import { getGreeting } from "@/lib/greetings";
import { getOccasion, headingFor } from "@/lib/occasions";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const r = await getGreeting(params.slug);
    if (r.status === "ok") {
      const { sender, receiver, occasion } = r.greeting;
      const o = getOccasion(occasion);
      const title = `${sender} sent ${receiver} a ${o.label} surprise 🎁`;
      const description = `A personalised 3D ${o.label} greeting from ${sender} to ${receiver}. Tap to open your surprise.`;
      const heading = headingFor(occasion, receiver);
      return {
        title: `${heading} — WISHORAA`,
        description,
        robots: { index: false },
        openGraph: { title, description, type: "website", siteName: "WISHORAA", url: `/w/${params.slug}`, images: [{ url: `/w/${params.slug}/opengraph-image`, width: 1200, height: 630, alt: title }] },
        twitter: { card: "summary_large_image", title, description, images: [`/w/${params.slug}/opengraph-image`] },
      };
    }
  } catch { /* fall through to default */ }
  return { title: "WISHORAA", robots: { index: false } };
}

export default async function GreetingPage({ params }: { params: { slug: string } }) {
  const r = await getGreeting(params.slug);
  if (r.status === "missing") notFound();
  if (r.status === "deleted") {
    return <StatusScreen icon="delete" title="This greeting was deleted" text="The person who created it has removed it, so it can’t be opened any more." actions={[{ label: "Create Your Own Wish", href: "/create", primary: true }, { label: "Go Home", href: "/" }]} />;
  }
  return <RevealExperience greeting={r.greeting} />;
}
