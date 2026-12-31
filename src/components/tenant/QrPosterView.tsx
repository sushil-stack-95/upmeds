"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

const COUNTER_PRESETS = [
  "Main Dispensing Counter",
  "Billing Desk",
  "OPD Pharmacy Counter",
  "IPD Ground Floor",
  "24x7 Emergency Pharmacy",
];

export function QrPosterView({
  storeName,
  city,
  drugLicenseNo,
  pharmacistName,
  pharmacistRegNo,
  displayUrl,
  primaryColor,
  qrSvg,
  backHref,
  isHospital = false,
}: {
  storeName: string;
  city: string;
  drugLicenseNo: string;
  pharmacistName: string;
  pharmacistRegNo: string;
  displayUrl: string;
  primaryColor: string;
  qrSvg: string;
  backHref: string;
  isHospital?: boolean;
}) {
  const [counterLabel, setCounterLabel] = useState(
    isHospital ? "24x7 Emergency & OPD Counter" : "Main Dispensing Counter"
  );

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 print:bg-white print:p-0">
      <div className="max-w-2xl mx-auto mb-5 space-y-3 print:hidden">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-300 px-3.5 py-2 rounded-xl hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Storefront</span>
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            style={{ backgroundColor: primaryColor }}
            className="inline-flex items-center gap-2 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow hover:opacity-95 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print A4 Counter QR Poster</span>
          </button>
        </div>

        {/* Interactive Counter Label Selector for multi-counter pharmacies & hospitals */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-extrabold text-slate-800">
              Select Counter Label for Printing:
            </span>
            <input
              type="text"
              value={counterLabel}
              onChange={(e) => setCounterLabel(e.target.value)}
              placeholder="Custom counter label..."
              className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold w-56"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {COUNTER_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setCounterLabel(preset)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                  counterLabel === preset
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{ borderColor: primaryColor }}
        className="max-w-xl mx-auto bg-white rounded-2xl border-8 p-8 sm:p-10 text-center shadow-xl print:shadow-none print:max-w-none print:rounded-none space-y-5"
      >
        <div
          style={{ backgroundColor: primaryColor }}
          className="inline-block text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full"
        >
          UP FSDA Circular 3208 • Official Counter Display
        </div>

        {counterLabel.trim() && (
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-300 inline-block px-4 py-1 rounded-full">
            Counter: {counterLabel.trim()}
          </div>
        )}

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{storeName}</h1>
        <p className="text-sm font-semibold text-slate-600">{city}, Uttar Pradesh</p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm space-y-1">
          <div>
            <strong>Drug License No:</strong> {drugLicenseNo}
          </div>
          <div>
            <strong>Registered Pharmacist:</strong> {pharmacistName} ({pharmacistRegNo})
          </div>
        </div>

        <div
          className="mx-auto w-60 h-60 p-3 bg-white border-2 border-slate-300 rounded-2xl flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />

        <div className="space-y-1">
          <p className="text-sm font-extrabold" style={{ color: primaryColor }}>
            Scan QR Code to View Weekly Stock, Drug License &amp; Pharmacist Info
          </p>
          <p className="text-xs font-mono font-bold text-slate-700 bg-slate-100 inline-block px-3 py-1 rounded-lg">
            {displayUrl}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-400">
          Powered by upmeds.in &bull; UP FSDA Digital Compliance Portal
        </div>
      </div>
    </div>
  );
}
