"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe,
  KeyRound,
  LogOut,
  Palette,
  Plus,
  Settings,
  ShieldCheck,
} from "lucide-react";
import type { PaymentRecord, PlanType, TenantStore, ThemeTemplate } from "@/types/tenant";
import type { MarketingVisit, PublicMarketingMember } from "@/types/marketing";
import { PLAN_DEFAULTS, THEME_PRESETS } from "@/config/themes";
import {
  MarketingTeamPanel,
  MarketingVisitsPanel,
} from "@/components/admin/MarketingAdminPanels";
import { PaymentsAdminPanel } from "@/components/admin/PaymentsAdminPanel";

type AdminSection = "subdomains" | "payments" | "marketing_team" | "marketing_visits";

const TEMPLATES: { id: ThemeTemplate; label: string }[] = [
  { id: "retail-classic", label: "Retail Classic (Compact Compliance)" },
  { id: "retail-modern", label: "Retail Modern (Gallery + Auto-SEO)" },
  { id: "wholesale-b2b", label: "Wholesale B2B (Stockist Catalog)" },
  { id: "hospital-care", label: "Hospital Care (OPD Doctors + PTR/PTC)" },
  { id: "doctor-portfolio", label: "Doctor Portfolio (Degrees, Clinics & Gallery)" },
];

