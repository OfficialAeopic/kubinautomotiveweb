"use client";

import { useEffect, useState } from "react";

/**
 * Regular hours only: Mon to Fri 7:30am to 5:30pm, Bryan time. It does not know
 * about holidays, so the wording says "regular hours".
 */
function status(now: Date): { open: boolean; text: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday");
  const mins = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const weekday = !["Sat", "Sun"].includes(day);
  const OPEN = 7 * 60 + 30;
  const CLOSE = 17 * 60 + 30;
  if (weekday && mins >= OPEN && mins < CLOSE) return { open: true, text: "Open now until 5:30pm" };
  if (weekday && mins < OPEN) return { open: false, text: "Opens today at 7:30am" };
  if (day === "Fri" || day === "Sat" || day === "Sun") return { open: false, text: "Opens Monday at 7:30am" };
  return { open: false, text: "Opens tomorrow at 7:30am" };
}

export function OpenNow({ className = "" }: { className?: string }) {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setS(status(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`tag inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className={`inline-block h-2.5 w-2.5 rounded-full ${s?.open ? "bg-emerald-500" : "bg-bollard"} border border-current`} />
      {s ? `Regular hours: ${s.text}` : "Mon to Fri 7:30am to 5:30pm"}
    </span>
  );
}
