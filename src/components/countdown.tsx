"use client";

import { useEffect, useMemo, useState } from "react";

function clamp(n: number) {
  return Math.max(0, Math.floor(n));
}

function getTimeLeft(targetMs: number) {
  const now = Date.now();
  const diff = clamp((targetMs - now) / 1000);

  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = Math.floor(diff % 60);

  return { days, hours, minutes, seconds };
}

export default function Countdown({ targetISO }: { targetISO: string }) {
  const targetMs = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [time, setTime] = useState(() => getTimeLeft(targetMs));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(targetMs)), 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  const items = [
    { label: "days", value: time.days },
    { label: "hours", value: time.hours },
    { label: "minutes", value: time.minutes },
    { label: "seconds", value: time.seconds },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-lg w-full">
      {items.map((it) => (
        <div
          key={it.label}
          className="bg-white/5 border border-white/10 p-4 rounded-lg shadow-[0_0_18px_rgba(255,107,78,0.18)] backdrop-blur"
        >
          <div className="text-3xl md:text-4xl font-bold font-mono text-primary-highlight">
            {it.value}
          </div>
          <div className="text-sm text-primary-subtext capitalize">
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
}
