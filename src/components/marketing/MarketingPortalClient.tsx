"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Camera,
  CheckCircle2,
  ClipboardList,
  Copy,
  Download,
  ExternalLink,
  LogOut,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  UserPlus,
} from "lucide-react";
import type {
  MarketingVisit,
  PublicMarketingMember,
  VisitFollowUpStatus,
} from "@/types/marketing";

export interface ReferredStoreItem {
  id: string;
  subdomain: string;
  storeName: string;
  city: string;
  planType: string;
  status: string;
  linkedAt: string;
}

export function MarketingPortalClient({
  initialMember,
  initialVisits,
  initialReferrals,
  isMobileApp = false,
}: {
  initialMember: PublicMarketingMember | null;
  initialVisits: MarketingVisit[];
  initialReferrals: ReferredStoreItem[];
  isMobileApp?: boolean;
}) {
  const [member, setMember] = useState<PublicMarketingMember | null>(initialMember);
  const [visits, setVisits] = useState<MarketingVisit[]>(initialVisits);
  const [referrals, setReferrals] = useState<ReferredStoreItem[]>(initialReferrals);
  const [appTab, setAppTab] = useState<"add" | "visits" | "referrals" | "settings">("add");
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Login state
  const [loginId, setLoginId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  // Visit entry form state
  const todayStr = new Date().toISOString().slice(0, 10);
  const [visitDate, setVisitDate] = useState(todayStr);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shopName, setShopName] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [followUpStatus, setFollowUpStatus] = useState<VisitFollowUpStatus>("NEW");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");

  // Filter state
  const [dateFilter, setDateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  async function loadMyData() {
    const [vRes, rRes] = await Promise.all([
      fetch("/api/marketing/visits?mine=true"),
      fetch("/api/marketing/referrals?mine=true"),
    ]);
    if (vRes.ok) {
      const data = await vRes.json();
      setVisits(data.visits || []);
    }
    if (rRes.ok) {
      const rData = await rRes.json();
      setReferrals(rData.stores || []);
    }
  }

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const payload =
        authTab === "register"
          ? {
              mode: "register",
              name: regName,
              email: regEmail,
              phone: regPhone,
              password: regPassword,
            }
          : {
              mode: "login",
              identifier: loginId,
              password: loginPassword,
            };

      const res = await fetch("/api/marketing/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }

      setMember(data.member);
      setSuccess(
        authTab === "register"
          ? "Marketing account registered & saved to Marketing Team table!"
          : `Welcome back, ${data.member.name}!`
      );
      await loadMyData();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/marketing/auth", { method: "DELETE" });
    setMember(null);
    setVisits([]);
    setReferrals([]);
    setSuccess("");
  }

  function copyReferralCode() {
    if (!member) return;
    navigator.clipboard?.writeText(member.referralCode);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 1800);
  }

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoFile(file);
    setPhotoPreview(file ? URL.createObjectURL(file) : "");
  }

  async function handleAddVisit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const formData = new FormData();
      formData.append("visitDate", visitDate);
      formData.append("customerName", customerName);
      formData.append("customerPhone", customerPhone);
      formData.append("customerEmail", customerEmail);
      formData.append("shopName", shopName);
      formData.append("shopAddress", shopAddress);
      formData.append("notes", notes);
      formData.append("followUpStatus", followUpStatus);
      if (photoFile) {
        formData.append("shopPhoto", photoFile);
      }

      const res = await fetch("/api/marketing/visits", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save customer visit.");
        return;
      }

      setVisits((prev) => [data.visit, ...prev]);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setShopName("");
      setShopAddress("");
      setNotes("");
      setFollowUpStatus("NEW");
      setPhotoFile(null);
      if (photoPreview) URL.revokeObjectURL(photoPreview);
      setPhotoPreview("");
      setSuccess("Daily customer visit saved with your Marketing Team reference!");
    } catch {
      setError("Network error while saving visit.");
    } finally {
      setBusy(false);
    }
  }

  const filteredVisits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visits.filter((v) => {
      if (dateFilter && v.visitDate !== dateFilter) return false;
      if (!q) return true;
      return (
        v.customerName.toLowerCase().includes(q) ||
        v.customerPhone.toLowerCase().includes(q) ||
        v.shopName.toLowerCase().includes(q) ||
        v.shopAddress.toLowerCase().includes(q) ||
        v.notes.toLowerCase().includes(q)
      );
    });
  }, [visits, dateFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-40 bg-slatebrand text-white border-b border-slate-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 min-h-14 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-brand-700 flex items-center justify-center font-extrabold shrink-0">
              <ClipboardList className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h1 className="font-extrabold text-sm sm:text-base truncate">
                {isMobileApp ? "upmeds Field App" : "upmeds.in — Field Marketing & Daily Visits"}
              </h1>
              <div className="text-[11px] text-slate-400 truncate">
                {isMobileApp && member
                  ? `${member.name} • Ref: ${member.referralCode}`
                  : "Daily Shop Search, Customer Info, Dukan Photo & Reference Tracking"}
              </div>
            </div>
          </div>

          {!isMobileApp && (
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/downloads/upmeds-marketing-field.apk"
                download="upmeds-marketing-field.apk"
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Android APK</span>
              </a>
              <Link
                href="/"
                className="text-xs font-bold px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
              >
                Main Site
              </Link>
              {member && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      <main
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5 ${
          isMobileApp && member ? "pb-24" : "py-8 space-y-6"
        }`}
      >
        {!isMobileApp && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-emerald-950">
              <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4" />
              </span>
              <div>
                <div className="font-extrabold">upmeds Field App (.APK) — Android Mobile Installer</div>
                <div className="text-xs text-emerald-800">
                  Marketing team ke phone par install karein — live Shop Photo camera capture aur daily customer visit entry ke liye.
                </div>
              </div>
            </div>
            <a
              href="/downloads/upmeds-marketing-field.apk"
              download="upmeds-marketing-field.apk"
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition"
            >
              <Download className="w-4 h-4" />
              <span>Download APK (v1.1.0)</span>
            </a>
          </div>
        )}
        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs sm:text-sm font-semibold text-rose-800">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs sm:text-sm font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {!member ? (
          <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setAuthTab("login");
                  setError("");
                }}
                className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  authTab === "login"
                    ? "bg-brand-700 text-white shadow-sm"
                    : "text-slate-600"
                }`}
              >
                Marketing Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab("register");
                  setError("");
                }}
                className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  authTab === "register"
                    ? "bg-brand-700 text-white shadow-sm"
                    : "text-slate-600"
                }`}
              >
                New Rep Register
              </button>
            </div>

            <form key={authTab} onSubmit={handleAuth} className="space-y-4">
              {authTab === "register" ? (
                <>
                  <div>
                    <label htmlFor="reg-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Marketing Rep Name *
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Rahul Srivastava"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="rahul@upmeds.in"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-phone" className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-pass" className="block text-xs font-bold text-slate-700 mb-1">
                      Create Password * (min 6 chars)
                    </label>
                    <input
                      id="reg-pass"
                      type="password"
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full inline-flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold py-3 rounded-xl text-sm cursor-pointer disabled:opacity-60"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{busy ? "Registering..." : "Register & Start Logging Visits"}</span>
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <label htmlFor="login-id" className="block text-xs font-bold text-slate-700 mb-1">
                      Email or Phone Number *
                    </label>
                    <input
                      id="login-id"
                      type="text"
                      required
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      placeholder="rahul.field@upmeds.in or 9839044556"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="login-pass" className="block text-xs font-bold text-slate-700 mb-1">
                      Password *
                    </label>
                    <input
                      id="login-pass"
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full bg-brand-700 hover:bg-brand-800 text-white font-bold py-3 rounded-xl text-sm cursor-pointer disabled:opacity-60"
                  >
                    {busy ? "Signing In..." : "Login to Marketing Portal"}
                  </button>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] text-slate-600">
                    <strong>Demo Rep Login:</strong> <code>rahul.field@upmeds.in</code> &bull;{" "}
                    <code>Field@123</code> (Admin can update any rep&apos;s password from{" "}
                    <Link href="/super-admin" className="text-brand-700 underline font-semibold">
                      Super Admin
                    </Link>
                    )
                  </div>
                </>
              )}
            </form>
          </div>
        ) : (
          <>
            {/* Rep Identity & Referral Code Strip */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div>
                <div className="text-xs font-bold text-brand-700 uppercase">
                  Field Marketing App &bull; {member.name}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {member.phone} &bull; {member.email}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={copyReferralCode}
                  className="inline-flex items-center gap-1.5 font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl cursor-pointer"
                >
                  <span>Ref: {member.referralCode}</span>
                  <Copy className="w-3.5 h-3.5" />
                  {copiedRef && <span className="text-[10px]">Copied!</span>}
                </button>
                <span className="font-bold bg-brand-50 text-brand-800 border border-brand-100 px-3 py-1.5 rounded-xl">
                  {visits.length} Visits &bull; {referrals.length} Converted
                </span>
              </div>
            </div>

            {/* App Tab Bar (Hidden in Mobile App mode where sticky bottom nav is shown) */}
            {!isMobileApp && (
              <div className="grid grid-cols-3 gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
                <button
                  type="button"
                  onClick={() => setAppTab("add")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                    appTab === "add"
                      ? "bg-brand-700 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Visit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAppTab("visits")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                    appTab === "visits"
                      ? "bg-brand-700 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <ClipboardList className="w-4 h-4" />
                  <span>Visits ({visits.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAppTab("referrals")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                    appTab === "referrals"
                      ? "bg-brand-700 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>Referrals ({referrals.length})</span>
                </button>
              </div>
            )}

            {/* Daily Customer Visit Form */}
            {appTab === "add" && (
            <form
              onSubmit={handleAddVisit}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Add Daily Customer / Dukan Visit
                </h2>
                <span className="text-xs text-slate-500">
                  Auto-linked to Reference: <strong>{member.name}</strong>
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div>
                  <label htmlFor="v-date" className="block text-xs font-bold text-slate-700 mb-1">
                    Visit Date *
                  </label>
                  <input
                    id="v-date"
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="v-cname" className="block text-xs font-bold text-slate-700 mb-1">
                    Customer Name *
                  </label>
                  <input
                    id="v-cname"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Mahesh Gupta"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="v-cphone" className="block text-xs font-bold text-slate-700 mb-1">
                    Customer Phone Number *
                  </label>
                  <input
                    id="v-cphone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="94150XXXXX"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="v-cemail" className="block text-xs font-bold text-slate-700 mb-1">
                    Customer Email (Optional)
                  </label>
                  <input
                    id="v-cemail"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="store@example.com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="v-shop" className="block text-xs font-bold text-slate-700 mb-1">
                    Dukan / Store / Hospital Name *
                  </label>
                  <input
                    id="v-shop"
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="Gupta Medical Hall"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="v-status" className="block text-xs font-bold text-slate-700 mb-1">
                    Follow-Up Status
                  </label>
                  <select
                    id="v-status"
                    value={followUpStatus}
                    onChange={(e) => setFollowUpStatus(e.target.value as VisitFollowUpStatus)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="NEW">New Visit</option>
                    <option value="FOLLOW_UP">Needs Follow-Up</option>
                    <option value="DEMO_SENT">Demo Sent</option>
                    <option value="CONVERTED">Converted / Paid</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <label htmlFor="v-addr" className="block text-xs font-bold text-slate-700 mb-1">
                    Dukan Address *
                  </label>
                  <input
                    id="v-addr"
                    type="text"
                    required
                    value={shopAddress}
                    onChange={(e) => setShopAddress(e.target.value)}
                    placeholder="Shop 12, Chowk Market, Lucknow"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="v-photo" className="block text-xs font-bold text-slate-700 mb-1">
                    Dukan Photo (Shop Front / Board)
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold cursor-pointer">
                      <Camera className="w-4 h-4 text-brand-700" />
                      <span>{photoFile ? photoFile.name : "Upload / Capture Photo"}</span>
                      <input
                        id="v-photo"
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                    </label>
                    {photoPreview && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photoPreview}
                        alt="Shop preview"
                        className="w-11 h-11 rounded-lg object-cover border border-slate-300"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="v-notes" className="block text-xs font-bold text-slate-700 mb-1">
                  Additional Details / Notes (Plan discussed, callback time, SEO interest, etc.)
                </label>
                <textarea
                  id="v-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write any additional notes for future follow-up..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold px-6 py-3 rounded-xl text-sm shadow cursor-pointer disabled:opacity-60"
              >
                <Plus className="w-4 h-4" />
                <span>{busy ? "Saving Visit..." : "Save Daily Visit Record"}</span>
              </button>
            </form>
            )}

            {/* Rep's Daily Visits Table */}
            {appTab === "visits" && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-extrabold text-slate-900 text-base">
                  My Daily Customer Visits ({filteredVisits.length})
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    aria-label="Filter by visit date"
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                  />
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search shop, phone, note..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Customer Info</th>
                      <th className="px-4 py-3">Dukan &amp; Address</th>
                      <th className="px-4 py-3">Dukan Photo</th>
                      <th className="px-4 py-3">Notes &amp; Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredVisits.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                          No visits logged for this filter yet.
                        </td>
                      </tr>
                    ) : (
                      filteredVisits.map((v) => (
                        <tr key={v.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 font-mono whitespace-nowrap">{v.visitDate}</td>
                          <td className="px-4 py-3">
                            <div className="font-bold text-slate-900">{v.customerName}</div>
                            <a
                              href={`tel:${v.customerPhone}`}
                              className="inline-flex items-center gap-1 text-brand-700 font-semibold"
                            >
                              <Phone className="w-3 h-3" />
                              <span>{v.customerPhone}</span>
                            </a>
                            {v.customerEmail && (
                              <div className="text-[11px] text-slate-500">{v.customerEmail}</div>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-bold text-slate-900">{v.shopName}</div>
                            <div className="text-slate-600 max-w-xs">{v.shopAddress}</div>
                          </td>
                          <td className="px-4 py-3">
                            {v.shopPhotoUrl ? (
                              <a href={v.shopPhotoUrl} target="_blank" rel="noopener noreferrer">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={v.shopPhotoUrl}
                                  alt={v.shopName}
                                  className="w-14 h-14 rounded-lg object-cover border border-slate-200"
                                />
                              </a>
                            ) : (
                              <span className="text-slate-400">No photo</span>
                            )}
                          </td>
                          <td className="px-4 py-3 max-w-xs">
                            <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-800 border border-brand-100 mb-1">
                              {v.followUpStatus}
                            </span>
                            <p className="text-slate-600 whitespace-pre-wrap">{v.notes || "—"}</p>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            )}

            {/* Rep's Converted Pharmacies / Referrals */}
            {appTab === "referrals" && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div>
                  <h2 className="font-extrabold text-slate-900 text-base">
                    My Converted Pharmacies &amp; Hospitals ({referrals.length})
                  </h2>
                  <p className="text-xs text-slate-500">
                    When a pharmacy/hospital registers using your Referral Code ({member.referralCode}) or matching visit phone, it automatically appears here.
                  </p>
                </div>

                {referrals.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">
                    No pharmacies registered under your referral yet. Share your code <strong>{member.referralCode}</strong> or log visits with accurate customer phone numbers.
                  </p>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {referrals.map((refStore) => (
                      <div
                        key={refStore.id}
                        className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3 bg-slate-50"
                      >
                        <div>
                          <div className="font-bold text-slate-900 text-sm">{refStore.storeName}</div>
                          <div className="text-xs font-mono text-brand-700">
                            {refStore.subdomain}.upmeds.in
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {refStore.city} &bull; {refStore.planType} &bull; {refStore.status}
                          </div>
                        </div>
                        <Link
                          href={`/sites/${refStore.subdomain}`}
                          className="inline-flex items-center gap-1 text-xs font-bold bg-brand-700 text-white px-3 py-1.5 rounded-lg shrink-0"
                        >
                          <span>View</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab (Account Details + Safe Logout Option) */}
            {appTab === "settings" && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5 max-w-xl mx-auto">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <span className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <Settings className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Account &amp; App Settings
                    </h2>
                    <p className="text-xs text-slate-500">
                      upmeds Field App &bull; Persistent Session
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-semibold">Marketing Rep Name</span>
                    <span className="font-bold text-slate-900">{member.name}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-semibold">Phone</span>
                    <span className="font-mono font-bold text-slate-900">{member.phone}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 font-semibold">Email</span>
                    <span className="font-mono text-slate-800">{member.email}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2 pt-1 border-t border-slate-200">
                    <span className="text-slate-500 font-semibold">Referral Code</span>
                    <button
                      type="button"
                      onClick={copyReferralCode}
                      className="inline-flex items-center gap-1 font-mono font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg cursor-pointer"
                    >
                      <span>{member.referralCode}</span>
                      <Copy className="w-3 h-3" />
                      {copiedRef && <span className="text-[10px]">Copied!</span>}
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-2.5 text-xs text-emerald-900 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Login session active (365-day persistence). Closing the app will not log you out.
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2.5">
                  <div className="text-xs font-bold text-slate-600">Account Session</div>
                  {!confirmLogout ? (
                    <button
                      type="button"
                      onClick={() => setConfirmLogout(true)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs py-3 px-4 rounded-xl cursor-pointer transition"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout from Field App</span>
                    </button>
                  ) : (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 space-y-3">
                      <p className="text-xs font-bold text-rose-900">
                        Confirm Logout? You will need your password to sign back in.
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            setConfirmLogout(false);
                            await handleLogout();
                          }}
                          className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer"
                        >
                          Yes, Logout
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmLogout(false)}
                          className="flex-1 bg-white border border-slate-300 text-slate-700 font-bold text-xs py-2.5 rounded-xl cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Sticky Native-Feel Bottom Navigation Bar inside Android APK */}
      {isMobileApp && member && (
        <nav
          aria-label="Field App Bottom Navigation"
          className="fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 shadow-lg grid grid-cols-4 text-[11px] font-bold"
        >
          <button
            type="button"
            onClick={() => setAppTab("add")}
            className={`py-3 flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
              appTab === "add" ? "text-brand-700 bg-brand-50/70" : "text-slate-500"
            }`}
          >
            <Plus className="w-5 h-5" />
            <span>New Visit</span>
          </button>
          <button
            type="button"
            onClick={() => setAppTab("visits")}
            className={`py-3 flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
              appTab === "visits" ? "text-brand-700 bg-brand-50/70" : "text-slate-500"
            }`}
          >
            <ClipboardList className="w-5 h-5" />
            <span>Visits ({visits.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setAppTab("referrals")}
            className={`py-3 flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
              appTab === "referrals" ? "text-brand-700 bg-brand-50/70" : "text-slate-500"
            }`}
          >
            <Award className="w-5 h-5" />
            <span>Referrals ({referrals.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmLogout(false);
              setAppTab("settings");
            }}
            className={`py-3 flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
              appTab === "settings" ? "text-brand-700 bg-brand-50/70" : "text-slate-500"
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </nav>
      )}
    </div>
  );
}
