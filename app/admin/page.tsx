import { db } from "@/lib/supabase";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";
import StatusScreen from "@/components/StatusScreen";

export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams?: { key?: string } }) {
  const key = searchParams?.key;
  const valid = !!key && key.length > 0 && key === process.env.WISHORAA_ADMIN_KEY;
  if (!valid) return <AdminLogin />;

  const wishes = await db().from("greetings").select("slug, sender, receiver, occasion, published").order("created_at", { ascending: false }).limit(50);
  const reports = await db().from("reports").select("id, slug, reason, details, created_at").order("created_at", { ascending: false }).limit(50);
  const { count: wishCount } = await db().from("greetings").select("id", { count: "exact", head: true });
  const { count: publishedCount } = await db().from("greetings").select("id", { count: "exact", head: true }).eq("published", true);
  const { count: reportCount } = await db().from("reports").select("id", { count: "exact", head: true });

  if (wishes.error || reports.error) {
    return <StatusScreen icon="error" title="Admin unavailable" text="We couldn’t load the admin data. Please try again in a moment." actions={[{ label: "Back home", href: "/", primary: true }]} />;
  }

  return <AdminDashboard wishes={(wishes.data ?? []) as unknown as Array<Record<string, unknown>>} reports={(reports.data ?? []) as unknown as Array<Record<string, unknown>>} totals={{ wishes: wishCount ?? 0, published: publishedCount ?? 0, reports: reportCount ?? 0 }} />;
}
