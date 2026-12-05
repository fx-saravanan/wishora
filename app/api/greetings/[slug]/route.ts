import { NextResponse } from "next/server";
import { deleteGreeting, setPublished } from "@/lib/greetings";
import { allow } from "@/lib/rateLimit";
import { readJsonLimited, serverFailure } from "@/lib/http";

export const runtime = "nodejs";

export async function DELETE(req: Request, { params }: { params: { slug: string } }) {
  const token = req.headers.get("x-delete-token") ?? "";
  if (!token || token.length > 100) return NextResponse.json({ error: "Missing delete key." }, { status: 401 });
  try {
    if (!(await allow(req, "delete", 20, 3600))) return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
    const r = await deleteGreeting(params.slug, token);
    if (r === "deleted") return NextResponse.json({ ok: true });
    if (r === "missing") return NextResponse.json({ error: "Greeting not found." }, { status: 404 });
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  } catch (e) {
    return serverFailure(e, "delete greeting", "Could not delete. Please try again.");
  }
}

export async function PATCH(req: Request, { params }: { params: { slug: string } }) {
  const body = await readJsonLimited(req, 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const token = req.headers.get("x-delete-token") ?? "";
  const payload = (body.data ?? {}) as { publish?: unknown };
  const publish = payload.publish === true;
  try {
    if (!(await allow(req, "publish", 10, 3600))) return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
    const r = await setPublished(params.slug, token, publish);
    if (r === "updated") return NextResponse.json({ ok: true, published: true });
    if (r === "missing") return NextResponse.json({ error: "Greeting not found." }, { status: 404 });
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  } catch (e) {
    return serverFailure(e, "publish greeting", "Could not update. Please try again.");
  }
}
