"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { dismissReport } from "@/app/admin/actions";
import type { PublicReport } from "@/lib/types";

export default function ReportList({ reports }: { reports: PublicReport[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  if (reports.length === 0) {
    return <p className="font-body-md text-body-md text-on-surface-variant">No reports. The wall is clean. ✨</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {reports.map((r) => (
        <div key={r.id} className="rounded-xl bg-surface-container-low p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Report</span>
            <span className="font-title-md text-title-md text-on-surface">{r.reason}</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Slug: <span className="text-on-surface">{r.slug}</span></span>
            {r.details ? <span className="font-body-sm text-body-sm text-on-surface-variant">“{r.details}”</span> : null}
          </div>
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              const fd = new FormData();
              fd.set("reportId", r.id);
              startTransition(async () => { await dismissReport(fd); router.refresh(); });
            }}
            className="rounded-full bg-error-container px-4 py-2 font-label-lg text-label-lg text-on-error-container disabled:opacity-60"
          >
            {pending ? "Dismissing…" : "Dismiss report"}
          </button>
        </div>
      ))}
    </div>
  );
}
