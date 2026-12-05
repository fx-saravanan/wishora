import { ASSETS } from "./assets";

export const CATEGORIES = ["All", "Romantic", "Friendship", "Family", "Celebration", "Elegant", "Magical"] as const;
export type Category = Exclude<(typeof CATEGORIES)[number], "All">;

export type Template = {
  id: string;
  name: string;
  subtitle: string;
  category: Category;
  quote: string;
  description: string;
  image?: string;
  /** CSS gradient used as the card/greeting backdrop */
  gradient: string;
  /** Visual identity: accent colour, text alignment, heading style, floating-particle style, frame */
  accent: string;
  align: "center" | "left";
  headingClass: string;
  ambient: "embers" | "sparkles" | "hearts" | "stars" | "confetti" | "bells";
  frameClass: string;
};

export const TEMPLATES: Template[] = [
  { id: "midnight-gala", name: "Midnight Gala", subtitle: "Champagne & Gold", category: "Elegant",
    quote: "To midnight toasts & timeless beginnings.",
    description: "Champagne gold foil accents paired with deep nocturnal glassmorphism for formal New Year wishes.",
    image: ASSETS.gala, gradient: "radial-gradient(circle at 50% 0%, #3b2f12 0%, #101222 70%)",
    accent: "#f2ca50", align: "center", headingClass: "tracking-[0.04em]", ambient: "sparkles", frameClass: "border border-primary/40 shadow-[inset_0_0_0_6px_rgba(16,18,34,0.9),inset_0_0_0_7px_rgba(242,202,80,0.35)]" },
  { id: "golden-hour", name: "Golden Hour", subtitle: "Warm Candlelight", category: "Friendship",
    quote: "Here’s to another year of shared adventures.",
    description: "Warm amber gradients and luminous serif typography designed for close friends and confidants.",
    image: ASSETS.sparklers, gradient: "radial-gradient(circle at 50% 0%, #4a3204 0%, #101222 70%)",
    accent: "#ffb454", align: "left", headingClass: "italic", ambient: "embers", frameClass: "border-l-4 border-[#ffb454]/70" },
  { id: "velvet-rose", name: "Velvet Rose", subtitle: "Plum & Rose",  category: "Romantic",
    quote: "Every midnight feels brighter with you.",
    description: "Soft plum-purple ambient glow and poetic framing crafted for intimate New Year declarations.",
    gradient: "radial-gradient(circle at 50% 0%, #553489 0%, #101222 70%)",
    accent: "#f4a6c8", align: "center", headingClass: "italic", ambient: "hearts", frameClass: "border border-[#f4a6c8]/30" },
  { id: "starlight-minimal", name: "Starlight Minimal", subtitle: "Quietly Luminous", category: "Magical",
    quote: "2027 — Quietly Luminous.",
    description: "Generous negative space, crisp editorial hierarchy, and a whisper of gold for modern minimalists.",
    image: ASSETS.celestial, gradient: "radial-gradient(circle at 50% 0%, #272939 0%, #0b0d1c 70%)",
    accent: "#d5bbff", align: "left", headingClass: "uppercase tracking-[0.18em] !text-[26px]", ambient: "stars", frameClass: "border-t border-secondary/40" },
  { id: "confetti-pop", name: "Confetti Pop", subtitle: "Gold & Lavender", category: "Celebration",
    quote: "Pop the cork, let’s make it iconic!",
    description: "Spirited metallic shimmer and buoyant celebratory energy for lively group and party greetings.",
    image: ASSETS.confetti, gradient: "radial-gradient(circle at 50% 0%, #3d1b71 0%, #101222 70%)",
    accent: "#ffe088", align: "center", headingClass: "font-semibold", ambient: "confetti", frameClass: "border-2 border-dashed border-[#ffe088]/50" },
  { id: "royal-heritage", name: "Royal Heritage", subtitle: "Royal Purple & Stars", category: "Family",
    quote: "Warmth, gratitude & home for the New Year.",
    description: "Heirloom-inspired framing with warm candlelight tones, crafted for family milestones and traditions.",
    image: ASSETS.envelope, gradient: "radial-gradient(circle at 50% 0%, #574500 0%, #101222 70%)",
    accent: "#e9c349", align: "center", headingClass: "", ambient: "bells", frameClass: "border-y-2 border-[#e9c349]/50" },

  // ── Wishoraa v2.0 additions: six more keepsakes ──────────────────────────
  { id: "aurora-veil", name: "Aurora Veil", subtitle: "Polar Lights", category: "Magical",
    quote: "The sky wrote you a wish tonight.",
    description: "Slow-moving polar auroras over deep indigo, for wishes that feel cosmic and quiet.",
    gradient: "radial-gradient(circle at 50% 0%, #12233d 0%, #0b0d1c 75%)",
    accent: "#8ecbff", align: "center", headingClass: "font-light", ambient: "stars", frameClass: "border border-white/15" },
  { id: "solar-flare", name: "Solar Flare", subtitle: "Dawn of Fire", category: "Celebration",
    quote: "Let this year shine brighter than yesterday.",
    description: "Blazing sunrise gradients and molten gold for milestone celebrations and bold beginnings.",
    gradient: "radial-gradient(circle at 50% 0%, #5c2a04 0%, #101222 70%)",
    accent: "#ffb454", align: "center", headingClass: "font-semibold", ambient: "confetti", frameClass: "border-2 border-[#ffb454]/40" },
  { id: "emberlight", name: "Emberlight", subtitle: "Candlefire", category: "Elegant",
    quote: "Even the smallest flames can light the dark.",
    description: "Smoldering ember gradients with deep burgundy tones for elegant, heartfelt declarations.",
    gradient: "radial-gradient(circle at 50% 0%, #3d0f1c 0%, #101222 70%)",
    accent: "#ff8a5c", align: "left", headingClass: "italic", ambient: "embers", frameClass: "border-l-4 border-[#ff8a5c]/60" },
  { id: "starfall", name: "Starfall", subtitle: "Midnight Rain", category: "Romantic",
    quote: "Falling stars, falling softly into forever.",
    description: "Twinkling starfall over velvet navy for romantic keepsakes and anniversary whispers.",
    gradient: "radial-gradient(circle at 50% 0%, #1d1033 0%, #0b0d1c 75%)",
    accent: "#f4a6c8", align: "center", headingClass: "italic", ambient: "hearts", frameClass: "border border-[#f4a6c8]/30" },
  { id: "candlelight-waltz", name: "Candlelight Waltz", subtitle: "Amber Dance", category: "Friendship",
    quote: "Some friendships are waltzes you never stop dancing.",
    description: "Amber candlelight gradients with slow waltz energy for lifelong friendships.",
    gradient: "radial-gradient(circle at 50% 0%, #4a2a08 0%, #101222 70%)",
    accent: "#ffd27d", align: "left", headingClass: "italic", ambient: "embers", frameClass: "border-l-4 border-[#ffd27d]/60" },
  { id: "royal-dawn", name: "Royal Dawn", subtitle: "Gold Horizon", category: "Family",
    quote: "Dawn together, always.",
    description: "Royal purple and gold dawn gradients for family farewells, new homes and milestones.",
    gradient: "radial-gradient(circle at 50% 0%, #3b2f6b 0%, #101222 70%)",
    accent: "#e9c349", align: "center", headingClass: "", ambient: "bells", frameClass: "border-y-2 border-[#e9c349]/50" },
];

export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];

export const QUICK_MESSAGES = [
  { label: "Warm & Luminous", text: "As midnight chimes, may this new year bring you quiet moments of joy, bold adventures, and dreams that unfold like starlight." },
  { label: "Bold Beginnings", text: "New year, new chapter. May you chase every big idea and say yes to the brave things ahead." },
  { label: "Grateful Heart", text: "Thank you for being part of my year. Wishing you health, peace and a heart full of gratitude in the year to come." },
  { label: "Midnight Toast", text: "Here is to everything we are yet to discover together. Happy New Year!" },
];
