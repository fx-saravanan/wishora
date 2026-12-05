import { db } from "@/lib/supabase";
import ReportList from "./ReportList";

export const dynamic = "force-dynamic";

type Props = { wishes: Array<Record<string, unknown>>; reports: Array<Record<string, unknown>>; totals: { wishes: number; published: number; reports: number } };

export default async function AdminDashboard({ wishes, reports, totals }: Props) {
  const publicReports = (reports ?? []).map((r) => ({
    id: String(r.id ?? ""),
    slug: String(r.slug ?? ""),
    reason: String(r.reason ?? ""),
    details: (r.details as string) ?? null,
    createdAt: String(r.created_at ?? ""),
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16 flex flex-col gap-10">
      <div>
        <div className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed mb-2">Operations</div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-lg md:text-display-lg text-on-surface">Wishoraa Admin</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-3 max-w-2xl">Manage the wishes on the public wall and review reported greetings.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
        {[
          { l: "Total wishes", v: totals.wishes },
          { l: "Published on wall", v: totals.published },
          { l: "Reports filed", v: totals.reports },
        ].map((s) => (
          <div key={s.l} className="rounded-xl bg-surface-container p-6 flex flex-col gap-2">
            <span className="font-headline-md text-headline-md text-primary">{s.v}</span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">{s.l}</span>
          </div>
        ))}
      </div>

      <section className="rounded-xl bg-surface-container p-6 md:p-8 flex flex-col gap-5">
        <h2 className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed">Recent wishes</h2>
        {wishes.length === 0 ? <p className="font-body-md text-body-md text-on-surface-variant">No wishes have been created yet.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full font-body-sm text-body-sm text-on-surface">
              <thead><tr className="text-left text-on-surface-variant border-b border-surface-container-high">
                <th className="py-2 pr-4">Wish</th><th className="py-2 pr-4">From</th><th className="py-2 pr-4">To</th><th className="py-2 pr-4">Occasion</th><th className="py-2 pr-4">Status</th>
              </tr></thead>
              <tbody>
                {wishes.map((w) => (
                  <tr key={String(w.slug)} className="border-b border-surface-container-high/60 last:border-0">
                    <td className="py-2 pr-4 font-medium break-all">{String(w.slug)}</td>
                    <td className="py-2 pr-4">{String(w.sender)}</td>
                    <td className="py-2 pr-4">{String(w.receiver)}</td>
                    <td className="py-2 pr-4">{String(w.occasion)}</td>
                    <td className="py-2 pr-4">{w.published === true ? <span className="text-primary">Published</span> : <span className="text-on-surface-variant">Draft</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-xl bg-surface-container p-6 md:p-8 flex flex-col gap-5">
        <h2 className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed">Reported wishes</h2>
        <ReportList reports={publicReports} />
      </section>
    </div>
  );
}