export function SuperAdminConsole({
  initialStores,
  initialMembers,
  initialVisits,
  initialPayments,
  adminEmail,
}: {
  initialStores: TenantStore[];
  initialMembers: (PublicMarketingMember & { visitCount: number; convertedCount?: number })[];
  initialVisits: MarketingVisit[];
  initialPayments: PaymentRecord[];
  adminEmail: string;
}) {
  const router = useRouter();
  const [section, setSection] = useState<AdminSection>("subdomains");
  const [stores, setStores] = useState<TenantStore[]>(initialStores);
  const [members, setMembers] = useState(initialMembers);
  const [visits, setVisits] = useState(initialVisits);
  const [payments, setPayments] = useState<PaymentRecord[]>(initialPayments);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [pwdEditSub, setPwdEditSub] = useState<string | null>(null);
  const [newStorePwd, setNewStorePwd] = useState("");

  // Form state
  const [planType, setPlanType] = useState<PlanType>("STANDARD_RETAIL");
  const [template, setTemplate] = useState<ThemeTemplate>("retail-modern");
  const [primaryColor, setPrimaryColor] = useState("#0f766e");
  const [accentColor, setAccentColor] = useState("#059669");
  const [surfaceMode, setSurfaceMode] = useState<"light" | "warm" | "clinical">("light");
  const [subdomain, setSubdomain] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [storeName, setStoreName] = useState("");
  const [city, setCity] = useState("");
  const [drugLicenseNo, setDrugLicenseNo] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [pharmacistName, setPharmacistName] = useState("");
  const [pharmacistRegNo, setPharmacistRegNo] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [address, setAddress] = useState("");
  const [tagline, setTagline] = useState("");
  const [seoEnabled, setSeoEnabled] = useState(true);
  const [ecommerceEnabled, setEcommerceEnabled] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [referralCheckMsg, setReferralCheckMsg] = useState("");
  const [initialPaymentAmount, setInitialPaymentAmount] = useState("");
  const [initialTransactionRef, setInitialTransactionRef] = useState("");

  async function checkMarketingReference() {
    setReferralCheckMsg("Checking marketing reference...");
    const params = new URLSearchParams();
    if (referralCode.trim()) params.set("code", referralCode.trim());
    if (contactPhone.trim()) params.set("phone", contactPhone.trim());
    const res = await fetch(`/api/marketing/referrals?${params.toString()}`);
    const data = await res.json();
    if (data.matched && data.referral) {
      setReferralCheckMsg(
        `Matched Rep: ${data.referral.marketingMemberName} (${data.referral.referralCode})${
          data.matchedVisit ? ` • Visit matched for ${data.matchedVisit.shopName}` : ""
        }`
      );
    } else {
      setReferralCheckMsg("No matching marketing rep/visit found yet for this code or phone.");
    }
  }

  function handlePlanChange(nextPlan: PlanType) {
    setPlanType(nextPlan);
    const d = PLAN_DEFAULTS[nextPlan];
    setTemplate(d.template);
    setPrimaryColor(d.primaryColor);
    setAccentColor(d.accentColor);
  }

  async function handleCreateStore(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch("/api/tenants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subdomain,
          customDomain,
          storeName,
          city,
          drugLicenseNo,
          licenseHolderName: ownerName,
          ownerName,
          pharmacistName,
          pharmacistRegNo,
          contactPhone,
          contactEmail,
          address,
          tagline,
          planType,
          template,
          primaryColor,
          accentColor,
          surfaceMode,
          seoEnabled,
          ecommerceEnabled,
          referralCode,
          initialPaymentAmount: Number(initialPaymentAmount || 0),
          initialTransactionRef,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not create store.");
        return;
      }

      setStores((prev) => [data.store, ...prev]);
      if (Number(initialPaymentAmount || 0) > 0) {
        const payRes = await fetch(`/api/payments?subdomain=${encodeURIComponent(data.store.subdomain)}`);
        if (payRes.ok) {
          const payData = await payRes.json();
          if (Array.isArray(payData.payments) && payData.payments[0]) {
            setPayments((prev) => [payData.payments[0], ...prev]);
          }
        }
      }
      setSuccessMsg(
        `Created ${data.store.subdomain}.upmeds.in${
          data.store.referral
            ? ` (Linked to Marketing Ref: ${data.store.referral.marketingMemberName})`
            : ""
        }!`
      );
      setShowForm(false);
      setSubdomain("");
      setCustomDomain("");
      setStoreName("");
      setCity("");
      setDrugLicenseNo("");
      setOwnerName("");
      setPharmacistName("");
      setPharmacistRegNo("");
      setContactPhone("");
      setContactEmail("");
      setAddress("");
      setTagline("");
      setReferralCode("");
      setReferralCheckMsg("");
      setInitialPaymentAmount("");
      setInitialTransactionRef("");
    } catch {
      setErrorMsg("Network error while creating subdomain.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(store: TenantStore) {
    const nextStatus = store.billing.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
    const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        billing: { ...store.billing, status: nextStatus },
      }),
    });
    const data = await res.json();
    if (res.ok && data.store) {
      setStores((prev) => prev.map((s) => (s.id === store.id ? data.store : s)));
    }
  }

  async function toggleEcommerce(store: TenantStore) {
    const nextEnabled = !Boolean(store.billing.ecommerceEnabled);
    setErrorMsg("");
    setSuccessMsg("");
    const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        billing: { ...store.billing, ecommerceEnabled: nextEnabled },
      }),
    });
    const data = await res.json();
    if (res.ok && data.store) {
      setStores((prev) => prev.map((s) => (s.id === store.id ? data.store : s)));
      setSuccessMsg(
        `Online E-Commerce Orders ${nextEnabled ? "ENABLED" : "DISABLED"} for ${store.subdomain}.upmeds.in`
      );
    } else {
      setErrorMsg(data.error || "Could not update e-commerce permission.");
    }
  }

  async function resetStorePassword(sub: string) {
    if (newStorePwd.length < 6) {
      setErrorMsg("Store password must be at least 6 characters.");
      return;
    }
    const res = await fetch(`/api/tenants/${encodeURIComponent(sub)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newAdminPassword: newStorePwd }),
    });
    const data = await res.json();
    if (!res.ok) {
      setErrorMsg(data.error || "Could not update store password.");
      return;
    }
    setPwdEditSub(null);
    setNewStorePwd("");
    setSuccessMsg(`Updated Store Admin password for ${sub}.upmeds.in`);
  }

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/login");
    router.refresh();
  }

  const planDefaults = PLAN_DEFAULTS[planType];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-slatebrand text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-brand-700 flex items-center justify-center font-extrabold shrink-0">
              <Building2 className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h1 className="font-extrabold text-sm sm:text-base truncate">
                upmeds.in — Super Admin Console
              </h1>
              <div className="text-[11px] text-slate-400">
                SUPER_ADMIN ({adminEmail}) &bull; Subdomains, Payments &amp; Marketing CRM
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/marketing"
              className="text-xs font-bold px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
            >
              Field Rep Login
            </Link>
            <Link
              href="/"
              className="text-xs font-bold px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
            >
              Main Portal
            </Link>
            <button
              type="button"
              onClick={() => {
                setSection("subdomains");
                setShowForm((v) => (section === "subdomains" ? !v : true));
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{showForm && section === "subdomains" ? "Close Form" : "Add New Subdomain"}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSection("subdomains")}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              section === "subdomains"
                ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            Subdomains &amp; Themes ({stores.length})
          </button>
          <button
            type="button"
            onClick={() => setSection("payments")}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              section === "payments"
                ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            Payments History ({payments.length})
          </button>
          <button
            type="button"
            onClick={() => setSection("marketing_team")}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              section === "marketing_team"
                ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            Marketing Team &amp; Passwords ({members.length})
          </button>
          <button
            type="button"
            onClick={() => setSection("marketing_visits")}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              section === "marketing_visits"
                ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            Daily Customer Visits ({visits.length})
          </button>
        </div>

        {section === "payments" && (
          <PaymentsAdminPanel
            stores={stores}
            payments={payments}
            setPayments={setPayments}
          />
        )}

        {section === "marketing_team" && (
          <MarketingTeamPanel members={members} setMembers={setMembers} />
        )}

        {section === "marketing_visits" && (
          <MarketingVisitsPanel
            members={members}
            visits={visits}
            setVisits={setVisits}
          />
        )}

        {section === "subdomains" && (
          <>
        {successMsg && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Create Subdomain Form */}
        {showForm && (
          <form
            onSubmit={handleCreateStore}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Provision New Customer Subdomain &amp; Custom Theme
                </h2>
                <p className="text-xs text-slate-500">
                  Automatically connects to wildcard *.upmeds.in router with isolated data &amp; theme.
                </p>
              </div>
              <div className="text-xs bg-brand-50 border border-brand-100 text-brand-800 px-3 py-1.5 rounded-xl font-bold">
                Setup: {planDefaults.oneTimeSetup} &bull; 1st Yr Server: {planDefaults.firstYearServerDomain} &bull; Renewal: {planDefaults.renewalAmount}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subdomain *</label>
                <div className="flex items-center">
                  <input
                    type="text"
                    required
                    value={subdomain}
                    onChange={(e) => setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                    placeholder="apnamedical"
                    className="w-full px-3 py-2 rounded-l-xl border border-slate-300 text-sm outline-none focus:border-brand-600"
                  />
                  <span className="bg-slate-100 border border-l-0 border-slate-300 px-2.5 py-2 rounded-r-xl text-xs font-mono text-slate-600">
                    .upmeds.in
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Store / Hospital Name *</label>
                <input
                  type="text"
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="Apna Medical Store"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Plan Category *</label>
                <select
                  value={planType}
                  onChange={(e) => handlePlanChange(e.target.value as PlanType)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="SMALL_RETAIL">Small Retail (₹3,500 – ₹4,000 + ₹1,500 Server)</option>
                  <option value="STANDARD_RETAIL">Standard Retail (₹10,000 Setup + ₹1,500 Server)</option>
                  <option value="WHOLESALE_AGENCY">Wholesale Agency (₹15,000 Setup + ₹3,000 – ₹4,000 Server)</option>
                  <option value="HOSPITAL_PHARMACY">Hospital Pharmacy (₹20,000 + ₹7,000 + Backend Server)</option>
                  <option value="DOCTOR_PORTFOLIO">Doctor Portfolio Website (₹6,000 – ₹10,000 + ₹1,500 Server)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Lucknow"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Drug License No *</label>
                <input
                  type="text"
                  required
                  value={drugLicenseNo}
                  onChange={(e) => setDrugLicenseNo(e.target.value)}
                  placeholder="UP-LKO-20B-000123"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Custom Domain (Optional)</label>
                <input
                  type="text"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  placeholder="www.apnamedical.in"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Owner Name *</label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Ramesh Sharma"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pharmacist Name *</label>
                <input
                  type="text"
                  required
                  value={pharmacistName}
                  onChange={(e) => setPharmacistName(e.target.value)}
                  placeholder="Ankit Verma"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pharmacist Reg No *</label>
                <input
                  type="text"
                  required
                  value={pharmacistRegNo}
                  onChange={(e) => setPharmacistRegNo(e.target.value)}
                  placeholder="UPPC-123456"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mobile / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="store@example.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Shop Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Shop 4, Main Market, Lucknow"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            {/* Per-Store Theme Designer */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
                <Palette className="w-4 h-4 text-brand-700" />
                <span>Assign Unique Theme &amp; Layout Template</span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Layout Template</label>
                  <select
                    value={template}
                    onChange={(e) => setTemplate(e.target.value as ThemeTemplate)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    {TEMPLATES.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Primary Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-10 h-9 rounded border border-slate-300 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Accent Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="w-10 h-9 rounded border border-slate-300 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Color Presets</label>
                  <div className="flex flex-wrap gap-1.5">
                    {THEME_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setPrimaryColor(preset.primaryColor);
                          setAccentColor(preset.accentColor);
                          setSurfaceMode(preset.surfaceMode);
                        }}
                        title={preset.name}
                        style={{ backgroundColor: preset.primaryColor }}
                        className="w-7 h-7 rounded-lg border-2 border-white shadow cursor-pointer"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 items-center">
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Custom Hero Tagline (Optional)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                />
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={seoEnabled}
                    onChange={(e) => setSeoEnabled(e.target.checked)}
                    className="w-4 h-4 accent-brand-700"
                  />
                  <span>Enable SEO Package ({planDefaults.seoMaintenanceAnnual} renewal)</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ecommerceEnabled}
                    onChange={(e) => setEcommerceEnabled(e.target.checked)}
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <span>Enable Optional E-Commerce &amp; Online Orders (WhatsApp + Custom Gateway)</span>
                </label>
              </div>
            </div>

            {/* Marketing Referral Check + Starting Payment */}
            <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-5 space-y-3 text-xs">
              <div className="font-extrabold text-sm text-emerald-950">
                Marketing Reference Auto-Link &amp; Starting Payment (Optional)
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Marketing Referral Code / Rep
                  </label>
                  <select
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="">Auto-detect by Customer Phone</option>
                    {members.map((m) => (
                      <option key={m.id} value={m.referralCode}>
                        {m.name} ({m.referralCode})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={checkMarketingReference}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-2 rounded-xl cursor-pointer"
                  >
                    Check Marketing Reference
                  </button>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Initial Starting Payment (₹)
                  </label>
                  <input
                    type="number"
                    value={initialPaymentAmount}
                    onChange={(e) => setInitialPaymentAmount(e.target.value)}
                    placeholder="e.g. 11500 or 27000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    UTR / Transaction Ref
                  </label>
                  <input
                    type="text"
                    value={initialTransactionRef}
                    onChange={(e) => setInitialTransactionRef(e.target.value)}
                    placeholder="UPI-123456"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  />
                </div>
              </div>
              {referralCheckMsg && (
                <div className="font-semibold text-emerald-900">{referralCheckMsg}</div>
              )}
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-bold text-rose-700">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="bg-brand-700 hover:bg-brand-800 text-white font-bold px-6 py-3 rounded-xl text-sm shadow transition cursor-pointer disabled:opacity-60"
            >
              {saving ? "Provisioning Subdomain..." : "Launch Subdomain & Save Theme"}
            </button>
          </form>
        )}

        {/* Active Subdomains Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">
                Active Subdomain Portals ({stores.length})
              </h1>
              <p className="text-xs text-slate-500">
                Each subdomain runs inside the same app with its own layout template, colors, and isolated data.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 bg-brand-50 px-3 py-1 rounded-full">
              <Globe className="w-3.5 h-3.5" />
              Wildcard *.upmeds.in Ready
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3">Store &amp; Subdomain</th>
                  <th className="px-5 py-3">Template &amp; Theme</th>
                  <th className="px-5 py-3">Plan &amp; 1st Yr Server / Domain</th>
                  <th className="px-5 py-3">Renewal &amp; SEO</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stores.map((store) => (
                  <tr key={store.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900">{store.storeName}</div>
                      <div className="text-xs font-mono text-brand-700">
                        {store.subdomain}.upmeds.in
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {store.city} &bull; DL: {store.drugLicenseNo}
                      </div>
                      {store.referral && (
                        <div className="text-[11px] font-semibold text-emerald-700 mt-0.5">
                          Ref: {store.referral.marketingMemberName} ({store.referral.referralCode})
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="inline-flex items-center gap-1.5 font-semibold text-xs">
                        <span
                          style={{ backgroundColor: store.theme.primaryColor }}
                          className="w-3.5 h-3.5 rounded-full border border-slate-300"
                        />
                        <span
                          style={{ backgroundColor: store.theme.accentColor }}
                          className="w-3.5 h-3.5 rounded-full border border-slate-300"
                        />
                        <span>{store.theme.template}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {store.brands.length} Brands &bull; {store.newArrivals.length} Auto-SEO
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <div className="font-bold text-slate-900">{store.billing.oneTimeSetup} Setup</div>
                      <div className="text-slate-600">{store.billing.firstYearServerDomain}</div>
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <div className="font-bold text-brand-700">{store.billing.renewalAmount}</div>
                      <div className="text-[11px] text-slate-500">
                        SEO: {store.billing.seoEnabled ? store.billing.seoMaintenanceAnnual : "Off"}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-col items-start gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleStatus(store)}
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full cursor-pointer ${
                            store.billing.status === "ACTIVE"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-rose-50 text-rose-700 border border-rose-200"
                          }`}
                        >
                          {store.billing.status}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleEcommerce(store)}
                          title="Click to allow or lock Online Order & E-Commerce for this store"
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full cursor-pointer ${
                            store.billing.ecommerceEnabled
                              ? "bg-brand-50 text-brand-800 border border-brand-200"
                              : "bg-slate-100 text-slate-600 border border-slate-200"
                          }`}
                        >
                          E-Com: {store.billing.ecommerceEnabled ? "ON" : "OFF"}
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/sites/${store.subdomain}`}
                          className="inline-flex items-center gap-1 text-xs font-bold bg-brand-700 hover:bg-brand-800 text-white px-2.5 py-1.5 rounded-lg"
                        >
                          <span>View Site</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                        {store.billing.ecommerceEnabled && (
                          <Link
                            href={`/sites/${store.subdomain}/shop`}
                            className="inline-flex items-center gap-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1.5 rounded-lg"
                          >
                            <span>Shop</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        )}
                        <Link
                          href={`/sites/${store.subdomain}/admin`}
                          className="inline-flex items-center gap-1 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-2.5 py-1.5 rounded-lg"
                        >
                          <Settings className="w-3 h-3" />
                          <span>Admin</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setPwdEditSub(pwdEditSub === store.subdomain ? null : store.subdomain);
                            setNewStorePwd("");
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-2.5 py-1.5 rounded-lg cursor-pointer"
                        >
                          <KeyRound className="w-3 h-3" />
                          <span>Password</span>
                        </button>
                      </div>
                      {pwdEditSub === store.subdomain && (
                        <div className="mt-2 flex items-center gap-1.5">
                          <input
                            type="password"
                            value={newStorePwd}
                            onChange={(e) => setNewStorePwd(e.target.value)}
                            placeholder="New pwd (6+ chars)"
                            className="px-2 py-1 rounded-lg border border-slate-300 text-xs w-36"
                          />
                          <button
                            type="button"
                            onClick={() => resetStorePassword(store.subdomain)}
                            className="bg-brand-700 text-white font-bold px-2.5 py-1 rounded-lg text-xs cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-5 flex items-start gap-3 text-xs text-slate-700">
          <ShieldCheck className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" />
          <div>
            <strong>How Multi-Subdomain Works in Production:</strong> Point <code>*.upmeds.in</code> wildcard DNS to your server/Vercel deployment. Incoming requests to <code>storename.upmeds.in</code> are automatically rewritten by <code>src/middleware.ts</code> to <code>/sites/storename</code> while keeping the store&apos;s subdomain in the browser URL bar.
          </div>
        </div>
          </>
        )}
      </main>
    </div>
  );
}
