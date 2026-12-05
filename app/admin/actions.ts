"use server";

import { adminDeleteGreeting, adminDeleteReport } from "@/lib/greetings";

export async function dismissReport(formData: FormData) {
  const id = String(formData.get("reportId") ?? "");
  if (id) await adminDeleteReport(id);
}

export async function removeWish(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  if (slug) await adminDeleteGreeting(slug);
}
