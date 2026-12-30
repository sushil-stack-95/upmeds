"use client";

import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export function VisitCounterBadge({
  siteKey,
  label = "Website Visits",
}: {
  siteKey: string;
  label?: string;
}) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const storageKey = `upmeds_visited_${siteKey}`;

    async function syncVisit() {
      try {
        let alreadyVisited = false;
        try {
          alreadyVisited = window.sessionStorage.getItem(storageKey) === "1";
        } catch {
          alreadyVisited = false;
        }

        const res = alreadyVisited
          ? await fetch(`/api/visits?key=${encodeURIComponent(siteKey)}`)
          : await fetch("/api/visits", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ key: siteKey }),
            });

        if (!res.ok) return;
        const data = (await res.json()) as { count?: number };
        if (!alreadyVisited) {
          try {
            window.sessionStorage.setItem(storageKey, "1");
          } catch {
            // ignore storage errors
          }
        }
        if (active && typeof data.count === "number") {
          setCount(data.count);
        }
      } catch {
        // non-blocking counter
      }
    }

    syncVisit();
    return () => {
      active = false;
    };
  }, [siteKey]);

  return (
    <span
      className="inline-flex items-center gap-2 bg-slate-900 border border-slate-700/80 text-slate-200 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm"
      title={`${label} (${siteKey})`}
    >
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <Eye className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
      <span className="text-slate-400 font-semibold">{label}:</span>
      <span className="font-mono font-extrabold text-white">
        {count === null ? "..." : count.toLocaleString("en-IN")}
      </span>
    </span>
  );
}
