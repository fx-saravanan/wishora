"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import Icon from "./Icon";

/** QR code that encodes a value (share link) into a PNG data URL via the browser. */
export default function QRShare({ value, label = "Scan to open this wish" }: { value: string; label?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(value, { width: 512, margin: 1, color: { dark: "#101222", light: "#f6cf62" } })
      .then((url) => { if (alive) setSrc(url); })
      .catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [value]);

  if (failed) return <div className="rounded-xl bg-surface-container-low p-4 font-body-sm text-body-sm text-on-surface-variant">QR code unavailable.</div>;
  if (!src) return <div className="h-40 w-40 rounded-xl bg-surface-container-low animate-pulse" aria-hidden="true" />;
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl bg-surface-container-low p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`QR code for ${value}`} width={160} height={160} className="rounded-lg" />
      <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant"><Icon name="qr_code" className="text-primary text-[16px]" />{label}</span>
    </div>
  );
}
