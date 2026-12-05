import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy & Reporting — WISHORAA" };

const H = ({ children }: { children: React.ReactNode }) => <h2 className="font-headline-sm text-headline-sm text-on-surface mt-8 mb-2">{children}</h2>;
const P = ({ children }: { children: React.ReactNode }) => <p className="font-body-md text-body-md text-on-surface-variant">{children}</p>;

export default function Privacy() {
  return (
    <article className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">Privacy &amp; Reporting</h1>
      <P>Wishoraa is a free service for creating and sharing personalised greetings. No account is needed. Here is exactly what happens with your information.</P>

      <H>What we collect and store</H>
      <P>When you create a wish we store the sender name, receiver name, relationship, your message, the celebration you chose, the template you picked, your music choice (or that it was silent), the creation time, and a one-way hash of your private delete key. We don’t ask for email addresses, phone numbers or passwords.</P>
      <P>To prevent abuse we briefly keep a hashed (not readable) form of your network address for rate limiting. The delete key itself is kept only in your browser.</P>

      <H>How greeting links work</H>
      <P><strong className="text-on-surface">Anyone who has a greeting link can view it.</strong> Links are long and hard to guess, but they are not password-protected or confidential. Only share a link with people you want to see the greeting, and don’t put sensitive information in a wish. Greeting pages ask search engines not to index them.</P>

      <H>Publishing on the Wish Wall</H>
      <P>If you chose to publish a wish, it becomes public on the Wish Wall (<Link href="/explore" className="text-primary underline underline-offset-4">/explore</Link>) and can be opened by anyone. Publishing is a single toggle you control at creation time.</P>

      <H>Voice narration</H>
      <P>Recipients may optionally listen to a wish aloud through their browser’s speech synthesis. This happens entirely on the recipient’s device; Wishoraa never receives or stores the audio.</P>

      <H>Deleting a wish</H>
      <P>On the page shown after you create a wish, a “Delete greeting” button appears in the browser you created it with. Deleting permanently removes the wish’s content; only the link’s identifier is kept so that the link can show “this wish was deleted”. If you clear your browser data you will lose the delete key — in that case, report your own wish using the link below and we’ll remove it.</P>

      <H>Reporting inappropriate wishes</H>
      <P>Open the wish and choose “Report this greeting” at the bottom of the card, or go to <code className="text-primary">/report/{"<wish-id>"}</code>. Reports include the reason you select and optional details. We review reports manually and remove wishes that are abusive, hateful, harassing or spam.</P>

      <H>Cookies and third parties</H>
      <P>Wishoraa doesn’t use advertising or analytics cookies. Your browser stores a small item locally to remember the delete key for wishes you created. The site is hosted on Vercel and data is stored with Supabase; fonts and some images load from Google.</P>

      <p className="mt-10"><Link href="/create" className="text-primary underline underline-offset-4">Create a wish</Link></p>
    </article>
  );
}
