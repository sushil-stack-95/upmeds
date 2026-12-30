"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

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
}) {
  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 print:bg-white print:p-0">
      <div className="max-w-2xl mx-auto mb-6 flex items-center justify-between print:hidden">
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
