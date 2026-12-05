"use client";

import { useEffect, useState } from "react";
import { countdownTarget, getOccasion } from "@/lib/occasions";

type Props = { occasionId: string };

const pad = (n: number | string) => String(n).padStart(2, "0");

/** Live countdown to a fixed-date occasion. Renders a calm placeholder until mounted (no SSR mismatch). */
export default function Countdown({ occasionId }: Props) {
  const occasion = getOccasion(occasionId);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const target = now === null ? null : countdownTarget(occasion, new Date(now));
  const totalSeconds = target && now !== null ? Math.max(0, Math.floor((target.getTime() - now) / 1000)) : 0;
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const boxes: Array<{ v: string; l: string }> = [
    { v: pad(String(days)), l: "days" },
    { v: pad(String(hours)), l: "hours" },
    { v: pad(String(minutes)), l: "minutes" },
    { v: pad(String(seconds)), l: "seconds" },
  ];

  return (
    <div className="flex flex-col items-center gap-3" data-testid="countdown" aria-label={`Countdown to ${occasion.label}`}>
      {target ? (
        <>
          <div className="grid grid-cols-4 gap-2 font-headline-md text-headline-md text-on-surface">
            {boxes.map((b) => (
              <div key={b.l} className="flex flex-col items-center gap-1 rounded-lg bg-surface-container-low px-3 py-2 min-w-[64px]">
                <span className="font-headline-lg text-headline-lg text-primary">{b.v}</span>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">{b.l}</span>
              </div>
            ))}
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">
            The heavens are counting down to <span className="text-primary">{occasion.label}</span>
          </p>
        </>
      ) : (
        <p className="font-body-md text-body-md text-on-surface-variant">This celebration lives in the heart, not the calendar.</p>
      )}
    </div>
  );
}
