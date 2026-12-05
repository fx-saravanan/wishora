import { OCCASIONS } from "./occasions";

export const RELATIONSHIPS = ["Friend", "Family", "Romantic", "Classmate", "Colleague", "Partner", "Extended Family"] as const;
export type Relationship = (typeof RELATIONSHIPS)[number];
export type MusicMode = "automatic" | "manual";

export type Greeting = {
  slug: string;
  sender: string;
  receiver: string;
  relationship: Relationship;
  occasion: string;
  message: string;
  template: string;
  musicEnabled: boolean;
  musicMode: MusicMode | null;
  musicTrackId: string | null;
  published: boolean;
  createdAt: string;
};

export type GreetingLookup =
  | { status: "ok"; greeting: Greeting }
  | { status: "deleted" }
  | { status: "missing" };

/** A public, wall-ready slice of a greeting (no delete token ever leaves the server). */
export type PublicGreeting = Pick<
  Greeting,
  "slug" | "sender" | "receiver" | "relationship" | "occasion" | "message" | "template" | "musicEnabled" | "musicTrackId" | "createdAt"
> & { occasionLabel: string; occasionEmoji: string };

export type PublicReport = { id: string; slug: string; reason: string; details: string | null; createdAt: string };

export const isOccasion = (id: unknown): id is string => typeof id === "string" && OCCASIONS.some((o) => o.id === id);
