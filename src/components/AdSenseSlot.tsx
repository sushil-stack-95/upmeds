"use client";

import React, { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const ADSENSE_CLIENT = "ca-pub-4092338212854824";

/**
 * Renders a Google AdSense display unit ONLY when ads are active & actually filled.
 * Stays 100% hidden (0px, no border or blank box) when unconfigured, blocked, or unfilled.
 */
export function AdSenseSlot({
  slotId,
  format = "auto",
}: {
  slotId?: string;
  format?: "auto" | "horizontal" | "rectangle";
}) {
  const cleanSlot = (slotId || "").trim();
  const insRef = useRef<HTMLModElement | null>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (!cleanSlot) return;
    const el = insRef.current;
    if (!el) return;

    const checkStatus = () => {
      const status = el.getAttribute("data-ad-status");
      if (status === "filled") {
        setFilled(true);
      } else if (status === "unfilled") {
        setFilled(false);
      }
    };

    const observer = new MutationObserver(checkStatus);
    observer.observe(el, {
      attributes: true,
      attributeFilter: ["data-ad-status", "data-adsbygoogle-status"],
    });

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script blocked or inactive — keep hidden
    }

    checkStatus();
    return () => observer.disconnect();
  }, [cleanSlot]);

  if (!cleanSlot || process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "false") {
    return null;
  }

  return (
    <div
      aria-hidden={!filled}
      className={
        filled
          ? "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-6"
          : "h-0 overflow-hidden m-0 p-0 opacity-0 pointer-events-none"
      }
    >
      <div
        className={
          filled
            ? "bg-white rounded-2xl border border-slate-200 p-3 shadow-sm text-center"
            : ""
        }
      >
        {filled && (
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Advertisement
          </div>
        )}
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={cleanSlot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
