import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";

export const runtime = "nodejs";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

/** Accepts a user-supplied audio file (mobile upload) and stores it in Supabase Storage. */
export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "No file." }, { status: 400 });
    if (!file.type.startsWith("audio/")) return NextResponse.json({ error: "Only audio files are allowed." }, { status: 400 });
    if (file.size > MAX_BYTES) return NextResponse.json({ error: "File too large. Max 10 MB." }, { status: 413 });

    const buf = Buffer.from(await file.arrayBuffer());
    const safe = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { data, error } = await db().storage.from("wishoraa-audio").upload(safe, buf, { contentType: file.type });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    const { data: pub } = await db().storage.from("wishoraa-audio").getPublicUrl(data.path);
    return NextResponse.json({ trackId: `upload:${data.path}`, url: pub.publicUrl });
  } catch {
    return NextResponse.json({ error: "Could not store audio." }, { status: 500 });
  }
}
