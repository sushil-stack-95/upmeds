"use client";

import React, { useEffect, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { copy } from "@/data/translations";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import type { BusinessTypeOption } from "@/data/pricing";

const businessTypeOptions: { value: BusinessTypeOption; labelEn: string; labelHi: string }[] = [
  { value: "Small Retail Store", labelEn: "Small Retail Store (₹3,500 – ₹4,000 Setup)", labelHi: "छोटा रिटेल स्टोर (₹3,500 – ₹4,000 सेटअप)" },
  { value: "Standard Retail Pharmacy", labelEn: "Standard Retail Pharmacy (₹10,000 Setup + ₹1,500 Server)", labelHi: "स्टैंडर्ड रिटेल फार्मेसी (₹10,000 सेटअप + ₹1,500 सर्वर)" },
  { value: "Wholesale Agency / Distributor", labelEn: "Wholesale Agency / Distributor (₹15,000 Setup)", labelHi: "होलसेल एजेंसी / डिस्ट्रीब्यूटर (₹15,000 सेटअप)" },
  { value: "Hospital Pharmacy", labelEn: "Hospital Pharmacy (₹20,000 + ₹7,000 Setup)", labelHi: "अस्पताल फार्मेसी (₹20,000 + ₹7,000 सेटअप)" },
  { value: "Doctor Portfolio Website", labelEn: "Doctor Portfolio Website (₹1,500 – ₹2,500 Setup + ₹1,000/yr)", labelHi: "डॉक्टर पोर्टफोलियो वेबसाइट (₹1,500 – ₹2,500 सेटअप + ₹1,000/वर्ष)" },
];

export function ContactForm() {
  const { lang, selectedPlan, setSelectedPlan, includeSeo, setIncludeSeo } = useAppContext();
  const t = copy[lang];

  const [name, setName] = useState("");
  const [storeName, setStoreName] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWaLink, setSubmittedWaLink] = useState<string | null>(null);

  useEffect(() => {
    setSubmittedWaLink(null);
  }, [selectedPlan]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          storeName,
          mobile,
          businessType: selectedPlan,
          includeSeo,
          message,
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit inquiry. Please try WhatsApp directly.");
        return;
      }

      const waSummary = `Hi upmeds.in, I submitted an inquiry:\nName: ${name}\nStore/Hospital: ${storeName}\nMobile: ${mobile}\nPlan: ${selectedPlan}\nSEO Add-on: ${includeSeo ? "Yes" : "No"}${message ? `\nNote: ${message}` : ""}`;
      setSubmittedWaLink(getWhatsAppUrl(waSummary));
      setName("");
      setStoreName("");
      setMobile("");
      setMessage("");
    } catch {
      setErrorMsg(
        lang === "hi"
          ? "नेटवर्क त्रुटि। कृपया सीधे WhatsApp पर संपर्क करें।"
          : "Network error. Please reach out directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20 bg-slatebrand text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-100 bg-brand-900/80 border border-brand-700 px-3 py-1 rounded-full">
            {t.cTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">{t.cTitle}</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{t.cDesc}</p>

          <div className="space-y-3 pt-2">
            <a
              href={getWhatsAppUrl("Hi, I want to build my UP FSDA compliant website on upmeds.in")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 p-4 rounded-xl transition font-bold text-sm"
            >
              <span className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <div>{t.cWaLabel}</div>
                <div className="text-xs font-normal text-emerald-100">{siteConfig.supportPhone}</div>
              </div>
            </a>

            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 p-4 rounded-xl transition font-bold text-sm"
            >
              <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <div>{t.cEmailLabel}</div>
                <div className="text-xs font-normal text-slate-300">{siteConfig.contactEmail}</div>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="bg-white text-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.formName}
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.formNamePh}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none text-sm"
                />
              </div>
              <div>
                <label htmlFor="lead-store" className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.formStore}
                </label>
                <input
                  id="lead-store"
                  type="text"
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder={t.formStorePh}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-mobile" className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.formMobile}
                </label>
                <input
                  id="lead-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  pattern="[0-9+\-\s]{10,15}"
                  title="Enter a valid 10-digit mobile or WhatsApp number"
                  placeholder={t.formMobilePh}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none text-sm"
                />
              </div>
              <div>
                <label htmlFor="lead-type" className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.formType}
                </label>
                <select
                  id="lead-type"
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value as BusinessTypeOption)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none text-sm bg-white"
                >
                  {businessTypeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {lang === "hi" ? opt.labelHi : opt.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSeo}
                onChange={(e) => setIncludeSeo(e.target.checked)}
                className="w-4 h-4 accent-brand-700 rounded"
              />
              <span>{t.formSeoCheck}</span>
            </label>

            <div>
              <label htmlFor="lead-message" className="block text-xs font-bold text-slate-700 mb-1.5">
                {t.formMsg}
              </label>
              <textarea
                id="lead-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.formMsgPh}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 outline-none text-sm"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-800">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-700 hover:bg-brand-800 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm sm:text-base cursor-pointer"
            >
              {submitting ? t.formSubmitting : t.formSubmit}
            </button>

            {submittedWaLink && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900 space-y-2">
                <p className="font-bold">{t.formOkTitle}</p>
                <p className="text-xs">{t.formOkDesc}</p>
                <a
                  href={submittedWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.formOkWaBtn}
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
