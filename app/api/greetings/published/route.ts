import { NextResponse } from "next/server";
import { listPublishedGreetings } from "@/lib/greetings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public wall feed: published wishes, newest first. No auth — publishing is the sender's choice. */
export async function GET() {
  try {
    const wishes = await listPublishedGreetings(60);
    return NextResponse.json({ wishes });
  } catch (e) {
    return NextResponse.json({ error: "Could not load wishes right now." }, { status: 500 });
  }
}
