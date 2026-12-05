import { getTemplate, type Category } from "./templates";

export type MusicTrack = { id: string; name: string; category: Category; description: string; src: string };

/** Supabase Storage bucket where user-uploaded greeting audio lives (public). */
export const AUDIO_BUCKET = "wishoraa-audio";

/** Six original tracks, one musical identity per template category. Files live in public/audio/. */
export const TRACKS: MusicTrack[] = [
  { id: "velvet-candlelight", name: "Velvet Candlelight", category: "Romantic", description: "Soft romantic piano with gentle strings.", src: "/audio/velvet-candlelight.mp3" },
  { id: "sunny-side-up", name: "Sunny Side Up", category: "Friendship", description: "Cheerful acoustic guitar and a light, upbeat groove.", src: "/audio/sunny-side-up.mp3" },
  { id: "hearth-and-home", name: "Hearth & Home", category: "Family", description: "Warm piano melodies with a gentle orchestral pad.", src: "/audio/hearth-and-home.mp3" },
  { id: "midnight-countdown", name: "Midnight Countdown", category: "Celebration", description: "Energetic festive beat with bright celebratory bells.", src: "/audio/midnight-countdown.mp3" },
  { id: "gilded-evening", name: "Gilded Evening", category: "Elegant", description: "Sophisticated piano and soft cinematic strings.", src: "/audio/gilded-evening.mp3" },
  { id: "stardust-bells", name: "Stardust Bells", category: "Magical", description: "Dreamy ambient pads with magical bells.", src: "/audio/stardust-bells.mp3" },
];

/** Resolves a track id — preset ids or `upload:<storage-path>` for user-uploaded audio. */
export const getTrack = (id: string | null | undefined): MusicTrack | null => {
  const preset = TRACKS.find((t) => t.id === id);
  if (preset) return preset;
  if (typeof id === "string" && id.startsWith("upload:")) {
    const name = id.slice("upload:".length);
    const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || process.env.WISHORAA_SUPABASE_URL?.trim() || "http://localhost:54321";
    const src = `${base.replace(/\/$/, "")}/storage/v1/object/public/${AUDIO_BUCKET}/${encodeURIComponent(name)}`;
    return { id, name, category: "Celebration", description: "Your uploaded custom music", src };
  }
  return null;
};

export const getTrackById = getTrack;

/** Automatic selection: the track that matches the template's category. */
export const trackForTemplate = (templateId: string): MusicTrack =>
  TRACKS.find((t) => t.category === getTemplate(templateId).category) ?? TRACKS[0];
