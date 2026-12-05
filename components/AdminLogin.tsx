"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    // The admin key is validated by the server on /admin; keep it out of any state.
    router.push(`/admin?key=${encodeURIComponent(key)}`);
    setBusy(false);
  }

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 glow-purple pointer-events-none" />
      <div className="relative max-w-md w-full rounded-xl bg-surface-container p-6 md:p-8 flex flex-col gap-5">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center"><span className="material-symbols-outlined text-primary text-[28px]">shield</span></div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">Wishoraa Admin</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Restricted area — enter the admin key to manage wishes and reports.</p>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-2 font-label-lg text-label-lg text-on-surface">
            Admin key
            <input type="password" value={key} onChange={(e) => setKey(e.target.value)} autoComplete="off" required
              className="w-full rounded-lg bg-surface-container-high px-4 py-3 font-body-md text-body-md text-on-surface border border-transparent focus:border-primary focus:outline-none" />
          </label>
          {error && <p className="font-body-sm text-body-sm text-error" role="alert">{error}</p>}
          <button type="submit" disabled={busy} className="inline-flex items-center justify-center rounded-full bg-primary-container text-on-primary-container px-8 py-3 font-label-lg text-label-lg disabled:opacity-60">
            Unlock
          </button>
        </form>
      </div>
    </section>
  );
}
