"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Globe, Palette, ShieldCheck } from "lucide-react";
import type { PlanType, ThemeTemplate } from "@/types/tenant";
import { PLAN_DEFAULTS, THEME_PRESETS } from "@/config/themes";

export function RegisterSubdomainForm() {
  const router = useRouter();
  const [planType, setPlanType] = useState<PlanType>("STANDARD_RETAIL");
  const [template, setTemplate] = useState<ThemeTemplate>("retail-modern");
  const [primaryColor, setPrimaryColor] = useState("#0f766e");
  const [accentColor, setAccentColor] = useState("#059669");
  const [surfaceMode, setSurfaceMode] = useState<"light" | "warm" | "clinical">("light");

  const [subdomain, setSubdomain] = useState("");
  const [storeName, setStoreName] = useState("");
  const [city, setCity] = useState("");
  const [drugLicenseNo, setDrugLicenseNo] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [pharmacistName, setPharmacistName] = useState("");
  const [pharmacistRegNo, setPharmacistRegNo] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [address, setAddress] = useState("");
  const [seoEnabled, setSeoEnabled] = useState(true);
  const [referralCode, setReferralCode] = useState("");
  const [refCheckMsg, setRefCheckMsg] = useState("");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function handlePlanChange(nextPlan: PlanType) {
    setPlanType(nextPlan);
    const d = PLAN_DEFAULTS[nextPlan];
    setTemplate(d.template);
    setPrimaryColor(d.primaryColor);
    setAccentColor(d.accentColor);
  }

  async function verifyReferral() {
    if (!referralCode.trim() && !contactPhone.trim()) {
      setRefCheckMsg("Enter a Referral Code or Mobile number to check.");
      return;
    }
    const params = new URLSearchParams();
    if (referralCode.trim()) params.set("code", referralCode.trim());
    if (contactPhone.trim()) params.set("phone", contactPhone.trim());
    const res = await fetch(`/api/marketing/referrals?${params.toString()}`);
    const data = await res.json();
    if (data.matched && data.referral) {
      setRefCheckMsg(
        `Verified Marketing Reference: ${data.referral.marketingMemberName} (${data.referral.referralCode})`
      );
      setReferralCode(data.referral.referralCode);
    } else {
      setRefCheckMsg("No referral match found for this code/phone.");
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "register_store",
          subdomain,
          storeName,
          city,
          drugLicenseNo,
          ownerName,
          pharmacistName,
          pharmacistRegNo,
          contactPhone,
          contactEmail: adminEmail,
          adminEmail,
          adminPassword,
          address,
          planType,
          template,
          primaryColor,
          accentColor,
          surfaceMode,
          seoEnabled,
          referralCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
        return;
      }
      router.push(data.redirectUrl || `/sites/${subdomain}/admin`);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const defaults = PLAN_DEFAULTS[planType];

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slatebrand">
            Register Your Medical Store or Hospital Subdomain
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Create your <code>storename.upmeds.in</code> portal + Store Admin login in 60 seconds.
          </p>
        </div>
        <div className="text-xs font-bold bg-brand-50 text-brand-800 border border-brand-100 px-3 py-1.5 rounded-xl">
          {defaults.oneTimeSetup} Setup &bull; {defaults.firstYearServerDomain} &bull; {defaults.renewalAmount} Renewal
        </div>
      </div>

      {/* Store & Subdomain Details */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
        <div>
          <label htmlFor="r-sub" className="block text-xs font-bold text-slate-700 mb-1">
            Desired Subdomain *
          </label>
          <div className="flex items-center">
            <input
              id="r-sub"
              type="text"
              required
              minLength={3}
              value={subdomain}
              onChange={(e) =>
                setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
              }
              placeholder="apnamedical"
              className="w-full px-3 py-2 rounded-l-xl border border-slate-300 text-sm outline-none focus:border-brand-600"
            />
            <span className="bg-slate-100 border border-l-0 border-slate-300 px-2.5 py-2 rounded-r-xl text-xs font-mono text-slate-600">
              .upmeds.in
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="r-name" className="block text-xs font-bold text-slate-700 mb-1">
            Store / Hospital Name *
          </label>
          <input
            id="r-name"
            type="text"
            required
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            placeholder="Apna Medical Store"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label htmlFor="r-plan" className="block text-xs font-bold text-slate-700 mb-1">
            Business Category / Plan *
          </label>
          <select
            id="r-plan"
            value={planType}
            onChange={(e) => handlePlanChange(e.target.value as PlanType)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="SMALL_RETAIL">Small Retail (₹3,500 – ₹4,000 Setup + ₹1,500 Server)</option>
            <option value="STANDARD_RETAIL">Standard Retail (₹10,000 Setup + ₹1,500 Server)</option>
            <option value="WHOLESALE_AGENCY">Wholesale Agency (₹15,000 Setup + ₹3,000 – ₹4,000 Server)</option>
            <option value="HOSPITAL_PHARMACY">Hospital Pharmacy (₹20,000 + ₹7,000 Setup)</option>
            <option value="DOCTOR_PORTFOLIO">Doctor Portfolio Website (₹6,000 – ₹10,000 Setup + ₹1,500 Server)</option>
          </select>
        </div>

        <div>
          <label htmlFor="r-city" className="block text-xs font-bold text-slate-700 mb-1">
            City *
          </label>
          <input
            id="r-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Lucknow"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label htmlFor="r-dl" className="block text-xs font-bold text-slate-700 mb-1">
            {planType === "DOCTOR_PORTFOLIO" ? "NMC / State Medical Reg No. *" : "Drug License No. *"}
          </label>
          <input
            id="r-dl"
            type="text"
            required
            value={drugLicenseNo}
            onChange={(e) => setDrugLicenseNo(e.target.value)}
            placeholder={planType === "DOCTOR_PORTFOLIO" ? "UPMC-44219" : "UP-LKO-20B-123456"}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label htmlFor="r-phone" className="block text-xs font-bold text-slate-700 mb-1">
            {planType === "DOCTOR_PORTFOLIO" ? "Clinic / Appointment Phone *" : "Mobile / WhatsApp *"}
          </label>
          <input
            id="r-phone"
            type="tel"
            required
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            placeholder="98XXXXXXXX"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label htmlFor="r-owner" className="block text-xs font-bold text-slate-700 mb-1">
            {planType === "DOCTOR_PORTFOLIO" ? "Doctor Full Name *" : "Owner / Proprietor Name *"}
          </label>
          <input
            id="r-owner"
            type="text"
            required
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder={planType === "DOCTOR_PORTFOLIO" ? "Dr. Arvind Mishra" : "Ramesh Sharma"}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label htmlFor="r-pharm" className="block text-xs font-bold text-slate-700 mb-1">
            {planType === "DOCTOR_PORTFOLIO" ? "Primary Specialty *" : "Registered Pharmacist Name *"}
          </label>
          <input
            id="r-pharm"
            type="text"
            required
            value={pharmacistName}
            onChange={(e) => setPharmacistName(e.target.value)}
            placeholder={planType === "DOCTOR_PORTFOLIO" ? "MD Internal Medicine" : "Ankit Verma"}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label htmlFor="r-reg" className="block text-xs font-bold text-slate-700 mb-1">
            {planType === "DOCTOR_PORTFOLIO" ? "Council Registration *" : "Pharmacist Reg No. *"}
          </label>
          <input
            id="r-reg"
            type="text"
            required
            value={pharmacistRegNo}
            onChange={(e) => setPharmacistRegNo(e.target.value)}
            placeholder={planType === "DOCTOR_PORTFOLIO" ? "UPMC-44219" : "UPPC-784512"}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="r-addr" className="block text-xs font-bold text-slate-700 mb-1">
          Shop / Hospital Address *
        </label>
        <input
          id="r-addr"
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Shop 12, Medicine Market, Aminabad, Lucknow"
          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
        />
      </div>

      {/* Theme Picker */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
          <Palette className="w-4 h-4 text-brand-700" />
          <span>Choose Your Website Theme &amp; Colors</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {THEME_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPrimaryColor(p.primaryColor);
                setAccentColor(p.accentColor);
                setSurfaceMode(p.surfaceMode);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                primaryColor === p.primaryColor
                  ? "border-slate-900 bg-white shadow-sm"
                  : "border-slate-200 bg-white/70"
              }`}
            >
              <span style={{ backgroundColor: p.primaryColor }} className="w-3.5 h-3.5 rounded-full" />
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Referral & Store Admin Login Setup */}
      <div className="grid sm:grid-cols-2 gap-4 bg-brand-50/60 border border-brand-100 rounded-2xl p-5">
        <div className="space-y-3">
          <div className="font-extrabold text-xs uppercase text-brand-800 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Create Store Admin Login (RBAC)</span>
          </div>
          <div>
            <label htmlFor="r-email" className="block text-xs font-bold text-slate-700 mb-1">
              Store Admin Email *
            </label>
            <input
              id="r-email"
              type="email"
              required
              autoComplete="email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              placeholder="owner@apnamedical.in"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>
          <div>
            <label htmlFor="r-pass" className="block text-xs font-bold text-slate-700 mb-1">
              Create Admin Password * (min 6 chars)
            </label>
            <input
              id="r-pass"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Create a secure password"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="font-extrabold text-xs uppercase text-emerald-800 flex items-center gap-1.5">
            <Globe className="w-4 h-4" />
            <span>Marketing Referral &amp; SEO Option</span>
          </div>
          <div>
            <label htmlFor="r-ref" className="block text-xs font-bold text-slate-700 mb-1">
              Marketing Referral Code (Optional)
            </label>
            <div className="flex gap-2">
              <input
                id="r-ref"
                type="text"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                placeholder="e.g. REF-RAHUL-01"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              />
              <button
                type="button"
                onClick={verifyReferral}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-2 rounded-xl shrink-0 cursor-pointer"
              >
                Verify
              </button>
            </div>
            {refCheckMsg && (
              <p className="text-[11px] font-semibold text-emerald-800 mt-1">{refCheckMsg}</p>
            )}
          </div>
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={seoEnabled}
              onChange={(e) => setSeoEnabled(e.target.checked)}
              className="w-4 h-4 accent-brand-700"
            />
            <span>Include Google SEO ({defaults.seoMaintenanceAnnual} renewal)</span>
          </label>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs font-bold text-rose-700">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold px-6 py-3 rounded-xl text-sm shadow transition cursor-pointer disabled:opacity-60"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{busy ? "Creating Subdomain..." : "Create Subdomain & Open Store Admin"}</span>
        </button>

        <Link href="/login" className="text-xs font-bold text-brand-700 hover:underline">
          Already registered? Sign In &rarr;
        </Link>
      </div>
    </form>
  );
}
