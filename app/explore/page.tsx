import type { Metadata } from "next";
import Link from "next/link";
import { listPublishedGreetings } from "@/lib/greetings";
import Icon from "@/components/Icon";
import { APP_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Wish Wall — WISHORAA",
  description: "Public wishes created with Wishoraa. Be inspired, or make your own.",
};

export default async function ExplorePage() {
  const wishes = await listPublishedGreetings(60);

  return (
    <section className="relative">
      <div className="absolute inset-x-0 top-0 h-96 glow-purple pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed mb-2">01 / The Wish Wall</div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-lg md:text-display-lg text-on-surface mb-3">Public Wishes</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Wishes that their senders chose to publish. Open one to relive the moment.</p>
          </div>
          <Link href="/create" className="self-start inline-flex items-center gap-2 rounded-full bg-primary-container text-on-primary-container px-6 py-3 font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-all">
            <Icon name="add_circle" className="text-[18px]" /> Create a Wish
          </Link>
        </div>

        {wishes.length === 0 ? (
          <div className="rounded-xl bg-surface-container p-10 text-center flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-primary text-[48px]">emoji_emotions</span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">The wall is quiet… for now</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">Be the first to publish a wish and light up the wall for everyone.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {wishes.map((w) => (
              <article key={w.slug} className="rounded-xl bg-surface-container overflow-hidden flex flex-col">
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                      <span aria-hidden="true">{w.occasionEmoji}</span>{w.occasionLabel}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">{new Date(w.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">{w.receiver}</h2>
                    <p className="font-body-md text-body-md text-on-surface whitespace-pre-line line-clamp-4">{w.message}</p>
                  </div>
                  <div className="mt-auto pt-3 flex items-center justify-between gap-3">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">from {w.sender}</span>
                    <Link href={`/w/${w.slug}`} className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:gap-2.5 transition-all">
                      Open <Icon name="arrow_forward" className="text-[18px]" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-8 font-body-sm text-body-sm text-on-surface-variant text-center">Powered by {APP_NAME}</p>
      </div>
    </section>
  );
}
