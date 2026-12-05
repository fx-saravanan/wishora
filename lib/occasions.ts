/**
 * Wishoraa — occasions & celebrations.
 * The greeting engine understands more than the New Year: any celebration can be
 * wished, and fixed-date celebrations show a live countdown to the next one.
 */

export type Occasion = {
  id: string;
  label: string;
  emoji: string;
  /** Fixed calendar date (0-11 month, 1-31 day) used for the live countdown. Null = day-based, no countdown. */
  month: number | null;
  day: number | null;
  /** Greeting heading, "{name}" is replaced with the receiver's name. */
  heading: string;
  tagline: string;
};

export const OCCASIONS: Occasion[] = [
  { id: "new-year", label: "New Year's Eve", emoji: "🎆", month: 0, day: 1, heading: "Happy New Year, {name}!", tagline: "A new year, a new sky of stars." },
  { id: "birthday", label: "Birthday", emoji: "🎂", month: null, day: null, heading: "Happy Birthday, {name}!", tagline: "Another trip around the sun." },
  { id: "valentine", label: "Valentine's Day", emoji: "💘", month: 1, day: 14, heading: "Happy Valentine's Day, {name}!", tagline: "Love in every beat." },
  { id: "christmas", label: "Christmas", emoji: "🎄", month: 11, day: 25, heading: "Merry Christmas, {name}!", tagline: "Peace on earth, warmth in hearts." },
  { id: "diwali", label: "Diwali", emoji: "🪔", month: 9, day: 21, heading: "Happy Diwali, {name}!", tagline: "Light over darkness." },
  { id: "eid", label: "Eid al-Fitr", emoji: "🌙", month: null, day: null, heading: "Happy Eid, {name}!", tagline: "Blessings after a blessed month." },
  { id: "mothers-day", label: "Mother's Day", emoji: "🌷", month: null, day: null, heading: "Happy Mother's Day, {name}!", tagline: "For the heart that gave you life." },
  { id: "fathers-day", label: "Father's Day", emoji: "👔", month: null, day: null, heading: "Happy Father's Day, {name}!", tagline: "Strength, wisdom, quiet love." },
  { id: "anniversary", label: "Wedding Anniversary", emoji: "💍", month: null, day: null, heading: "Wishing You Joy, {name}!", tagline: "Love like this is rare." },
  { id: "friendship", label: "Friendship Day", emoji: "🤝", month: 6, day: 30, heading: "Happy Friendship Day, {name}!", tagline: "Friends like stars — distant, but always there." },
  { id: "graduation", label: "Graduation", emoji: "🎓", month: null, day: null, heading: "Congratulations, {name}!", tagline: "The future is bright." },
];

export const DEFAULT_OCCASION = "new-year";

export const getOccasion = (id?: string | null): Occasion =>
  OCCASIONS.find((o) => o.id === id) ?? OCCASIONS[0];

/** Greeting heading for a receiver name, e.g. "Happy New Year, Alex!". */
export function headingFor(occasionId: string | null | undefined, receiver: string): string {
  const o = getOccasion(occasionId);
  return o.heading.replace("{name}", receiver || "Friend");
}

const DAY_MS = 86_400_000;
/** Whole days until the next occurrence of a fixed-date occasion (0 for day-based ones). */
export function daysUntil(occasion: Occasion, from: Date = new Date()): number {
  if (occasion.month === null || occasion.day === null) return 0;
  const next = new Date(from.getFullYear(), occasion.month, occasion.day, 12, 0, 0);
  if (next.getTime() <= from.getTime()) next.setFullYear(next.getFullYear() + 1);
  return Math.max(0, Math.ceil((next.getTime() - from.getTime()) / DAY_MS));
}

/** Timestamp of the next occurrence of a fixed-date occasion (or null for day-based celebrations). */
export function countdownTarget(occasion: Occasion, from: Date = new Date()): Date | null {
  if (occasion.month === null || occasion.day === null) return null;
  const next = new Date(from.getFullYear(), occasion.month, occasion.day, 12, 0, 0);
  if (next.getTime() <= from.getTime()) next.setFullYear(next.getFullYear() + 1);
  return next;
}

/** Human countdown label for a fixed-date occasion, e.g. "27 days". */
export function countdownLabel(occasionId: string | null | undefined, from: Date = new Date()): string {
  const o = getOccasion(occasionId);
  if (o.month === null || o.day === null) return "";
  const d = daysUntil(o, from);
  if (d <= 1) return "Happening tomorrow";
  return `${d} ${d === 1 ? "day" : "days"} until ${o.label}`;
}
